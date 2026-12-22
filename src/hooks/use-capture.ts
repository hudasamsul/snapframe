"use client";

import { useCallback, useState } from "react";

export function useCapture() {
  const [isCapturing, setIsCapturing] = useState(false);

  const capture = useCallback(
    async (
      video: HTMLVideoElement,
      mirror: boolean,
    ): Promise<string | null> => {
      if (
        video.videoWidth <= 0 ||
        video.videoHeight <= 0 ||
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        return null;
      }

      setIsCapturing(true);

      const canvas = document.createElement("canvas");

      try {
        const width = video.videoWidth;

        const height = video.videoHeight;

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d", {
          alpha: false,
        });

        if (!context) {
          return null;
        }

        context.imageSmoothingEnabled = true;

        context.imageSmoothingQuality = "high";

        if (mirror) {
          context.translate(width, 0);

          context.scale(-1, 1);
        }

        context.drawImage(video, 0, 0, width, height);

        return canvas.toDataURL("image/jpeg", 0.9);
      } catch {
        return null;
      } finally {
        canvas.width = 1;
        canvas.height = 1;

        setIsCapturing(false);
      }
    },
    [],
  );

  return {
    capture,
    isCapturing,
  };
}
