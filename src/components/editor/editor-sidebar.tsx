"use client";

import type { FilterId, PhotoItem, TemplateId } from "@/types/photo";

import { FilterSelector } from "./filter-selector";
import { TemplateSelector } from "./template-selector";

interface EditorSidebarProps {
  photos: PhotoItem[];
  template: TemplateId;
  filter: FilterId;
  onTemplateChange: (template: TemplateId) => void;
  onFilterChange: (filter: FilterId) => void;
}

export function EditorSidebar({
  photos,
  template,
  filter,
  onTemplateChange,
  onFilterChange,
}: EditorSidebarProps) {
  return (
    <aside className="space-y-7 rounded-2xl border border-white/8 bg-white/[0.015] p-5">
      <TemplateSelector value={template} onChange={onTemplateChange} />

      <div className="border-t border-white/6 pt-7">
        <FilterSelector
          value={filter}
          photos={photos}
          onChange={onFilterChange}
        />
      </div>
    </aside>
  );
}
