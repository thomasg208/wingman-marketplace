// Intent Parser for Wingman Agent System
// Transforms natural language input into structured intent for MCP capability matching

export interface ParsedIntent {
  intent: string;
  entities?: string[];
  datetime?: string;
  location?: string;
  confidence: number;
  rawInput: string;
}

// Intent categories mapped to capability categories
const INTENT_CATEGORIES = [
  'dining', 'hospitality', 'events', 'travel', 'transportation', 'concierge', 'general'
] as const;

// Entity recognition patterns
const ENTITY_PATTERNS = {
  // Service names from marketplace
  services: [
    'nobu', 'komodo', 'robuchon', 'fontainebleau', 'ritz', 'four seasons',
    'art basel', 'f1', 'grand prix', 'ultra music', 'private jet', 'yacht',
    'chauffeur', 'exotic car', 'wingman', 'itinerary'
  ],
  
  // Location references
  locations: [
    'miami', 'south beach', 'brickell', 'wynwood', 'design district'
  ],
  
  // Time references
  timeKeywords: [
    'today', 'tomorrow', 'tonight', 'this evening', 'next week', 'weekend',
    'morning', 'afternoon', 'evening', 'night'
  ]
};

// Intent detection patterns
const INTENT_PATTERNS: Record<string, RegExp[]> = {
  dining: [
    /(?:book|reserve|get|find).*(?:dinner|lunch|breakfast|meal|restaurant|table)/i,
    /(?:dinner|lunch|breakfast).*(?:reservation|booking)/i,
    /(?:eat|dine).*(?:at|in)/i
  ],
  hospitality: [
    /(?:book|reserve|check.*into|stay).*(?:hotel|resort|accommodation|room|suite)/i,
    /(?:hotel|resort).*(?:booking|reservation)/i
  ],
  events: [
    /(?:buy|get|book).*(?:ticket|pass|entry).*(?:event|concert|show|festival)/i,
    /(?:event|concert|show|festival).*(?:ticket|pass)/i
  ],
  travel: [
    /(?:book|charter|rent).*(?:jet|flight|yacht|boat|trip)/i,
    /(?:travel|flight|yacht).*(?:booking|reservation)/i
  ],
  transportation: [
    /(?:request|book|schedule).*(?:ride|car|chauffeur|driver|transport)/i,
    /(?:car|ride|transport).*(?:rental|booking)/i
  ],
  concierge: [
    /(?:plan|create|make).*(?:itinerary|schedule|plan)/i,
    /(?:help|assist|recommend)/i,
    /(?:what.*to.*do|where.*to.*go)/i
  ]
};

export function parseUserIntent(input: string): ParsedIntent {
  const normalizedInput = input.toLowerCase().trim();
  
  // Default intent
  let detectedIntent = 'general';
  let confidence = 0.3; // Base confidence for general intent
  const entities: string[] = [];
  let datetime: string | undefined;
  let location: string | undefined;
  
  // Detect intent category
  for (const [category, patterns] of Object.entries(INTENT_PATTERNS)) {
    for (const pattern of patterns) {
      if (pattern.test(normalizedInput)) {
        detectedIntent = category;
        confidence = Math.max(confidence, 0.7); // Higher confidence for pattern match
        break;
      }
    }
  }
  
  // Extract entities (service names)
  for (const service of ENTITY_PATTERNS.services) {
    if (normalizedInput.includes(service)) {
      entities.push(service);
    }
  }
  
  // Extract location
  for (const loc of ENTITY_PATTERNS.locations) {
    if (normalizedInput.includes(loc)) {
      location = loc;
      break;
    }
  }
  
  // Extract time references (simplified)
  for (const timeKeyword of ENTITY_PATTERNS.timeKeywords) {
    if (normalizedInput.includes(timeKeyword)) {
      // Convert to ISO string for simplicity (in real app, use date parsing library)
      const now = new Date();
      if (timeKeyword === 'tomorrow') {
        now.setDate(now.getDate() + 1);
      } else if (timeKeyword === 'tonight' || timeKeyword === 'this evening') {
        now.setHours(19, 0, 0, 0); // 7 PM
      }
      datetime = now.toISOString();
      break;
    }
  }
  
  // Special case: if no specific intent but has entities, try to infer
  if (detectedIntent === 'general' && entities.length > 0) {
    // Check if entities match known service categories
    const serviceIntentMap: Record<string, string> = {
      'nobu': 'dining',
      'komodo': 'dining',
      'robuchon': 'dining',
      'fontainebleau': 'hospitality',
      'ritz': 'hospitality',
      'four seasons': 'hospitality',
      'art basel': 'events',
      'f1': 'events',
      'grand prix': 'events',
      'ultra music': 'events',
      'private jet': 'travel',
      'yacht': 'travel',
      'chauffeur': 'transportation',
      'exotic car': 'transportation',
      'wingman': 'concierge',
      'itinerary': 'concierge'
    };
    
    for (const entity of entities) {
      if (serviceIntentMap[entity]) {
        detectedIntent = serviceIntentMap[entity];
        confidence = 0.6;
        break;
      }
    }
  }
  
  return {
    intent: detectedIntent,
    entities: entities.length > 0 ? entities : undefined,
    datetime,
    location,
    confidence,
    rawInput: input
  };
}

// Helper function to validate parsed intent
export function isValidIntent(intent: ParsedIntent): boolean {
  return intent.confidence > 0.4 && INTENT_CATEGORIES.includes(intent.intent as any);
}

// Test function (for development)
export function testIntentParser() {
  const testCases = [
    "Book dinner at Nobu tomorrow",
    "I need a hotel reservation at the Ritz-Carlton",
    "Get me tickets to Art Basel",
    "Charter a private jet for next week",
    "Schedule a chauffeur for tonight",
    "Plan an itinerary for Miami",
    "What should I do this weekend?"
  ];
  
  return testCases.map(input => ({
    input,
    parsed: parseUserIntent(input)
  }));
}
