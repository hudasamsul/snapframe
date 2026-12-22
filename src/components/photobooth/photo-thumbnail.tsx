"use client";

import { motion } from "framer-motion";
import { RefreshCw, Trash2 } from "lucide-react";

interface PhotoThumbnailProps {
  src: string;
  index: number;
  onDelete: () => void;
  onReplace: () => void;
}

export function PhotoThumbnail({
  src,
  index,
  onDelete,
  onReplace,
}: PhotoThumbnailProps) {
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
      }}
      className="group relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl border border-white/8 bg-zinc-900 sm:w-28"
    >
      <img
        src={src}
        alt={`Captured photo ${index + 1}`}
        className="size-full object-cover"
      />

      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 pt-5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
        <button
          type="button"
          onClick={onReplace}
          aria-label={`Replace photo ${index + 1}`}
          className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          <RefreshCw aria-hidden="true" className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete photo ${index + 1}`}
          className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          <Trash2 aria-hidden="true" className="size-3.5" />
        </button>
      </div>

      <span className="absolute left-2 top-2 flex size-6 items-center justify-center rounded-md bg-black/60 text-[10px] font-medium text-white backdrop-blur-sm">
        {index + 1}
      </span>
    </motion.div>
  );
}
