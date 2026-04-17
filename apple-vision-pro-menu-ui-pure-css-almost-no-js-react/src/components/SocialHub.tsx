import React, { useState, useEffect, useCallback } from 'react';
import { SOCIAL_CONNECTIONS } from '../data/socialData';
import SocialProfileNode from './SocialProfileNode';
import { useIntelligenceStore } from '../store/useIntelligenceStore';
import { useVisionStore } from '../store/useVisionStore';
import SocialIntelligenceCard from './SocialIntelligenceCard';
import type { AgentCard as AgentCardType } from '../types/AgentCard';

const SocialHub: React.FC = () => {
  const { toggleIntelligence } = useIntelligenceStore();
  const { privacySettings, updatePrivacy } = useVisionStore();
  const [agentCards, setAgentCards] = useState<AgentCardType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCards = useCallback(async () => {
    try {
      const response = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent: 'get_intelligence_cards',
          context: { location: 'Miami' }
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setAgentCards(data.cards || []);
    } catch (error) {
      console.error('Failed to fetch intelligence cards:', error);
      // Use mock data when API fails
      const mockCards: AgentCardType[] = [
        {
          id: 'card-1',
          type: 'event',
          title: 'Tech Leaders Summit',
          description: 'AI and spatial computing conference with industry pioneers',
          status: 'trending',
          priority: 'high',
          actions: [
            { label: 'RSVP', intent: 'rsvp_event' },
            { label: 'Share', intent: 'share_event' }
          ],
          metadata: {
            location: 'Miami Beach Convention Center',
            time: 'Tomorrow, 9:00 AM'
          }
        },
        {
          id: 'card-2',
          type: 'event',
          title: 'Nobu Miami Grand Opening',
          description: 'Exclusive opening night with celebrity chefs',
          status: 'live',
          priority: 'medium',
          actions: [
            { label: 'Book Table', intent: 'book_table' },
            { label: 'View Menu', intent: 'view_menu' }
          ],
          metadata: {
            location: 'Nobu Miami',
            time: 'Tonight, 7:30 PM'
          }
        },
        {
          id: 'card-3',
          type: 'event',
          title: 'Miami Art Basel Preview',
          description: 'Private preview of contemporary art exhibition',
          status: 'priority',
          priority: 'high',
          actions: [
            { label: 'Get Tickets', intent: 'get_tickets' },
            { label: 'Invite Friends', intent: 'invite_friends' }
          ],
          metadata: {
            location: 'Wynwood Arts District',
            time: 'Wednesday, 6:00 PM'
          }
        }
      ];
      setAgentCards(mockCards);
    }
  }, []);

  // Initial load
  useEffect(() => {
    const loadCards = async () => {
      setLoading(true);
      await fetchCards();
      setLoading(false);
    };

    loadCards();
  }, [fetchCards]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchCards();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [fetchCards]);

  return (
    <div className="social-hub-dashboard fade-in">
      <div className="social-hub-header">
        <h1 className="marketplace-title">Social Intelligence</h1>
        <p className="marketplace-subtitle">Predictive networking for Miami Elite</p>
      </div>

      <div className="split-pane">
        {/* 1. MASTER FEED: The Intelligence Cards */}
        <div className="social-main-feed">
          <div className="intelligence-widgets">
            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading intelligence...</p>
              </div>
            ) : agentCards.length > 0 ? (
              <div className="landscape-cards-container">
                {agentCards.map((card, index) => (
                  <SocialIntelligenceCard 
                    key={card.id} 
                    card={card} 
                    connection={SOCIAL_CONNECTIONS[index % SOCIAL_CONNECTIONS.length]}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No intelligence cards available.</p>
              </div>
            )}
          </div>
        </div>

        {/* 2. DETAIL SIDEBAR: Privacy, Presence & Tools Dock */}
        <div className="social-sidebar-dock">
          <div className="dock-section">
            <h2 className="social-section-header">Privacy & Presence</h2>
            <div className="privacy-grid">
              <div 
                className={`privacy-item paper-widget-style clickable ${privacySettings.ghostMode ? 'active' : ''}`}
                onClick={() => updatePrivacy({ ghostMode: !privacySettings.ghostMode })}
              >
                <div className="privacy-icon">🕶️</div>
                <div className="privacy-info">
                  <span className="privacy-label">Ghost Mode</span>
                  <span className={`privacy-status ${privacySettings.ghostMode ? 'status-active' : ''}`}>
                    {privacySettings.ghostMode ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
              </div>

              <div 
                className={`privacy-item paper-widget-style clickable ${privacySettings.incognito ? 'active' : ''}`}
                onClick={() => updatePrivacy({ incognito: !privacySettings.incognito })}
              >
                <div className="privacy-icon">🧿</div>
                <div className="privacy-info">
                  <span className="privacy-label">Incognito</span>
                  <span className={`privacy-status ${privacySettings.incognito ? 'status-active' : ''}`}>
                    {privacySettings.incognito ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
              </div>

              <div className="presence-widget paper-widget-style">
                <span className="presence-label">PRESENCE</span>
                <div className="presence-options">
                  <button 
                    className={`presence-btn ${privacySettings.presence === 'public' ? 'active' : ''}`}
                    onClick={() => updatePrivacy({ presence: 'public' })}
                  >
                    Public
                  </button>
                  <button 
                    className={`presence-btn ${privacySettings.presence === 'circle' ? 'active' : ''}`}
                    onClick={() => updatePrivacy({ presence: 'circle' })}
                  >
                    Circle
                  </button>
                  <button 
                    className={`presence-btn ${privacySettings.presence === 'private' ? 'active' : ''}`}
                    onClick={() => updatePrivacy({ presence: 'private' })}
                  >
                    Private
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* 3. QUICK ACTION BAR: Horizontal Footer Utilities */}
      <div className="social-bottom-bar">
        <div className="quick-contacts-scroller">
          {SOCIAL_CONNECTIONS.map(conn => (
            <SocialProfileNode 
              key={conn.id} 
              connection={conn} 
              onClick={(c) => console.log('Viewing Profile:', c.name)} 
            />
          ))}
        </div>

        <div className="bottom-tool-dock">
          <button className="tool-pill matchmaker-btn" onClick={toggleIntelligence}>
            <i className="bi bi-chat-heart"></i> Matchmaker
          </button>
          <button className="tool-pill presence-tool-btn">
            <i className="bi bi-geo-alt"></i> Presence
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialHub;
