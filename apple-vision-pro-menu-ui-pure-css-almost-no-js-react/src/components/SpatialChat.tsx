import React, { useState, useRef, useEffect } from 'react';
import { useMCP } from '../hooks/useMCP';
import type { MCPAction } from '../types/social';
import AgentCard from './AgentCard';
import type { AgentCard as CardType } from '../types/AgentCard';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'wingman';
  actions?: MCPAction[];
  card?: CardType;
  timestamp: Date;
}

const SpatialChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { executeIntent, subscribeToAgentEvents } = useMCP();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Subscribe to Agent Events for live updates
  useEffect(() => {
    const unsubStarted = subscribeToAgentEvents('STEP_STARTED', (payload) => {
      setIsTyping(true);
      const step = payload.data;
      setMessages(prev => [...prev, {
        id: `step_${step.id}_${Date.now()}`,
        text: `🔍 [Thinking] Initiating: ${step.intent}...`,
        sender: 'wingman',
        timestamp: new Date()
      }]);
    });

    const unsubCompleted = subscribeToAgentEvents('STEP_COMPLETED', (payload) => {
      const { step, result } = payload.data;
      setMessages(prev => [...prev, {
        id: `res_${step.id}_${Date.now()}`,
        text: `✅ [Task Complete] ${step.intent}`,
        sender: 'wingman',
        card: result.card,
        timestamp: new Date()
      }]);
    });

    const unsubFailed = subscribeToAgentEvents('STEP_FAILED', (payload) => {
      const { step, error } = payload.data;
      setMessages(prev => [...prev, {
        id: `fail_${step.id}_${Date.now()}`,
        text: `⚠️ [Failure] ${step.intent} failed: ${error}. Activating fallback...`,
        sender: 'wingman',
        timestamp: new Date()
      }]);
    });

    const unsubFinished = subscribeToAgentEvents('EXECUTION_COMPLETED', (payload) => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: `final_${Date.now()}`,
        text: `✦ MISSION ACCOMPLISHED ✦ All steps verified and completed.`,
        sender: 'wingman',
        timestamp: new Date()
      }]);
    });

    return () => {
      unsubStarted();
      unsubCompleted();
      unsubFailed();
      unsubFinished();
    };
  }, [subscribeToAgentEvents]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    
    // The ExecutionEngine will emit events that we listen to in the useEffect above
    await executeIntent(inputText);
  };

  const handleAction = (action: MCPAction) => {
    console.log('Action Executed:', action);
    // Logic for service execution or next intent would go here
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text: `Executing: ${action.label}`,
      sender: 'user',
      timestamp: new Date()
    }]);
  };

  return (
    <div className="spatial-chat-container">
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className="message-bubble">
              {msg.sender === 'wingman' && <div className="wingman-tag">✦ Wingman ✦</div>}
              <div className="message-text">{msg.text}</div>
              {msg.card && (
                <div className="message-card-container">
                  <AgentCard card={msg.card} />
                </div>
              )}
              
              {msg.actions && msg.actions.length > 0 && (
                <div className="message-actions">
                  {msg.actions.map((action, i) => (
                    <button 
                      key={i} 
                      className="mcp-action-btn shimmer-active"
                      onClick={() => handleAction(action)}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper wingman">
            <div className="message-bubble typing">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input-wrapper">
        <input
          type="text"
          className="chat-input"
          placeholder="Type your intent..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="chat-send-btn" onClick={handleSend}>
          <i className="bi bi-arrow-up-circle-fill"></i>
        </button>
      </div>
    </div>
  );
};

export default SpatialChat;
