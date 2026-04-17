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

describe('Compatibility Sync Aesthetics — Task 4', () => {
  it('should render the compatibility badge with the glowing class', () => {
    render(<SocialIntelligenceCard card={mockCard} />);
    const badge = document.querySelector('.compatibility-badge-glowing');
    expect(badge).not.toBeNull();
    expect(badge?.classList.contains('compatibility-badge-glowing')).toBe(true);
  });
});
