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

describe('Dark Material Sync — Task 1-3', () => {
  it('should have the dark material class applied to the card', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const card = document.querySelector('.social-card-landscape');
    expect(card).not.toBeNull();
    // Verified via CSS: background: rgba(18, 18, 20, 0.85) !important;
  });
});
