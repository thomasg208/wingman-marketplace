import type { MCPResponse } from '../../src/types/social';
import type { MCPGatewayResponse } from './mcpGatewayClient';

/**
 * Normalizes responses from various sources to a consistent format
 */
export function normalizeResponse(raw: any): MCPGatewayResponse {
  // Handle different response formats from various MCP providers
  
  // Format 1: Standard MCP Gateway response
  if (raw.type && Array.isArray(raw.results)) {
    return {
      type: raw.type,
      results: raw.results,
      message: raw.message || `Found ${raw.results.length} result(s)`,
      metadata: raw.metadata || {}
    };
  }
  
  // Format 2: Simple array response
  if (Array.isArray(raw)) {
    return {
      type: 'generic_results',
      results: raw,
      message: `Found ${raw.length} result(s)`,
      metadata: {}
    };
  }
  
  // Format 3: Object with data property
  if (raw.data && Array.isArray(raw.data)) {
    return {
      type: raw.type || 'data_results',
      results: raw.data,
      message: raw.message || `Processed request successfully`,
      metadata: raw.metadata || {}
    };
  }
  
  // Format 4: Error or simple message
  return {
    type: 'message',
    results: [],
    message: raw.message || raw.error || JSON.stringify(raw),
    metadata: {
      toolUsed: 'fallback',
      provider: 'local'
    }
  };
}

/**
 * Converts normalized gateway response to Wingman's UI format
 */
export function formatForWingmanUI(gatewayResponse: MCPGatewayResponse): MCPResponse {
  const { type, results, message } = gatewayResponse;
  
  // Map results to UI actions based on response type
  const actions = results.map((result: any, index: number) => {
    // Coffee results
    if (type === 'coffee_results' || type === 'coffee_search') {
      return {
        label: `Order from ${result.name || result.title || 'Coffee Shop'}`,
        type: 'order_coffee',
        payload: {
          shopId: result.id || `coffee-${index}`,
          shopName: result.name || result.title,
          ...result
        }
      };
    }
    
    // Ride results
    if (type === 'ride_results' || type === 'transportation') {
      return {
        label: `Book ${result.serviceType || result.type || 'Ride'}`,
        type: 'book_ride',
        payload: {
          service: result.serviceType || result.type || 'standard',
          ...result
        }
      };
    }
    
    // Food results
    if (type === 'food_results' || type === 'restaurant_search') {
      return {
        label: `Order from ${result.name || result.title || 'Restaurant'}`,
        type: 'order_food',
        payload: {
          restaurantId: result.id || `restaurant-${index}`,
          ...result
        }
      };
    }
    
    // Hotel results
    if (type === 'hotel_results' || type === 'accommodation') {
      return {
        label: `Book ${result.name || result.title || 'Hotel'}`,
        type: 'book_hotel',
        payload: {
          hotelId: result.id || `hotel-${index}`,
          ...result
        }
      };
    }
    
    // Event results
    if (type === 'event_results' || type === 'events') {
      return {
        label: `Get tickets for ${result.name || result.title || 'Event'}`,
        type: 'book_event',
        payload: {
          eventId: result.id || `event-${index}`,
          ...result
        }
      };
    }
    
    // Generic results
    return {
      label: result.label || result.name || result.title || `Option ${index + 1}`,
      type: result.type || 'generic_action',
      payload: result
    };
  });
  
  return {
    message,
    actions: actions.length > 0 ? actions : undefined
  };
}

/**
 * Full pipeline: normalize then format for UI
 */
export function processResponse(rawResponse: any): MCPResponse {
  const normalized = normalizeResponse(rawResponse);
  return formatForWingmanUI(normalized);
}
