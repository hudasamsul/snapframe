"use client";

import { useCallback, useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/shared/button";
import { useCamera } from "@/hooks/use-camera";
import { useCapture } from "@/hooks/use-capture";
import { useTimer } from "@/hooks/use-timer";
import type { PhotoItem, TimerDuration } from "@/types/photo";

import { PhotoUpload } from "./photo-upload";
import { CameraControls } from "./camera-controls";
import { CameraPreview } from "./camera-preview";
import { PhotoStrip } from "./photo-strip";

interface CameraExperienceProps {
  userName: string;
  timer: TimerDuration;
  photos: PhotoItem[];
  onTimerChange: (timer: TimerDuration) => void;
  onAddPhoto: (dataUrl: string) => void;
  onReplacePhoto: (index: number, dataUrl: string) => void;
  onDeletePhoto: (index: number) => void;
  onContinue: () => void;
}

export function CameraExperience({
  userName,
  timer,
  photos,
  onTimerChange,
  onAddPhoto,
  onReplacePhoto,
  onDeletePhoto,
  onContinue,
}: CameraExperienceProps) {
  const {
    videoRef,
    isStarting,
    isActive,
    error,
    facingMode,
    startCamera,
    switchCamera,
  } = useCamera();

  const { capture, isCapturing } = useCapture();

  const { countdown, startTimer, clearTimer } = useTimer();

  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);

  const executeCapture = useCallback(
    (targetIndex: number | null) => {
      if (!videoRef.current || !isActive) {
        return;
      }

      startTimer(timer, async () => {
        if (!videoRef.current) {
          return;
        }

        const photo = await capture(videoRef.current, facingMode === "user");

        if (!photo) {
          return;
        }

        if (targetIndex !== null) {
          onReplacePhoto(targetIndex, photo);
          setReplaceIndex(null);
        } else {
          onAddPhoto(photo);
        }
      });
    },
    [
      capture,
      facingMode,
      isActive,
      onAddPhoto,
      onReplacePhoto,
      startTimer,
      timer,
      videoRef,
    ],
  );

  const handleCapture = useCallback(() => {
    executeCapture(null);
  }, [executeCapture]);

  const handleReplace = useCallback(
    (index: number) => {
      setReplaceIndex(index);
      executeCapture(index);
    },
    [executeCapture],
  );

  useEffect(() => {
    void startCamera("user");

    return () => {
      clearTimer();
    };
  }, [clearTimer, startCamera]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <CameraPreview
            videoRef={videoRef}
            isStarting={isStarting}
            isActive={isActive}
            error={error}
            mirror={facingMode === "user"}
            countdown={countdown}
          />
        </div>

        <aside className="rounded-2xl border border-white/8 bg-white/[0.015] p-5">
          <div className="mb-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-700">
              Camera
            </p>

            <h1 className="mt-2 text-xl font-semibold tracking-tight text-white">
              Make your moment.
            </h1>

            <p className="mt-2 text-xs leading-5 text-zinc-600">
              Take as many photos as you need. You can replace individual photos
              before editing.
            </p>
          </div>

          <CameraControls
            timer={timer}
            onTimerChange={onTimerChange}
            onCapture={handleCapture}
            onSwitchCamera={() => {
              void switchCamera();
            }}
            isActive={isActive}
            isStarting={isStarting}
            isCapturing={isCapturing}
          />

          <PhotoUpload
            onFiles={(dataUrls) => dataUrls.forEach(onAddPhoto)}
          />

          {replaceIndex !== null && (
            <motion.div
              initial={{
                opacity: 0,
                y: 4,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
            >
              <p className="text-xs text-zinc-400">
                Replacing photo {replaceIndex + 1}
              </p>

              <button
                type="button"
                onClick={() => {
                  setReplaceIndex(null);
                  clearTimer();
                }}
                className="mt-1 min-h-8 text-[11px] text-zinc-600 underline underline-offset-2 hover:text-white"
              >
                Cancel replacement
              </button>
            </motion.div>
          )}

          <div className="mt-7 border-t border-white/6 pt-5">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-zinc-600"
              />

              <p className="text-[10px] leading-4 text-zinc-700">
                Camera access stays in this browser. Photos are processed
                locally.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <PhotoStrip
        photos={photos}
        onDelete={onDeletePhoto}
        onReplace={handleReplace}
      />

      <div className="flex flex-col gap-3 border-t border-white/6 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-700">
          {photos.length === 0
            ? "Take at least one photo to continue."
            : `${photos.length} photo${photos.length === 1 ? "" : "s"} ready to edit.`}
        </p>

        <Button
          showArrow
          disabled={photos.length === 0}
          onClick={onContinue}
          className="w-full sm:w-auto"
        >
          Continue to Edit
        </Button>
      </div>

      <p className="text-center text-[10px] text-zinc-800">
        {userName ? `Photos for ${userName}` : "SnapFrame photobooth"}
      </p>
    </div>
  );
}
