"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ListChecks } from "lucide-react";
import type { ChecklistProps } from "@/lib/tools";

export default function OnboardingChecklist({ title, items }: ChecklistProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>(
    Object.fromEntries(items.map((item, i) => [i, item.done]))
  );

  const total = items.length;
  const completed = Object.values(checked).filter(Boolean).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-muted-foreground" />
            <CardTitle>{title}</CardTitle>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${(completed / total) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {completed} of {total} completed
          </p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <Checkbox
                  id={`item-${i}`}
                  checked={checked[i]}
                  onCheckedChange={(v) =>
                    setChecked((prev) => ({ ...prev, [i]: !!v }))
                  }
                />
                <label
                  htmlFor={`item-${i}`}
                  className={`text-sm cursor-pointer select-none transition-colors ${
                    checked[i]
                      ? "line-through text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </label>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
