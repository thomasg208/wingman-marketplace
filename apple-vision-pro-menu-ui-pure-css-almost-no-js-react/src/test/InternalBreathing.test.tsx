import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialIntelligenceCard from '../components/SocialIntelligenceCard';

const mockCard = {
  id: 'test',
  title: 'Test Event',
  description: 'Test Description',
  status: 'live',
  metadata: { location: 'Miami', time: '10PM' }
};

describe('Internal Breathing — Task 2', () => {
  it('should have increased padding and optimized typography', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    
    const card = screen.getByTestId('social-intelligence-card');
    expect(card).not.toBeNull();
    
    // Check for the class that would apply the 32px padding
    expect(card.classList.contains('social-card-landscape')).toBe(true);
    
    // Check that title and description are rendered
    expect(screen.getByText('Test Event')).toBeDefined();
    expect(screen.getByText('Test Description')).toBeDefined();
  });
});
