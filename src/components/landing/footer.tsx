import Link from "next/link";
import { Camera } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";

export function Footer() {
  return (
    <footer className="border-t border-white/6">
      <PageContainer>
        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg bg-white text-black">
              <Camera aria-hidden="true" className="size-3.5" />
            </span>

            <div>
              <p className="text-xs font-medium text-white">SnapFrame</p>

              <p className="mt-0.5 text-[10px] text-zinc-700">
                Private browser photobooth
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs text-zinc-600">
            <Link
              href="/privacy"
              className="transition-colors hover:text-zinc-300"
            >
              Privacy
            </Link>

            <Link
              href="/photobooth"
              className="transition-colors hover:text-zinc-300"
            >
              Start Photobooth
            </Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
