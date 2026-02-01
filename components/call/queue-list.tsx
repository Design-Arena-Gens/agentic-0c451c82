import Image from "next/image";
import { SignalIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CallQueueItem } from "@/lib/types";

type QueueListProps = {
  items: CallQueueItem[];
};

const priorityMap: Record<CallQueueItem["priority"], { label: string; theme: string }> = {
  urgent: { label: "Urgent", theme: "text-red-200 border-red-500/40 bg-red-500/10" },
  standard: { label: "Standard", theme: "text-amber-200 border-amber-500/30 bg-amber-500/10" },
  low: { label: "Low", theme: "text-emerald-200 border-emerald-500/30 bg-emerald-500/10" }
};

export const QueueList = ({ items }: QueueListProps) => (
  <Card className="space-y-4">
    <header className="flex items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-slate-200">Next in queue</h3>
        <p className="text-xs text-slate-500">Pre-qualified by AI screeners</p>
      </div>
      <Badge intent="neutral" className="bg-slate-900 text-slate-400">
        SLA &lt; 3m
      </Badge>
    </header>

    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/30 p-3"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-slate-800">
            <Image
              src={item.caller.avatarUrl}
              alt={item.caller.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white">{item.caller.name}</p>
              <Badge intent="neutral" className={priorityMap[item.priority].theme}>
                {priorityMap[item.priority].label}
              </Badge>
            </div>
            <p className="text-xs text-slate-400">
              {item.caller.title} · {item.caller.company}
            </p>
            <p className="mt-1 text-sm text-slate-300">{item.intent}</p>
          </div>
          <div className="flex flex-col items-end text-xs text-slate-500">
            <span>ETA {item.etaMinutes}m</span>
            <div className="mt-2 flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] uppercase tracking-wide text-slate-400">
              <SignalIcon className="h-4 w-4 text-brand-300" />
              <span>Prepped</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);
