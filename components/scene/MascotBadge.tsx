"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function MascotBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="hidden sm:inline-flex items-center gap-2 rounded-full border border-honey-wood/30 bg-cream/80 px-3.5 py-1.5 text-xs font-medium text-warm-brown/60 shadow-soft backdrop-blur-sm"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-50" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
      </span>
      Catmazon HQ &middot; onboarding mode
    </motion.div>
  );
}

export function MascotPeek() {
  return (
    <motion.div
      className="pointer-events-none absolute -right-4 -bottom-6 z-20 hidden md:block"
      initial={{ opacity: 0, x: 20, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay: 1 }}
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/scene/cat-mascot.svg"
          alt="Catmazon mascot peeking"
          width={70}
          height={90}
          className="drop-shadow-lg"
        />
      </motion.div>
    </motion.div>
  );
}
