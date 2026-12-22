import type { PhotoTemplate, TemplateId } from "@/types/photo";

const TEMPLATE_WIDTH = 1200;
const TEMPLATE_HEIGHT = 1200;

export const TEMPLATES: PhotoTemplate[] = [
  /**
   * =====================================================
   * 1. POLAROID STACK
   * =====================================================
   *
   * Karakter:
   * - 3 foto
   * - Tumpukan seperti polaroid
   * - Posisi sengaja tidak simetris
   * - Rotation berbeda
   */
  {
    id: "polaroid-stack",
    name: "Polaroid Stack",
    description: "Tumpukan foto bergaya polaroid yang playful.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 3,
    background: { type: "color", color: "#e9dfd0" },
    frameColor: "#fffaf1",
    frameWidth: 14,
    decorations: [{ type: "text", x: 600, y: 930, text: "LITTLE MOMENTS", fontSize: 34, fontWeight: 700, color: "#57483c" }],
    slots: [
      {
        x: 115,
        y: 145,
        width: 430,
        height: 520,
        rotation: -6,
        borderRadius: 18,
      },
      {
        x: 385,
        y: 215,
        width: 430,
        height: 520,
        rotation: 4,
        borderRadius: 18,
      },
      {
        x: 655,
        y: 150,
        width: 430,
        height: 520,
        rotation: -2,
        borderRadius: 18,
      },
    ],
  },

  /**
   * =====================================================
   * 2. FILM STRIP
   * =====================================================
   *
   * Karakter:
   * - 4 foto
   * - Format vertikal
   * - Slot tidak menggunakan grid 2x2
   * - Ada variasi ukuran
   */
  {
    id: "film-strip",
    name: "Film Strip",
    description:
      "Susunan enam foto vertikal dalam dua kolom bergaya film strip.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 6,
    background: { type: "color", color: "#191714" },
    frameColor: "#d4bd8c",
    frameWidth: 8,
    decorations: [{ type: "text", x: 600, y: 1160, text: "MEMORY FILM • NO. 01", fontSize: 25, fontWeight: 600, color: "#e9d9b7" }],
    slots: [
      // =========================
      // KOLOM KIRI
      // =========================
      {
        x: 105,
        y: 70,
        width: 480,
        height: 330,
        rotation: -1,
        borderRadius: 12,
      },
      {
        x: 105,
        y: 435,
        width: 480,
        height: 330,
        rotation: 1,
        borderRadius: 12,
      },
      {
        x: 105,
        y: 800,
        width: 480,
        height: 330,
        rotation: -1,
        borderRadius: 12,
      },

      // =========================
      // KOLOM KANAN
      // =========================
      {
        x: 615,
        y: 70,
        width: 480,
        height: 330,
        rotation: 1,
        borderRadius: 12,
      },
      {
        x: 615,
        y: 435,
        width: 480,
        height: 330,
        rotation: -1,
        borderRadius: 12,
      },
      {
        x: 615,
        y: 800,
        width: 480,
        height: 330,
        rotation: 1,
        borderRadius: 12,
      },
    ],
  },

  /**
   * =====================================================
   * 3. EDITORIAL GRID
   * =====================================================
   *
   * Karakter:
   * - 4 foto
   * - Asimetris
   * - Satu foto besar
   * - Tiga foto pendamping
   */
  {
    id: "editorial-grid",
    name: "Editorial Grid",
    description: "Kolase editorial asimetris dengan satu foto utama.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 4,
    background: { type: "color", color: "#17212a" },
    frameColor: "#bfd0dc",
    frameWidth: 7,
    decorations: [{ type: "text", x: 600, y: 1160, text: "THE MOMENT", fontSize: 31, fontWeight: 700, color: "#e9eef0" }],
    slots: [
      {
        x: 75,
        y: 75,
        width: 680,
        height: 720,
        rotation: 0,
        borderRadius: 24,
      },
      {
        x: 795,
        y: 75,
        width: 330,
        height: 335,
        rotation: 2,
        borderRadius: 20,
      },
      {
        x: 795,
        y: 445,
        width: 330,
        height: 335,
        rotation: -2,
        borderRadius: 20,
      },
      {
        x: 75,
        y: 830,
        width: 1050,
        height: 295,
        rotation: 0,
        borderRadius: 20,
      },
    ],
  },

  /**
   * =====================================================
   * 4. DIARY
   * =====================================================
   *
   * Karakter:
   * - 5 foto
   * - Scrapbook / diary
   * - Ukuran tidak seragam
   * - Rotation ringan
   */
  {
    id: "diary",
    name: "Diary",
    description: "Kolase seperti halaman diary dengan susunan spontan.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 5,
    background: { type: "color", color: "#eee4d2" },
    frameColor: "#876b55",
    frameWidth: 8,
    decorations: [{ type: "text", x: 600, y: 1145, text: "DEAR DIARY", fontSize: 32, fontWeight: 700, color: "#684f3d" }],
    slots: [
      {
        x: 95,
        y: 105,
        width: 430,
        height: 470,
        rotation: -4,
        borderRadius: 22,
      },
      {
        x: 565,
        y: 85,
        width: 540,
        height: 330,
        rotation: 3,
        borderRadius: 22,
      },
      {
        x: 560,
        y: 455,
        width: 300,
        height: 390,
        rotation: -3,
        borderRadius: 20,
      },
      {
        x: 880,
        y: 465,
        width: 225,
        height: 380,
        rotation: 5,
        borderRadius: 20,
      },
      {
        x: 95,
        y: 620,
        width: 420,
        height: 465,
        rotation: 2,
        borderRadius: 22,
      },
    ],
  },

  /**
   * =====================================================
   * 5. CONTACT SHEET
   * =====================================================
   *
   * Karakter:
   * - 6 foto
   * - Banyak foto
   * - Tetap rapi
   * - Bukan grid 2x3 standar
   *
   * Susunan:
   *
   * ┌───────────────┬───────┐
   * │               │       │
   * │      1        │   2   │
   * │               │       │
   * ├─────────┬─────┴───────┤
   * │    3    │      4      │
   * ├─────────┴─────┬───────┤
   * │       5       │   6   │
   * └───────────────┴───────┘
   */
  {
    id: "contact-sheet",
    name: "Contact Sheet",
    description:
      "Layout editorial dengan satu foto utama dan strip enam foto vertikal.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 6,
    background: { type: "color", color: "#e9e6de" },
    frameColor: "#333638",
    frameWidth: 7,
    decorations: [{ type: "text", x: 600, y: 1155, text: "CONTACT SHEET • 01", fontSize: 28, fontWeight: 700, color: "#343638" }],
    slots: [
      // Foto utama besar di kanan
      {
        x: 535,
        y: 70,
        width: 595,
        height: 1060,
        rotation: 0,
        borderRadius: 25,
      },

      // Strip foto vertikal di kiri
      {
        x: 145,
        y: 165,
        width: 300,
        height: 145,
        rotation: 0,
        borderRadius: 6,
      },
      {
        x: 145,
        y: 330,
        width: 300,
        height: 145,
        rotation: 0,
        borderRadius: 6,
      },
      {
        x: 145,
        y: 495,
        width: 300,
        height: 145,
        rotation: 0,
        borderRadius: 6,
      },
      {
        x: 145,
        y: 660,
        width: 300,
        height: 145,
        rotation: 0,
        borderRadius: 6,
      },
      {
        x: 145,
        y: 825,
        width: 300,
        height: 145,
        rotation: 0,
        borderRadius: 6,
      },
    ],
  },

  /**
   * =====================================================
   * 6. SCRAPBOOK
   * =====================================================
   *
   * Karakter:
   * - 6 foto
   * - Paling bebas
   * - Banyak rotation
   * - Overlap visual nantinya dapat diperkuat
   *   dengan decoration layer
   */
  {
    id: "scrapbook",
    name: "Scrapbook",
    description: "Kolase bebas bergaya scrapbook anak muda.",
    width: TEMPLATE_WIDTH,
    height: TEMPLATE_HEIGHT,
    maxPhotos: 6,
    background: { type: "color", color: "#eee7dc" },
    frameColor: "#d47f6e",
    frameWidth: 9,
    decorations: [{ type: "text", x: 600, y: 1155, text: "GOOD DAYS, KEPT", fontSize: 30, fontWeight: 700, color: "#8a5149" }],
    slots: [
      {
        x: 90,
        y: 90,
        width: 360,
        height: 390,
        rotation: -5,
        borderRadius: 26,
      },
      {
        x: 450,
        y: 75,
        width: 360,
        height: 300,
        rotation: 4,
        borderRadius: 24,
      },
      {
        x: 810,
        y: 110,
        width: 300,
        height: 400,
        rotation: -3,
        borderRadius: 26,
      },
      {
        x: 150,
        y: 500,
        width: 390,
        height: 300,
        rotation: 3,
        borderRadius: 24,
      },
      {
        x: 570,
        y: 405,
        width: 330,
        height: 410,
        rotation: -6,
        borderRadius: 28,
      },
      {
        x: 870,
        y: 600,
        width: 250,
        height: 440,
        rotation: 5,
        borderRadius: 26,
      },
    ],
  },

  {
    id: "mr-and-mrs",
    name: "Mr & Mrs",
    description: "Layout portrait elegan dengan tiga foto vertikal.",
    width: 900,
    height: 1200,
    maxPhotos: 3,
    background: { type: "color", color: "#f5f0e7" },
    frameColor: "#b18a46",
    frameWidth: 8,
    decorations: [
      { type: "text", x: 450, y: 105, text: "MR & MRS", fontSize: 46, fontWeight: 700, color: "#87672d" },
      { type: "text", x: 450, y: 1120, text: "A DAY TO REMEMBER", fontSize: 22, fontWeight: 500, color: "#87672d" },
    ],
    slots: [
      {
        x: 250,
        y: 190,
        width: 400,
        height: 280,
        rotation: 0,
        borderRadius: 4,
      },
      {
        x: 250,
        y: 495,
        width: 400,
        height: 280,
        rotation: 0,
        borderRadius: 4,
      },
      {
        x: 250,
        y: 800,
        width: 400,
        height: 280,
        rotation: 0,
        borderRadius: 4,
      },
    ],
  },
  {
    id: "classic-strip",
    name: "Classic Strip",
    description: "Empat jepretan vertikal seperti photobooth klasik.",
    width: 600,
    height: 1800,
    maxPhotos: 4,
    background: { type: "color", color: "#171717" },
    frameColor: "#fff7e8",
    frameWidth: 7,
    decorations: [{ type: "text", x: 300, y: 1650, text: "SNAPFRAME • PHOTO BOOTH", fontSize: 25, fontWeight: 700, color: "#fff7e8" }],
    slots: [170, 535, 900, 1265].map((y) => ({ x: 65, y, width: 470, height: 300, borderRadius: 8 })),
  },
  {
    id: "bookmark",
    name: "The Bookmark",
    description: "Strip dua foto panjang dengan ruang tipografi luas.",
    width: 600,
    height: 1600,
    maxPhotos: 2,
    background: { type: "color", color: "#e8ddc8" },
    frameColor: "#fffaf0",
    frameWidth: 12,
    decorations: [
      { type: "text", x: 300, y: 170, text: "A LITTLE MEMORY", fontSize: 30, fontWeight: 700, color: "#66513e" },
      { type: "text", x: 300, y: 1370, text: "KEEP THIS CLOSE", fontSize: 25, fontWeight: 600, color: "#66513e" },
    ],
    slots: [430, 830].map((y) => ({ x: 55, y, width: 490, height: 350, borderRadius: 14 })),
  },
  {
    id: "square-grid",
    name: "Square Grid",
    description: "Kolase empat foto yang rapi dan simetris.",
    width: 1200,
    height: 1200,
    maxPhotos: 4,
    background: { type: "color", color: "#f0ece5" },
    frameColor: "#ffffff",
    frameWidth: 12,
    decorations: [{ type: "text", x: 600, y: 1150, text: "THE GOOD TIMES", fontSize: 24, fontWeight: 700, color: "#5c5145" }],
    slots: [
      { x: 55, y: 55, width: 515, height: 515, borderRadius: 8 },
      { x: 630, y: 55, width: 515, height: 515, borderRadius: 8 },
      { x: 55, y: 630, width: 515, height: 515, borderRadius: 8 },
      { x: 630, y: 630, width: 515, height: 515, borderRadius: 8 },
    ],
  },
  {
    id: "brady-bunch",
    name: "Brady Bunch 3×3",
    description: "Sembilan potret kecil untuk pose berurutan dan ramai.",
    width: 1200,
    height: 1600,
    maxPhotos: 9,
    background: { type: "color", color: "#f5c84c" },
    frameColor: "#fff8e8",
    frameWidth: 8,
    decorations: [{ type: "text", x: 600, y: 1510, text: "THE WHOLE CREW", fontSize: 32, fontWeight: 700, color: "#27221a" }],
    slots: [
      ...[0, 1, 2].flatMap((row) =>
        [0, 1, 2].map((column) => ({
          x: 65 + column * 365,
          y: 90 + row * 455,
          width: 340,
          height: 415,
          borderRadius: 10,
        })),
      ),
    ],
  },
  {
    id: "split-mirror",
    name: "Split Mirror",
    description: "Dua potret berdampingan dalam frame diptych.",
    width: 1200,
    height: 1500,
    maxPhotos: 2,
    background: { type: "color", color: "#1a1b20" },
    frameColor: "#f4d88c",
    frameWidth: 10,
    decorations: [{ type: "text", x: 600, y: 80, text: "SAME MOMENT • TWO VIEWS", fontSize: 25, fontWeight: 700, color: "#f4d88c" }],
    slots: [
      { x: 65, y: 150, width: 515, height: 1280, borderRadius: 12 },
      { x: 620, y: 150, width: 515, height: 1280, borderRadius: 12 },
    ],
  },
  {
    id: "coquette",
    name: "Coquette",
    description: "Pita, hati, dan palet balletcore merah muda.",
    width: 1200,
    height: 1600,
    maxPhotos: 3,
    background: { type: "color", color: "#f8e6eb" },
    frameColor: "#fff8fa",
    frameWidth: 15,
    decorations: [
      { type: "image", x: 0, y: 0, width: 1200, height: 1600, src: "/frames/coquette.svg", fit: "cover" },
      { type: "text", x: 600, y: 105, text: "♡  PRETTY LITTLE MOMENTS  ♡", fontSize: 31, fontWeight: 700, color: "#a95170" },
      { type: "text", x: 600, y: 1510, text: "WITH LOVE, ALWAYS", fontSize: 24, fontWeight: 600, color: "#a95170" },
      { type: "shape", shape: "circle", x: 65, y: 70, width: 26, height: 26, fill: "#d786a0" },
      { type: "shape", shape: "circle", x: 1135, y: 1530, width: 26, height: 26, fill: "#d786a0" },
    ],
    slots: [
      { x: 100, y: 240, width: 455, height: 570, rotation: -3, borderRadius: 18 },
      { x: 645, y: 240, width: 455, height: 570, rotation: 3, borderRadius: 18 },
      { x: 365, y: 850, width: 470, height: 570, rotation: -1, borderRadius: 18 },
    ],
  },
  {
    id: "y2k",
    name: "Y2K Chrome",
    description: "Chrome, hot pink, bintang, dan energi awal 2000-an.",
    width: 1200,
    height: 1600,
    maxPhotos: 4,
    background: { type: "color", color: "#c8d0da" },
    frameColor: "#ff4fa0",
    frameWidth: 12,
    decorations: [
      { type: "image", x: 0, y: 0, width: 1200, height: 1600, src: "/frames/y2k.svg", fit: "cover" },
      { type: "text", x: 600, y: 95, text: "★ Y2K FOREVER ★", fontSize: 40, fontWeight: 800, color: "#f3288c" },
      { type: "text", x: 600, y: 1515, text: "DIGITAL DREAMS • 2000", fontSize: 26, fontWeight: 700, color: "#343b4d" },
      { type: "shape", shape: "rectangle", x: 0, y: 0, width: 1200, height: 28, fill: "#f3288c" },
    ],
    slots: [
      { x: 65, y: 180, width: 515, height: 570, rotation: -2, borderRadius: 20 },
      { x: 620, y: 180, width: 515, height: 570, rotation: 2, borderRadius: 20 },
      { x: 65, y: 825, width: 515, height: 570, rotation: 2, borderRadius: 20 },
      { x: 620, y: 825, width: 515, height: 570, rotation: -2, borderRadius: 20 },
    ],
  },
  {
    id: "magazine-cover",
    name: "Magazine Cover",
    description: "Sampul editorial dengan judul dan headline foto.",
    width: 1200,
    height: 1600,
    maxPhotos: 1,
    background: { type: "color", color: "#eee9df" },
    frameColor: "#282622",
    frameWidth: 5,
    decorations: [
      { type: "text", x: 600, y: 100, text: "SNAPFRAME", fontSize: 76, fontWeight: 800, color: "#24211e" },
      { type: "text", x: 600, y: 1500, text: "THE MOMENT ISSUE • 01", fontSize: 28, fontWeight: 700, color: "#24211e" },
      { type: "shape", shape: "line", x: 100, y: 170, width: 1000, height: 0, stroke: "#a87b54", strokeWidth: 4 },
    ],
    slots: [{ x: 100, y: 220, width: 1000, height: 1210, borderRadius: 4 }],
  },
  {
    id: "windows95",
    name: "Retro OS",
    description: "Jendela komputer retro lengkap dengan title bar.",
    width: 1200,
    height: 1500,
    maxPhotos: 1,
    background: { type: "color", color: "#c6c9c3" },
    frameColor: "#f3f3ed",
    frameWidth: 12,
    decorations: [
      { type: "image", x: 0, y: 0, width: 1200, height: 1500, src: "/frames/windows95.svg", fit: "cover" },
      { type: "text", x: 420, y: 142, text: "SnapFrame.exe", fontSize: 32, fontWeight: 700, color: "#ffffff" },
      { type: "text", x: 600, y: 1405, text: "ALL SYSTEMS: FEELING CUTE", fontSize: 25, fontWeight: 700, color: "#173f91" },
    ],
    slots: [{ x: 110, y: 250, width: 980, height: 1080, borderRadius: 2 }],
  },
  {
    id: "botanical",
    name: "Botanical",
    description: "Sage, eucalyptus, dan sentuhan earthy yang lembut.",
    width: 1200,
    height: 1600,
    maxPhotos: 3,
    background: { type: "color", color: "#dce2d4" },
    frameColor: "#f6f0e4",
    frameWidth: 12,
    decorations: [
      { type: "image", x: 0, y: 0, width: 1200, height: 1600, src: "/frames/botanical.svg", fit: "cover" },
      { type: "text", x: 600, y: 90, text: "✿  GROWING MEMORIES  ✿", fontSize: 32, fontWeight: 700, color: "#52634d" },
      { type: "text", x: 600, y: 1515, text: "ROOTED IN THIS MOMENT", fontSize: 23, fontWeight: 600, color: "#52634d" },
    ],
    slots: [
      { x: 130, y: 180, width: 940, height: 380, borderRadius: 18 },
      { x: 130, y: 610, width: 940, height: 380, borderRadius: 18 },
      { x: 130, y: 1040, width: 940, height: 380, borderRadius: 18 },
    ],
  },
  {
    id: "arcade-8bit",
    name: "Arcade 8-Bit",
    description: "Frame neon dengan warna mesin arcade retro.",
    width: 1200,
    height: 1500,
    maxPhotos: 1,
    background: { type: "color", color: "#17132c" },
    frameColor: "#58f6dc",
    frameWidth: 18,
    decorations: [
      { type: "image", x: 0, y: 0, width: 1200, height: 1500, src: "/frames/arcade.svg", fit: "cover" },
      { type: "text", x: 600, y: 115, text: "INSERT MEMORY", fontSize: 45, fontWeight: 800, color: "#ff5bce" },
      { type: "text", x: 600, y: 1400, text: "PLAYER 1 • READY", fontSize: 30, fontWeight: 700, color: "#58f6dc" },
      { type: "shape", shape: "circle", x: 160, y: 1420, width: 42, height: 42, fill: "#ff5bce" },
      { type: "shape", shape: "circle", x: 1040, y: 1420, width: 42, height: 42, fill: "#ff5bce" },
    ],
    slots: [{ x: 100, y: 220, width: 1000, height: 1100, borderRadius: 5 }],
  },
];

export function getTemplate(id: TemplateId): PhotoTemplate {
  return TEMPLATES.find((template) => template.id === id) ?? TEMPLATES[0];
}

export function getRecommendedTemplate(
  photoCount: number,
  preferredId: TemplateId,
): PhotoTemplate {
  const preferred = getTemplate(preferredId);
  const count = Math.max(1, photoCount);

  if (preferred.slots.length >= count) {
    return preferred;
  }

  return (
    TEMPLATES.filter((template) => template.slots.length >= count).sort(
      (first, second) => first.slots.length - second.slots.length,
    )[0] ?? TEMPLATES.reduce((largest, template) =>
      template.slots.length > largest.slots.length ? template : largest,
    )
  );
}
