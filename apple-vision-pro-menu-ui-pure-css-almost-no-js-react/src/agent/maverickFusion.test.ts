import { describe, it, expect, vi, beforeEach } from 'vitest';
import { wingmanPlanner } from './wingmanPlanner';
import { agentEvents } from './agentEvents';
import { globalAgentContext } from './agentContext';
import { executionEngine } from './executionEngine';

describe('⚔️ Maverick Fusion — Nervous System Unit Tests', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
    globalAgentContext.clear();
  });

  describe('🧠 1. Wingman Planner (Brain Cell)', () => {
    it('should generate a multi-step plan for complex housing requests', async () => {
      const input = "Find a penthouse in Miami and book dinner at Nobu";
      const plan = await wingmanPlanner.planTask(input);
      
      expect(plan.steps.length).toBeGreaterThanOrEqual(1);
      expect(plan.steps[0].intent).toBe('zillow.search');
      expect(plan.steps[1].intent).toBe('dining.reservation');
    });

    it('should fallback to concierge for unknown tasks', async () => {
      const input = "Launch a satellite";
      const plan = await wingmanPlanner.planTask(input);
      
      expect(plan.steps[0].intent).toBe('concierge.assistant');
    });
  });

  describe('📡 2. Agent Events (Nerve Path)', () => {
    it('should correctly broadcast and receive events', () => {
      const mockHandler = vi.fn();
      agentEvents.subscribe('PLAN_GENERATED', mockHandler);
      
      const payload = { id: 'test', goal: 'test', steps: [] };
      agentEvents.emit('PLAN_GENERATED', payload);
      
      expect(mockHandler).toHaveBeenCalledWith(expect.objectContaining({
        data: payload
      }));
    });
  });

  describe('💾 3. Agent Context (Memory)', () => {
    it('should store and retrieve step results correctly', () => {
      globalAgentContext.saveResult('step_1', 'zillow.search', { address: 'Miami' });
      const history = globalAgentContext.getHistory();
      
      expect(history).toHaveLength(1);
      expect(history[0].intent).toBe('zillow.search');
      expect(history[0].output.address).toBe('Miami');
    });
  });

  describe('🔁 4. Execution Engine (Motor Loop)', () => {
    it('should execute a full plan and emit final success event', async () => {
      const spySuccess = vi.fn();
      agentEvents.subscribe('EXECUTION_COMPLETED', spySuccess);
      
      // We use a simple request to ensure stability in test
      await executionEngine.processRequest("Help me with my day");
      
      expect(spySuccess).toHaveBeenCalled();
    });

    it('should handle tool failures and activate fallback', async () => {
      const spyFailed = vi.fn();
      agentEvents.subscribe('STEP_FAILED', spyFailed);

      // Force a plan that we know might fail or use an invalid intent if we wanted to test validation
      // But here we test the retry/fallback logic in the loop
      const plan = {
        id: 'plan_fail_test',
        goal: 'test failure',
        steps: [{
          id: 'step_fail',
          intent: 'invalid.tool' as any,
          input: {},
          status: 'pending' as any,
          retryCount: 0
        }]
      };

      try {
        await executionEngine.executePlan(plan);
      } catch (e) {
        // Expected to fail tool validation
      }
      
      expect(spyFailed).toHaveBeenCalled();
    });
  });
});
