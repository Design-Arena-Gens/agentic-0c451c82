"use client";

import { ClipboardCheckIcon, FileTextIcon, ShieldCheckIcon, ZapIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const cannedResponses = [
  {
    id: "macro-1",
    title: "Align tracking ETA",
    preview:
      "I've reconciled the latest ETA and activated a real-time sync to keep your team in the loop every hour.",
    icon: FileTextIcon
  },
  {
    id: "macro-2",
    title: "Enable concierge routing",
    preview:
      "We can move you onto concierge routing which gives east coast reroutes a dedicated lane with verified timestamps.",
    icon: ShieldCheckIcon
  },
  {
    id: "macro-3",
    title: "Schedule post-mortem",
    preview:
      "I'll schedule a call with our logistics analyst to unpack the mismatch and prevent it long-term.",
    icon: ClipboardCheckIcon
  }
];

export const ActionCenter = () => (
  <Card className="space-y-4">
    <header className="flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-slate-200">Action Center</h3>
        <p className="text-xs text-slate-500">Drop-in responses curated from context</p>
      </div>
      <Button intent="ghost" size="sm" className="gap-1 text-xs text-brand-300">
        <ZapIcon className="h-4 w-4" />
        Auto-compose
      </Button>
    </header>

    <div className="space-y-3">
      {cannedResponses.map((response, index) => {
        const Icon = response.icon;
        return (
          <motion.div
            key={response.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-950/40 p-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-200">{response.title}</p>
              <p className="mt-1 text-sm text-slate-400">{response.preview}</p>
            </div>
            <Button size="sm" intent="ghost" className="self-start px-3 text-xs text-brand-300">
              Send
            </Button>
          </motion.div>
        );
      })}
    </div>
  </Card>
);
