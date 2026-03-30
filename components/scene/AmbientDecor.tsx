"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function CatMascotFloat() {
  return (
    <motion.div
      className="pointer-events-none hidden lg:block"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/scene/cat-mascot.svg"
          alt="Catmazon mascot"
          width={130}
          height={170}
          className="drop-shadow-lg opacity-70"
        />
      </motion.div>
    </motion.div>
  );
}

export function EmployeeOfMonth() {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -3 }}
      animate={{ opacity: 0.7, rotate: -3 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="pointer-events-none hidden lg:block"
    >
      <div className="w-24 rounded-lg border-2 border-honey-wood/40 bg-cream/90 p-1.5 shadow-card">
        <div className="mb-1 flex h-16 items-center justify-center rounded bg-cat-orange-light text-xl">
          🐱
        </div>
        <p className="text-center text-[8px] font-bold uppercase tracking-wider text-warm-brown/50">
          Employee of
          <br />
          the Month
        </p>
      </div>
    </motion.div>
  );
}

export function StickyNote({ text, rotation = -2, color = "bg-cat-orange-light" }: {
  text: string;
  rotation?: number;
  color?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 0.7, scale: 1, rotate: rotation }}
      transition={{ duration: 0.5, delay: 1.5 }}
      className="pointer-events-none hidden lg:block"
    >
      <div className={`w-24 rounded-md ${color} p-2.5 shadow-sm`}>
        <p className="text-[9px] leading-tight font-medium text-warm-brown/60">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
