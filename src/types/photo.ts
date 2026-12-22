export type TimerDuration = 5 | 7 | 10;

export type TemplateId =
  | "polaroid-stack"
  | "film-strip"
  | "editorial-grid"
  | "diary"
  | "contact-sheet"
  | "scrapbook"
  | "mr-and-mrs"
  | "classic-strip"
  | "bookmark"
  | "square-grid"
  | "brady-bunch"
  | "split-mirror"
  | "coquette"
  | "y2k"
  | "magazine-cover"
  | "windows95"
  | "botanical"
  | "arcade-8bit";

export type FilterId =
  | "normal"
  | "bw"
  | "warm"
  | "cool"
  | "vintage"
  | "paparazzi"
  | "sepia-90s"
  | "dreamy"
  | "disposable"
  | "color-gel"
  | "thermal"
  | "vhs"
  | "pop-art"
  | "fisheye";

export type TemplateDecorationType = "text" | "image" | "shape";

export type TemplateBackgroundType = "color" | "gradient" | "image";

export interface PhotoItem {
  id: string;
  dataUrl: string;
  createdAt: number;
}

export interface TemplateSlot {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  borderRadius?: number;
}

export interface TemplateBackground {
  type: TemplateBackgroundType;

  /**
   * Digunakan untuk background color.
   *
   * Contoh:
   * "#f4f0ea"
   */
  color?: string;

  /**
   * Digunakan untuk gradient.
   *
   * Contoh:
   * "linear-gradient(...)"
   *
   * Untuk tahap awal renderer Canvas dapat
   * menggunakan konfigurasi gradient sendiri.
   */
  colors?: string[];

  /**
   * Arah gradient dalam derajat.
   */
  angle?: number;

  /**
   * Digunakan jika background berupa image.
   */
  src?: string;
}

export interface TemplateDecorationBase {
  type: TemplateDecorationType;

  x: number;
  y: number;

  width?: number;
  height?: number;

  rotation?: number;
  opacity?: number;

  /**
   * Menentukan urutan layer decoration.
   *
   * Nilai lebih besar dirender lebih akhir.
   */
  zIndex?: number;
}

export interface TemplateTextDecoration extends TemplateDecorationBase {
  type: "text";

  text: string;

  fontSize: number;

  fontFamily?: string;

  fontWeight?: number | string;

  color?: string;

  textAlign?: CanvasTextAlign;

  /**
   * Baseline Canvas.
   *
   * Default renderer dapat menggunakan "middle".
   */
  textBaseline?: CanvasTextBaseline;
}

export interface TemplateImageDecoration extends TemplateDecorationBase {
  type: "image";

  src: string;

  /**
   * Mode rendering image decoration.
   *
   * "contain" menjaga seluruh gambar tetap terlihat.
   * "cover" memenuhi area decoration.
   */
  fit?: "contain" | "cover";
}

export interface TemplateShapeDecoration extends TemplateDecorationBase {
  type: "shape";

  shape: "rectangle" | "circle" | "line";

  fill?: string;

  stroke?: string;

  strokeWidth?: number;

  borderRadius?: number;
}

export type TemplateDecoration =
  | TemplateTextDecoration
  | TemplateImageDecoration
  | TemplateShapeDecoration;

export interface PhotoTemplate {
  id: TemplateId;

  name: string;

  description: string;

  width: number;

  height: number;

  maxPhotos: number;

  frameColor?: string;

  frameWidth?: number;

  slots: TemplateSlot[];

  /**
   * Background template.
   *
   * Optional supaya semua template lama tetap valid.
   */
  background?: TemplateBackground;

  /**
   * Decoration template.
   *
   * Optional supaya template tanpa decoration
   * tetap dapat dirender.
   */
  decorations?: TemplateDecoration[];
}

export interface FilterOption {
  id: FilterId;

  name: string;

  css: string;

  effect?: "thermal" | "vhs" | "pop-art" | "fisheye" | "film-grain";
}

export interface PhotoSession {
  userName: string;

  photos: PhotoItem[];

  selectedTemplate: TemplateId;

  selectedFilter: FilterId;

  timer: TimerDuration;

  finalImage?: string;
}
