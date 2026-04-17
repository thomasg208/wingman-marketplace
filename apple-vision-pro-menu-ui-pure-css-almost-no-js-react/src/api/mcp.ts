import type { MCPRequest, MCPResponse } from '../types/social';
import { routeIntent } from '../../server/intentRouter';

/**
 * Handles MCP requests by routing them through the MCP Gateway ecosystem
 * @param request The MCP request from the frontend
 * @returns Formatted response for the UI
 */
export async function handleMCPRequest(request: MCPRequest): Promise<MCPResponse> {
  try {
    // Route the intent through the MCP Gateway ecosystem
    const response = await routeIntent(request);
    
    return response;
  } catch (error) {
    console.error('MCP request handling failed:', error);
    
    // Fallback response if everything fails
    return {
      message: "I'm experiencing technical difficulties. Please try again in a moment.",
      actions: [
        { label: "Retry", type: "retry" },
        { label: "Contact Support", type: "support" }
      ]
    };
  }
}
