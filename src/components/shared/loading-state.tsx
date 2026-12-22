"use client";

import { LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";

interface LoadingStateProps {
  title: string;
  description?: string;
}

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="mb-6"
        >
          <LoaderCircle className="size-7 text-white" />
        </motion.div>

        <h1 className="text-lg font-medium tracking-tight">{title}</h1>

        {description && (
          <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>
        )}
      </div>
    </div>
  );
}
