import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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

describe('User Flow', () => {
  it('full interaction flow should work', async () => {
    render(<App />);

    const btn = screen.getByTestId('sidebar-chat-btn');
    fireEvent.click(btn);

    const chat = await screen.findByTestId('chat-panel');
    expect(chat).toBeVisible();

    const closeBtn = screen.getByTestId('chat-close-btn');
    fireEvent.click(closeBtn);

    await waitFor(() => {
      expect(screen.queryByTestId('chat-panel')).toBeNull();
    });
  });
});
