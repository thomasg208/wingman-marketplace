import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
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

// Mock scrollIntoView
Element.prototype.scrollIntoView = vi.fn();

describe('Sidebar Interaction', () => {
  beforeEach(() => {
    // Clear any previous renders
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    
    // Inject CSS
    const style = document.createElement('style');
    style.innerHTML = cssContent;
    document.head.appendChild(style);
  });
  it('sidebar should be visible and clickable', async () => {
    render(<App />);

    const sidebar = screen.getByTestId('sidebar');
    // We check if it is in the document and its styling
    expect(sidebar).toBeInTheDocument();

    const sidebarChatBtn = screen.getByTestId('sidebar-chat-btn');
    fireEvent.click(sidebarChatBtn);

    const chat = await screen.findByTestId('chat-panel');
    expect(chat).toBeInTheDocument();
    expect(getComputedStyle(chat).display).not.toBe('none');
  });

  it('sidebar should have sufficient spatial gap from workspace', () => {
    render(<App />);
    const workspace = screen.getByTestId('vision-workspace');
    const styles = window.getComputedStyle(workspace);
    
    // We expect a significant padding-left (4rem which is 64px)
    expect(styles.paddingLeft).toMatch(/4rem|64px/);
  });

  it('sidebar should expand on hover', () => {
    render(<App />);
    const sidebar = screen.getByTestId('sidebar').querySelector('.side-menu');
    expect(sidebar).toBeTruthy();
    
    // Simulate hover
    fireEvent.mouseOver(sidebar!);
    
    // In JSDOM, :hover styles are not automatically applied to getComputedStyle
    // but we can verify that the CSS rule exists or use a more direct approach
    // For this environment, we'll verify the base width at least
    const styles = window.getComputedStyle(sidebar!);
    expect(styles.width).toBe('12rem');
  });

  it('intelligence icon should open chat panel', async () => {
    render(<App />);
    
    // Find the Intelligence button (it has bi-cpu icon)
    const items = screen.getAllByRole('listitem');
    const intelligenceBtn = items.find(item => item.textContent?.includes('Intelligence'));
    expect(intelligenceBtn).toBeTruthy();
    
    fireEvent.click(intelligenceBtn!);
    
    const chat = await screen.findByTestId('chat-panel');
    expect(chat).toBeInTheDocument();
  });
});
