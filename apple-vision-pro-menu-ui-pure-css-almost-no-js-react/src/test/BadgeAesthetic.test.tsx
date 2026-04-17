import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialIntelligenceCard from '../components/SocialIntelligenceCard';

const mockCard = {
  id: 'test',
  title: 'Test',
  status: 'live',
  metadata: { location: 'Miami', time: '10PM' }
};

describe('Status Badge Aesthetics — Task 2', () => {
  it('should render the live badge with the live class', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const badge = screen.getByText('LIVE');
    expect(badge.classList.contains('live')).toBe(true);
  });

  it('should render the trending badge when status is trending', () => {
    const trendingCard = { ...mockCard, status: 'trending' };
    render(<SocialIntelligenceCard card={trendingCard} />);
    const badge = screen.getByText('TRENDING');
    expect(badge.classList.contains('trending')).toBe(true);
  });
});
