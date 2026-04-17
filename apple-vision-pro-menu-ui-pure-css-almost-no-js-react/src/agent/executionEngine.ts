/**
 * WingmanExecutionEngine - The Hardened Nervous System
 * Manages the multi-step execution loop with retries, fallbacks, and event emission.
 */

import { agentEvents } from './agentEvents';
import { globalAgentContext } from './agentContext';
import { type WingmanPlan, type PlanStep, wingmanPlanner } from './wingmanPlanner';
import { getCapabilityDefinition } from '../mcp/capabilityRegistry';

export interface StepUpdate {
  stepId: string;
  status: 'running' | 'done' | 'failed' | 'retrying';
  payload?: any;
  error?: string;
}

export class WingmanExecutionEngine {
  private maxRetries = 2;

  /**
   * Main entry point: Process user request from start to finish
   */
  async processRequest(input: string) {
    try {
      // 1. Plan the task
      const plan = await wingmanPlanner.planTask(input);
      
      // 2. Execute the plan
      await this.executePlan(plan);
      
      agentEvents.emit('EXECUTION_COMPLETED', { goal: input, status: 'success' });
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      agentEvents.emit('EXECUTION_FAILED', { input }, errorMsg);
    }
  }

  /**
   * Executes a multi-step plan
   */
  async executePlan(plan: WingmanPlan) {
    console.log(`[ExecutionEngine] Executing plan: ${plan.id}`);
    
    for (const step of plan.steps) {
      await this.executeStepWithRetry(step);
    }
  }

  /**
   * Executes a single step with robust failure handling
   */
  private async executeStepWithRetry(step: PlanStep) {
    step.status = 'running';
    agentEvents.emit('STEP_STARTED', step);

    while (step.retryCount <= this.maxRetries) {
      try {
        // 1. Tool Validation
        this.validateTool(step.intent);

        // 2. Execution
        const result = await this.runTool(step.intent, step.input);
        
        // 3. Success handling
        step.status = 'done';
        globalAgentContext.saveResult(step.id, step.intent, result);
        agentEvents.emit('STEP_COMPLETED', { step, result });
        return;

      } catch (error) {
        step.retryCount++;
        const isLastRetry = step.retryCount > this.maxRetries;
        const errorMsg = error instanceof Error ? error.message : 'Unknown tool error';

        if (!isLastRetry) {
          console.warn(`[ExecutionEngine] Step ${step.id} failed. Retrying (${step.retryCount}/${this.maxRetries})...`);
          agentEvents.emit('STEP_RETRY', { step, error: errorMsg });
          // Optional: Add jittered backoff here
          await new Promise(resolve => setTimeout(resolve, 1000));
        } else {
          // 4. Fallback Logic
          console.error(`[ExecutionEngine] Step ${step.id} failed after ${step.retryCount} retries. Falling back...`);
          step.status = 'failed';
          agentEvents.emit('STEP_FAILED', { step, error: errorMsg });
          await this.handleFallback(step);
          return;
        }
      }
    }
  }

  /**
   * Validates if the tool/intent is available in the registry
   */
  private validateTool(intent: string) {
    // In real system, check against mcp/capabilityRegistry
    const definition = getCapabilityDefinition(intent);
    
    if (!definition && !intent.startsWith('concierge')) {
      throw new Error(`Tool for intent "${intent}" NOT FOUND in registry.`);
    }
  }

  /**
   * Mock tool execution (In production, this would call /api/mcp)
   */
  private async runTool(intent: string, input: Record<string, any>): Promise<any> {
    console.log(`[ExecutionEngine] Running tool: ${intent}`, input);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate random failure for Zillow (Test 5)
    if (intent === 'zillow.search' && Math.random() < 0.3) {
      throw new Error("Zillow API connection timed out (Simulated Failure)");
    }

    // Mock response mapping to AgentCards
    switch (intent) {
      case 'zillow.search':
        return { 
          card: {
            id: `card_${Date.now()}`,
            type: 'property',
            title: '456 Brickell Ave Penthouse',
            description: 'Stunning 4,500 sqft penthouse with ocean views and private sky-deck.',
            status: 'available',
            priority: 'high',
            metadata: {
              location: 'Brickell, Miami',
              price: '$2,500,000',
              beds: 4,
              baths: 4.5
            },
            actions: [
              { label: 'View Virtual Tour', intent: 'view_tour' },
              { label: 'Schedule Showing', intent: 'schedule_showing' }
            ]
          }
        };
      case 'dining.reservation':
        return { 
          card: {
            id: `card_${Date.now()}`,
            type: 'social',
            title: 'Nobu Miami Reservation',
            description: 'Exclusive reservation secured for target networking window.',
            status: 'confirmed',
            priority: 'medium',
            metadata: {
              location: 'Nobu Miami',
              time: input.time || '8:00 PM',
              confirmation: 'NOBU-MIAMI-99'
            },
            actions: [
              { label: 'Add to Calendar', intent: 'add_calendar' },
              { label: 'Invite Contacts', intent: 'invite_social' }
            ]
          }
        };
      case 'concierge.assistant':
        return { result: 'I have prepared your itinerary.' };
      default:
        return { status: 'success', data: {} };
    }
  }

  /**
   * Fallback strategy when a step fails completely
   */
  private async handleFallback(step: PlanStep) {
    console.log(`[ExecutionEngine] Activating fallback for: ${step.intent}`);
    // Simple fallback: Use concierge to explain the limitation
    const fallbackResult = { 
      message: `I encountered an issue with ${step.intent}, but I can still help you with other parts of your plan.`,
      isFallback: true 
    };
    globalAgentContext.saveResult(step.id, step.intent, fallbackResult);
  }
}

export const executionEngine = new WingmanExecutionEngine();
