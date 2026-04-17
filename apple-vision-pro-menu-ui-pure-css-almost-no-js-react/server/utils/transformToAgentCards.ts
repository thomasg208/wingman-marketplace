import type { AgentCard } from '../../src/types/AgentCard';
import type { ExternalEvent } from '../services/external/eventsService';

interface PriorityScore {
  locationProximity: number; // 0-1
  userInterest: number; // 0-1
  urgency: number; // 0-1
}

const calculatePriorityScore = (event: ExternalEvent): PriorityScore => {
  // Mock priority calculation
  // In production, this would use real user preferences, location data, and time analysis
  return {
    locationProximity: Math.random() * 0.8 + 0.2, // 0.2-1.0
    userInterest: Math.random() * 0.7 + 0.3, // 0.3-1.0
    urgency: event.price === 0 ? 0.9 : 0.5 // Free events are more urgent
  };
};

const determinePriority = (score: PriorityScore): 'high' | 'medium' | 'low' => {
  const total = score.locationProximity + score.userInterest + score.urgency;
  const average = total / 3;
  
  if (average > 0.7) return 'high';
  if (average > 0.4) return 'medium';
  return 'low';
};

const determineStatus = (event: ExternalEvent): 'live' | 'trending' | 'priority' => {
  // Mock status determination
  const attendees = event.attendees;
  if (attendees > 1000) return 'trending';
  if (event.price === 0) return 'priority';
  return 'live';
};

export const transformEventsToAgentCards = (events: ExternalEvent[]): AgentCard[] => {
  return events.map(event => {
    const priorityScore = calculatePriorityScore(event);
    const priority = determinePriority(priorityScore);
    const status = determineStatus(event);
    
    // Format time for display
    const eventDate = new Date(event.startTime);
    const timeString = eventDate.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    const dateString = eventDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });

    return {
      id: event.id,
      type: 'event' as const,
      title: event.name,
      description: event.description,
      status,
      priority,
      actions: [
        { label: 'View Details', intent: `view_event_${event.id}` },
        { label: 'RSVP', intent: `rsvp_event_${event.id}` },
        ...(event.price && event.price > 0 ? [{ label: 'Buy Ticket', intent: `buy_ticket_${event.id}` }] : [])
      ],
      metadata: {
        location: event.location,
        time: `${dateString}, ${timeString}`,
        people: [`${event.attendees}+ attending`]
      }
    };
  });
};

// Main transformation function (can be extended for other data sources)
export const transformToAgentCards = (events: ExternalEvent[]): { cards: AgentCard[] } => {
  const agentCards = transformEventsToAgentCards(events);
  
  // Sort by priority (high first)
  const sortedCards = agentCards.sort((a, b) => {
    const priorityOrder: Record<'high' | 'medium' | 'low', number> = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  return { cards: sortedCards };
};
