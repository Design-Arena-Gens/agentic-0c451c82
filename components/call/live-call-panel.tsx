"use client";

import Image from "next/image";
import { PhoneCallIcon, MessageSquareIcon, Mic2Icon, SparklesIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { AgentAssistInsight, ContactProfile, ConversationTurn } from "@/lib/types";

type LiveCallPanelProps = {
  caller: ContactProfile;
  transcript: ConversationTurn[];
  insights: AgentAssistInsight[];
};

const sentimentColorMap: Record<ContactProfile["sentiment"], string> = {
  positive: "bg-emerald-500/10 text-emerald-200 border border-emerald-500/30",
  neutral: "bg-slate-800 text-slate-200 border border-slate-700",
  negative: "bg-red-500/10 text-red-200 border border-red-500/30"
};

export const LiveCallPanel = ({ caller, transcript, insights }: LiveCallPanelProps) => (
  <Card className="relative flex flex-col gap-6">
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-slate-800">
          <Image
            src={caller.avatarUrl}
            alt={caller.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">{caller.name}</h2>
            <Badge className={sentimentColorMap[caller.sentiment]} intent="neutral">
              {caller.sentiment === "positive"
                ? "Positive"
                : caller.sentiment === "neutral"
                  ? "Neutral"
                  : "At Risk"}
            </Badge>
          </div>
          <p className="text-sm text-slate-400">
            {caller.title} · {caller.company}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button intent="subtle" size="sm" className="gap-1.5">
          <PhoneCallIcon className="h-4 w-4" />
          Transfer
        </Button>
        <Button size="sm" className="gap-1.5">
          <Mic2Icon className="h-4 w-4" />
          Unmute
        </Button>
      </div>
    </div>

    <div className="grid gap-4 md:grid-cols-[1.7fr_1fr]">
      <div className="space-y-4">
        <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <header className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Live Transcript</h3>
            <span className="text-xs text-slate-500">Latency &lt; 1.2s</span>
          </header>
          <div className="mt-3 space-y-3">
            {transcript.map((turn) => (
              <div key={turn.id} className="rounded-xl bg-slate-900/70 p-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-500">
                    {turn.speaker === "caller" ? "Caller" : "Agent"}
                  </span>
                  <span className="text-xs text-slate-600">{turn.timestamp}</span>
                  <div className="flex gap-1">
                    {turn.tags?.map((tag) => (
                      <Badge key={tag} intent="neutral" className="bg-slate-900 text-xs text-slate-400">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm text-slate-200">{turn.content}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 via-slate-950 to-slate-950 p-4">
          <header className="flex items-center gap-2">
            <SparklesIcon className="h-4 w-4 text-brand-300" />
            <h3 className="text-sm font-semibold text-brand-100">Agent Assist Summary</h3>
          </header>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Need</p>
              <p className="mt-1 text-sm text-slate-200">
                ETA discrepancies between portal and email notifications during east coast reroutes.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Tone</p>
              <p className="mt-1 text-sm text-slate-200">
                Concerned but collaborative. Receptive to solutions if trust is rebuilt.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Next Step</p>
              <p className="mt-1 text-sm text-slate-200">
                Align on latest ETA, enroll in SLA watchlist, and propose concierge routing trial.
              </p>
            </div>
          </div>
        </section>
      </div>

      <aside className="space-y-4">
        <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <header className="flex items-center gap-2">
            <MessageSquareIcon className="h-4 w-4 text-brand-300" />
            <h3 className="text-sm font-semibold text-slate-200">AI Suggests</h3>
          </header>
          <div className="mt-3 space-y-3">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge intent="neutral" className="capitalize text-xs text-slate-400">
                    {insight.type}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    Confidence {(insight.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-100">{insight.title}</p>
                <p className="mt-1 text-sm text-slate-400">{insight.description}</p>
                <Button intent="ghost" size="sm" className="mt-3 h-8 px-2 text-xs text-brand-300">
                  Insert response
                </Button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
          <h3 className="text-sm font-semibold text-slate-200">Call Status</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-400">
            <p>Duration: 02:41</p>
            <p>Hold time avoided: 3m predicted</p>
            <p>Automation coverage: 86%</p>
          </div>
          <Button className="mt-4 w-full">Wrap Call &amp; Launch Summary</Button>
        </section>
      </aside>
    </div>
  </Card>
);
