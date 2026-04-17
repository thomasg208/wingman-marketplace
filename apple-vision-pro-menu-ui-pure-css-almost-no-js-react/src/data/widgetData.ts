

export type Widget = {
  id: string;
  title: string;
  content: string;
  icon: string;
  size: 'small' | 'medium' | 'large';
  type: 'info' | 'stat' | 'graph';
  value?: string;
  unit?: string;
};

export const WIDGETS: Widget[] = [
  {
    id: 'ai-status',
    title: 'Wingman AI',
    content: 'Active • Optimizing Miami Itinerary',
    icon: 'bi-robot',
    size: 'medium',
    type: 'info',
    value: 'Optimal',
    unit: 'Status'
  },
  {
    id: 'weather',
    title: 'Miami Weather',
    content: 'Sunny with light breeze',
    icon: 'bi-sun-fill',
    size: 'small',
    type: 'stat',
    value: '82',
    unit: '°F'
  },
  {
    id: 'crypto-pulse',
    title: 'Market Pulse',
    content: 'BTC is trending up in Miami tech hubs',
    icon: 'bi-graph-up-arrow',
    size: 'medium',
    type: 'graph',
    value: '+4.2',
    unit: '%'
  },
  {
    id: 'fleet-status',
    title: 'Luxury Fleet',
    content: '4/5 cars available locally',
    icon: 'bi-car-front-fill',
    size: 'small',
    type: 'stat',
    value: '80',
    unit: '%'
  },
  {
    id: 'upcoming-events',
    title: 'Elite Events',
    content: 'Art Basel VIP Reception in 2h',
    icon: 'bi-calendar-event',
    size: 'large',
    type: 'info',
    value: '2',
    unit: 'Upcoming'
  },
  {
    id: 'flight-tracker',
    title: 'Private Flight',
    content: 'PJ-342 from NYC arriving soon',
    icon: 'bi-airplane-fill',
    size: 'medium',
    type: 'info',
    value: '15',
    unit: 'Min Out'
  }
];
