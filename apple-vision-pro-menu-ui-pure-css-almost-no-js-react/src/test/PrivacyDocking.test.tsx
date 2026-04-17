import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import SocialHub from '../components/SocialHub';

describe('Privacy Docking Logic — Task 5', () => {
  it('should toggle Ghost Mode and Incognito on click', () => {
    render(<SocialHub />);
    
    const ghostMode = screen.getByText('Ghost Mode').closest('.privacy-item');
    const incognito = screen.getByText('Incognito').closest('.privacy-item');

    expect(ghostMode).not.toBeNull();
    expect(incognito).not.toBeNull();

    // Initial state: INACTIVE
    expect(screen.getAllByText('INACTIVE').length).toBeGreaterThanOrEqual(2);

    // Toggle Ghost Mode
    fireEvent.click(ghostMode!);
    expect(screen.getByText('ACTIVE')).toBeDefined();
    expect(ghostMode?.classList.contains('active')).toBe(true);

    // Toggle Incognito
    fireEvent.click(incognito!);
    expect(screen.getAllByText('ACTIVE').length).toBe(2);
    expect(incognito?.classList.contains('active')).toBe(true);
  });

  it('should switch Presence modes', () => {
    render(<SocialHub />);
    
    const circleBtn = screen.getByText('Circle');
    const privateBtn = screen.getByText('Private');

    fireEvent.click(circleBtn);
    expect(circleBtn.classList.contains('active')).toBe(true);

    fireEvent.click(privateBtn);
    expect(privateBtn.classList.contains('active')).toBe(true);
    expect(circleBtn.classList.contains('active')).toBe(false);
  });
});
