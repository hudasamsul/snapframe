"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useTimer() {
  const [countdown, setCountdown] = useState<number | null>(null);

  const timeoutRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setCountdown(null);
  }, []);

  const startTimer = useCallback(
    (duration: number, onComplete: () => void) => {
      if (duration <= 0) {
        onComplete();
        return;
      }

      clearTimer();

      let remaining = duration;

      setCountdown(remaining);

      const tick = () => {
        remaining -= 1;

        if (remaining <= 0) {
          timeoutRef.current = null;
          setCountdown(null);
          onComplete();
          return;
        }

        setCountdown(remaining);

        timeoutRef.current = window.setTimeout(tick, 1000);
      };

      timeoutRef.current = window.setTimeout(tick, 1000);
    },
    [clearTimer],
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    countdown,
    startTimer,
    clearTimer,
  };
}
