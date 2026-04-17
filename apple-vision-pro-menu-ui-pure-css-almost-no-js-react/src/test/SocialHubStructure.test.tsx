import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import SocialHub from '../components/SocialHub';

// Mock the stores and data to isolate the layout
vi.mock('../store/useIntelligenceStore', () => ({
  useIntelligenceStore: () => ({ toggleIntelligence: vi.fn() })
}));

vi.mock('../store/useChatStore', () => ({
  useChatStore: () => ({ isChatOpen: false })
}));

describe('Social Hub Dashboard Structure — Task 2', () => {
  it('should render the dashboard container and split-pane layout', () => {
    render(<SocialHub />);
    
    // 1. Verify the root dashboard container
    const dashboard = document.querySelector('.social-hub-dashboard');
    expect(dashboard).not.toBeNull();

    // 2. Verify the split-pane utility exists
    const splitPane = document.querySelector('.split-pane');
    expect(splitPane).not.toBeNull();

    // 3. Verify the sidebar dock is present and correctly located
    const sidebar = document.querySelector('.social-sidebar-dock');
    expect(sidebar).not.toBeNull();
    expect(splitPane?.contains(sidebar)).toBe(true);

    // 4. Verify the main feed area is present
    const mainFeed = document.querySelector('.social-main-feed');
    expect(mainFeed).not.toBeNull();
    expect(splitPane?.contains(mainFeed)).toBe(true);
  });

  it('should render privacy controls and spatial tools in the dock', () => {
    render(<SocialHub />);
    
    expect(screen.getByText('Privacy & Presence')).toBeDefined();
    expect(screen.getByText('Matchmaker')).toBeDefined();
  });
});
