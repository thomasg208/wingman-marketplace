import type { MCPResponse } from '../../src/types/social';

export interface MCPGatewayRequest {
  intent: string;
  context?: Record<string, unknown>;
}

export interface MCPGatewayResponse {
  type: string;
  results: unknown[];
  message: string;
  metadata?: {
    toolUsed?: string;
    provider?: string;
    executionTime?: number;
  };
}

// Configuration - in a real app, this would come from environment variables
const MCP_GATEWAY_CONFIG = {
  url: 'http://localhost:3001/api',
  apiKey: 'test_api_key_123'
};

/**
 * Calls the MCP Gateway with the given intent and context
 * @param intent The user's intent (e.g., "find coffee", "book ride")
 * @param context Additional context for the request
 * @returns Normalized response from the MCP Gateway
 */
export async function callMCPGateway(intent: string, context?: Record<string, unknown>): Promise<MCPGatewayResponse> {
  const { url: gatewayUrl, apiKey } = MCP_GATEWAY_CONFIG;

  try {
    const response = await fetch(gatewayUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        intent,
        context
      })
    });

    if (!response.ok) {
      throw new Error(`MCP Gateway error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json() as Partial<MCPGatewayResponse>;
    
    // Ensure the response has the expected structure
    return {
      type: data.type || 'generic',
      results: data.results || [],
      message: data.message || `Executed intent: ${intent}`,
      metadata: data.metadata || {}
    };
  } catch (error) {
    console.error('MCP Gateway call failed:', error);
    
    // Return a fallback response
    return {
      type: 'fallback',
      results: [],
      message: 'Service temporarily unavailable. Please try again shortly.',
      metadata: {
        toolUsed: 'fallback',
        provider: 'local',
        executionTime: 0
      }
    };
  }
}

/**
 * Converts MCP Gateway response to Wingman's MCPResponse format
 * @param gatewayResponse Response from the MCP Gateway
 * @returns Formatted response for the frontend
 */
export function convertToWingmanResponse(gatewayResponse: MCPGatewayResponse): MCPResponse {
  const { type, results, message } = gatewayResponse;
  
  // Convert results to actions based on response type
  const actions = results.map((result: unknown, index: number) => {
    const typedResult = result as Record<string, unknown>;
    
    if (type === 'coffee_results') {
      return {
        label: `Order from ${typedResult.name || 'Coffee Shop'}`,
        type: 'order_coffee',
        payload: { 
          shopId: typedResult.id || `shop-${index}`,
          shopName: typedResult.name || 'Unknown Shop',
          ...typedResult
        }
      };
    } else if (type === 'ride_results') {
      return {
        label: `Book ${typedResult.serviceType || 'Ride'}`,
        type: 'book_ride',
        payload: {
          service: typedResult.serviceType || 'standard',
          ...typedResult
        }
      };
    } else if (type === 'food_results') {
      return {
        label: `Order from ${typedResult.name || 'Restaurant'}`,
        type: 'order_food',
        payload: {
          restaurantId: typedResult.id || `restaurant-${index}`,
          ...typedResult
        }
      };
    }
    
    // Default action for generic responses
    return {
      label: `Action ${index + 1}`,
      type: 'generic_action',
      payload: result
    };
  });

  return {
    message,
    actions: actions.length > 0 ? actions : undefined
  };
}
