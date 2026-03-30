"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cat } from "lucide-react";
import type { WelcomeHeroProps } from "@/lib/tools";

export default function WelcomeHero({ title, subtitle, badge }: WelcomeHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200/60">
        <CardContent className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Cat className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-amber-900">{title}</h2>
              {badge && (
                <Badge variant="secondary" className="bg-amber-200/60 text-amber-800 text-xs">
                  {badge}
                </Badge>
              )}
            </div>
            <p className="text-sm text-amber-700/80">{subtitle}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
