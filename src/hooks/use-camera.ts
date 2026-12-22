"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CameraFacingMode = "user" | "environment";

interface CameraState {
  stream: MediaStream | null;
  isStarting: boolean;
  isActive: boolean;
  error: string | null;
}

const INITIAL_STATE: CameraState = {
  stream: null,
  isStarting: false,
  isActive: false,
  error: null,
};

function getCameraErrorMessage(error: unknown): string {
  if (error instanceof DOMException) {
    switch (error.name) {
      case "NotAllowedError":
      case "PermissionDeniedError":
        return "Camera permission was denied. Please allow camera access in your browser.";

      case "NotFoundError":
      case "DevicesNotFoundError":
        return "No camera was found on this device.";

      case "NotReadableError":
      case "TrackStartError":
        return "The camera is currently being used by another application.";

      case "OverconstrainedError":
        return "The selected camera configuration is not available on this device.";

      case "SecurityError":
        return "Camera access is blocked by the browser security policy.";

      case "AbortError":
        return "Camera startup was interrupted. Please try again.";

      default:
        break;
    }
  }

  return "Unable to access the camera. Please check your camera and browser settings.";
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const streamRef = useRef<MediaStream | null>(null);

  const requestIdRef = useRef(0);

  const mountedRef = useRef(true);

  const [state, setState] = useState<CameraState>(INITIAL_STATE);

  const [facingMode, setFacingMode] = useState<CameraFacingMode>("user");

  const stopStream = useCallback(() => {
    const stream = streamRef.current;

    if (!stream) {
      return;
    }

    stream.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;
  }, []);

  const stopCamera = useCallback(() => {
    requestIdRef.current += 1;

    stopStream();

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }

    if (!mountedRef.current) {
      return;
    }

    setState(INITIAL_STATE);
  }, [stopStream]);

  const startCamera = useCallback(
    async (mode: CameraFacingMode = "user"): Promise<boolean> => {
      const requestId = requestIdRef.current + 1;

      requestIdRef.current = requestId;

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (mountedRef.current) {
          setState({
            stream: null,
            isStarting: false,
            isActive: false,
            error: "Camera access is not supported by this browser.",
          });
        }

        return false;
      }

      if (mountedRef.current) {
        setState({
          stream: null,
          isStarting: true,
          isActive: false,
          error: null,
        });
      }

      stopStream();

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }

      try {
        let stream: MediaStream;

        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: {
                exact: mode,
              },
              width: {
                ideal: 1920,
              },
              height: {
                ideal: 1080,
              },
            },
            audio: false,
          });
        } catch (error) {
          if (
            error instanceof DOMException &&
            error.name === "OverconstrainedError"
          ) {
            stream = await navigator.mediaDevices.getUserMedia({
              video: {
                facingMode: {
                  ideal: mode,
                },
                width: {
                  ideal: 1280,
                },
                height: {
                  ideal: 720,
                },
              },
              audio: false,
            });
          } else {
            throw error;
          }
        }

        if (!mountedRef.current || requestIdRef.current !== requestId) {
          stream.getTracks().forEach((track) => {
            track.stop();
          });

          return false;
        }

        streamRef.current = stream;

        setFacingMode(mode);

        const video = videoRef.current;

        if (!video) {
          stream.getTracks().forEach((track) => {
            track.stop();
          });

          streamRef.current = null;

          if (mountedRef.current) {
            setState({
              stream: null,
              isStarting: false,
              isActive: false,
              error: "Camera preview is unavailable. Please try again.",
            });
          }

          return false;
        }

        video.srcObject = stream;

        video.muted = true;
        video.playsInline = true;
        video.autoplay = true;

        try {
          await video.play();
        } catch (error) {
          stream.getTracks().forEach((track) => {
            track.stop();
          });

          streamRef.current = null;

          throw error;
        }

        if (!mountedRef.current || requestIdRef.current !== requestId) {
          stream.getTracks().forEach((track) => {
            track.stop();
          });

          if (videoRef.current?.srcObject === stream) {
            videoRef.current.pause();
            videoRef.current.srcObject = null;
          }

          streamRef.current = null;

          return false;
        }

        setState({
          stream,
          isStarting: false,
          isActive: true,
          error: null,
        });

        return true;
      } catch (error) {
        if (!mountedRef.current || requestIdRef.current !== requestId) {
          return false;
        }

        stopStream();

        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.srcObject = null;
        }

        setState({
          stream: null,
          isStarting: false,
          isActive: false,
          error: getCameraErrorMessage(error),
        });

        return false;
      }
    },
    [stopStream],
  );

  const switchCamera = useCallback(async () => {
    const nextMode = facingMode === "user" ? "environment" : "user";

    return startCamera(nextMode);
  }, [facingMode, startCamera]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      requestIdRef.current += 1;

      stopStream();

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    };
  }, [stopStream]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopCamera();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [stopCamera]);

  return {
    videoRef,
    stream: state.stream,
    isStarting: state.isStarting,
    isActive: state.isActive,
    error: state.error,
    facingMode,
    startCamera,
    stopCamera,
    switchCamera,
  };
}
