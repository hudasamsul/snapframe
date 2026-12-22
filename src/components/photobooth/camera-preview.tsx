"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CameraOff, LoaderCircle } from "lucide-react";
import type { RefObject } from "react";

interface CameraPreviewProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  isStarting: boolean;
  isActive: boolean;
  error: string | null;
  mirror: boolean;
  countdown: number | null;
}

export function CameraPreview({
  videoRef,
  isStarting,
  isActive,
  error,
  mirror,
  countdown,
}: CameraPreviewProps) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/8 bg-zinc-950 shadow-2xl shadow-black/40">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        aria-label="Live camera preview"
        className={[
          "absolute inset-0 size-full object-cover",
          mirror ? "-scale-x-100" : "",
        ].join(" ")}
      />

      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-950">
          <div className="px-6 text-center">
            {isStarting ? (
              <>
                <LoaderCircle
                  aria-hidden="true"
                  className="mx-auto size-6 animate-spin text-zinc-500"
                />

                <p className="mt-4 text-sm text-zinc-500">Starting camera...</p>
              </>
            ) : error ? (
              <>
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                  <CameraOff
                    aria-hidden="true"
                    className="size-5 text-zinc-500"
                  />
                </div>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-zinc-500">
                  {error}
                </p>
              </>
            ) : (
              <>
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                  <CameraOff
                    aria-hidden="true"
                    className="size-5 text-zinc-600"
                  />
                </div>

                <p className="mt-4 text-sm text-zinc-600">
                  Camera is ready to start.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 border-[18px] border-black/10" />

      <AnimatePresence>
        {countdown !== null && (
          <motion.div
            key={countdown}
            initial={{
              opacity: 0,
              scale: 1.35,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.75,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="absolute inset-0 flex items-center justify-center bg-black/20"
          >
            <span
              aria-live="assertive"
              className="text-8xl font-semibold tracking-[-0.08em] text-white drop-shadow-2xl sm:text-9xl"
            >
              {countdown}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {isActive && (
        <>
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
            <span className="size-1.5 animate-pulse rounded-full bg-white" />

            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/60">
              Live
            </span>
          </div>

          <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/60">
              Local
            </span>
          </div>
        </>
      )}
    </div>
  );
}
