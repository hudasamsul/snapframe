"use client";

import { ArrowDownToLine, ArrowLeft, AlertCircle, RotateCcw,} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { LoadingState } from "@/components/shared/loading-state";
import { usePhotoSession } from "@/hooks/use-photo-session";
import { createPhotoFileName, downloadDataUrl } from "@/lib/download";

export default function DownloadPage() {
  const params = useParams<{
    id: string;
  }>();

  const { session, hydrated, getDownloadResult } = usePhotoSession();

  const image = hydrated ? getDownloadResult(params.id) : null;

  if (!hydrated) {
    return (
      <LoadingState
        title="Loading your photo..."
        description="Checking this private browser session."
      />
    );
  }

  if (!image) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
        <div className="w-full max-w-sm text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03]">
            <AlertCircle className="size-5 text-zinc-500" />
          </div>

          <h1 className="text-lg font-semibold tracking-tight">
            Photo not available
          </h1>

          <p className="mt-2 text-sm leading-6 text-zinc-600">
            This download link belongs to another browser session, or the
            session has already ended.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Create Another
          </Link>
        </div>
      </main>
    );
  }

  const fileName = createPhotoFileName(session.userName);

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-8 text-white sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col">
        <header className="mb-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            SnapFrame
          </Link>
        </header>

        <div className="overflow-hidden rounded-2xl border border-white/8 bg-[#0B0B0B]">
          <img
            src={image}
            alt="Your SnapFrame photo"
            className="block h-auto w-full"
          />
        </div>

        <div className="mt-6 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Your SnapFrame
          </h1>

          <p className="mt-2 text-sm text-zinc-600">
            Your photo is ready to save.
          </p>

          <button
            type="button"
            onClick={() => downloadDataUrl(image, fileName)}
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
          >
            <ArrowDownToLine aria-hidden="true" className="size-4" />
            Download Photo
          </button>

          <div className="mt-4">
            <Link
              href="/"
              className="text-xs text-zinc-600 transition-colors hover:text-zinc-300"
            >
              Create another photo
            </Link>
          </div>
        </div>

        <footer className="mt-10 text-center text-[10px] text-zinc-700">
          This photo is available only in the current browser session.
        </footer>
      </div>
    </main>
  );
}
