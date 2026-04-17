export type Mode = 'marketplace' | 'explore' | 'social' | 'widgets' | 'intelligence';

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  rating?: number;
  image: string;
  actions: string[];
  priority?: number;
  
  // 🧠 MCP LAYER
  capability?: string;           // e.g. "dining.reservation"
  mcpEndpoint?: string;          // e.g. "/api/mcp/dining"
  aiReady?: boolean;             // true = usable by agent
  tags?: string[];               // ["sushi", "luxury", "miami"]
}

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

export interface VisionNode {
  id: string;
  label: string;
  img: string;
  type: Mode;
  serviceId?: string;
}

export const WIDGET_TYPES_OK = true;
