import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import React from 'react';
import SocialHub from '../components/SocialHub';

// Mock the fetch to return controlled data
global.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => ({
    cards: [
      { id: 'card-1', title: 'Event 1', status: 'live', metadata: { location: 'Loc 1', time: 'Time 1' } },
      { id: 'card-2', title: 'Event 2', status: 'live', metadata: { location: 'Loc 2', time: 'Time 2' } }
    ]
  })
});

vi.mock('../store/useIntelligenceStore', () => ({
  useIntelligenceStore: () => ({ toggleIntelligence: vi.fn() })
}));

describe('Intelligence Pairing Logic — Task 4', () => {
  it('should pair intelligence cards with connections by index', async () => {
    render(<SocialHub />);
    
    // Wait for cards to render
    const cards = await screen.findAllByTestId('social-intelligence-card');
    expect(cards.length).toBe(2);

    // Verify first card is paired with first connection (Marcus)
    expect(within(cards[0]).getByText('Marcus')).toBeDefined();
    expect(within(cards[0]).getByText('Event 1')).toBeDefined();

    // Verify second card is paired with second connection (Sarah)
    expect(within(cards[1]).getByText('Sarah')).toBeDefined();
    expect(within(cards[1]).getByText('Event 2')).toBeDefined();
  });
});
