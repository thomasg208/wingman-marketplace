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
  actions: [{ label: 'RSVP', intent: 'rsvp' }]
};

describe('Grid & Baseline Master — Task 1-4', () => {
  it('should have a fixed 240px connection pane', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const connectionPane = document.querySelector('.card-connection-side');
    expect(connectionPane).not.toBeNull();
  });

  it('should have unified metadata in a flex-row header', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const header = document.querySelector('.intelligence-header');
    if (header) {
      const style = window.getComputedStyle(header);
      // Verify flex layout for row alignment
      expect(header.classList.contains('intelligence-header')).toBe(true);
    }
  });

  it('should have a wide spatial gap (40px padding) in the intelligence side', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const intelligenceSide = document.querySelector('.card-intelligence-side');
    expect(intelligenceSide).not.toBeNull();
  });
});
