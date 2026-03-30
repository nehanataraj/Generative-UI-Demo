# Catmazon — Generative Onboarding UI

A schema-driven generative UI demo for employee onboarding. Users type natural-language prompts and the app generates structured, validated UI using a fixed component registry — no arbitrary HTML, JSX, or scripts.

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4** — custom Catmazon palette
- **Framer Motion** — subtle animations
- **Zod** — runtime schema validation
- **Vercel AI SDK** — model provider abstraction
- **Google Gemini** — primary generation provider
- **Ollama** — optional local fallback provider
- **Lucide React** — icon system

## Quick Start

```bash
# Install dependencies
npm install

# Copy env file and add your API key (optional)
cp .env.example .env.local

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GOOGLE_GENERATIVE_AI_API_KEY` | No | Google Gemini API key for primary generation |
| `OLLAMA_BASE_URL` | No | Ollama server URL (default: `http://localhost:11434`) |
| `OLLAMA_MODEL` | No | Ollama model name (default: `llama3`) |

No API keys are required. The app works fully in mock mode.

## Provider Cascade

The generation logic follows a three-tier fallback strategy:

1. **Gemini** — Used when `GOOGLE_GENERATIVE_AI_API_KEY` is set. Calls `gemini-2.0-flash` via the Vercel AI SDK.
2. **Ollama** — Used when Gemini is unavailable and `OLLAMA_BASE_URL` is set. Requires a running Ollama instance.
3. **Mock data** — Used when both providers fail or are unconfigured. Returns a polished, pre-built onboarding page.

All provider responses are validated against a strict Zod schema before rendering. If validation fails, the app falls back to mock data and shows a notice.

## How Mock Mode Works

If no API keys are configured, the app automatically uses a detailed mock onboarding response that covers all block types (hero, timeline, checklist, team grid, table, FAQ, info card, callout). This ensures the app demos well with zero configuration.

## Architecture

```
app/
  page.tsx              — Main page (client component)
  layout.tsx            — Root layout
  globals.css           — Tailwind + Catmazon palette
  api/generate-ui/
    route.ts            — POST handler: generate → validate → respond

components/
  PromptBar.tsx         — Text input + submit
  SuggestedPrompts.tsx  — Clickable prompt chips
  DebugPanel.tsx        — Raw JSON viewer
  GeneratedPage.tsx     — Page title + block renderer
  blocks/
    HeroBlock.tsx
    InfoCardBlock.tsx
    ChecklistBlock.tsx
    TableBlock.tsx
    FAQBlock.tsx
    TimelineBlock.tsx
    TeamGridBlock.tsx
    FormBlock.tsx
    CalloutBlock.tsx

lib/
  schema.ts             — Zod schemas + TypeScript types
  prompt.ts             — System prompt + prompt builder
  generate.ts           — Provider cascade (Gemini → Ollama → mock)
  mock-data.ts          — Fallback mock onboarding page
  renderer.ts           — Block type → component registry
  utils.ts              — Helpers (cn, loading messages)
```

## Safety Model

The model is only allowed to return structured JSON matching the approved schema. The app never uses `dangerouslySetInnerHTML`, never renders arbitrary HTML/JSX/markdown, and only maps known block types to pre-built React components. Unknown types are silently skipped.
