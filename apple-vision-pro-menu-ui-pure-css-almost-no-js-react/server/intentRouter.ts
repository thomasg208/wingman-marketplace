import type { MCPRequest, MCPResponse } from '../src/types/social';
import { callMCPGateway, convertToWingmanResponse } from './services/mcpGatewayClient';
import { fetchEvents } from './services/external/eventsService';
import { transformToAgentCards } from './utils/transformToAgentCards';

export async function routeIntent(request: MCPRequest): Promise<MCPResponse> {
  const intent = request.intent.toLowerCase();
  const context = request.context || {};

  // Special handling for intelligence cards - fetch real data from external APIs
  if (intent === 'get_intelligence_cards') {
    try {
      const location = (context.location as string) || 'Miami';
      const events = await fetchEvents(location);
      const { cards } = transformToAgentCards(events);
      
      return {
        message: `Found ${cards.length} intelligence cards for ${location}`,
        cards,
        actions: [
          { label: 'Refresh', type: 'refresh' },
          { label: 'View All', type: 'view_all' }
        ]
      };
    } catch (error) {
      console.error('Failed to fetch intelligence cards:', error);
      return {
        message: 'Unable to fetch intelligence cards at this time',
        cards: [],
        actions: [
          { label: 'Retry', type: 'retry' },
          { label: 'Use Offline Mode', type: 'offline' }
        ]
      };
    }
  }

  // Special handling for coffee intent (can be overridden by gateway)
  if (intent.includes('coffee') || intent.includes('cafe') || intent.includes('espresso')) {
    // Use coffee_search intent for the gateway
    const gatewayResponse = await callMCPGateway('coffee_search', {
      ...context,
      location: context.location || 'Miami'
    });
    
    return convertToWingmanResponse(gatewayResponse);
  }

  // For all other intents, delegate directly to the MCP Gateway
  const gatewayResponse = await callMCPGateway(intent, context);
  
  return convertToWingmanResponse(gatewayResponse);
}
