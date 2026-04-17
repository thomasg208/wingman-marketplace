import { describe, it, expect, vi, beforeEach } from 'vitest';
import { callMCPGateway, convertToWingmanResponse } from '../../server/services/mcpGatewayClient';
import { normalizeResponse, formatForWingmanUI, processResponse } from '../../server/services/responseFormatter';

describe('MCP Gateway Integration', () => {
  let mockFetch: any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockFetch = vi.fn();
    vi.stubGlobal('fetch', mockFetch);
  });

  describe('callMCPGateway', () => {
    it('should call MCP Gateway with correct parameters', async () => {
      const mockResponse = {
        type: 'coffee_results',
        results: [{ id: '1', name: 'Test Coffee' }],
        message: 'Found coffee shops'
      };

      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      });

      await callMCPGateway('coffee_search', { location: 'Miami' });

      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3001/api',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer test_api_key_123'
          }),
          body: JSON.stringify({
            intent: 'coffee_search',
            context: { location: 'Miami' }
          })
        })
      );
    });

    it('should handle gateway errors gracefully', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error'
      });

      const result = await callMCPGateway('coffee_search');

      expect(result.type).toBe('fallback');
      expect(result.message).toContain('Service temporarily unavailable');
    });

    it('should handle network failures gracefully', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'));

      const result = await callMCPGateway('coffee_search');

      expect(result.type).toBe('fallback');
      expect(result.message).toContain('Service temporarily unavailable');
    });
  });

  describe('convertToWingmanResponse', () => {
    it('should convert coffee results to UI actions', () => {
      const gatewayResponse = {
        type: 'coffee_results',
        results: [
          { id: '1', name: 'Panther Coffee', rating: 4.7 }
        ],
        message: 'Found coffee shops'
      };

      const result = convertToWingmanResponse(gatewayResponse);

      expect(result.message).toBe('Found coffee shops');
      expect(result.actions).toHaveLength(1);
      expect(result.actions![0].label).toBe('Order from Panther Coffee');
      expect(result.actions![0].type).toBe('order_coffee');
    });

    it('should handle empty results', () => {
      const gatewayResponse = {
        type: 'coffee_results',
        results: [],
        message: 'No results found'
      };

      const result = convertToWingmanResponse(gatewayResponse);

      expect(result.message).toBe('No results found');
      expect(result.actions).toBeUndefined();
    });
  });

  describe('responseFormatter', () => {
    it('should normalize standard gateway response', () => {
      const raw = {
        type: 'coffee_results',
        results: [{ id: '1', name: 'Test' }],
        message: 'Test message',
        metadata: { toolUsed: 'coffee_search' }
      };

      const normalized = normalizeResponse(raw);

      expect(normalized.type).toBe('coffee_results');
      expect(normalized.results).toHaveLength(1);
      expect(normalized.message).toBe('Test message');
      expect(normalized.metadata?.toolUsed).toBe('coffee_search');
    });

    it('should normalize array response', () => {
      const raw = [{ id: '1', name: 'Test' }, { id: '2', name: 'Test2' }];

      const normalized = normalizeResponse(raw);

      expect(normalized.type).toBe('generic_results');
      expect(normalized.results).toHaveLength(2);
      expect(normalized.message).toBe('Found 2 result(s)');
    });

    it('should format for Wingman UI', () => {
      const gatewayResponse = {
        type: 'ride_results',
        results: [
          { id: '1', serviceType: 'luxury_sedan', price: 50 }
        ],
        message: 'Found rides'
      };

      const formatted = formatForWingmanUI(gatewayResponse);

      expect(formatted.message).toBe('Found rides');
      expect(formatted.actions).toHaveLength(1);
      expect(formatted.actions![0].label).toBe('Book luxury_sedan');
      expect(formatted.actions![0].type).toBe('book_ride');
    });

    it('should process response through full pipeline', () => {
      const raw = {
        type: 'food_results',
        results: [{ id: '1', name: 'Test Restaurant' }],
        message: 'Found restaurants'
      };

      const processed = processResponse(raw);

      expect(processed.message).toBe('Found restaurants');
      expect(processed.actions).toHaveLength(1);
      expect(processed.actions![0].label).toBe('Order from Test Restaurant');
      expect(processed.actions![0].type).toBe('order_food');
    });
  });
});
