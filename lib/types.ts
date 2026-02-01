export type ContactProfile = {
  id: string;
  name: string;
  title: string;
  company: string;
  avatarUrl: string;
  sentiment: "positive" | "neutral" | "negative";
};

export type ConversationTurn = {
  id: string;
  speaker: "caller" | "agent";
  timestamp: string;
  content: string;
  tags?: string[];
};

export type AgentAssistInsight = {
  id: string;
  title: string;
  description: string;
  confidence: number;
  type: "objection" | "opportunity" | "action";
};

export type AutomationRoutine = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export type CallQueueItem = {
  id: string;
  caller: ContactProfile;
  intent: string;
  etaMinutes: number;
  priority: "urgent" | "standard" | "low";
};
