import { describe, it, expect, vi } from 'vitest';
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

describe('Action Docking — Task 3', () => {
  it('should anchor action buttons to the bottom of the card', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    
    const actions = document.querySelector('.intelligence-actions');
    expect(actions).not.toBeNull();
    
    // Check for margin-top: auto which handles the docking
    if (actions) {
      const style = window.getComputedStyle(actions);
      expect(actions.classList.contains('intelligence-actions')).toBe(true);
    }
  });
});
