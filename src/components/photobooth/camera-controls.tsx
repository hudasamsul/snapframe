"use client";

import { Camera, CameraOff, RefreshCw } from "lucide-react";

import { CaptureButton } from "./capture-button";
import { TimerSelector } from "./timer-selector";
import type { TimerDuration } from "@/types/photo";

interface CameraControlsProps {
  timer: TimerDuration;
  onTimerChange: (timer: TimerDuration) => void;
  onCapture: () => void;
  onSwitchCamera: () => void;
  isActive: boolean;
  isStarting: boolean;
  isCapturing: boolean;
}

export function CameraControls({
  timer,
  onTimerChange,
  onCapture,
  onSwitchCamera,
  isActive,
  isStarting,
  isCapturing,
}: CameraControlsProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <TimerSelector
          value={timer}
          onChange={onTimerChange}
          disabled={!isActive || isCapturing}
        />

        <button
          type="button"
          onClick={onSwitchCamera}
          disabled={!isActive || isStarting}
          aria-label="Switch camera"
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.02] text-zinc-500 transition-colors hover:border-white/15 hover:bg-white/[0.04] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RefreshCw aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 border-t border-white/6 pt-5">
        <CaptureButton
          onClick={onCapture}
          disabled={!isActive}
          isCapturing={isCapturing}
        />

        <div className="flex items-center gap-2 text-xs text-zinc-600">
          {isActive ? (
            <>
              <Camera aria-hidden="true" className="size-3.5" />
              <span>Tap to capture</span>
            </>
          ) : (
            <>
              <CameraOff aria-hidden="true" className="size-3.5" />
              <span>Camera unavailable</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
