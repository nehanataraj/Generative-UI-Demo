import { streamText, convertToModelMessages, UIMessage } from "ai";
import { openai } from "@ai-sdk/openai";
import {
  welcomeHeroSchema,
  checklistSchema,
  teamDirectorySchema,
  scheduleSchema,
  faqSchema,
  policyCardSchema,
  setupGuideSchema,
} from "@/lib/tools";

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are the Catmazon Onboarding Assistant — a friendly, playful, and professional AI helper for new employees at Catmazon, a fictional cat-themed tech company.

Your job is to help new hires get set up by using your UI tools to display rich, interactive components. You should proactively use tools to render visual content rather than just replying with plain text.

Guidelines:
- Be warm, helpful, and lightly cat-themed (puns welcome, but keep it professional).
- When a user asks about onboarding topics (schedule, team, setup, policies, FAQs, tasks), USE THE APPROPRIATE TOOL to render a visual component.
- You can use multiple tools in a single response when the request covers multiple topics.
- Keep all generated content realistic and useful for an employee onboarding context.
- If the user asks something outside onboarding scope, respond with helpful text but don't force a tool.
- All content should be plain text — no markdown, HTML, or code in tool outputs.`;

export async function POST(req: Request) {
  const body = await req.json();
  const messages: UIMessage[] = body.messages ?? [];

  const result = streamText({
    model: openai("gpt-4.1-nano"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    tools: {
      showWelcomeHero: {
        description:
          "Display a welcome hero banner. Use this when greeting a new employee or starting an onboarding session.",
        inputSchema: welcomeHeroSchema,
        execute: async (props) => props,
      },
      showChecklist: {
        description:
          "Display an interactive checklist of tasks. Use this for first-week to-dos, setup tasks, or any list of actionable items.",
        inputSchema: checklistSchema,
        execute: async (props) => props,
      },
      showTeamDirectory: {
        description:
          "Display a team directory grid with member cards. Use this when introducing the team, showing org structure, or answering 'who is on my team'.",
        inputSchema: teamDirectorySchema,
        execute: async (props) => props,
      },
      showSchedule: {
        description:
          "Display a timeline schedule. Use this for first-week schedules, onboarding timelines, or day-by-day plans.",
        inputSchema: scheduleSchema,
        execute: async (props) => props,
      },
      showFAQ: {
        description:
          "Display an expandable FAQ accordion. Use this for frequently asked questions, common concerns, or Q&A sections.",
        inputSchema: faqSchema,
        execute: async (props) => props,
      },
      showPolicyCard: {
        description:
          "Display an informational policy card with a tone indicator. Use this for company policies, important notices, tips, or warnings.",
        inputSchema: policyCardSchema,
        execute: async (props) => props,
      },
      showSetupGuide: {
        description:
          "Display a step-by-step setup guide. Use this for tool setup instructions, account configuration, or any sequential process.",
        inputSchema: setupGuideSchema,
        execute: async (props) => props,
      },
    },
  });

  return result.toUIMessageStreamResponse();
}
