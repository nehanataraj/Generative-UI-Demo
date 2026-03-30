"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ToolLoading, ToolResult } from "@/components/chat/ToolRenderer";
import { Cat, Send, Sparkles } from "lucide-react";

const SUGGESTED_PROMPTS = [
  "Welcome me to Catmazon!",
  "What does my first week look like?",
  "Who is on my team?",
  "What tools do I need to set up?",
  "Show me the company FAQs",
  "What are the important policies?",
];

export default function Home() {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    onError: (err) => {
      console.error("[Catmazon] Chat error:", err);
    },
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isBusy) return;
      setInput("");
      try {
        await sendMessage({
          role: "user" as const,
          content: trimmed,
          parts: [{ type: "text" as const, text: trimmed }],
        });
      } catch (err) {
        console.error("[Catmazon] sendMessage failed:", err);
      }
    },
    [isBusy, sendMessage]
  );

  const isEmpty = messages.length === 0;

  function renderParts(message: (typeof messages)[number]) {
    const parts = message.parts ?? [];

    if (parts.length === 0 && message.content) {
      return (
        <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-muted px-4 py-2.5">
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        </div>
      );
    }

    return parts.map((part, i) => {
      if (part.type === "text" && part.text) {
        return (
          <div
            key={`text-${i}`}
            className="max-w-[80%] rounded-2xl rounded-bl-md bg-muted px-4 py-2.5"
          >
            <p className="text-sm whitespace-pre-wrap">{part.text}</p>
          </div>
        );
      }

      if (part.type.startsWith("tool-")) {
        const toolName = part.type.slice(5);
        const tp = part as unknown as {
          toolCallId: string;
          state: string;
          output?: Record<string, unknown>;
          errorText?: string;
        };

        if (tp.state === "output-available" && tp.output != null) {
          return (
            <div key={tp.toolCallId ?? `tool-${i}`}>
              <ToolResult toolName={toolName} result={tp.output} />
            </div>
          );
        }
        if (tp.state === "output-error") {
          return (
            <div
              key={tp.toolCallId ?? `tool-err-${i}`}
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {tp.errorText ?? "Something went wrong"}
            </div>
          );
        }
        return (
          <div key={tp.toolCallId ?? `tool-loading-${i}`}>
            <ToolLoading toolName={toolName} />
          </div>
        );
      }

      return null;
    });
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center gap-3 px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Cat className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold">Catmazon Onboarding</h1>
            <p className="text-xs text-muted-foreground">
              Your purrfect onboarding assistant
            </p>
          </div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
          {isEmpty && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center pt-16 pb-8 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 mb-4">
                <Cat className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-semibold mb-1">Welcome to Catmazon!</h2>
              <p className="text-sm text-muted-foreground max-w-md mb-8">
                I&apos;m your onboarding assistant. Ask me anything about your
                first week, team, tools, policies, or just say hello!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => send(prompt)}
                    disabled={isBusy}
                    className="text-left text-sm px-4 py-3 rounded-xl border bg-card hover:bg-muted/50 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="h-3.5 w-3.5 inline mr-2 text-amber-500" />
                    {prompt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "user" ? (
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary text-primary-foreground px-4 py-2.5">
                    <p className="text-sm">{message.content}</p>
                  </div>
                ) : (
                  <div className="w-full space-y-3">{renderParts(message)}</div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isBusy && (messages.length === 0 || messages[messages.length - 1]?.role === "user") && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <Card>
                <CardContent className="flex items-center gap-2 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0.3s]" />
                  </div>
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      <div className="border-t bg-card/80 backdrop-blur-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="max-w-3xl mx-auto flex items-center gap-2 px-4 py-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your onboarding..."
            disabled={isBusy}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={isBusy || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
