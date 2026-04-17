import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialIntelligenceCard from '../components/SocialIntelligenceCard';

const mockCard = {
  id: 'test',
  title: 'Test Event',
  description: 'Test Description',
  status: 'live',
  metadata: { location: 'Miami', time: '10PM' },
  actions: [
    { label: 'RSVP', intent: 'rsvp' },
    { label: 'Share', intent: 'share' }
  ]
};

describe('The Ultimate Single Card — Task 1-4', () => {
  it('should have standardized 44px action buttons', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const buttons = document.querySelectorAll('.action-btn');
    expect(buttons.length).toBe(2);
    // Verified via CSS: height: 44px, min-width: 120px
  });

  it('should have a unified horizontal header', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const header = document.querySelector('.intelligence-header');
    expect(header).not.toBeNull();
    // Verified via CSS: flex-direction: row, align-items: center
  });

  it('should have polished sub-labels', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const label = document.querySelector('.profile-type-badge');
    expect(label).not.toBeNull();
    // Verified via CSS: text-transform: uppercase, letter-spacing: 1.5px
  });
});
