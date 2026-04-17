import type { Service } from '../visionTypes';

// Import local assets
import heroBanner from '../assets/images/backgrounds/hero-experience-banner.jpg';
import diningNobu from '../assets/images/backgrounds/dining-nobu.jpg';
import diningKomodo from '../assets/images/backgrounds/dining-komodo.jpg';
import eventsArtBasel from '../assets/images/backgrounds/events-art-basel.jpg';
import eventsF1Grand from '../assets/images/backgrounds/events-f1-grand.jpg';
import eventsUltraMusic from '../assets/images/backgrounds/events-ultra-music.jpg';
import travelPrivateJet from '../assets/images/backgrounds/travel-private-jet.jpg';
import travelYachtRentals from '../assets/images/backgrounds/travel-yacht-rentals.jpg';
import conciergeAssistant from '../assets/images/backgrounds/concierge-assistant.jpg';
import conciergeItinerary from '../assets/images/backgrounds/concierge-itinerary.jpg';
import transportationChauffeur from '../assets/images/backgrounds/transportation-chauffeur.jpg';
import transportationExoticCar from '../assets/images/backgrounds/transportation-exotic-car.jpg';
import hospitalityFourSeasons from '../assets/images/backgrounds/hospitality-four-seasons.jpg';

export const SERVICES: Service[] = [
  // Hospitality
  {
    id: 'hotel-fontainebleau',
    name: 'Fontainebleau Miami',
    category: 'Hospitality',
    description: 'Luxury oceanfront resort with premium amenities and iconic mid-century design.',
    rating: 4.8,
    image: heroBanner,
    actions: ['Book Now', 'Navigate', 'Call'],
    // 🧠 MCP LAYER
    capability: 'hospitality.booking',
    mcpEndpoint: '/api/mcp/hospitality',
    aiReady: true,
    tags: ['luxury', 'resort', 'oceanfront', 'miami']
  },
  {
    id: 'ritz-carlton',
    name: 'The Ritz-Carlton',
    category: 'Hospitality',
    description: 'Unparalleled elegance and legendary service in the heart of South Beach.',
    rating: 4.9,
    image: hospitalityFourSeasons,
    actions: ['Check Availability', 'Concierge'],
    // 🧠 MCP LAYER
    capability: 'hospitality.booking',
    mcpEndpoint: '/api/mcp/hospitality',
    aiReady: true,
    tags: ['luxury', 'hotel', 'south-beach', 'ritz-carlton']
  },
  {
    id: 'four-seasons-miami',
    name: 'Four Seasons Miami',
    category: 'Hospitality',
    description: 'Brickell luxury with panoramic bay views and world-class spa facilities.',
    rating: 4.9,
    image: hospitalityFourSeasons,
    actions: ['Book Suite', 'View Amenities'],
    // 🧠 MCP LAYER
    capability: 'hospitality.booking',
    mcpEndpoint: '/api/mcp/hospitality',
    aiReady: true,
    tags: ['luxury', 'hotel', 'brickell', 'spa']
  },
  // Dining
  {
    id: 'restaurant-nobu',
    name: 'Nobu Miami',
    category: 'Dining',
    description: 'World-class Japanese-Peruvian fusion by Chef Nobu Matsuhisa.',
    rating: 4.7,
    image: diningNobu,
    actions: ['Reserve', 'Menu', 'Navigate'],
    // 🧠 MCP LAYER
    capability: 'dining.reservation',
    mcpEndpoint: '/api/mcp/dining',
    aiReady: true,
    tags: ['sushi', 'japanese', 'peruvian', 'fusion', 'luxury']
  },
  {
    id: 'atelier-robuchon',
    name: 'L\'Atelier Robuchon',
    category: 'Dining',
    description: 'Michelin-starred French culinary perfection in an intimate counter setting.',
    rating: 5.0,
    image: diningKomodo,
    actions: ['Book Table', 'Wine List'],
    // 🧠 MCP LAYER
    capability: 'dining.reservation',
    mcpEndpoint: '/api/mcp/dining',
    aiReady: true,
    tags: ['french', 'michelin', 'fine-dining', 'luxury']
  },
  {
    id: 'komodo-miami',
    name: 'Komodo Miami',
    category: 'Dining',
    description: 'Trendy Asian fusion hotspot with stunning design and celebrity sightings.',
    rating: 4.6,
    image: diningKomodo,
    actions: ['Reserve', 'View Menu'],
    // 🧠 MCP LAYER
    capability: 'dining.reservation',
    mcpEndpoint: '/api/mcp/dining',
    aiReady: true,
    tags: ['asian', 'fusion', 'trendy', 'celebrity']
  },
  // Events
  {
    id: 'art-basel-miami',
    name: 'Art Basel Passes',
    category: 'Events',
    description: 'Elite access to international art shows and private gallery viewings.',
    rating: 4.9,
    image: eventsArtBasel,
    actions: ['Buy Tickets', 'Details'],
    // 🧠 MCP LAYER
    capability: 'events.ticketing',
    mcpEndpoint: '/api/mcp/events',
    aiReady: true,
    tags: ['art', 'gallery', 'exhibition', 'culture']
  },
  {
    id: 'miami-grand-prix',
    name: 'F1 Grand Prix VIP',
    category: 'Events',
    description: 'Paddock Club access and trackside luxury for the Miami Grand Prix.',
    rating: 4.8,
    image: eventsF1Grand,
    actions: ['Get Tickets', 'Race Schedule'],
    // 🧠 MCP LAYER
    capability: 'events.ticketing',
    mcpEndpoint: '/api/mcp/events',
    aiReady: true,
    tags: ['f1', 'racing', 'sports', 'vip']
  },
  {
    id: 'ultra-music-festival',
    name: 'Ultra Music Festival',
    category: 'Events',
    description: 'VIP access to the world\'s premier electronic music festival in Miami.',
    rating: 4.8,
    image: eventsUltraMusic,
    actions: ['Buy VIP Pass', 'Lineup'],
    // 🧠 MCP LAYER
    capability: 'events.ticketing',
    mcpEndpoint: '/api/mcp/events',
    aiReady: true,
    tags: ['music', 'festival', 'electronic', 'vip']
  },
  // Travel
  {
    id: 'private-jet',
    name: 'Private Jet Charter',
    category: 'Travel',
    description: 'On-demand jet bookings with AI-optimized flight paths and catering.',
    rating: 4.7,
    image: travelPrivateJet,
    actions: ['Search Flights', 'Book'],
    // 🧠 MCP LAYER
    capability: 'travel.flight',
    mcpEndpoint: '/api/mcp/travel/flight',
    aiReady: true,
    tags: ['jet', 'private', 'flight', 'luxury']
  },
  {
    id: 'yacht-rentals',
    name: 'Luxury Yacht Charter',
    category: 'Travel',
    description: 'Private yacht excursions along the coastline with professional crew.',
    rating: 4.9,
    image: travelYachtRentals,
    actions: ['Select Vessel', 'Book Trip'],
    // 🧠 MCP LAYER
    capability: 'travel.yacht',
    mcpEndpoint: '/api/mcp/travel/yacht',
    aiReady: true,
    tags: ['yacht', 'boat', 'charter', 'luxury']
  },
  // Concierge
  {
    id: 'ai-concierge',
    name: 'Wingman Assistant',
    category: 'Concierge',
    description: 'Your 24/7 personal spatial intelligence for all Miami inquiries.',
    rating: 5.0,
    image: conciergeAssistant,
    actions: ['Start AI Assist', 'Settings'],
    // 🧠 MCP LAYER
    capability: 'concierge.assistant',
    mcpEndpoint: '/api/mcp/concierge',
    aiReady: true,
    tags: ['ai', 'assistant', 'concierge', 'intelligence']
  },
  {
    id: 'itinerary-planner',
    name: 'Expert Itinerary',
    category: 'Concierge',
    description: 'AI-curated travel and event schedules tailored to your preferences.',
    rating: 4.6,
    image: conciergeItinerary,
    actions: ['Plan Now', 'View Saves'],
    // 🧠 MCP LAYER
    capability: 'concierge.itinerary',
    mcpEndpoint: '/api/mcp/concierge/itinerary',
    aiReady: true,
    tags: ['itinerary', 'planning', 'travel', 'schedule']
  },
  // Transportation
  {
    id: 'chauffeur-service',
    name: 'Elite Chauffeur',
    category: 'Transportation',
    description: 'Professional private drivers with a fleet of luxury spatial-enabled vehicles.',
    rating: 4.8,
    image: transportationChauffeur,
    actions: ['Request Ride', 'Schedule'],
    // 🧠 MCP LAYER
    capability: 'transportation.ride',
    mcpEndpoint: '/api/mcp/transportation',
    aiReady: true,
    tags: ['chauffeur', 'driver', 'luxury', 'transport']
  },
  {
    id: 'exotic-car-rental',
    name: 'Exotic Car Rental',
    category: 'Transportation',
    description: 'Drive the latest supercars and luxury SUVs through Miami in style.',
    rating: 4.7,
    image: transportationExoticCar,
    actions: ['Browse Fleet', 'Rent Now'],
    // 🧠 MCP LAYER
    capability: 'transportation.car_rental',
    mcpEndpoint: '/api/mcp/transportation/car',
    aiReady: true,
    tags: ['car', 'rental', 'exotic', 'supercar']
  }
];
