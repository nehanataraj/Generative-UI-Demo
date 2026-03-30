import { z } from "zod";

export const welcomeHeroSchema = z.object({
  title: z.string().describe("A warm, cat-themed welcome title"),
  subtitle: z.string().describe("A short welcome subtitle"),
  badge: z.string().optional().describe("Optional badge text, e.g. 'Day 1'"),
});

export const checklistSchema = z.object({
  title: z.string().describe("Checklist title"),
  items: z
    .array(
      z.object({
        label: z.string(),
        done: z.boolean(),
      })
    )
    .describe("Checklist items"),
});

export const teamDirectorySchema = z.object({
  title: z.string().describe("Section title"),
  people: z
    .array(
      z.object({
        name: z.string(),
        role: z.string(),
        team: z.string(),
      })
    )
    .describe("Team members"),
});

export const scheduleSchema = z.object({
  title: z.string().describe("Schedule title"),
  steps: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
        timeLabel: z.string(),
      })
    )
    .describe("Schedule steps in order"),
});

export const faqSchema = z.object({
  title: z.string().describe("FAQ section title"),
  items: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .describe("FAQ items"),
});

export const policyCardSchema = z.object({
  title: z.string().describe("Policy or info card title"),
  body: z.string().describe("Card body text"),
  tone: z
    .enum(["info", "warning", "success"])
    .describe("Visual tone of the card"),
});

export const setupGuideSchema = z.object({
  title: z.string().describe("Setup guide title"),
  steps: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    )
    .describe("Setup steps in order"),
});

export type WelcomeHeroProps = z.infer<typeof welcomeHeroSchema>;
export type ChecklistProps = z.infer<typeof checklistSchema>;
export type TeamDirectoryProps = z.infer<typeof teamDirectorySchema>;
export type ScheduleProps = z.infer<typeof scheduleSchema>;
export type FAQProps = z.infer<typeof faqSchema>;
export type PolicyCardProps = z.infer<typeof policyCardSchema>;
export type SetupGuideProps = z.infer<typeof setupGuideSchema>;
