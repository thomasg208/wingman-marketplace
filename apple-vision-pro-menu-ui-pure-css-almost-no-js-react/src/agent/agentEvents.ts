/**
 * AgentEvents - Central Event Bus for Wingman Agent
 * Decouples execution logic from UI and provides observability
 */

export type AgentEventType = 
  | 'PLAN_GENERATED'
  | 'PLAN_VALIDATED'
  | 'STEP_STARTED'
  | 'STEP_COMPLETED'
  | 'STEP_FAILED'
  | 'STEP_RETRY'
  | 'EXECUTION_COMPLETED'
  | 'EXECUTION_FAILED';

export interface AgentEventPayload {
  timestamp: string;
  agentId: string;
  data: any;
  error?: string;
}

type Handler = (payload: AgentEventPayload) => void;

class AgentEvents {
  private handlers: Map<AgentEventType, Handler[]> = new Map();

  /**
   * Subscribe to an agent event
   */
  subscribe(event: AgentEventType, handler: Handler): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event)?.push(handler);

    // Return unsubscribe function
    return () => {
      const list = this.handlers.get(event);
      if (list) {
        this.handlers.set(event, list.filter(h => h !== handler));
      }
    };
  }

  /**
   * Emit an agent event
   */
  emit(event: AgentEventType, data: any, error?: string) {
    const payload: AgentEventPayload = {
      timestamp: new Date().toISOString(),
      agentId: 'wingman-01',
      data,
      error
    };

    console.log(`[AgentEvents] ${event}:`, payload);
    this.handlers.get(event)?.forEach(handler => handler(payload));
  }
}

// Singleton instance
export const agentEvents = new AgentEvents();
