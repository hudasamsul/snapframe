"use client";

import { motion } from "framer-motion";

import { getFilter } from "@/data/filters";
import { getTemplate } from "@/data/templates";

import type {
  FilterId,
  PhotoItem,
  TemplateId,
  TemplateSlot,
} from "@/types/photo";

interface CompositionPreviewProps {
  photos: PhotoItem[];
  template: TemplateId;
  filter: FilterId;
}

export function CompositionPreview({
  photos,
  template,
  filter,
}: CompositionPreviewProps) {
  const templateOption = getTemplate(template);
  const filterOption = getFilter(filter);

  const selectedPhotos = photos.slice(0, templateOption.slots.length);

  const aspectRatio = `${templateOption.width} / ${templateOption.height}`;

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/8 bg-[#050505]"
      style={{
        aspectRatio,
        backgroundColor: templateOption.background?.color ?? "#050505",
        containerType: "inline-size",
      }}
    >
      <motion.div
        key={templateOption.id}
        initial={{
          opacity: 0,
          scale: 0.985,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.25,
        }}
        className="absolute inset-0 overflow-hidden"
      >
        {templateOption.slots.map((slot, index) => {
          const photo = selectedPhotos[index];

          if (!photo) {
            return (
              <TemplateSlotPlaceholder
                key={`empty-${index}`}
                slot={slot}
                templateWidth={templateOption.width}
                templateHeight={templateOption.height}
              />
            );
          }

          return (
            <TemplatePhotoSlot
              key={photo.id}
              photo={photo}
              slot={slot}
              filterCss={filterOption.css}
              templateWidth={templateOption.width}
              templateHeight={templateOption.height}
              frameColor={templateOption.frameColor}
              frameWidth={templateOption.frameWidth}
            />
          );
        })}

        {templateOption.decorations?.map((decoration, index) => {
          if (decoration.type === "text") {
            return (
              <span
                key={`decoration-${index}`}
                aria-hidden="true"
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
                style={{
                  left: `${(decoration.x / templateOption.width) * 100}%`,
                  top: `${(decoration.y / templateOption.height) * 100}%`,
                  color: decoration.color,
                  fontSize: `${(decoration.fontSize / templateOption.width) * 100}cqw`,
                  fontWeight: decoration.fontWeight,
                  transform: `translate(-50%, -50%) rotate(${decoration.rotation ?? 0}deg)`,
                }}
              >
                {decoration.text}
              </span>
            );
          }

          if (decoration.type === "shape") {
            if (decoration.shape === "line") {
              return (
                <span
                  key={`decoration-${index}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  style={{
                    left: `${(decoration.x / templateOption.width) * 100}%`,
                    top: `${(decoration.y / templateOption.height) * 100}%`,
                    width: `${((decoration.width ?? 0) / templateOption.width) * 100}%`,
                    borderTop: `max(1px, ${((decoration.strokeWidth ?? 1) / templateOption.width) * 100}cqw) solid ${decoration.stroke ?? decoration.fill ?? "currentColor"}`,
                    transform: `rotate(${decoration.rotation ?? 0}deg)`,
                    transformOrigin: "left center",
                  }}
                />
              );
            }

            const isCircle = decoration.shape === "circle";
            const left = isCircle
              ? decoration.x - (decoration.width ?? 0) / 2
              : decoration.x;
            const top = isCircle
              ? decoration.y - (decoration.height ?? 0) / 2
              : decoration.y;
            return (
              <span
                key={`decoration-${index}`}
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: `${(left / templateOption.width) * 100}%`,
                  top: `${(top / templateOption.height) * 100}%`,
                  width: `${((decoration.width ?? 0) / templateOption.width) * 100}%`,
                  height: `${((decoration.height ?? 0) / templateOption.height) * 100}%`,
                  backgroundColor: decoration.fill,
                  border: decoration.stroke
                    ? `max(1px, ${((decoration.strokeWidth ?? 1) / templateOption.width) * 100}cqw) solid ${decoration.stroke}`
                    : undefined,
                  borderRadius: isCircle ? "50%" : decoration.borderRadius,
                  opacity: decoration.opacity,
                  transform: decoration.rotation
                    ? `rotate(${decoration.rotation}deg)`
                    : undefined,
                }}
              />
            );
          }

          if (decoration.type === "image") {
            return (
              <img
                key={`decoration-${index}`}
                src={decoration.src}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none absolute"
                style={{
                  left: `${(decoration.x / templateOption.width) * 100}%`,
                  top: `${(decoration.y / templateOption.height) * 100}%`,
                  width: `${((decoration.width ?? templateOption.width) / templateOption.width) * 100}%`,
                  height: `${((decoration.height ?? templateOption.height) / templateOption.height) * 100}%`,
                  objectFit: decoration.fit === "contain" ? "contain" : "cover",
                  transform: `rotate(${decoration.rotation ?? 0}deg)`,
                }}
              />
            );
          }

          return null;
        })}

        {selectedPhotos.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <p className="text-sm text-zinc-700">Select photos to preview</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

interface TemplatePhotoSlotProps {
  photo: PhotoItem;
  slot: TemplateSlot;
  filterCss: string;
  templateWidth: number;
  templateHeight: number;
  frameColor?: string;
  frameWidth?: number;
}

function TemplatePhotoSlot({
  photo,
  slot,
  filterCss,
  templateWidth,
  templateHeight,
  frameColor,
  frameWidth,
}: TemplatePhotoSlotProps) {
  const style = getSlotStyle(slot, templateWidth, templateHeight);

  return (
    <div className="absolute overflow-hidden bg-zinc-900" style={style}>
      <img
        src={photo.dataUrl}
        alt=""
        draggable={false}
        className="block size-full object-cover"
        style={{
          filter: filterCss,
        }}
      />
      {frameColor && frameWidth ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: `inset 0 0 0 max(1px, ${(frameWidth / templateWidth) * 100}cqw) ${frameColor}`,
          }}
        />
      ) : null}
    </div>
  );
}

interface TemplateSlotPlaceholderProps {
  slot: TemplateSlot;
  templateWidth: number;
  templateHeight: number;
}

function TemplateSlotPlaceholder({
  slot,
  templateWidth,
  templateHeight,
}: TemplateSlotPlaceholderProps) {
  const style = getSlotStyle(slot, templateWidth, templateHeight);

  return (
    <div
      aria-hidden="true"
      className="absolute border border-white/5 bg-white/[0.015]"
      style={style}
    />
  );
}

function getSlotStyle(
  slot: TemplateSlot,
  templateWidth: number,
  templateHeight: number,
): React.CSSProperties {
  const left = (slot.x / templateWidth) * 100;
  const top = (slot.y / templateHeight) * 100;
  const width = (slot.width / templateWidth) * 100;
  const height = (slot.height / templateHeight) * 100;

  const borderRadius = slot.borderRadius ?? 0;
  const rotation = slot.rotation ?? 0;

  /**
   * Canvas menggunakan radius dalam koordinat template.
   *
   * Preview mempertahankan radius tersebut secara proporsional
   * terhadap template, bukan terhadap viewport.
   *
   * Karena preview memiliki aspect ratio yang sama dengan
   * template, persentase ini tetap konsisten ketika preview
   * diperbesar atau diperkecil.
   */
  const radiusPercentX = (borderRadius / templateWidth) * 100;

  const radiusPercentY = (borderRadius / templateHeight) * 100;

  return {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    height: `${height}%`,
    borderRadius: `${radiusPercentX}% / ${radiusPercentY}%`,
    transform: `rotate(${rotation}deg)`,
    transformOrigin: "center center",
  };
}
