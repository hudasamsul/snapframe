"use client";

import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";

interface PhotoboothHeaderProps {
  userName: string;
}

export function PhotoboothHeader({ userName }: PhotoboothHeaderProps) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-white/6">
      <Link
        href="/"
        className="flex min-h-11 items-center gap-2 rounded-lg pr-3 text-sm text-zinc-500 transition-colors hover:text-white"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />

        <span className="hidden sm:inline">Kembali</span>
      </Link>

      <div className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-lg bg-white text-black">
          <Camera aria-hidden="true" className="size-3.5" />
        </span>

        <span className="text-sm font-semibold tracking-tight text-white">
          Photobooth
        </span>
      </div>

      <div className="min-w-11 text-right">
        {userName && <span className="text-xs text-zinc-600">{userName}</span>}
      </div>
    </header>
  );
}
