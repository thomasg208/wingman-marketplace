// Capability Matcher for Wingman Agent System
// Matches parsed intents to MCP capabilities and marketplace services

import type { ParsedIntent } from './intentParser';
import { capabilityRegistry, getCapabilityByCategory, getCapabilityByTags } from '../mcp/capabilityRegistry';
import { SERVICES } from '../data/services';

export interface MatchedCapability {
  capability: string;
  serviceId?: string;
  serviceName?: string;
  confidence: number;
  reason: string;
  context?: Record<string, unknown>;
}

// Intent to capability category mapping
const INTENT_TO_CATEGORY: Record<string, string> = {
  dining: 'Dining',
  hospitality: 'Hospitality',
  events: 'Events',
  travel: 'Travel',
  transportation: 'Transportation',
  concierge: 'Concierge',
  general: 'Concierge' // Fallback to concierge for general queries
};

// Service name normalization for matching
function normalizeServiceName(name: string): string {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Find best matching service from entities
function findMatchingService(entities: string[] = []): { id: string; name: string; score: number } | null {
  if (entities.length === 0) return null;
  
  let bestMatch = null;
  let bestScore = 0;
  
  for (const service of SERVICES) {
    const normalizedServiceName = normalizeServiceName(service.name);
    
    for (const entity of entities) {
      const normalizedEntity = normalizeServiceName(entity);
      
      // Exact match
      if (normalizedServiceName.includes(normalizedEntity) || normalizedEntity.includes(normalizedServiceName)) {
        const score = 1.0;
        if (score > bestScore) {
          bestScore = score;
          bestMatch = { id: service.id, name: service.name, score };
        }
      }
      
      // Partial match (word overlap)
      const serviceWords = new Set(normalizedServiceName.split(' '));
      const entityWords = new Set(normalizedEntity.split(' '));
      const intersection = [...entityWords].filter(word => serviceWords.has(word)).length;
      const union = new Set([...serviceWords, ...entityWords]).size;
      const jaccardScore = intersection / union;
      
      if (jaccardScore > 0.3 && jaccardScore > bestScore) {
        bestScore = jaccardScore;
        bestMatch = { id: service.id, name: service.name, score: jaccardScore };
      }
    }
  }
  
  return bestMatch;
}

// Get capability definition with fallback logic
function getCapabilityForIntent(intent: ParsedIntent): string {
  const category = INTENT_TO_CATEGORY[intent.intent] || 'Concierge';
  
  // First try: match by category
  const categoryCapability = getCapabilityByCategory(category);
  if (categoryCapability) {
    return categoryCapability;
  }
  
  // Second try: match by tags from entities
  if (intent.entities && intent.entities.length > 0) {
    const tagCapability = getCapabilityByTags(intent.entities);
    if (tagCapability) {
      return tagCapability;
    }
  }
  
  // Fallback: general assistant capability
  return 'concierge.assistant';
}

export function matchCapability(intent: ParsedIntent): MatchedCapability {
  // Find matching service
  const matchedService = findMatchingService(intent.entities);
  
  // Get capability for intent
  const capability = getCapabilityForIntent(intent);
  
  // Build confidence score
  let confidence = intent.confidence;
  let reason = `Matched intent "${intent.intent}" to capability "${capability}"`;
  
  if (matchedService) {
    confidence = Math.min(0.95, confidence + 0.2); // Boost confidence with service match
    reason += ` and service "${matchedService.name}"`;
  }
  
  // Build context for MCP execution
  const context: Record<string, unknown> = {
    userIntent: intent.rawInput,
    parsedIntent: intent.intent,
    timestamp: new Date().toISOString(),
    source: 'wingman_agent'
  };
  
  if (intent.datetime) {
    context.requestedTime = intent.datetime;
  }
  
  if (intent.location) {
    context.location = intent.location;
  }
  
  if (matchedService) {
    context.matchedService = {
      id: matchedService.id,
      name: matchedService.name
    };
    
    // Add service-specific context
    const service = SERVICES.find(s => s.id === matchedService.id);
    if (service) {
      context.serviceCategory = service.category;
      if (service.tags) {
        context.serviceTags = service.tags;
      }
    }
  }
  
  return {
    capability,
    serviceId: matchedService?.id,
    serviceName: matchedService?.name,
    confidence,
    reason,
    context
  };
}

// Validate if capability exists in registry
export function isValidCapability(capability: string): boolean {
  return capability in capabilityRegistry;
}

// Get all possible capabilities for a given intent (for debugging)
export function getCandidateCapabilities(intent: ParsedIntent): Array<{ capability: string; score: number; reason: string }> {
  const candidates: Array<{ capability: string; score: number; reason: string }> = [];
  const category = INTENT_TO_CATEGORY[intent.intent];
  
  // Category-based candidates
  if (category) {
    const categoryCaps = Object.entries(capabilityRegistry)
      .filter(([, def]) => def.category === category)
      .map(([key]) => ({
        capability: key,
        score: 0.7,
        reason: `Category match: ${category}`
      }));
    candidates.push(...categoryCaps);
  }
  
  // Tag-based candidates
  if (intent.entities) {
    for (const entity of intent.entities) {
      const tagCapability = getCapabilityByTags([entity]);
      if (tagCapability) {
        candidates.push({
          capability: tagCapability,
          score: 0.8,
          reason: `Tag match: ${entity}`
        });
      }
    }
  }
  
  // Fallback candidate
  candidates.push({
    capability: 'concierge.assistant',
    score: 0.3,
    reason: 'Fallback general assistant'
  });
  
  // Deduplicate and sort by score
  const uniqueCandidates = candidates.reduce((acc, candidate) => {
    if (!acc.some(c => c.capability === candidate.capability)) {
      acc.push(candidate);
    }
    return acc;
  }, [] as typeof candidates);
  
  return uniqueCandidates.sort((a, b) => b.score - a.score);
}
