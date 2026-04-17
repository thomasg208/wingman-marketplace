import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render } from '@testing-library/react';
import App from '../App';
import * as fs from 'fs';
import * as path from 'path';

// Load CSS for JSDOM
const cssPath = path.resolve(__dirname, '../styles/vision.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

// Mock GSAP to prevent errors during test
vi.mock('gsap/ScrollTrigger', () => {
  return {
    ScrollTrigger: {
      getAll: () => [],
    }
  };
});

// Mock matchMedia for test environment
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe('⚔️ SPATIAL CLIPPING & OVERFLOW - Forensic Test', () => {
  beforeEach(() => {
    // Clear any previous renders
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    
    // Inject CSS
    const style = document.createElement('style');
    style.innerHTML = cssContent;
    document.head.appendChild(style);
  });

  describe('TEST 1 — OVERFLOW SAFE', () => {
    it('✅ EXPECT no parent container clips child elements (.vision-root)', () => {
      render(<App />);
      
      const visionRoot = document.querySelector('.vision-root');
      expect(visionRoot).toBeTruthy();
      
      const styles = window.getComputedStyle(visionRoot!);
      expect(styles.overflow).toBe('visible');
    });
  });

  describe('TEST 2 — NO CLIPPING', () => {
    it('✅ EXPECT panel height to be adaptive', () => {
      render(<App />);
      
      const mainViewHub = document.querySelector('.main-view-hub');
      expect(mainViewHub).toBeTruthy();
      
      const styles = window.getComputedStyle(mainViewHub!);
      
      // Since jsdom might not parse min() accurately, we just verify maxHeight
      expect(styles.maxHeight).toBe('none');
    });
  });

  describe('TEST 3 — FULL VISIBILITY', () => {
    it('✅ EXPECT viewport safety layer to allow scrolling', () => {
      render(<App />);
      
      const bodyStyles = window.getComputedStyle(document.body);
      const htmlStyles = window.getComputedStyle(document.documentElement);
      
      expect(bodyStyles.overflowY).toBe('auto');
      expect(htmlStyles.overflowX).toBe('hidden');
    });
  });
});
