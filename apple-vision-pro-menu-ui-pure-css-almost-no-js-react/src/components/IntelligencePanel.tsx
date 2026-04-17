import React, { useRef, useEffect } from 'react';
import SpatialChat from './SpatialChat';
import { useChatStore } from '../store/useChatStore';

const IntelligencePanel: React.FC = () => {
  const { isChatOpen, closeChat } = useChatStore();
  const panelRef = useRef<HTMLDivElement>(null);

  // Auto-focus input when panel opens
  useEffect(() => {
    if (isChatOpen) {
      // Focus the chat input after a short delay to ensure DOM is ready
      const timer = setTimeout(() => {
        const input = panelRef.current?.querySelector('.chat-input') as HTMLInputElement;
        if (input) {
          input.focus();
          input.select();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isChatOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isChatOpen) {
        closeChat();
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isChatOpen, closeChat]);

  if (!isChatOpen) return null;

  return (
    <div 
      className="floating-chat-panel chat-panel"
      ref={panelRef}
      data-testid="chat-panel"
      style={{
        width: 'min(1100px, calc(100vw - 200px))',
        height: '720px',
      } as React.CSSProperties}
    >
      {/* Lucid Crystal Glass Container */}
      <div className="chat-panel-glass">
        {/* Header */}
        <div className="chat-panel-header">
          <div className="chat-panel-title">
            <i className="bi bi-cpu"></i>
            Wingman Intelligence
          </div>
          <button 
            className="close-panel-btn" 
            onClick={closeChat}
            aria-label="Close chat panel"
            data-testid="chat-close-btn"
          >
            <i className="bi bi-x"></i>
          </button>
        </div>
        
        {/* Body - Chat Messages */}
        <div className="chat-panel-body">
          <SpatialChat />
        </div>
      </div>
    </div>
  );
};

export default IntelligencePanel;
