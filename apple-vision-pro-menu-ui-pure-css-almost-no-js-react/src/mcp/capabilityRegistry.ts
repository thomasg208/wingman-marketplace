// MCP Capability Registry
// Maps marketplace services to executable MCP capabilities

export interface CapabilityDefinition {
  endpoint: string;
  actions: string[];
  description: string;
  category: string;
  tags: string[];
}

export const capabilityRegistry: Record<string, CapabilityDefinition> = {
  // Dining capabilities
  "dining.reservation": {
    endpoint: "/api/mcp/dining",
    actions: ["book", "menu", "availability", "reserve"],
    description: "Restaurant reservations and dining services",
    category: "Dining",
    tags: ["restaurant", "food", "reservation", "dining"]
  },
  
  "dining.menu": {
    endpoint: "/api/mcp/dining/menu",
    actions: ["view", "search", "filter"],
    description: "Restaurant menu viewing and searching",
    category: "Dining",
    tags: ["menu", "food", "restaurant"]
  },

  // Hospitality capabilities
  "hospitality.booking": {
    endpoint: "/api/mcp/hospitality",
    actions: ["book", "check_availability", "reserve", "cancel"],
    description: "Hotel and accommodation bookings",
    category: "Hospitality",
    tags: ["hotel", "accommodation", "booking", "reservation"]
  },

  "hospitality.concierge": {
    endpoint: "/api/mcp/hospitality/concierge",
    actions: ["request", "schedule", "arrange"],
    description: "Hotel concierge services",
    category: "Hospitality",
    tags: ["concierge", "service", "assistance"]
  },

  // Events capabilities
  "events.ticketing": {
    endpoint: "/api/mcp/events",
    actions: ["buy", "reserve", "view", "cancel"],
    description: "Event ticket purchases and management",
    category: "Events",
    tags: ["events", "tickets", "concerts", "shows"]
  },

  "events.planning": {
    endpoint: "/api/mcp/events/planning",
    actions: ["plan", "schedule", "coordinate"],
    description: "Event planning and coordination",
    category: "Events",
    tags: ["planning", "coordination", "organization"]
  },

  // Travel capabilities
  "travel.flight": {
    endpoint: "/api/mcp/travel/flight",
    actions: ["book", "search", "check_in", "track"],
    description: "Flight bookings and management",
    category: "Travel",
    tags: ["flight", "airline", "travel", "booking"]
  },

  "travel.accommodation": {
    endpoint: "/api/mcp/travel/accommodation",
    actions: ["book", "search", "compare", "review"],
    description: "Travel accommodation services",
    category: "Travel",
    tags: ["accommodation", "hotel", "travel", "booking"]
  },

  "travel.yacht": {
    endpoint: "/api/mcp/travel/yacht",
    actions: ["charter", "book", "inspect", "schedule"],
    description: "Yacht charter and rental services",
    category: "Travel",
    tags: ["yacht", "boat", "charter", "rental"]
  },

  // Transportation capabilities
  "transportation.ride": {
    endpoint: "/api/mcp/transportation",
    actions: ["request", "schedule", "track", "cancel"],
    description: "Ride hailing and transportation services",
    category: "Transportation",
    tags: ["ride", "transport", "car", "driver"]
  },

  "transportation.car_rental": {
    endpoint: "/api/mcp/transportation/car",
    actions: ["rent", "reserve", "compare", "extend"],
    description: "Car rental services",
    category: "Transportation",
    tags: ["car", "rental", "vehicle", "transport"]
  },

  // Concierge capabilities
  "concierge.assistant": {
    endpoint: "/api/mcp/concierge",
    actions: ["assist", "plan", "recommend", "coordinate"],
    description: "Personal concierge and assistant services",
    category: "Concierge",
    tags: ["concierge", "assistant", "help", "service"]
  },

  "concierge.itinerary": {
    endpoint: "/api/mcp/concierge/itinerary",
    actions: ["create", "edit", "share", "optimize"],
    description: "Travel itinerary planning and management",
    category: "Concierge",
    tags: ["itinerary", "planning", "schedule", "travel"]
  },

  // Property & Real Estate (Zillow)
  "zillow.search": {
    endpoint: "/api/mcp/zillow",
    actions: ["search", "details", "compare"],
    description: "Real estate search and property details",
    category: "Real Estate",
    tags: ["property", "house", "rent", "buy", "miami"]
  }
};

// Helper function to get capability by service category
export function getCapabilityByCategory(category: string): string | undefined {
  const categoryMap: Record<string, string> = {
    "Dining": "dining.reservation",
    "Hospitality": "hospitality.booking",
    "Events": "events.ticketing",
    "Travel": "travel.flight",
    "Transportation": "transportation.ride",
    "Concierge": "concierge.assistant"
  };
  
  return categoryMap[category];
}

// Helper function to get capability by tags
export function getCapabilityByTags(tags: string[]): string | undefined {
  const tagCapabilityMap: Record<string, string> = {
    "sushi": "dining.reservation",
    "luxury": "hospitality.booking",
    "concert": "events.ticketing",
    "flight": "travel.flight",
    "yacht": "travel.yacht",
    "car": "transportation.car_rental",
    "assistant": "concierge.assistant"
  };
  
  for (const tag of tags) {
    if (tagCapabilityMap[tag.toLowerCase()]) {
      return tagCapabilityMap[tag.toLowerCase()];
    }
  }
  
  return undefined;
}

// Get capability definition
export function getCapabilityDefinition(capability: string): CapabilityDefinition | undefined {
  return capabilityRegistry[capability];
}

// Check if capability exists
export function hasCapability(capability: string): boolean {
  return capability in capabilityRegistry;
}

// Get all capabilities
export function getAllCapabilities(): string[] {
  return Object.keys(capabilityRegistry);
}

// Get capabilities by category
export function getCapabilitiesByCategory(category: string): string[] {
  return Object.entries(capabilityRegistry)
    .filter(([, def]) => def.category === category)
    .map(([key]) => key);
}
