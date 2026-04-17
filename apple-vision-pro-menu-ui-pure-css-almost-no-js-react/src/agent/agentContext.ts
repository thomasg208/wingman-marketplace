/**
 * AgentContext - Shared state and memory for the Wingman Agent execution loop
 */

export interface AgentStepResult {
  stepId: string;
  intent: string;
  output: any;
  timestamp: string;
}

export class AgentContext {
  private results: Map<string, any> = new Map();
  private history: AgentStepResult[] = [];

  /**
   * Save result from a completed step
   */
  saveResult(stepId: string, intent: string, output: any) {
    this.results.set(stepId, output);
    this.results.set(intent, output); // Also accessible by intent for convenience
    this.history.push({
      stepId,
      intent,
      output,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Retrieve result by stepId or intent
   */
  getResult(key: string): any {
    return this.results.get(key);
  }

  /**
   * Get all results formatted as context for next step
   */
  getFormattedContext(): Record<string, any> {
    const context: Record<string, any> = {};
    this.results.forEach((value, key) => {
      context[key] = value;
    });
    return context;
  }

  /**
   * Clear the context
   */
  clear() {
    this.results.clear();
    this.history = [];
  }

  getHistory(): AgentStepResult[] {
    return [...this.history];
  }
}

// Singleton for easier shared access in the current session
export const globalAgentContext = new AgentContext();
