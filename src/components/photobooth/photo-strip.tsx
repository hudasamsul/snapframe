"use client";

import { AnimatePresence } from "framer-motion";
import { Images } from "lucide-react";

import type { PhotoItem } from "@/types/photo";
import { PhotoThumbnail } from "./photo-thumbnail";

interface PhotoStripProps {
  photos: PhotoItem[];
  onDelete: (index: number) => void;
  onReplace: (index: number) => void;
}

export function PhotoStrip({ photos, onDelete, onReplace }: PhotoStripProps) {
  return (
    <div className="min-h-[112px]">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Images aria-hidden="true" className="size-3.5 text-zinc-600" />

          <span className="text-xs font-medium text-zinc-500">
            Captured photos
          </span>

          <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] tabular-nums text-zinc-600">
            {photos.length}
          </span>
        </div>

        {photos.length > 0 && (
          <span className="text-[10px] text-zinc-700">Unlimited captures</span>
        )}
      </div>

      {photos.length === 0 ? (
        <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-white/8 bg-white/[0.015]">
          <p className="text-xs text-zinc-700">Your photos will appear here</p>
        </div>
      ) : (
        <div className="flex gap-2 overflow-x-auto pb-2">
          <AnimatePresence initial={false}>
            {photos.map((photo, index) => (
              <PhotoThumbnail
                key={photo.id}
                src={photo.dataUrl}
                index={index}
                onDelete={() => onDelete(index)}
                onReplace={() => onReplace(index)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
