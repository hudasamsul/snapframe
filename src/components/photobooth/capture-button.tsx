"use client";

import { motion } from "framer-motion";

interface CaptureButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isCapturing?: boolean;
}

export function CaptureButton({
  onClick,
  disabled = false,
  isCapturing = false,
}: CaptureButtonProps) {
  return (
    <motion.button
      type="button"
      aria-label={isCapturing ? "Capturing photo" : "Take photo"}
      disabled={disabled || isCapturing}
      onClick={onClick}
      whileTap={
        disabled || isCapturing
          ? undefined
          : {
              scale: 0.92,
            }
      }
      className="group flex size-[76px] items-center justify-center rounded-full border border-white/30 bg-white/10 p-1.5 transition-colors hover:border-white/50 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
    >
      <span className="flex size-full items-center justify-center rounded-full bg-white transition-transform duration-200 group-hover:scale-[0.96]">
        <span
          className={[
            "rounded-full bg-black transition-all duration-200",
            isCapturing ? "size-5" : "size-2.5",
          ].join(" ")}
        />
      </span>
    </motion.button>
  );
}
