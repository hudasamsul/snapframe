"use client";

import { Check } from "lucide-react";

import { FILTERS } from "@/data/filters";
import type { FilterId, PhotoItem } from "@/types/photo";

interface FilterSelectorProps {
  value: FilterId;
  photos: PhotoItem[];
  onChange: (value: FilterId) => void;
}

export function FilterSelector({
  value,
  photos,
  onChange,
}: FilterSelectorProps) {
  const previewPhoto = photos[0]?.dataUrl ?? null;

  return (
    <div>
      <div className="mb-3">
        <h2 className="text-sm font-medium text-white">Filter</h2>

        <p className="mt-1 text-xs text-zinc-600">
          Apply a subtle look to your photos.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {FILTERS.map((filter) => {
          const selected = value === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => onChange(filter.id)}
              aria-pressed={selected}
              className={[
                "group relative overflow-hidden rounded-xl border transition-colors",
                selected
                  ? "border-white/25"
                  : "border-white/8 hover:border-white/15",
              ].join(" ")}
            >
              <div className="aspect-square bg-zinc-900">
                {previewPhoto ? (
                  <img
                    src={previewPhoto}
                    alt=""
                    className="size-full object-cover"
                    style={{
                      filter: filter.css,
                    }}
                  />
                ) : (
                  <div className="size-full bg-zinc-900" />
                )}
              </div>

              {selected && (
                <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-white text-black">
                  <Check aria-hidden="true" className="size-3" />
                </span>
              )}

              <span className="absolute inset-x-0 bottom-0 bg-black/60 px-1 py-1.5 text-center text-[9px] font-medium text-white backdrop-blur-sm">
                {filter.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
