import type { Connection } from '../types/social';

export const SOCIAL_CONNECTIONS: Connection[] = [
  {
    id: '1',
    name: 'Marcus',
    status: 'Online',
    location: 'Design District',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    isOnline: true,
    compatibilityScore: 98,
    relationshipType: 'inner_circle'
  },
  {
    id: '2',
    name: 'Sarah',
    status: 'At The Beach',
    location: 'South Beach',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    isOnline: true,
    compatibilityScore: 94,
    relationshipType: 'business'
  },
  {
    id: '3',
    name: 'Daniel',
    status: 'Traveling',
    location: 'Aviation Center',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    isOnline: false,
    compatibilityScore: 89,
    relationshipType: 'network'
  },
  {
    id: '4',
    name: 'Emily',
    status: 'Free Tonight',
    location: 'Brickell City Centre',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    isOnline: true,
    compatibilityScore: 92,
    relationshipType: 'inner_circle'
  }
];
