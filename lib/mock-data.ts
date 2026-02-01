import type {
  AgentAssistInsight,
  AutomationRoutine,
  CallQueueItem,
  ContactProfile,
  ConversationTurn
} from "./types";

export const currentCaller: ContactProfile = {
  id: "contact-1",
  name: "Sofia Martinez",
  title: "Operations Director",
  company: "Northwind Logistics",
  avatarUrl:
    "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=256&q=80",
  sentiment: "positive"
};

export const conversation: ConversationTurn[] = [
  {
    id: "turn-1",
    speaker: "caller",
    timestamp: "00:04",
    content:
      "Hi, I'm calling because our shipment ETA in the customer portal doesn't match the tracking email I received.",
    tags: ["logistics", "shipping"]
  },
  {
    id: "turn-2",
    speaker: "agent",
    timestamp: "00:08",
    content:
      "Thanks for flagging that, Sofia. I can see your account and I'll reconcile the ETA while we're on the call."
  },
  {
    id: "turn-3",
    speaker: "caller",
    timestamp: "00:16",
    content:
      "This keeps happening each time we reroute shipments to the east coast. It's slowing down our ops team."
  }
];

export const insights: AgentAssistInsight[] = [
  {
    id: "insight-1",
    title: "Escalate to SLA Watchlist",
    description:
      "Caller referenced repeat shipping discrepancies tied to east coast reroutes. Auto-tag account for SLA review.",
    confidence: 0.92,
    type: "action"
  },
  {
    id: "insight-2",
    title: "Upsell Opportunity",
    description:
      "Mentioned operations slowdown. Offer concierge routing to keep ETAs consistent across regions.",
    confidence: 0.78,
    type: "opportunity"
  },
  {
    id: "insight-3",
    title: "Objection: Data Accuracy",
    description:
      "Customer is frustrated with conflicting tracking data. Share reliability stats and remediation timeline.",
    confidence: 0.69,
    type: "objection"
  }
];

export const automations: AutomationRoutine[] = [
  {
    id: "auto-1",
    label: "Real-time CRM Sync",
    description: "Push call summary, tasks, and sentiment analysis to the CRM record.",
    enabled: true
  },
  {
    id: "auto-2",
    label: "SLA Breach Alerts",
    description: "Notify the regional ops lead when repeated delivery mismatches are detected.",
    enabled: true
  },
  {
    id: "auto-3",
    label: "Logistics Knowledge Pack",
    description: "Surface the latest shipping playbooks when shipping anomalies are detected.",
    enabled: false
  }
];

export const queue: CallQueueItem[] = [
  {
    id: "queue-1",
    intent: "Billing discrepancy",
    etaMinutes: 2,
    priority: "urgent",
    caller: {
      id: "contact-2",
      name: "Michael Chen",
      title: "Finance Lead",
      company: "Vertex Labs",
      avatarUrl:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=256&q=80",
      sentiment: "negative"
    }
  },
  {
    id: "queue-2",
    intent: "Add warehouse location",
    etaMinutes: 6,
    priority: "standard",
    caller: {
      id: "contact-3",
      name: "Priya Singh",
      title: "Supply Chain Analyst",
      company: "Continuum Foods",
      avatarUrl:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=256&q=80",
      sentiment: "positive"
    }
  },
  {
    id: "queue-3",
    intent: "API throughput questions",
    etaMinutes: 10,
    priority: "low",
    caller: {
      id: "contact-4",
      name: "Lucas Weber",
      title: "Platform Engineer",
      company: "Cargo Pulse",
      avatarUrl:
        "https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=256&q=80",
      sentiment: "neutral"
    }
  }
];
