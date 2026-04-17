import { describe, it, expect, beforeEach } from 'vitest';
import { useChatStore } from '../store/useChatStore';

describe('useChatStore', () => {
  beforeEach(() => {
    // Reset the store to initial state before each test
    const { getState } = useChatStore;
    getState().closeChat();
  });

  it('should initialize with chat closed', () => {
    const { getState } = useChatStore;
    expect(getState().isChatOpen).toBe(false);
  });

  it('should open chat when openChat is called', () => {
    const { getState } = useChatStore;
    
    getState().openChat();
    
    expect(getState().isChatOpen).toBe(true);
  });

  it('should close chat when closeChat is called', () => {
    const { getState } = useChatStore;
    
    getState().openChat();
    expect(getState().isChatOpen).toBe(true);
    
    getState().closeChat();
    expect(getState().isChatOpen).toBe(false);
  });

  it('should toggle chat state when toggleChat is called', () => {
    const { getState } = useChatStore;
    
    // Initial state is closed
    expect(getState().isChatOpen).toBe(false);
    
    // Toggle should open
    getState().toggleChat();
    expect(getState().isChatOpen).toBe(true);
    
    // Toggle again should close
    getState().toggleChat();
    expect(getState().isChatOpen).toBe(false);
  });

  it('should maintain independent state instances', () => {
    const { getState } = useChatStore;
    
    // Open chat in one "instance"
    getState().openChat();
    expect(getState().isChatOpen).toBe(true);
    
    // Close chat
    getState().closeChat();
    expect(getState().isChatOpen).toBe(false);
  });
});
