"use client";

import {
  ArrowDownToLine,
  Check,
  Copy,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface ResultViewProps {
  image: string;
  userName: string;
  downloadUrl: string;
  fileName: string;
  onDownload: () => void;
  onCreateAnother: () => void;
}

export function ResultView({
  image,
  userName,
  downloadUrl,
  fileName,
  onDownload,
  onCreateAnother,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(downloadUrl);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-600">
              SnapFrame
            </p>

            <h1 className="mt-2 text-xl font-semibold tracking-tight">
              Foto Anda sudah siap.
            </h1>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-500 sm:flex">
            <ShieldCheck className="size-3.5" />
            Processed locally
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <section className="overflow-hidden rounded-2xl border border-white/8 bg-[#0B0B0B]">
            <div className="relative">
              <img
                src={image}
                alt={`Final SnapFrame photo${
                  userName ? ` for ${userName}` : ""
                }`}
                className="block h-auto w-full"
              />
            </div>
          </section>

          <aside className="rounded-2xl border border-white/8 bg-white/[0.015] p-5">
            <div className="mb-6">
              <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-white text-black">
                <Check aria-hidden="true" className="size-5" />
              </div>

              <h2 className="text-sm font-medium text-white">
                Siap untuk diunduh
              </h2>

              <p className="mt-2 text-xs leading-5 text-zinc-600">
                Klik Download Photo untuk mengunduh foto Anda, atau Create Another untuk membuat foto baru.
              </p>
            </div>

            <div className="space-y-2">
              <motion.button
                type="button"
                onClick={onDownload}
                whileTap={{
                  scale: 0.98,
                }}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                <ArrowDownToLine aria-hidden="true" className="size-4" />
                Download Photo
              </motion.button>

              <button
                type="button"
                onClick={onCreateAnother}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/8 px-4 text-sm text-zinc-400 transition-colors hover:border-white/15 hover:text-white"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                Create Another
              </button>
            </div>

            <div className="mt-6 border-t border-white/6 pt-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Download filename
                  </p>

                  <p className="mt-1 break-all text-[10px] text-zinc-700">
                    {fileName}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/6 bg-white/[0.02] p-4">
              <p className="text-xs font-medium text-zinc-400">QR download</p>

              <p className="mt-2 text-[11px] leading-5 text-zinc-600">
                Cross-device QR download is not enabled yet because this
                privacy-first MVP does not upload your photo to remote storage.
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/8 text-xs text-zinc-500 transition-colors hover:border-white/15 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="size-3.5" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="size-3.5" />
                    Copy local link
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>

        <footer className="mt-8 flex items-center justify-center text-center text-[10px] text-zinc-700">
          Your photos stay in this browser session.
        </footer>
      </div>
    </main>
  );
}
