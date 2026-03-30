"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  CalendarDays,
  Users,
  Gift,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SLIDES = [
  {
    eyebrow: "Step 1 of 4",
    title: "Welcome to Catmazon HQ",
    body:
      "You’re joining a cat-themed tech company where curiosity is encouraged and every desk has room for a sunbeam nap. This short tour covers what happens before day one.",
    icon: Compass,
  },
  {
    eyebrow: "Step 2 of 4",
    title: "Your first week",
    body:
      "Monday: orientation and badge pickup. Tuesday–Wednesday: tooling and security training. Thursday: meet your manager and squad. Friday: team lunch and a gentle wrap-up—no laser-pointer drills, we promise.",
    icon: CalendarDays,
  },
  {
    eyebrow: "Step 3 of 4",
    title: "People you’ll meet",
    body:
      "Your buddy pairs you with the right Slack channels. IT helps with laptop and SSO. HR covers policies and benefits. Your manager sets goals for the first 30 days.",
    icon: Users,
  },
  {
    eyebrow: "Step 4 of 4",
    title: "Perks & culture",
    body:
      "Flexible hours, salmon-treat Fridays, and a very serious “bring your plant (or cat photo)” policy. We’re glad you’re here.",
    icon: Gift,
  },
];

export default function OnboardingSlides() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const Icon = slide.icon;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => {
        const n = i + delta;
        if (n < 0) return SLIDES.length - 1;
        if (n >= SLIDES.length) return 0;
        return n;
      });
    },
    []
  );

  return (
    <div className="flex w-full max-w-lg flex-col items-center">
      <div className="overlay-panel relative w-full overflow-hidden rounded-lg p-6 shadow-sm backdrop-blur-xl sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col items-center text-center"
          >
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-warm-brown/50">
              {slide.eyebrow}
            </p>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-md border border-honey-wood/15 bg-gradient-to-br from-cat-orange/20 to-caramel/15 text-caramel">
              <Icon className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h2 className="mb-3 text-xl font-bold leading-tight text-charcoal sm:text-2xl">
              {slide.title}
            </h2>
            <p className="text-sm leading-relaxed text-warm-brown/70 sm:text-[15px]">
              {slide.body}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="action-btn shrink-0 px-3 py-2"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex flex-1 justify-center gap-1.5">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1.5 transition-all ${
                  i === index
                    ? "w-5 rounded-sm bg-charcoal/70"
                    : "w-1.5 rounded-sm bg-honey-wood/40 hover:bg-honey-wood/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="action-btn shrink-0 px-3 py-2"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
