"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { PolicyCardProps } from "@/lib/tools";

const TONE_CONFIG = {
  info: {
    icon: Info,
    bg: "bg-blue-50 border-blue-200/60",
    iconColor: "text-blue-600",
    titleColor: "text-blue-900",
    bodyColor: "text-blue-700/80",
  },
  warning: {
    icon: AlertTriangle,
    bg: "bg-amber-50 border-amber-200/60",
    iconColor: "text-amber-600",
    titleColor: "text-amber-900",
    bodyColor: "text-amber-700/80",
  },
  success: {
    icon: CheckCircle2,
    bg: "bg-emerald-50 border-emerald-200/60",
    iconColor: "text-emerald-600",
    titleColor: "text-emerald-900",
    bodyColor: "text-emerald-700/80",
  },
};

export default function PolicyCard({ title, body, tone }: PolicyCardProps) {
  const config = TONE_CONFIG[tone];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={config.bg}>
        <CardContent className="flex items-start gap-3">
          <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${config.iconColor}`} />
          <div>
            <p className={`text-sm font-medium ${config.titleColor}`}>{title}</p>
            <p className={`text-sm mt-1 ${config.bodyColor}`}>{body}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
