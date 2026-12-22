"use client";

import { motion } from "framer-motion";
import { Aperture, Camera, Circle, Flashlight } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl">
      <div className="absolute inset-0 rounded-[2rem] border border-white/8 bg-zinc-950" />

      <div className="absolute inset-[1px] overflow-hidden rounded-[2rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.05),transparent_40%)]" />

        <motion.div
          animate={{
            scale: [1, 1.03, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:size-80"
        />

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 sm:size-56"
        />

        <div className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] sm:size-36">
          <div className="flex size-20 items-center justify-center rounded-full border border-white/10 bg-black sm:size-24">
            <Camera
              aria-hidden="true"
              className="size-8 text-white/80 sm:size-10"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/8 bg-black/50 px-3 py-1.5 backdrop-blur-md">
          <span className="size-1.5 animate-pulse rounded-full bg-white" />
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-500">
            Browser camera
          </span>
        </div>

        <div className="absolute bottom-6 left-6 flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-black/50">
            <Flashlight aria-hidden="true" className="size-3.5 text-zinc-500" />
          </div>

          <div className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-black/50">
            <Aperture aria-hidden="true" className="size-3.5 text-zinc-500" />
          </div>
        </div>

        <div className="absolute bottom-6 right-6 flex items-center gap-2">
          <span className="text-xs text-zinc-600">Ready when you are</span>

          <div className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-black/50">
            <Circle aria-hidden="true" className="size-3 text-white/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
