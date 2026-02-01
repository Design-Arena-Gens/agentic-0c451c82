"use client";

import { useState } from "react";
import { RadioTowerIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import type { AutomationRoutine } from "@/lib/types";

type AutomationPanelProps = {
  routines: AutomationRoutine[];
};

export const AutomationPanel = ({ routines }: AutomationPanelProps) => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    () =>
      routines.reduce(
        (acc, routine) => {
          acc[routine.id] = routine.enabled;
          return acc;
        },
        {} as Record<string, boolean>
      )
  );

  return (
    <Card className="space-y-4">
      <header className="flex items-center gap-2">
        <RadioTowerIcon className="h-4 w-4 text-brand-300" />
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Automation Mesh</h3>
          <p className="text-xs text-slate-500">Toggle workflows per call</p>
        </div>
      </header>

      <div className="space-y-3">
        {routines.map((routine, index) => (
          <motion.div
            key={routine.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-2xl border border-slate-800 bg-slate-950/30 p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-200">{routine.label}</p>
                <p className="mt-1 text-sm text-slate-400">{routine.description}</p>
              </div>
              <Switch
                checked={enabled[routine.id]}
                onCheckedChange={(value) =>
                  setEnabled((prev) => ({
                    ...prev,
                    [routine.id]: value
                  }))
                }
              />
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};
