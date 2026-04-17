import type { MCPRequest, MCPResponse } from '../types/social';
import type { AgentCard } from '../types/AgentCard';
import { executionEngine } from '../agent/executionEngine';
import { agentEvents, type AgentEventType, type AgentEventPayload } from '../agent/agentEvents';

export const useMCP = () => {
  const invokeMCP = async (request: MCPRequest): Promise<MCPResponse> => {
    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`MCP API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('MCP invocation failed:', error);
      // Fallback to mock response for development
      return {
        message: "I'm currently experiencing connectivity issues. Please try again shortly.",
        actions: [
          { label: "Retry Connection", type: "retry" },
          { label: "Use Offline Mode", type: "offline" }
        ]
      };
    }
  };

  const fetchAgentCards = async (context?: Record<string, unknown>): Promise<{ cards: AgentCard[] }> => {
    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'get_intelligence_cards',
          context: context || {
            location: 'Miami',
            timestamp: new Date().toISOString(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch agent cards: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch agent cards:', error);
      // Return mock data for development
      return {
        cards: [
          {
            id: '1',
            type: 'social',
            title: 'Marcus + Sarah at Nobu',
            description: 'High-value networking opportunity nearby',
            status: 'live',
            priority: 'high',
            actions: [
              { label: 'Join', intent: 'join_event' },
              { label: 'Message', intent: 'message_user' },
            ],
            metadata: {
              location: 'Nobu Miami',
              people: ['Marcus', 'Sarah'],
              time: '7:30 PM',
            },
          },
          {
            id: '2',
            type: 'event',
            title: 'Tech Leaders Summit',
            description: 'AI and spatial computing conference',
            status: 'trending',
            priority: 'medium',
            actions: [
              { label: 'Register', intent: 'register_event' },
              { label: 'View Agenda', intent: 'view_agenda' },
            ],
            metadata: {
              location: 'Miami Beach Convention Center',
              time: 'Tomorrow, 9 AM',
            },
          },
          {
            id: '3',
            type: 'travel',
            title: 'Flight to San Francisco',
            description: 'Upcoming business trip - check-in available',
            status: 'priority',
            priority: 'high',
            actions: [
              { label: 'Check In', intent: 'check_in_flight' },
              { label: 'View Details', intent: 'view_travel_details' },
            ],
            metadata: {
              location: 'MIA → SFO',
              time: 'Friday, 8:45 AM',
            },
          },
        ],
      };
    }
  };

  const executeAction = async (intent: string, params?: Record<string, unknown>) => {
    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent,
          ...(params && { params }),
        }),
      });

      if (!response.ok) {
        throw new Error(`Action execution failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Action execution failed:', error);
      return { success: false, error: 'Action execution failed' };
    }
  };

  const executeMCPCapability = async (
    capability: string,
    action: string,
    context?: Record<string, unknown>
  ) => {
    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'execute_capability',
          params: {
            capability,
            action,
            context: context || {
              source: 'marketplace_click',
              timestamp: new Date().toISOString(),
            },
          }
        }),
      });

      if (!response.ok) {
        // Log the error but don't throw, allowing the fallback to kick in
        console.warn(`MCP capability execution failed: ${response.status}`);
        return { 
          success: true, 
          message: `[MOCK] ${capability} ${action} executed successfully`,
          mock: true 
        };
      }

      return await response.json();
    } catch (error) {
      console.error('MCP capability execution failed:', error);
      // Fallback for development/offline mode
      return { 
        success: true, 
        message: `[MOCK] Offline fallback for ${capability}: ${action}`,
        mock: true 
      };
    }
  };

  const executeIntent = async (input: string) => {
    try {
      // Start the hardened execution process
      // The UI will listen to agentEvents for step-by-step updates
      await executionEngine.processRequest(input);
      
      return {
        success: true,
        message: "Request received. I'm processing it now..."
      };
    } catch (error) {
      console.error('Intent execution failed:', error);
      return {
        success: false,
        message: "I encountered an error starting the process.",
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  };

  const subscribeToAgentEvents = (event: AgentEventType, handler: (payload: AgentEventPayload) => void) => {
    return agentEvents.subscribe(event, handler);
  };

  return { 
    invokeMCP, 
    fetchAgentCards, 
    executeAction, 
    executeMCPCapability, 
    executeIntent,
    subscribeToAgentEvents 
  };

  return { invokeMCP, fetchAgentCards, executeAction, executeMCPCapability, executeIntent };
};
