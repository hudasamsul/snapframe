function sanitizeFileName(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s-_]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase()
    .slice(0, 40);
}

export function createPhotoFileName(userName: string): string {
  const safeName = sanitizeFileName(userName);

  if (!safeName) {
    return "snapframe-photo.jpg";
  }

  return `snapframe-${safeName}.jpg`;
}

export function downloadDataUrl(dataUrl: string, fileName: string): void {
  const anchor = document.createElement("a");

  anchor.href = dataUrl;
  anchor.download = fileName;
  anchor.rel = "noopener";

  document.body.appendChild(anchor);

  anchor.click();

  anchor.remove();
}
