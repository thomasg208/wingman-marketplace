import React from 'react';
import { SOCIAL_CONNECTIONS } from '../data/socialData';
import type { AgentCard } from '../types/AgentCard';

interface SocialIntelligenceCardProps {
  card: AgentCard;
  connection?: typeof SOCIAL_CONNECTIONS[0];
}

const SocialIntelligenceCard: React.FC<SocialIntelligenceCardProps> = ({ card, connection }) => {
  // Fallback to a default connection if none provided for mockup purposes
  const conn = connection || SOCIAL_CONNECTIONS[0];

  return (
    <div className="social-card-landscape glass-window-style" data-testid="social-intelligence-card">
      {/* LEFT: THE CONNECTION */}
      <div className="card-connection-side">
        <div className="profile-avatar-large">
          <img src={conn.avatar} alt={conn.name} />
          <div className="compatibility-badge-glowing">
            {conn.compatibilityScore}%
          </div>
        </div>
        <div className="profile-details-hero">
          <h2 className="profile-name-hero">{conn.name}</h2>
          <span className="profile-type-badge">{conn.relationshipType?.replace('_', ' ')}</span>
        </div>
      </div>

      {/* RIGHT: THE INTELLIGENCE */}
      <div className="card-intelligence-side">
        <div className="intelligence-header">
          <span className={`status-badge ${card.status}`}>
            {card.status?.toUpperCase()}
          </span>
          <span className="location-tag">
            <i className="bi bi-geo-alt"></i> {card.metadata?.location}
          </span>
        </div>
        
        <div className="intelligence-content">
          <h3 className="event-title-hero">{card.title}</h3>
          <p className="event-description-hero">{card.description}</p>
          <div className="event-time-hero">
            <i className="bi bi-clock"></i> {card.metadata?.time}
          </div>
        </div>

        <div className="intelligence-actions">
          {card.actions?.map((action, idx) => (
            <button key={idx} className={`action-btn ${idx === 0 ? 'primary' : 'secondary'}`}>
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialIntelligenceCard;
