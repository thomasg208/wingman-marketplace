// Mock external events API service
// In production, replace with real RapidAPI calls

export interface ExternalEvent {
  id: string;
  name: string;
  description: string;
  location: string;
  startTime: string;
  endTime: string;
  category: string;
  attendees: number;
  price?: number;
}

export const fetchEvents = async (location = 'Miami'): Promise<ExternalEvent[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Mock data - in production, replace with real API call
  const mockEvents: ExternalEvent[] = [
    {
      id: 'event-1',
      name: 'Tech Leaders Summit',
      description: 'AI and spatial computing conference with industry pioneers',
      location: 'Miami Beach Convention Center',
      startTime: '2026-04-15T09:00:00',
      endTime: '2026-04-15T18:00:00',
      category: 'Technology',
      attendees: 1200,
      price: 299
    },
    {
      id: 'event-2',
      name: 'Nobu Miami Grand Opening',
      description: 'Exclusive opening night with celebrity chefs',
      location: 'Nobu Miami',
      startTime: '2026-04-14T19:30:00',
      endTime: '2026-04-15T02:00:00',
      category: 'Dining',
      attendees: 250,
      price: 150
    },
    {
      id: 'event-3',
      name: 'Miami Art Basel Preview',
      description: 'Private preview of contemporary art exhibition',
      location: 'Wynwood Arts District',
      startTime: '2026-04-16T18:00:00',
      endTime: '2026-04-16T22:00:00',
      category: 'Art',
      attendees: 500,
      price: 75
    },
    {
      id: 'event-4',
      name: 'Sunset Yoga at South Pointe',
      description: 'Guided yoga session with ocean views',
      location: 'South Pointe Park',
      startTime: '2026-04-14T17:30:00',
      endTime: '2026-04-14T19:00:00',
      category: 'Wellness',
      attendees: 80,
      price: 20
    },
    {
      id: 'event-5',
      name: 'Startup Pitch Night',
      description: 'Early-stage startups pitch to Miami investors',
      location: 'The LAB Miami',
      startTime: '2026-04-17T19:00:00',
      endTime: '2026-04-17T22:00:00',
      category: 'Business',
      attendees: 300,
      price: 0
    }
  ];

  // Filter by location (simulated)
  const filteredEvents = mockEvents.filter(event => 
    event.location.toLowerCase().includes(location.toLowerCase())
  );

  return filteredEvents;
};
