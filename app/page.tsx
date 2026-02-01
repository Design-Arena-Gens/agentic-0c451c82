import { LiveCallPanel } from "@/components/call/live-call-panel";
import { QueueList } from "@/components/call/queue-list";
import { ActionCenter } from "@/components/call/action-center";
import { AutomationPanel } from "@/components/call/automation-panel";
import { KnowledgeSearch } from "@/components/call/knowledge-search";
import { automations, conversation, currentCaller, insights, queue } from "@/lib/mock-data";

const Page = () => (
  <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-10">
    <div className="absolute inset-0 -z-10 bg-slate-950">
      <div className="absolute left-1/2 top-24 -ml-64 h-72 w-[32rem] rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute left-24 top-48 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
    </div>

    <header className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-300">Agentic Desk</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            Call Answering Control Room
          </h1>
        </div>
        <div className="rounded-2xl border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-xs text-brand-100">
          Live Assist latency: 680ms · Hallucination guard: Enabled
        </div>
      </div>
      <p className="max-w-2xl text-sm text-slate-400">
        Intelligent call triage, live transcript summaries, and automation controls combined into
        one agent co-pilot. Optimized for Vercel edge runtimes and realtime workflows.
      </p>
    </header>

    <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <LiveCallPanel caller={currentCaller} transcript={conversation} insights={insights} />
        <ActionCenter />
      </div>
      <div className="space-y-6">
        <QueueList items={queue} />
        <KnowledgeSearch />
        <AutomationPanel routines={automations} />
      </div>
    </section>
  </main>
);

export default Page;
