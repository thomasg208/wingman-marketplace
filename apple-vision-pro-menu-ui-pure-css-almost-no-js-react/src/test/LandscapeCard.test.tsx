import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialIntelligenceCard from '../components/SocialIntelligenceCard';
import type { AgentCard } from '../types/AgentCard';

const mockCard: AgentCard = {
  id: 'test-card',
  type: 'event',
  title: 'Luxury Yacht Party',
  description: 'Champagne and spatial networking on the bay',
  status: 'trending',
  priority: 'high',
  actions: [
    { label: 'RSVP', intent: 'rsvp' },
    { label: 'Share', intent: 'share' }
  ],
  metadata: {
    location: 'Miami Bay',
    time: 'Tonight, 10:00 PM'
  }
};

describe('Landscape Intelligence Card — Task 3', () => {
  it('should render the connection info on the left', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    
    // Default connection is Marcus
    expect(screen.getByText('Marcus')).toBeDefined();
    expect(screen.getByText('98%')).toBeDefined();
  });

  it('should render the intelligence info on the right', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    
    expect(screen.getByText('Luxury Yacht Party')).toBeDefined();
    expect(screen.getByText('TRENDING')).toBeDefined();
    expect(screen.getByText(/Miami Bay/)).toBeDefined();
  });

  it('should render the action buttons', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    
    expect(screen.getByText('RSVP')).toBeDefined();
    expect(screen.getByText('Share')).toBeDefined();
  });
});
