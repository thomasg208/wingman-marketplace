import React from 'react';
import type { Connection } from '../types/social';

interface SocialProfileNodeProps {
  connection: Connection;
  onClick?: (connection: Connection) => void;
}

const SocialProfileNode: React.FC<SocialProfileNodeProps> = ({ connection, onClick }) => {
  return (
    <div className="social-profile-card shimmer-active" onClick={() => onClick?.(connection)}>
      <div className="profile-top">
        <div className="profile-avatar-container">
          <img src={connection.avatar} alt={connection.name} className="profile-avatar" />
          {connection.isOnline && <div className="online-indicator pulse"></div>}
        </div>
        <div className="profile-compatibility-mini">
           {connection.compatibilityScore}%
        </div>
      </div>
      
      <div className="profile-info-compact">
        <h3 className="profile-name-small">{connection.name}</h3>
        <p className="profile-status-small">
          {connection.relationshipType === 'inner_circle' && '💎 Bestie'}
          {connection.relationshipType === 'business' && '🤝 Biz'}
          {connection.relationshipType === 'network' && '🌐 Net'}
        </p>
      </div>
    </div>
  );
};

export default SocialProfileNode;
