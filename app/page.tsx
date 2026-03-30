"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import { Cat, Send, Sparkles, X, Loader2 } from "lucide-react";
import { ToolLoading, ToolResult } from "@/components/chat/ToolRenderer";
import OnboardingSlides from "@/components/OnboardingSlides";
import VoiceInputButton from "@/components/VoiceInputButton";
import OfficeSceneBackground from "@/components/scene/OfficeSceneBackground";
import {
  CatMascotFloat,
  EmployeeOfMonth,
  StickyNote,
} from "@/components/scene/AmbientDecor";
import { LOADING_MESSAGES } from "@/lib/utils";

export default function Home() {
  const [showOverlay, setShowOverlay] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status } = useChat({
    onError: (err) => console.error("[Catmazon] Chat error:", err),
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!isBusy) return;
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % LOADING_MESSAGES.length;
      setLoadingMessage(LOADING_MESSAGES[i]);
    }, 2500);
    return () => clearInterval(interval);
  }, [isBusy]);

  const latestAssistant = messages
    .filter((m) => m.role === "assistant")
    .at(-1);

  const toolParts = latestAssistant?.parts?.filter(
    (p) => p.type.startsWith("tool-")
  ) ?? [];

  const hasToolOutput = toolParts.some((p) => {
    const tp = p as unknown as { state: string };
    return tp.state === "output-available";
  });

  useEffect(() => {
    if (isBusy || hasToolOutput) {
      setShowOverlay(true);
    }
  }, [isBusy, hasToolOutput]);

  useEffect(() => {
    if (showOverlay && overlayRef.current) {
      overlayRef.current.scrollTop = overlayRef.current.scrollHeight;
    }
  }, [toolParts.length, showOverlay]);

  const [inputValue, setInputValue] = useState("");

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isBusy) return;
      setInputValue("");
      try {
        await sendMessage({
          role: "user" as const,
          parts: [{ type: "text" as const, text: trimmed }],
        });
      } catch (err) {
        console.error("[Catmazon] sendMessage failed:", err);
      }
    },
    [isBusy, sendMessage]
  );

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(inputValue);
    }
  }

  function dismissOverlay() {
    setShowOverlay(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  const appendTranscript = useCallback((text: string) => {
    setInputValue((prev) => (prev.trim() ? `${prev.trim()} ${text}` : text));
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.style.height = "auto";
        el.style.height = Math.min(el.scrollHeight, 120) + "px";
      }
    });
  }, []);

  function renderToolParts() {
    return toolParts.map((part, i) => {
      const toolName = part.type.slice(5);
      const tp = part as unknown as {
        toolCallId: string;
        state: string;
        output?: Record<string, unknown>;
        errorText?: string;
      };

      if (tp.state === "output-available" && tp.output != null) {
        return (
          <motion.div
            key={tp.toolCallId ?? `tool-${i}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <ToolResult toolName={toolName} result={tp.output} />
          </motion.div>
        );
      }
      if (tp.state === "output-error") {
        return (
          <div
            key={tp.toolCallId ?? `tool-err-${i}`}
            className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {tp.errorText ?? "Something went wrong"}
          </div>
        );
      }
      return (
        <motion.div
          key={tp.toolCallId ?? `tool-loading-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ToolLoading toolName={toolName} />
        </motion.div>
      );
    });
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-warm-ivory">
      {/* ===== Background: Office Scene (always visible) ===== */}
      <div className="absolute inset-0 z-0">
        <OfficeSceneBackground />

        <div className="pointer-events-none absolute inset-0 z-[5]">
          <div className="mx-auto flex h-full max-w-7xl items-end justify-between px-6">
            <div className="mb-20 flex flex-col gap-6">
              <CatMascotFloat />
            </div>
            <div className="mb-32 flex flex-col items-end gap-4">
              <EmployeeOfMonth />
              <StickyNote
                text="Today's treats: salmon cookies in the break room"
                rotation={3}
                color="bg-cat-orange-light"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ===== Header ===== */}
      <header className="sticky top-0 z-30 border-b border-honey-wood/25 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center px-5 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-cat-orange to-caramel text-white shadow-sm">
              <Cat className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="text-sm font-semibold tracking-tight text-charcoal">
                Catmazon
              </span>
              <span className="ml-2 text-[10px] font-medium uppercase tracking-wider text-warm-brown/45">
                Onboarding
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ===== Foreground: Onboarding slides (visible when no overlay) ===== */}
      <AnimatePresence>
        {!showOverlay && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto px-4 pb-36 pt-6"
          >
            <OnboardingSlides />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Floating Prompt Bar (always at bottom) ===== */}
      <div className="fixed bottom-0 left-0 right-0 z-[50] pb-5 pt-3 px-4">
        <div className="mx-auto max-w-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(inputValue);
            }}
            className="relative"
          >
            <div className="flex items-end gap-3 rounded-md border border-honey-wood/30 bg-white/95 p-3 shadow-sm backdrop-blur-sm transition-all focus-within:border-cat-orange/35 focus-within:ring-1 focus-within:ring-cat-orange/20">
              <Sparkles className="mb-2.5 ml-1 h-4 w-4 shrink-0 text-caramel/30" />
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  const el = e.target;
                  el.style.height = "auto";
                  el.style.height = Math.min(el.scrollHeight, 120) + "px";
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask about your onboarding..."
                disabled={isBusy}
                rows={1}
                className="flex-1 resize-none bg-transparent py-1.5 text-sm text-charcoal placeholder:text-warm-brown/30 focus:outline-none disabled:opacity-50"
              />
              <VoiceInputButton onTranscript={appendTranscript} disabled={isBusy} />
              <button
                type="submit"
                disabled={isBusy || !inputValue.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cat-orange to-caramel text-white shadow-sm transition-all hover:shadow-md hover:scale-[1.04] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ===== Response Overlay ===== */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[45] flex flex-col"
          >
            {/* Dimmed backdrop */}
            <div
              className="absolute inset-0 bg-charcoal/20 backdrop-blur-sm"
              onClick={!isBusy ? dismissOverlay : undefined}
            />

            {/* Scrollable response panel */}
            <div className="relative z-10 flex flex-1 flex-col items-center overflow-hidden pt-16 pb-24">
              {/* Close button */}
              {!isBusy && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={dismissOverlay}
                  className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-md border border-honey-wood/20 bg-white text-charcoal shadow-sm transition-colors hover:bg-cream/90"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              )}

              <div
                ref={overlayRef}
                className="w-full max-w-2xl flex-1 overflow-y-auto px-4 py-6"
              >
                <div className="space-y-4">
                  {/* Loading state when no tool parts yet */}
                  {isBusy && toolParts.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="overlay-panel relative flex flex-col items-center gap-4 rounded-lg p-8 text-center backdrop-blur-xl"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-cat-orange/15 blur-xl" />
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-cream shadow-card">
                          <Loader2 className="h-5 w-5 animate-spin text-cat-orange" />
                        </div>
                      </div>
                      <motion.p
                        key={loadingMessage}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm font-medium text-warm-brown/60"
                      >
                        {loadingMessage}
                      </motion.p>
                    </motion.div>
                  )}

                  {/* Rendered tool outputs */}
                  {renderToolParts()}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
