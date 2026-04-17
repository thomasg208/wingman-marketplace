import type { AgentCard as CardType } from '../types/AgentCard';
import { useMCP } from '../hooks/useMCP';

interface AgentCardProps {
  card: CardType;
}

const AgentCard = ({ card }: AgentCardProps) => {
  const { executeAction } = useMCP();

  const handleAction = async (intent: string) => {
    console.log('Executing action:', intent);
    const result = await executeAction(intent);
    console.log('Action result:', result);
    // In a real implementation, you might want to show a toast or update UI
  };

  return (
    <div className={`lucid-card ${card.priority} ${card.status}`}>
      <div className="card-header">
        <span className={`status ${card.status}`}>
          {card.status.toUpperCase()}
        </span>
        {card.metadata?.location && (
          <span className="location-tag">
            📍 {card.metadata.location}
          </span>
        )}
      </div>

      <h3 className="card-title">{card.title}</h3>
      <p className="card-description">{card.description}</p>

      {card.metadata && (
        <div className="card-metadata">
          {card.metadata.people && (
            <div className="metadata-item">
              <span className="metadata-label">People:</span>
              <span className="metadata-value">
                {card.metadata.people.join(', ')}
              </span>
            </div>
          )}
          {card.metadata.time && (
            <div className="metadata-item">
              <span className="metadata-label">Time:</span>
              <span className="metadata-value">{card.metadata.time}</span>
            </div>
          )}
        </div>
      )}

      <div className="card-actions">
        {card.actions.map((action) => (
          <button
            key={action.intent}
            className="action-btn"
            onClick={() => handleAction(action.intent)}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgentCard;
