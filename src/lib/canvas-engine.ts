import type {
  FilterId,
  PhotoTemplate,
  TemplateDecoration,
  TemplateId,
  TemplateSlot,
} from "@/types/photo";

import { getTemplate } from "@/data/templates";
import { getFilter } from "@/data/filters";
import { loadImage } from "./image-loader";

export interface CanvasRenderOptions {
  images: string[];
  template: TemplateId;
  filter: FilterId;
  width: number;
  height: number;
  quality?: number;
}

interface RenderSlot {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  borderRadius: number;
}

const DEFAULT_WIDTH = 1600;
const DEFAULT_HEIGHT = 1200;
const DEFAULT_QUALITY = 0.92;

const BACKGROUND = "#050505";

/**
 * Mengubah slot template dari koordinat desain asli
 * menjadi koordinat canvas output.
 *
 * Contoh:
 *
 * Template:
 * 1200 x 1200
 *
 * Output:
 * 1600 x 1200
 *
 * Maka koordinat X dan width akan mengikuti scale X,
 * sedangkan koordinat Y dan height mengikuti scale Y.
 *
 * Dengan cara ini template selalu menjadi sumber koordinat
 * utama, bukan ukuran canvas output.
 */
function scaleTemplateSlot(
  slot: TemplateSlot,
  template: PhotoTemplate,
  width: number,
  height: number,
): RenderSlot {
  const scaleX = width / template.width;
  const scaleY = height / template.height;

  const averageScale = (scaleX + scaleY) / 2;

  return {
    x: slot.x * scaleX,
    y: slot.y * scaleY,
    width: slot.width * scaleX,
    height: slot.height * scaleY,
    rotation: slot.rotation ?? 0,
    borderRadius: Math.max(0, (slot.borderRadius ?? 0) * averageScale),
  };
}

/**
 * Menggambar background dasar canvas.
 *
 * Untuk saat ini template menggunakan background polos.
 * Sistem ini sengaja dibuat terpisah supaya nantinya background
 * template dapat memiliki warna, gradient, texture, atau asset
 * tanpa mengubah renderer foto.
 */
function drawBackground(
  context: CanvasRenderingContext2D,
  template: PhotoTemplate,
  width: number,
  height: number,
): void {
  context.save();

  context.filter = "none";
  context.fillStyle = template.background?.color ?? BACKGROUND;
  context.fillRect(0, 0, width, height);

  context.restore();
}

/**
 * Menghasilkan path rounded rectangle.
 *
 * Radius akan dibatasi agar tidak lebih besar dari setengah
 * ukuran slot.
 */
function createRoundedRectPath(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const safeRadius = Math.min(Math.max(radius, 0), width / 2, height / 2);

  context.beginPath();

  if (safeRadius === 0) {
    context.rect(x, y, width, height);
    return;
  }

  context.moveTo(x + safeRadius, y);

  context.lineTo(x + width - safeRadius, y);

  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);

  context.lineTo(x + width, y + height - safeRadius);

  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - safeRadius,
    y + height,
  );

  context.lineTo(x + safeRadius, y + height);

  context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);

  context.lineTo(x, y + safeRadius);

  context.quadraticCurveTo(x, y, x + safeRadius, y);

  context.closePath();
}

/**
 * Menggambar foto menggunakan mode "cover".
 *
 * Foto akan memenuhi seluruh slot tanpa distorsi.
 *
 * Jika rasio foto berbeda dengan rasio slot,
 * bagian foto yang berlebih akan dipotong dari tengah.
 */
function drawCoverImage(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  slot: RenderSlot,
): void {
  if (image.naturalWidth <= 0 || image.naturalHeight <= 0) {
    return;
  }

  if (slot.width <= 0 || slot.height <= 0) {
    return;
  }

  const imageRatio = image.naturalWidth / image.naturalHeight;

  const slotRatio = slot.width / slot.height;

  let sourceWidth = image.naturalWidth;
  let sourceHeight = image.naturalHeight;

  let sourceX = 0;
  let sourceY = 0;

  /**
   * Foto lebih lebar daripada slot.
   *
   * Potong bagian kiri dan kanan.
   */
  if (imageRatio > slotRatio) {
    sourceWidth = image.naturalHeight * slotRatio;

    sourceX = (image.naturalWidth - sourceWidth) / 2;
  } else {
    /**
     * Foto lebih tinggi daripada slot.
     *
     * Potong bagian atas dan bawah.
     */
    sourceHeight = image.naturalWidth / slotRatio;

    sourceY = (image.naturalHeight - sourceHeight) / 2;
  }

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    slot.x,
    slot.y,
    slot.width,
    slot.height,
  );
}

/**
 * Merender satu foto ke dalam satu slot template.
 *
 * Urutan proses:
 *
 * 1. Save context
 * 2. Pindah ke pusat slot
 * 3. Apply rotation
 * 4. Buat clipping rounded corner
 * 5. Gambar foto dengan cover
 * 6. Restore context
 *
 * Rotation dilakukan terhadap pusat slot,
 * bukan terhadap sudut kiri atas.
 */
function renderPhotoSlot(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  slot: RenderSlot,
): void {
  context.save();

  /**
   * Pusat slot.
   */
  const centerX = slot.x + slot.width / 2;

  const centerY = slot.y + slot.height / 2;

  /**
   * Pindahkan origin canvas ke pusat slot.
   */
  context.translate(centerX, centerY);

  /**
   * Rotation menggunakan derajat dari template.
   */
  const radians = (slot.rotation * Math.PI) / 180;

  context.rotate(radians);

  /**
   * Setelah origin dipindahkan ke tengah,
   * slot berada relatif terhadap pusat:
   *
   * -width / 2
   * -height / 2
   */
  const localX = -slot.width / 2;

  const localY = -slot.height / 2;

  /**
   * Buat clipping path rounded corner.
   */
  createRoundedRectPath(
    context,
    localX,
    localY,
    slot.width,
    slot.height,
    slot.borderRadius,
  );

  context.clip();

  /**
   * Render foto menggunakan cover.
   */
  drawCoverImage(context, image, {
    ...slot,
    x: localX,
    y: localY,
  });

  context.restore();
}

/**
 * Render decoration/template overlay.
 *
 * Saat ini PhotoTemplate belum mempunyai properti
 * "decorations", sehingga fungsi ini sengaja kosong.
 *
 * Fungsi tetap disediakan sebagai fondasi B6 agar ketika
 * decorations ditambahkan ke PhotoTemplate, renderer
 * tidak perlu dirombak lagi.
 */
async function drawTemplateDecorations(
  context: CanvasRenderingContext2D,
  template: PhotoTemplate,
  width: number,
  height: number,
): Promise<void> {
  const scaleX = width / template.width;
  const scaleY = height / template.height;
  const averageScale = (scaleX + scaleY) / 2;

  if (template.frameColor && template.frameWidth) {
    template.slots.forEach((slot) => {
      const scaled = scaleTemplateSlot(slot, template, width, height);
      context.save();
      context.translate(scaled.x + scaled.width / 2, scaled.y + scaled.height / 2);
      context.rotate((scaled.rotation * Math.PI) / 180);
      context.lineWidth = template.frameWidth! * averageScale;
      context.strokeStyle = template.frameColor!;
      createRoundedRectPath(context, -scaled.width / 2, -scaled.height / 2, scaled.width, scaled.height, scaled.borderRadius);
      context.stroke();
      context.restore();
    });
  }

  const decorations = [...(template.decorations ?? [])].sort(
    (first, second) => (first.zIndex ?? 0) - (second.zIndex ?? 0),
  );
  for (const decoration of decorations) {
    await drawDecoration(context, decoration, scaleX, scaleY, averageScale);
  }
}

async function drawDecoration(
  context: CanvasRenderingContext2D,
  decoration: TemplateDecoration,
  scaleX: number,
  scaleY: number,
  averageScale: number,
): Promise<void> {
  const x = decoration.x * scaleX;
  const y = decoration.y * scaleY;
  const decorationWidth = (decoration.width ?? 0) * scaleX;
  const decorationHeight = (decoration.height ?? 0) * scaleY;

  context.save();
  context.globalAlpha = decoration.opacity ?? 1;
  context.translate(x, y);
  context.rotate(((decoration.rotation ?? 0) * Math.PI) / 180);

  if (decoration.type === "text") {
    context.fillStyle = decoration.color ?? "#ffffff";
    context.textAlign = decoration.textAlign ?? "center";
    context.textBaseline = decoration.textBaseline ?? "middle";
    context.font = `${decoration.fontWeight ?? 400} ${decoration.fontSize * averageScale}px ${decoration.fontFamily ?? "sans-serif"}`;
    context.fillText(decoration.text, 0, 0, decorationWidth || undefined);
  } else if (decoration.type === "shape") {
    context.beginPath();
    if (decoration.shape === "circle") {
      context.ellipse(0, 0, decorationWidth / 2, decorationHeight / 2, 0, 0, Math.PI * 2);
    } else if (decoration.shape === "line") {
      context.moveTo(0, 0);
      context.lineTo(decorationWidth, decorationHeight);
    } else {
      createRoundedRectPath(context, 0, 0, decorationWidth, decorationHeight, (decoration.borderRadius ?? 0) * averageScale);
    }
    if (decoration.fill) {
      context.fillStyle = decoration.fill;
      context.fill();
    }
    if (decoration.stroke) {
      context.strokeStyle = decoration.stroke;
      context.lineWidth = (decoration.strokeWidth ?? 1) * averageScale;
      context.stroke();
    }
  } else {
    try {
      const image = await loadImage(decoration.src);
      context.drawImage(image, 0, 0, decorationWidth, decorationHeight);
    } catch {
      // Skip an unavailable decoration and still export the photo.
    }
  }

  context.restore();
}

function applyCanvasEffect(
  context: CanvasRenderingContext2D,
  template: PhotoTemplate,
  effect:
    | "thermal"
    | "vhs"
    | "pop-art"
    | "fisheye"
    | "film-grain"
    | undefined,
  photoCount: number,
  width: number,
  height: number,
): void {
  if (!effect) return;

  try {
    const frame = context.getImageData(0, 0, width, height);
    const source = new Uint8ClampedArray(frame.data);
    const slots = template.slots.slice(0, photoCount).map((slot) => {
      const scaled = scaleTemplateSlot(slot, template, width, height);
      const radians = (scaled.rotation * Math.PI) / 180;
      return {
        ...scaled,
        centerX: scaled.x + scaled.width / 2,
        centerY: scaled.y + scaled.height / 2,
        cosine: Math.cos(radians),
        sine: Math.sin(radians),
      };
    });
    const insidePhoto = (x: number, y: number) =>
      slots.some((slot) => {
        const dx = x - slot.centerX;
        const dy = y - slot.centerY;
        const localX = dx * slot.cosine + dy * slot.sine;
        const localY = -dx * slot.sine + dy * slot.cosine;
        return Math.abs(localX) <= slot.width / 2 && Math.abs(localY) <= slot.height / 2;
      });

    const thermalStops = [
      [14, 24, 126],
      [20, 139, 230],
      [40, 207, 136],
      [246, 220, 55],
      [235, 43, 35],
    ];

    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!insidePhoto(x + 0.5, y + 0.5)) continue;
        const index = (y * width + x) * 4;
        const red = source[index];
        const green = source[index + 1];
        const blue = source[index + 2];

        if (effect === "thermal") {
          const brightness = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
          const position = brightness * (thermalStops.length - 1);
          const start = Math.floor(position);
          const mix = position - start;
          const first = thermalStops[start];
          const second = thermalStops[Math.min(start + 1, thermalStops.length - 1)];
          frame.data[index] = first[0] + (second[0] - first[0]) * mix;
          frame.data[index + 1] = first[1] + (second[1] - first[1]) * mix;
          frame.data[index + 2] = first[2] + (second[2] - first[2]) * mix;
        } else if (effect === "vhs") {
          const shift = Math.min(5, Math.max(2, Math.floor(width / 240)));
          const redIndex = (y * width + Math.max(0, x - shift)) * 4;
          const blueIndex = (y * width + Math.min(width - 1, x + shift)) * 4;
          const scanline = y % 5 === 0 ? 0.68 : 1;
          frame.data[index] = source[redIndex] * scanline;
          frame.data[index + 1] = green * scanline;
          frame.data[index + 2] = source[blueIndex + 2] * scanline;
        } else if (effect === "pop-art") {
          const halftone = (Math.floor(x / 3) + Math.floor(y / 3)) % 4 === 0;
          const shade = halftone ? 0.58 : 1;
          frame.data[index] = Math.round(red / 85) * 85 * shade;
          frame.data[index + 1] = Math.round(green / 85) * 85 * shade;
          frame.data[index + 2] = Math.round(blue / 85) * 85 * shade;
        } else if (effect === "film-grain") {
          const seed = (x * 374761393 + y * 668265263) | 0;
          const noise = (((seed ^ (seed >>> 13)) * 1274126177) & 255) / 255;
          const amount = (noise - 0.5) * 34;
          frame.data[index] = red + amount;
          frame.data[index + 1] = green + amount;
          frame.data[index + 2] = blue + amount;
        } else if (effect === "fisheye") {
          const slot = slots.find((candidate) => {
            const dx = x + 0.5 - candidate.centerX;
            const dy = y + 0.5 - candidate.centerY;
            const localX = dx * candidate.cosine + dy * candidate.sine;
            const localY = -dx * candidate.sine + dy * candidate.cosine;
            return Math.abs(localX) <= candidate.width / 2 && Math.abs(localY) <= candidate.height / 2;
          });
          if (!slot) continue;
          const dx = x + 0.5 - slot.centerX;
          const dy = y + 0.5 - slot.centerY;
          const localX = dx * slot.cosine + dy * slot.sine;
          const localY = -dx * slot.sine + dy * slot.cosine;
          const nx = localX / (slot.width / 2);
          const ny = localY / (slot.height / 2);
          const radius = Math.hypot(nx, ny);
          const boundedRadius = Math.min(1, radius);
          const sourceRadius = Math.tan(boundedRadius * Math.atan(1.45)) / 1.45;
          const radialScale = radius > 0 ? sourceRadius / radius : 1;
          const sourceLocalX = nx * radialScale * slot.width / 2;
          const sourceLocalY = ny * radialScale * slot.height / 2;
          const sourceX = slot.centerX + sourceLocalX * slot.cosine - sourceLocalY * slot.sine;
          const sourceY = slot.centerY + sourceLocalX * slot.sine + sourceLocalY * slot.cosine;
          const sourceIndex = (Math.max(0, Math.min(height - 1, Math.round(sourceY))) * width + Math.max(0, Math.min(width - 1, Math.round(sourceX)))) * 4;
          frame.data[index] = source[sourceIndex];
          frame.data[index + 1] = source[sourceIndex + 1];
          frame.data[index + 2] = source[sourceIndex + 2];
        }
      }
    }

    context.putImageData(frame, 0, 0);
  } catch {
    // Keep the regular filtered export if pixel processing is unavailable.
  }
}

/**
 * Validasi template sebelum proses rendering.
 *
 * Template harus memiliki:
 *
 * - width > 0
 * - height > 0
 * - minimal satu slot
 * - jumlah slot tidak melebihi maxPhotos
 */
function validateTemplate(template: PhotoTemplate): void {
  if (!Number.isFinite(template.width) || template.width <= 0) {
    throw new Error(`Invalid template width for "${template.id}".`);
  }

  if (!Number.isFinite(template.height) || template.height <= 0) {
    throw new Error(`Invalid template height for "${template.id}".`);
  }

  if (template.slots.length === 0) {
    throw new Error(
      `Template "${template.id}" does not contain any photo slots.`,
    );
  }

  if (template.slots.length > template.maxPhotos) {
    throw new Error(
      `Template "${template.id}" contains more slots than maxPhotos.`,
    );
  }
}

/**
 * Render final SnapFrame.
 *
 * Pipeline:
 *
 * 1. Ambil template
 * 2. Validasi template
 * 3. Buat canvas output
 * 4. Render background
 * 5. Load foto
 * 6. Render foto berdasarkan slot
 * 7. Render decoration/template overlay
 * 8. Export JPEG
 *
 * Koordinat foto selalu berasal dari template.
 */
export async function renderPhotoComposition(
  options: CanvasRenderOptions,
): Promise<string> {
  const width = options.width ?? DEFAULT_WIDTH;

  const height = options.height ?? DEFAULT_HEIGHT;

  const quality = options.quality ?? DEFAULT_QUALITY;

  if (!Number.isFinite(width) || width <= 0) {
    throw new Error("Canvas width must be greater than zero.");
  }

  if (!Number.isFinite(height) || height <= 0) {
    throw new Error("Canvas height must be greater than zero.");
  }

  if (!Number.isFinite(quality) || quality < 0 || quality > 1) {
    throw new Error("Canvas quality must be between 0 and 1.");
  }

  if (!Array.isArray(options.images) || options.images.length === 0) {
    throw new Error("At least one photo is required.");
  }

  /**
   * Template menjadi sumber layout utama.
   */
  const template = getTemplate(options.template);

  validateTemplate(template);

  /**
   * Jumlah foto ditentukan oleh jumlah slot template.
   *
   * Tidak boleh melebihi maxPhotos.
   */
  const requiredCount = Math.min(template.slots.length, template.maxPhotos);

  const imagesToRender = options.images.slice(0, requiredCount);

  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", {
    alpha: false,
  });

  if (!context) {
    canvas.width = 1;
    canvas.height = 1;

    throw new Error("Canvas rendering is not supported.");
  }

  try {
    /**
     * =====================================================
     * B6. BACKGROUND
     * =====================================================
     */
    drawBackground(context, template, width, height);

    /**
     * Load seluruh foto secara paralel.
     */
    const images = await Promise.all(
      imagesToRender.map((src) => loadImage(src)),
    );

    /**
     * Filter foto.
     */
    const filter = getFilter(options.filter);

    /**
     * =====================================================
     * B7 + B8. RENDER PHOTO SLOTS
     * =====================================================
     *
     * Setiap slot template dikonversi dari koordinat
     * template ke koordinat canvas output.
     */
    template.slots.forEach((templateSlot, index) => {
      const image = images[index];

      if (!image) {
        return;
      }

      const renderSlot = scaleTemplateSlot(
        templateSlot,
        template,
        width,
        height,
      );

      /**
       * Filter hanya berlaku pada foto.
       */
      context.save();

      context.filter = filter.css;

      renderPhotoSlot(context, image, renderSlot);

      context.restore();
    });

    applyCanvasEffect(
      context,
      template,
      filter.effect,
      images.length,
      width,
      height,
    );

    /**
     * =====================================================
     * B6. TEMPLATE DECORATION
     * =====================================================
     *
     * Decoration berada di atas foto.
     *
     * Ini penting untuk template seperti scrapbook:
     *
     * foto
     *   ↓
     * sticker / tape / border / doodle
     */
    await drawTemplateDecorations(context, template, width, height);

    /**
     * Pastikan filter kembali normal.
     */
    context.filter = "none";

    /**
     * Export final image.
     */
    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    /**
     * Reset context sebelum canvas dilepas.
     */
    context.filter = "none";

    /**
     * Lepaskan resource canvas.
     */
    canvas.width = 1;
    canvas.height = 1;
  }
}
