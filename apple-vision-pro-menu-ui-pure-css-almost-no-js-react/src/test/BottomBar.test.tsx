import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialHub from '../components/SocialHub';

vi.mock('../store/useIntelligenceStore', () => ({
  useIntelligenceStore: () => ({ toggleIntelligence: vi.fn() })
}));

vi.mock('../store/useVisionStore', () => ({
  useVisionStore: () => ({ 
    privacySettings: { ghostMode: false, incognito: false, presence: 'public' },
    updatePrivacy: vi.fn()
  })
}));

describe('Bottom Quick-Action Bar — Task 6', () => {
  it('should render the bottom bar with contacts and tools', () => {
    render(<SocialHub />);
    
    // 1. Verify the bottom bar container exists
    const bottomBar = document.querySelector('.social-bottom-bar');
    expect(bottomBar).not.toBeNull();

    // 2. Verify the quick contacts scroller is inside
    const scroller = document.querySelector('.quick-contacts-scroller');
    expect(scroller).not.toBeNull();
    expect(bottomBar?.contains(scroller)).toBe(true);

    // 3. Verify the spatial tools are inside the dock
    const toolDock = document.querySelector('.bottom-tool-dock');
    expect(toolDock).not.toBeNull();
    expect(bottomBar?.contains(toolDock)).toBe(true);

    // 4. Verify specific tools exist
    expect(screen.getByText('Matchmaker')).toBeDefined();
    expect(screen.getByText('Presence')).toBeDefined();
  });
});
