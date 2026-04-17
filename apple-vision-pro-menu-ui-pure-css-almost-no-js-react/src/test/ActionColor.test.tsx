import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialIntelligenceCard from '../components/SocialIntelligenceCard';

const mockCard = {
  id: 'test',
  title: 'Test',
  status: 'live',
  metadata: { location: 'Miami', time: '10PM' },
  actions: [
    { label: 'RSVP', intent: 'rsvp' },
    { label: 'Share', intent: 'share' }
  ]
};

describe('Action Button Aesthetics — Task 3', () => {
  it('should render primary and secondary buttons', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const buttons = document.querySelectorAll('.action-btn');
    expect(buttons.length).toBe(2);
    
    expect(buttons[0].classList.contains('primary')).toBe(true);
    expect(buttons[1].classList.contains('secondary')).toBe(true);
  });
});
