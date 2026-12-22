"use client";

import { Check } from "lucide-react";

import type { PhotoItem } from "@/types/photo";

interface PhotoPickerProps {
  photos: PhotoItem[];
  selectedIds: string[];
  maxPhotos: number;
  onToggle: (id: string) => void;
}

export function PhotoPicker({
  photos,
  selectedIds,
  maxPhotos,
  onToggle,
}: PhotoPickerProps) {
  return (
    <div>
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium text-white">Photos</h2>

          <p className="mt-1 text-xs text-zinc-600">
            Choose up to {maxPhotos} photos for this layout.
          </p>
        </div>

        <span className="text-[10px] tabular-nums text-zinc-700">
          {selectedIds.length}/{maxPhotos}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
        {photos.map((photo, index) => {
          const selected = selectedIds.includes(photo.id);

          const disabled = !selected && selectedIds.length >= maxPhotos;

          return (
            <button
              key={photo.id}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(photo.id)}
              aria-pressed={selected}
              aria-label={`Use photo ${index + 1}`}
              className={[
                "relative aspect-square overflow-hidden rounded-xl border transition-all",
                selected
                  ? "border-white/40 ring-1 ring-white/20"
                  : "border-white/8 hover:border-white/20",
                disabled ? "cursor-not-allowed opacity-30" : "",
              ].join(" ")}
            >
              <img
                src={photo.dataUrl}
                alt={`Captured photo ${index + 1}`}
                className="size-full object-cover"
              />

              <span className="absolute left-1.5 top-1.5 flex size-5 items-center justify-center rounded-md bg-black/60 text-[9px] text-white backdrop-blur-sm">
                {index + 1}
              </span>

              {selected && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="flex size-7 items-center justify-center rounded-full bg-white text-black shadow-lg">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
