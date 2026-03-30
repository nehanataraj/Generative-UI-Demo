"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OfficeSceneBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layer 1: Wood floor base */}
      <div className="room-floor absolute inset-0 opacity-40" />

      {/* Layer 2: Warm ambient light zones */}
      <div className="absolute inset-0">
        {/* Sunlight from top-right window */}
        <div
          className="absolute -right-20 -top-20 h-[700px] w-[500px] rotate-[20deg] opacity-[0.07]"
          style={{
            background: "linear-gradient(180deg, #F4A261 0%, transparent 70%)",
            animation: "sunbeam 8s ease-in-out infinite",
          }}
        />
        {/* Secondary warm glow from left */}
        <div className="absolute left-0 top-1/4 h-[400px] w-[350px] rounded-full bg-cat-orange/[0.04] blur-[100px]" />
        {/* Cool accent bottom */}
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[400px] rounded-full bg-powder-blue/[0.04] blur-[80px]" />
      </div>

      {/* Layer 3: Room elements - desktop */}
      <div className="hidden lg:block">
        {/* Rug in the center-bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.2 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2"
        >
          <Image src="/scene/rug.svg" alt="" width={500} height={340} className="opacity-50" />
        </motion.div>

        {/* Window with light (top-right) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute right-8 top-16"
        >
          <Image src="/scene/window.svg" alt="" width={140} height={175} className="opacity-40" />
        </motion.div>

        {/* Bulletin board (top-left) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute left-12 top-20"
        >
          <Image src="/scene/bulletin-board.svg" alt="" width={140} height={110} className="opacity-50" />
        </motion.div>

        {/* Bookshelf (left side) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-20 left-6"
        >
          <Image src="/scene/bookshelf.svg" alt="" width={110} height={160} className="opacity-40" />
        </motion.div>

        {/* Coffee station (right side) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-28 right-10"
        >
          <Image src="/scene/coffee-station.svg" alt="" width={120} height={135} className="opacity-45" />
        </motion.div>

        {/* Lounge chair (bottom-left of center) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bottom-8 left-[22%]"
        >
          <Image src="/scene/lounge-chair.svg" alt="" width={95} height={88} className="opacity-40" />
        </motion.div>

        {/* Large plant (bottom-right) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-4 right-[20%]"
        >
          <Image src="/scene/plant.svg" alt="" width={80} height={135} className="opacity-50" />
        </motion.div>

        {/* Small desk (right of center) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-44 right-4"
        >
          <Image src="/scene/desk.svg" alt="" width={220} height={140} className="opacity-30" />
        </motion.div>

        {/* Cat coworker near the bookshelf */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-24 left-28"
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image src="/scene/cat-coworker.svg" alt="" width={55} height={70} className="opacity-50" />
          </motion.div>
        </motion.div>
      </div>

      {/* Layer 3b: Room elements - tablet */}
      <div className="hidden md:block lg:hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <Image src="/scene/rug.svg" alt="" width={400} height={260} className="opacity-40" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-4 left-4"
        >
          <Image src="/scene/plant.svg" alt="" width={60} height={100} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute right-6 top-20"
        >
          <Image src="/scene/window.svg" alt="" width={100} height={125} />
        </motion.div>
      </div>

      {/* Layer 4: Paw pattern very subtle */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: "url(/scene/paw-pattern.svg)",
          backgroundSize: "90px 90px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Layer 5: Dust particles */}
      <DustMotes />

      {/* Layer 6: Room vignette for depth */}
      <div className="room-vignette absolute inset-0" />

      {/* Bottom fade into content area */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-ivory to-transparent" />
    </div>
  );
}

function DustMotes() {
  const motes = [
    { x: "12%", y: "18%", size: 3, delay: "0s", dur: "9s" },
    { x: "72%", y: "12%", size: 2, delay: "2s", dur: "11s" },
    { x: "42%", y: "32%", size: 4, delay: "1s", dur: "8s" },
    { x: "88%", y: "28%", size: 2, delay: "3.5s", dur: "10s" },
    { x: "28%", y: "45%", size: 3, delay: "0.5s", dur: "12s" },
    { x: "62%", y: "22%", size: 2, delay: "4s", dur: "9s" },
    { x: "52%", y: "55%", size: 3, delay: "2.5s", dur: "10s" },
    { x: "78%", y: "48%", size: 2, delay: "1.5s", dur: "11s" },
  ];

  return (
    <>
      {motes.map((m, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-cat-orange/25"
          style={{
            left: m.x,
            top: m.y,
            width: m.size,
            height: m.size,
            animation: `float-dust ${m.dur} ease-in-out ${m.delay} infinite`,
          }}
        />
      ))}
    </>
  );
}
