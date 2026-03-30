"use client";

import WelcomeHero from "@/components/tools/WelcomeHero";
import OnboardingChecklist from "@/components/tools/OnboardingChecklist";
import TeamDirectory from "@/components/tools/TeamDirectory";
import ScheduleTimeline from "@/components/tools/ScheduleTimeline";
import FAQAccordion from "@/components/tools/FAQAccordion";
import PolicyCard from "@/components/tools/PolicyCard";
import SetupGuide from "@/components/tools/SetupGuide";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const TOOL_COMPONENTS: Record<string, React.ComponentType<Record<string, unknown>>> = {
  showWelcomeHero: WelcomeHero as React.ComponentType<Record<string, unknown>>,
  showChecklist: OnboardingChecklist as React.ComponentType<Record<string, unknown>>,
  showTeamDirectory: TeamDirectory as React.ComponentType<Record<string, unknown>>,
  showSchedule: ScheduleTimeline as React.ComponentType<Record<string, unknown>>,
  showFAQ: FAQAccordion as React.ComponentType<Record<string, unknown>>,
  showPolicyCard: PolicyCard as React.ComponentType<Record<string, unknown>>,
  showSetupGuide: SetupGuide as React.ComponentType<Record<string, unknown>>,
};

const TOOL_LABELS: Record<string, string> = {
  showWelcomeHero: "Welcome banner",
  showChecklist: "Checklist",
  showTeamDirectory: "Team directory",
  showSchedule: "Schedule",
  showFAQ: "FAQ",
  showPolicyCard: "Policy card",
  showSetupGuide: "Setup guide",
};

export function ToolLoading({ toolName }: { toolName: string }) {
  const label = TOOL_LABELS[toolName] || "Component";
  return (
    <Card className="animate-pulse">
      <CardContent className="flex items-center gap-2 py-3">
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          Generating {label}...
        </span>
      </CardContent>
    </Card>
  );
}

export function ToolResult({
  toolName,
  result,
}: {
  toolName: string;
  result: Record<string, unknown>;
}) {
  const Component = TOOL_COMPONENTS[toolName];
  if (!Component) return null;
  return <Component {...result} />;
}
