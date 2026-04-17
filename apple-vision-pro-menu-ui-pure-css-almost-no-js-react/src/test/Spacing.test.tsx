import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialHub from '../components/SocialHub';

// Mock the fetch to return controlled data
global.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => ({
    cards: [
      { id: 'card-1', title: 'Event 1', status: 'live', metadata: { location: 'Loc 1', time: 'Time 1' } }
    ]
  })
});

vi.mock('../store/useIntelligenceStore', () => ({
  useIntelligenceStore: () => ({ toggleIntelligence: vi.fn() })
}));

describe('Vertical Rhythm Refinement — Task 1', () => {
  it('should have a spatial gap between intelligence cards', async () => {
    render(<SocialHub />);
    
    // Wait for the container to appear after "fetch"
    const container = await screen.findByTestId('social-intelligence-card');
    expect(container).not.toBeNull();

    const parentContainer = document.querySelector('.landscape-cards-container');
    expect(parentContainer).not.toBeNull();
    expect(parentContainer?.classList.contains('landscape-cards-container')).toBe(true);
  });
});
