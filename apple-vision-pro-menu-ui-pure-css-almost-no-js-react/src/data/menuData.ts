import type { Mode, VisionNode } from '../visionTypes';

// Import local assets
import marketplaceBg from '../assets/images/backgrounds/hero-experience-banner.jpg';
import exploreBg from '../assets/images/backgrounds/explore-bg.jpg';
import socialBg from '../assets/images/backgrounds/social-bg.jpg';
import widgetsBg from '../assets/images/backgrounds/widgets-bg.jpg';

export const MENU_ITEMS: { id: Mode; icon: string; label: string }[] = [
  { id: 'marketplace', icon: 'bi-shop', label: 'Marketplace' },
  { id: 'explore', icon: 'bi-compass', label: 'Explore' },
  { id: 'social', icon: 'bi-people-fill', label: 'Social' },
  { id: 'widgets', icon: 'bi-grid-fill', label: 'Widgets' },
  { id: 'intelligence', icon: 'bi-cpu', label: 'Intelligence' },
];


// Marketplace categories for filtering services
export const MARKETPLACE_CATEGORIES: Record<string, string[]> = {
  marketplace: ['Hospitality', 'Dining', 'Events', 'Travel', 'Concierge', 'Transportation'],
  explore: ['Featured', 'Trending', 'New Arrivals'],
  social: ['Connections', 'Groups', 'Activities'],
  widgets: ['All', 'Telemetry', 'Social', 'Market'],
};


// Environment backgrounds for different modes
export const ENVIRONMENT_NODES: VisionNode[] = [
  { id: 'marketplace-bg', label: 'Marketplace', img: marketplaceBg, type: 'marketplace' },
  { id: 'explore-bg', label: 'Explore', img: exploreBg, type: 'explore' },
  { id: 'social-bg', label: 'Social', img: socialBg, type: 'social' },
  { id: 'widgets-bg', label: 'Widgets', img: widgetsBg, type: 'widgets' },
];


