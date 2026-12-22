import type { FilterId, FilterOption } from "@/types/photo";

export const FILTERS: FilterOption[] = [
  {
    id: "normal",
    name: "Normal",
    css: "none",
  },
  {
    id: "bw",
    name: "B&W",
    css: "grayscale(1)",
  },
  {
    id: "warm",
    name: "Warm",
    css: "sepia(0.22) saturate(1.15) contrast(1.03)",
  },
  {
    id: "cool",
    name: "Cool",
    css: "saturate(0.9) hue-rotate(8deg) contrast(1.03)",
  },
  {
    id: "vintage",
    name: "Vintage",
    css: "sepia(0.35) saturate(0.82) contrast(0.95)",
  },
  {
    id: "paparazzi",
    name: "Paparazzi Flash",
    css: "contrast(1.7) saturate(1.3) brightness(1.1)",
  },
  {
    id: "sepia-90s",
    name: "90s Sepia",
    css: "sepia(0.72) contrast(1.12) saturate(0.82)",
  },
  {
    id: "dreamy",
    name: "Dreamy Glow",
    css: "brightness(1.08) saturate(1.12) blur(0.35px)",
  },
  {
    id: "disposable",
    name: "Disposable",
    css: "sepia(0.2) saturate(1.45) hue-rotate(-8deg) contrast(1.08)",
    effect: "film-grain",
  },
  {
    id: "color-gel",
    name: "Color Gel",
    css: "saturate(1.8) hue-rotate(325deg) contrast(1.08)",
  },
  {
    id: "thermal",
    name: "Thermal",
    css: "saturate(2.4) contrast(1.12)",
    effect: "thermal",
  },
  {
    id: "vhs",
    name: "VHS Glitch",
    css: "contrast(1.16) saturate(1.25)",
    effect: "vhs",
  },
  {
    id: "pop-art",
    name: "Pop Art",
    css: "saturate(2.3) contrast(1.25)",
    effect: "pop-art",
  },
  {
    id: "fisheye",
    name: "Fisheye",
    css: "saturate(1.12) contrast(1.08)",
    effect: "fisheye",
  },
];

export function getFilter(id: FilterId): FilterOption {
  return FILTERS.find((filter) => filter.id === id) ?? FILTERS[0];
}
