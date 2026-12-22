"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";

import { PhotoEditor } from "@/components/editor/photo-editor";
import { usePhotoSession } from "@/hooks/use-photo-session";

export default function EditPage() {
  const router = useRouter();

  const {
    session,
    hydrated,
    setSelectedTemplate,
    setSelectedFilter,
    createDownloadResult,
  } = usePhotoSession();

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (session.photos.length === 0) {
      router.replace("/photobooth");
    }
  }, [hydrated, router, session.photos.length]);

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div
          className="size-5 animate-spin rounded-full border-2 border-white/10 border-t-white"
          aria-label="Loading"
        />
      </main>
    );
  }

  if (session.photos.length === 0) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-6 lg:px-8">
        <header className="mb-7 flex items-center justify-between border-b border-white/6 pb-5">
          <button
            type="button"
            onClick={() => router.push("/photobooth")}
            className="flex min-h-11 items-center gap-2 rounded-lg pr-3 text-sm text-zinc-500 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />

            <span className="hidden sm:inline">Back to Camera</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white text-black">
              <Pencil aria-hidden="true" className="size-3.5" />
            </span>

            <span className="text-sm font-semibold tracking-tight">
              Edit Photo
            </span>
          </div>

          <div className="min-w-11 text-right">
            <span className="text-xs text-zinc-600">
              {session.userName || "SnapFrame"}
            </span>
          </div>
        </header>

        <PhotoEditor
          photos={session.photos}
          initialTemplate={session.selectedTemplate}
          initialFilter={session.selectedFilter}
          onTemplateChange={setSelectedTemplate}
          onFilterChange={setSelectedFilter}
          onGenerate={(image) => {
            const id = createDownloadResult(image);

            if (!id) {
              console.error("SnapFrame: Failed to create download result.");

              return;
            }

            router.push(`/result?id=${encodeURIComponent(id)}`);
          }}
        />
      </div>
    </main>
  );
}
