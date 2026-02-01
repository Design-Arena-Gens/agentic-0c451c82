"use client";

import { useMemo, useState } from "react";
import { SearchIcon, BookOpenIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type KnowledgeArticle = {
  id: string;
  title: string;
  summary: string;
  updatedAt: string;
  tags: string[];
};

const ARTICLES: KnowledgeArticle[] = [
  {
    id: "article-1",
    title: "Synchronizing Portal & Email ETAs",
    summary:
      "Troubleshoot mismatched ETAs when shipments are rerouted mid-transit. Includes webhook verification and fallback logic.",
    updatedAt: "2 days ago",
    tags: ["logistics", "webhooks", "integrations"]
  },
  {
    id: "article-2",
    title: "Concierge Routing Playbook",
    summary:
      "Step-by-step flow to upgrade high value customers to concierge routing with quota checks and SLA approvals.",
    updatedAt: "4 hours ago",
    tags: ["routing", "upsell"]
  },
  {
    id: "article-3",
    title: "SLA Watchlist Automation Guide",
    summary:
      "Configure automation to flag accounts with repeated SLA dips. Includes sample Notion doc and CRM triggers.",
    updatedAt: "1 week ago",
    tags: ["automation", "sla"]
  }
];

export const KnowledgeSearch = () => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return ARTICLES;
    return ARTICLES.filter(
      (article) =>
        article.title.toLowerCase().includes(normalized) ||
        article.summary.toLowerCase().includes(normalized) ||
        article.tags.some((tag) => tag.toLowerCase().includes(normalized))
    );
  }, [query]);

  return (
    <Card className="space-y-4">
      <header className="flex items-center gap-2">
        <BookOpenIcon className="h-4 w-4 text-brand-300" />
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Knowledge Graph</h3>
          <p className="text-xs text-slate-500">Live filtered by call context</p>
        </div>
      </header>

      <label className="relative block">
        <SearchIcon className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search playbooks, runbooks, notes..."
          className="w-full rounded-xl border border-slate-800 bg-slate-950/50 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        />
      </label>

      <div className="space-y-3">
        {filtered.map((article) => (
          <div
            key={article.id}
            className="rounded-2xl border border-slate-800 bg-slate-950/40 p-3 transition hover:border-brand-500/40"
          >
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{article.updatedAt}</span>
              <span>{article.tags.length} tags</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-200">{article.title}</p>
            <p className="mt-1 text-sm text-slate-400">{article.summary}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Badge key={tag} intent="neutral" className="bg-slate-900 text-xs text-slate-300">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/30 p-4 text-center text-sm text-slate-500">
            No matches yet. Agentic search is expanding the query with caller context.
          </div>
        ) : null}
      </div>
    </Card>
  );
};
