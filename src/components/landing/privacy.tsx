"use client";

import { motion } from "framer-motion";
import { CameraOff, DatabaseZap, LockKeyhole } from "lucide-react";
import Link from "next/link";

import { PageContainer } from "@/components/shared/page-container";

const privacyPoints = [
  {
    icon: CameraOff,
    title: "Camera stays local",
    description:
      "Your camera stream is used only inside your browser and is stopped when the camera experience ends.",
  },
  {
    icon: DatabaseZap,
    title: "No photo uploads",
    description:
      "Photo capture and final image composition happen locally on your device.",
  },
  {
    icon: LockKeyhole,
    title: "No account required",
    description:
      "SnapFrame does not require a profile, password, or personal account to use the photobooth.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-24 py-28 sm:py-36">
      <PageContainer>
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-zinc-950">
          <div className="relative p-7 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-white/[0.025] blur-3xl" />

            <div className="relative max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5">
                <LockKeyhole
                  aria-hidden="true"
                  className="size-3.5 text-zinc-500"
                />

                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                  Privacy first
                </span>
              </div>

              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                Your photos are yours.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-zinc-500">
                SnapFrame is designed around local processing. The photobooth
                does not need an account or a photo-upload pipeline just to let
                you take a picture.
              </p>
            </div>

            <div className="relative mt-12 grid gap-8 md:grid-cols-3">
              {privacyPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <motion.div
                    key={point.title}
                    initial={{
                      opacity: 0,
                      y: 14,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5 text-zinc-400"
                      strokeWidth={1.6}
                    />

                    <h3 className="mt-5 text-sm font-medium text-white">
                      {point.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {point.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative mt-12 border-t border-white/6 pt-6">
              <p className="text-xs leading-5 text-zinc-700">
                For complete details, read our{" "}
                <Link
                  href="/privacy"
                  className="text-zinc-500 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white"
                >
                  privacy information
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
