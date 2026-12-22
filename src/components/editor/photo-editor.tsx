"use client";

import { useMemo, useState } from "react";
import { LoaderCircle, WandSparkles } from "lucide-react";
import { motion } from "framer-motion";

import { renderPhotoComposition } from "@/lib/canvas-engine";
import { getRecommendedTemplate, getTemplate } from "@/data/templates";

import type { FilterId, PhotoItem, TemplateId } from "@/types/photo";

import { CompositionPreview } from "./composition-preview";
import { EditorSidebar } from "./editor-sidebar";
import { PhotoPicker } from "./photo-picker";

interface PhotoEditorProps {
  photos: PhotoItem[];
  initialTemplate: TemplateId;
  initialFilter: FilterId;
  onTemplateChange: (value: TemplateId) => void;
  onFilterChange: (value: FilterId) => void;
  onGenerate: (image: string) => void;
}

export function PhotoEditor({
  photos,
  initialTemplate,
  initialFilter,
  onTemplateChange,
  onFilterChange,
  onGenerate,
}: PhotoEditorProps) {
  const [template, setTemplate] = useState<TemplateId>(() =>
    getRecommendedTemplate(photos.length, initialTemplate).id,
  );
  const [filter, setFilter] = useState<FilterId>(initialFilter);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    photos
      .slice(0, getRecommendedTemplate(photos.length, initialTemplate).slots.length)
      .map((photo) => photo.id),
  );
  const [isGenerating, setIsGenerating] = useState(false);

  /**
   * Template aktif menjadi sumber konfigurasi editor.
   */
  const selectedTemplate = getTemplate(template);

  /**
   * Jumlah foto wajib mengikuti jumlah slot template.
   *
   * slots.length = jumlah foto yang harus dirender.
   */
  const requiredSlots = selectedTemplate.slots.length;

  /**
   * Resolve selected photo IDs menjadi PhotoItem.
   *
   * Urutan selectedIds dipertahankan karena urutan ini
   * menentukan foto masuk ke slot keberapa.
   */
  const selectedPhotos = useMemo(
    () =>
      selectedIds
        .map((id) => photos.find((photo) => photo.id === id))
        .filter((photo): photo is PhotoItem => Boolean(photo)),
    [photos, selectedIds],
  );

  /**
   * Ketika template berubah:
   *
   * - template diperbarui
   * - selection TIDAK di-reset
   * - parent diberi tahu
   *
   * Selection kemudian disesuaikan oleh useEffect
   * berdasarkan jumlah slot template baru.
   */
  const handleTemplateChange = (value: TemplateId) => {
    if (value === template) {
      return;
    }

    setTemplate(value);
    const nextSlotCount = getTemplate(value).slots.length;
    const availableIds = photos.map((photo) => photo.id);
    setSelectedIds((current) => {
      const stillAvailable = current.filter((id) => availableIds.includes(id));
      const kept = stillAvailable.slice(0, nextSlotCount);
      const additions = availableIds
        .filter((id) => !kept.includes(id))
        .slice(0, nextSlotCount - kept.length);
      return [...kept, ...additions];
    });
    onTemplateChange(value);
  };

  /**
   * Filter berubah tanpa mengubah selection foto.
   */
  const handleFilterChange = (value: FilterId) => {
    setFilter(value);
    onFilterChange(value);
  };

  /**
   * Toggle foto dari PhotoPicker.
   */
  const handleTogglePhoto = (id: string) => {
    setSelectedIds((current) => {
      /**
       * Foto sudah dipilih → hapus.
       */
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      /**
       * Jangan melebihi jumlah slot template.
       */
      if (current.length >= requiredSlots) {
        return current;
      }

      /**
       * Tambahkan foto di urutan terakhir.
       */
      return [...current, id];
    });
  };

  /**
   * Generate final composition.
   *
   * Template, filter, foto, width, dan height
   * menggunakan state/configuration yang sama
   * dengan CompositionPreview.
   */
  const handleGenerate = async () => {
    if (isGenerating) {
      return;
    }

    /**
     * Generate hanya ketika seluruh slot terpenuhi.
     */
    if (selectedPhotos.length === 0 || selectedPhotos.length > requiredSlots) {
      return;
    }

    setIsGenerating(true);

    try {
      const finalImage = await renderPhotoComposition({
        images: selectedPhotos.map((photo) => photo.dataUrl),
        template,
        filter,
        width: selectedTemplate.width,
        height: selectedTemplate.height,
        quality: 0.92,
      });

      onGenerate(finalImage);
    } catch (error) {
      console.error("Failed to generate photo:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Generate aktif hanya jika:
   *
   * - template memiliki slot
   * - semua slot sudah memiliki foto
   */
  const canGenerate = requiredSlots > 0 && selectedPhotos.length > 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <div className="sticky top-5">
            <CompositionPreview
              photos={selectedPhotos}
              template={template}
              filter={filter}
            />

            <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-700">
              <span>
                {selectedPhotos.length} photo
                {selectedPhotos.length === 1 ? "" : "s"} selected
              </span>

              <span>
                Final export {selectedTemplate.width} ×{" "}
                {selectedTemplate.height}
              </span>
            </div>
          </div>
        </div>

        <EditorSidebar
          photos={photos}
          template={template}
          filter={filter}
          onTemplateChange={handleTemplateChange}
          onFilterChange={handleFilterChange}
        />
      </div>

      <PhotoPicker
        photos={photos}
        selectedIds={selectedIds}
        maxPhotos={requiredSlots}
        onToggle={handleTogglePhoto}
      />

      <div className="flex flex-col gap-3 border-t border-white/6 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-zinc-500">
            {canGenerate
              ? selectedPhotos.length < requiredSlots
                ? `Ready with ${requiredSlots - selectedPhotos.length} empty slot${requiredSlots - selectedPhotos.length === 1 ? "" : "s"}.`
                : "Your composition is ready."
              : "Select at least one photo to continue."}
          </p>

          {/* <p className="mt-1 text-[10px] text-zinc-700">
            Everything is rendered locally in your browser.
          </p> */}
        </div>

        <motion.button
          type="button"
          disabled={!canGenerate || isGenerating}
          onClick={handleGenerate}
          whileTap={
            canGenerate && !isGenerating
              ? {
                  scale: 0.98,
                }
              : undefined
          }
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-600 sm:w-auto"
        >
          {isGenerating ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
              Creating your photobooth...
            </>
          ) : (
            <>
              <WandSparkles aria-hidden="true" className="size-4" />
              Generate Photo
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
