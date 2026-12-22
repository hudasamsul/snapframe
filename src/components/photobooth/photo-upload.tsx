"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";

interface PhotoUploadProps {
  onFiles: (dataUrls: string[]) => void;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("File tidak dapat dibaca."));
    };
    reader.onerror = () => reject(new Error("File tidak dapat dibaca."));
    reader.readAsDataURL(file);
  });
}

export function PhotoUpload({ onFiles }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    setError("");

    const validFiles = files.filter((file) => file.type.startsWith("image/"));
    if (validFiles.length !== files.length) {
      setError("Pilih file gambar yang didukung.");
    }
    if (validFiles.some((file) => file.size > MAX_FILE_SIZE)) {
      setError("Ukuran setiap foto maksimal 10 MB.");
    }

    const withinLimit = validFiles.filter((file) => file.size <= MAX_FILE_SIZE);
    try {
      const dataUrls = await Promise.all(withinLimit.map(readAsDataUrl));
      if (dataUrls.length) onFiles(dataUrls);
    } catch {
      setError("Foto gagal dibaca. Coba pilih file lain.");
    }
  };

  return (
    <div className="mt-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        aria-label="Pilih foto dari perangkat"
        onChange={handleChange}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/8 px-3 text-xs text-zinc-400 transition-colors hover:border-white/15 hover:text-white"
      >
        <ImagePlus aria-hidden="true" className="size-4" />
        Tambahkan foto dari perangkat
      </button>
      <p className="mt-2 text-center text-[10px] text-zinc-700">
        Gambar maksimal 10 MB per file. Foto tetap diproses di browser.
      </p>
      {error && (
        <p role="alert" className="mt-2 text-center text-xs text-amber-300">
          {error}
        </p>
      )}
    </div>
  );
}
