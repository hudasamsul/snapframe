"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Images,
  LayoutTemplate,
  QrCode,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { SectionHeading } from "@/components/shared/section-heading";

const features = [
  {
    icon: Camera,
    title: "Browser-based",
    description:
      "Your camera and photo processing happen directly in the browser.",
  },
  {
    icon: UserRound,
    title: "No account required",
    description:
      "Start taking photos without registration, passwords, or profiles.",
  },
  {
    icon: Images,
    title: "Multiple photos",
    description:
      "Capture freely and replace individual photos whenever you want.",
  },
  {
    icon: LayoutTemplate,
    title: "Custom frames",
    description:
      "Build your composition with layouts and designed frame overlays.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    description:
      "Photos stay on the device instead of being uploaded to a server.",
  },
  {
    icon: QrCode,
    title: "Easy download",
    description:
      "Generate a QR destination and download the final composition.",
  },
];

const marqueeItems = [
  "BROWSER-BASED",
  "NO ACCOUNT",
  "PRIVATE BY DESIGN",
  "CUSTOM FRAMES",
  "MULTIPLE PHOTOS",
  "EASY DOWNLOAD",
];

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 overflow-hidden border-y border-white/6 bg-white/[0.015] py-28 sm:py-36"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need. Nothing you don't."
          description="A focused photobooth experience without accounts, dashboards, or settings menus pretending to be useful."
        />

        {/* Moving feature text */}
        <div
          className="relative mt-12 overflow-hidden border-y border-white/6 py-4"
          aria-label="SnapFrame features"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent" />

          <div className="flex w-max animate-features-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="px-5 text-xs font-bold tracking-[0.18em] text-zinc-400 sm:text-sm">
                  {item}
                </span>

                <span aria-hidden="true" className="text-xs text-zinc-700">
                  •
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                className="border-b border-white/6 py-7 first:pt-0 md:nth-[2]:pt-0 lg:nth-[3]:pt-0"
              >
                <div className="flex gap-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/[0.025]">
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-zinc-500"
                      strokeWidth={1.7}
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </PageContainer>

      <style jsx>{`
        @keyframes features-marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .animate-features-marquee {
          animation: features-marquee 28s linear infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-features-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
