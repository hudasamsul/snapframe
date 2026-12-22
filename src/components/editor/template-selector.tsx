"use client";

import type { TemplateId } from "@/types/photo";

import { TEMPLATES } from "@/data/templates";

interface TemplateSelectorProps {
  value: TemplateId;
  onChange: (value: TemplateId) => void;
}

export function TemplateSelector({ value, onChange }: TemplateSelectorProps) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-sm font-medium text-white">Template</h2>

        <p className="mt-1 text-xs text-zinc-600">Pilih gaya kolase foto.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {TEMPLATES.map((template) => {
          const active = template.id === value;

          return (
            <button
              key={template.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(template.id)}
              className={[
                "rounded-xl border p-3 text-left transition-colors",
                active
                  ? "border-white/30 bg-white/10"
                  : "border-white/8 bg-white/[0.02] hover:bg-white/[0.05]",
              ].join(" ")}
            >
              <TemplateThumbnail template={template} />

              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-white">
                  {template.name}
                </p>

                {active && (
                  <span className="shrink-0 text-[9px] text-zinc-400">
                    Selected
                  </span>
                )}
              </div>

              <p className="mt-1 text-[10px] leading-4 text-zinc-600">
                {template.description}
              </p>

              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] text-zinc-700">
                  {template.maxPhotos} foto
                </span>

                <span className="text-[10px] text-zinc-700">
                  {template.width} × {template.height}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function TemplateThumbnail({ template }: { template: (typeof TEMPLATES)[number] }) {
  return (
    <div className="mb-3 flex h-24 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-black/20">
      <div
        className="relative h-[82px] max-w-full overflow-hidden shadow-lg"
        style={{
          width: `min(100%, ${Math.min(180, (template.width / template.height) * 82)}px)`,
          aspectRatio: `${template.width} / ${template.height}`,
          backgroundColor: template.background?.color ?? "#151515",
          containerType: "inline-size",
        }}
      >
        {template.slots.map((slot, index) => (
          <span
            key={`slot-${index}`}
            className="absolute bg-white/75"
            style={{
              left: `${(slot.x / template.width) * 100}%`,
              top: `${(slot.y / template.height) * 100}%`,
              width: `${(slot.width / template.width) * 100}%`,
              height: `${(slot.height / template.height) * 100}%`,
              borderRadius: `${((slot.borderRadius ?? 0) / template.width) * 100}cqw`,
              border: template.frameColor ? `1px solid ${template.frameColor}` : undefined,
              transform: `rotate(${slot.rotation ?? 0}deg)`,
            }}
          />
        ))}
        {template.decorations?.map((decoration, index) =>
          decoration.type === "image" ? (
            <img
              key={`art-${index}`}
              src={decoration.src}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full"
              draggable={false}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}
