"use client";

import { Camera, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";


export function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-5 pt-5 sm:px-6 lg:px-8">
        <nav className="flex h-14 items-center justify-between rounded-2xl border border-white/8 bg-black/70 px-3 pl-4 backdrop-blur-xl">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="SnapFrame home"
            onClick={closeMenu}
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-white text-black">
              <Camera aria-hidden="true" className="size-4" />
            </span>

            <span className="text-sm font-semibold tracking-tight text-white">
              
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <Link
              href="#how-it-works"
              className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
            >
              How it works
            </Link>

            <Link
              href="#features"
              className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
            >
              Features
            </Link>

            <Link
              href="#privacy"
              className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
            >
              Privacy
            </Link>
          </div>

          {/* <div className="hidden md:block">
            <Link href="/photobooth">
              <Button
                variant="secondary"
                className="min-h-9 rounded-lg px-3.5 py-2 text-xs"
              >
                Start Photobooth
              </Button>
            </Link>
          </div> */}

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            className="flex size-10 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-white md:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/8 bg-zinc-950/95 p-2 backdrop-blur-xl md:hidden"
            >
              <Link
                href="#how-it-works"
                onClick={closeMenu}
                className="flex min-h-11 items-center rounded-xl px-4 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                How it works
              </Link>

              <Link
                href="#features"
                onClick={closeMenu}
                className="flex min-h-11 items-center rounded-xl px-4 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                Features
              </Link>

              <Link
                href="#privacy"
                onClick={closeMenu}
                className="flex min-h-11 items-center rounded-xl px-4 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                Privacy
              </Link>

              {/* <div className="p-2 pt-3">
                <Link href="/photobooth" onClick={closeMenu} className="block">
                  <Button className="w-full">Start Photobooth</Button>
                </Link>
              </div> */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
