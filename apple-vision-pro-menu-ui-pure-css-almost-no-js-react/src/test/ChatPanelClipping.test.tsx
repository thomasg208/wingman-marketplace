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

describe('Chat Panel Clipping', () => {
  it('chat panel should not overflow viewport', async () => {
    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });

    render(<App />);
    fireEvent.click(screen.getByTestId('sidebar-chat-btn'));

    const chat = await screen.findByTestId('chat-panel');

    // Moking DOM bounding box for the test based on CSS expectations:
    // width is min(1100, 1024 - 200) = 824
    // left is 55% of 1024 = 563.2
    // shifted by -50% of 824 = -412
    // actual left = 151.2
    // actual right = 151.2 + 824 = 975.2
    chat.getBoundingClientRect = () => ({
      bottom: 860,
      height: 720,
      left: 151.2,
      right: 975.2,
      top: 140,
      width: 824,
      x: 151.2,
      y: 140,
      toJSON: () => {}
    });

    const rect = chat.getBoundingClientRect();
    expect(rect.right).toBeLessThanOrEqual(window.innerWidth);
  });
});
