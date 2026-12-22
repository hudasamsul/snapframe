"use client";

import { type FormEvent, useState } from "react";
import { UserRound } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/shared/button";

interface NameGateProps {
  initialName: string;
  onContinue: (name: string) => void;
}

export function NameGate({ initialName, onContinue }: NameGateProps) {
  const [name, setName] = useState(initialName);

  const isValid = name.trim().length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onContinue(trimmedName);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto w-full max-w-md"
    >
      <div className="mb-8 flex justify-center">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03]">
          <UserRound aria-hidden="true" className="size-5 text-zinc-400" />
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-600">
          Sebelum mulai
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
          Siapa Nama Mu?
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-zinc-500">
          Kami hanya akan menggunakannya untuk nama file foto Anda. Tidak untuk
          hal lain.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="user-name" className="sr-only">
          Nama Anda
        </label>

        <input
          id="user-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="cth.samsul,huta,ignis"
          autoComplete="given-name"
          autoCapitalize="words"
          maxLength={50}
          required
          className="h-14 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-base text-white placeholder:text-zinc-700 outline-none transition-colors focus:border-white/25 focus:bg-white/[0.045]"
        />

        <Button
          type="submit"
          showArrow
          disabled={!isValid}
          className="mt-3 w-full"
        >
          Lanjutkan ke Kamera
        </Button>
      </form>

      <p className="mt-5 text-center text-[11px] leading-5 text-zinc-700">
        Your photos are processed locally in your browser.
      </p>
    </motion.div>
  );
}
