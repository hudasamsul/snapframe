"use client";

import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/shared/button";
import { PageContainer } from "@/components/shared/page-container";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.07),transparent_42%)]" />

      <PageContainer>
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3.5 py-2"
          >
            <ShieldCheck
              aria-hidden="true"
              className="size-3.5 text-zinc-400"
            />

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-xs">
              Private browser photobooth
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
            }}
            className="text-balance text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-[5.75rem] lg:leading-[0.98]"
          >
            Momenmu.
            <br />
            <span className="text-zinc-500">Terabadikan dengan indah</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.16,
            }}
            className="mx-auto mt-7 max-w-xl text-base leading-7 text-zinc-500 sm:text-lg"
          >
            Ambil foto, buat tata letak Anda, dan unduh hasilnya. Semuanya
            terjadi langsung di browser Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.24,
            }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="/photobooth">
              <Button showArrow className="w-full sm:w-auto">
                Start Photobooth
              </Button>
            </Link>

            <a href="#how-it-works">
              <Button variant="ghost" className="w-full sm:w-auto">
                How it works
                <ArrowDown aria-hidden="true" className="size-4" />
              </Button>
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
            }}
            className="mt-5 text-xs text-zinc-700"
          >
            No account. No upload. No unnecessary data.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 0.35,
          }}
          className="mt-16 sm:mt-20"
        >
          <HeroVisual />
        </motion.div>
      </PageContainer>
    </section>
  );
}
