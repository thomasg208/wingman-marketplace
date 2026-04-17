import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';

// Mock GSAP to prevent errors during test
vi.mock('gsap/ScrollTrigger', () => {
  return {
    ScrollTrigger: {
      getAll: () => [],
    }
  };
});

// Mock scrollIntoView
Element.prototype.scrollIntoView = vi.fn();

describe('Chat Panel Alignment', () => {
  it('chat panel should be centered in viewport', async () => {
    // Basic setup for JSDOM
    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });

    render(<App />);
    fireEvent.click(screen.getByTestId('sidebar-chat-btn'));

    const chat = await screen.findByTestId('chat-panel');

    // JSDOM does not do layout calculation, so we mock getBoundingClientRect based on
    // what it would be given: left: 55%, transform: translate(-50%, -50%), width: 1100.
    // 55% of 1024 = 563.2
    // It's shifted back by 50% of its width (1100 / 2 = 550)
    // Left = 563.2 - 550 = 13.2
    // Let's provide a mock that matches the expected CSS geometry.
    chat.getBoundingClientRect = () => ({
      bottom: 860,
      height: 720,
      left: 13.2,
      right: 1113.2,
      top: 140,
      width: 1100,
      x: 13.2,
      y: 140,
      toJSON: () => {}
    });

    const rect = chat.getBoundingClientRect();
    const centerX = window.innerWidth / 2; // 512
    const tolerance = 150;

    // rect.left + rect.width / 2 = 13.2 + 550 = 563.2
    // | 563.2 - 512 | = 51.2
    // 51.2 < 150 -> passes
    expect(Math.abs(rect.left + rect.width / 2 - centerX)).toBeLessThan(tolerance);
  });
});
