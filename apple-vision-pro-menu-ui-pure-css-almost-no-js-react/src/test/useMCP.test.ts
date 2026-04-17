import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMCP } from '../hooks/useMCP';
import type { MCPRequest, MCPResponse } from '../types/social';

// Create a proper Response mock
const createMockResponse = (data: MCPResponse, ok: boolean = true, status: number = 200): Response => {
  return {
    ok,
    status,
    json: () => Promise.resolve(data),
    headers: new Headers(),
    redirected: false,
    statusText: ok ? 'OK' : 'Error',
    type: 'default',
    url: '',
    clone: function() { return this; },
    body: null,
    bodyUsed: false,
    arrayBuffer: function() { return Promise.resolve(new ArrayBuffer(0)); },
    blob: function() { return Promise.resolve(new Blob()); },
    formData: function() { return Promise.resolve(new FormData()); },
    text: function() { return Promise.resolve(JSON.stringify(data)); },
  } as Response;
};

describe('useMCP', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  it('should call /api/mcp with correct payload', async () => {
    // Mock fetch
    const mockFetch = vi.fn(() =>
      Promise.resolve(createMockResponse({ 
        message: 'Test response',
        actions: []
      }))
    );

    // Use window.fetch in browser environment
    window.fetch = mockFetch;

    const { result } = renderHook(() => useMCP());
    const request: MCPRequest = { intent: 'find coffee' };

    await result.current.invokeMCP(request);

    expect(mockFetch).toHaveBeenCalledWith('/api/mcp', expect.objectContaining({
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request)
    }));
  });

  it('should return response from API', async () => {
    const mockResponse = {
      message: 'I found 3 coffee shops near you.',
      actions: [
        { label: 'Order from Panther Coffee', type: 'order_coffee', payload: { shopId: '1', shopName: 'Panther Coffee' } }
      ]
    };

    vi.spyOn(window, 'fetch').mockResolvedValue(createMockResponse(mockResponse));

    const { result } = renderHook(() => useMCP());
    const request: MCPRequest = { intent: 'coffee' };

    const response = await result.current.invokeMCP(request);

    expect(response).toEqual(mockResponse);
  });

  it('should handle API errors gracefully', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValue(createMockResponse(
      { 
        message: 'Internal server error',
        actions: []
      },
      false,
      500
    ));

    const { result } = renderHook(() => useMCP());
    const request: MCPRequest = { intent: 'coffee' };

    const response = await result.current.invokeMCP(request);

    // Should return fallback response
    expect(response.message).toContain('connectivity issues');
    expect(response.actions).toBeDefined();
  });

  it('should handle network errors gracefully', async () => {
    vi.spyOn(window, 'fetch').mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useMCP());
    const request: MCPRequest = { intent: 'coffee' };

    const response = await result.current.invokeMCP(request);

    // Should return fallback response
    expect(response.message).toContain('connectivity issues');
    expect(response.actions).toBeDefined();
  });
});
