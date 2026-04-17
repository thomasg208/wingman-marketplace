export interface AgentCard {
  id: string;
  type: "social" | "event" | "travel" | "service";
  title: string;
  description: string;
  status: "live" | "trending" | "priority";
  priority: "high" | "medium" | "low";
  actions: {
    label: string;
    intent: string;
  }[];
  metadata?: {
    location?: string;
    people?: string[];
    time?: string;
  };
}
