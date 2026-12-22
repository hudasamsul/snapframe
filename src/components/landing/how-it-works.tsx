"use client";

import { motion } from "framer-motion";
import { Camera, Download, Sparkles } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Capture",
    description:
      "Open your camera, choose a timer, and take as many photos as you want.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Customize",
    description:
      "Choose a collage, frame, and filter. Preview everything before generating.",
  },
  {
    number: "03",
    icon: Download,
    title: "Download",
    description:
      "Generate your final photo and save it directly to your device.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-28 sm:py-36">
      <PageContainer>
        <SectionHeading
          eyebrow="How it works"
          title="Three steps. One good memory."
          description="SnapFrame menjaga pengalaman tetap fokus. Tangkap gambar terlebih dahulu, sesuaikan selera template dan kemudian unduh saat semuanya terlihat tepat "
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-80px",
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/12 hover:bg-white/[0.035] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-zinc-400 transition-colors group-hover:text-white"
                      strokeWidth={1.7}
                    />
                  </div>

                  <span className="text-xs font-medium tabular-nums text-zinc-700">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-16 text-xl font-medium tracking-tight text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
