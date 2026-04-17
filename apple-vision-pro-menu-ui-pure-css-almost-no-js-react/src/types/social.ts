export type RelationshipType = "inner_circle" | "business" | "network";

export type Connection = {
  id: string;
  name: string;
  avatar: string;
  status: string;
  location: string;
  compatibilityScore: number;
  relationshipType: RelationshipType;
  isOnline: boolean;
};

export interface GroupActivity {
  id: string;
  title: string;
  participants: string[];
  serviceId: string;
  status: "pending" | "confirmed";
}

export interface MCPAction {
  label: string;
  type: string;
  payload?: Record<string, unknown>;
}

import type { AgentCard } from './AgentCard';

export interface MCPResponse {
  message: string;
  actions?: MCPAction[];
  cards?: AgentCard[];
}

export interface MCPRequest {
  intent: string;
  context?: Record<string, unknown>;
}
