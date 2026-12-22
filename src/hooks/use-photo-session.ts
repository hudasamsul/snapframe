"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  FilterId,
  PhotoItem,
  PhotoSession,
  TemplateId,
  TimerDuration,
} from "@/types/photo";

const SESSION_STORAGE_KEY = "snapframe-photo-session";

const RESULT_STORAGE_PREFIX = "snapframe-result-";

const MAX_NAME_LENGTH = 50;

const DEFAULT_TEMPLATE: TemplateId = "polaroid-stack";

const DEFAULT_SESSION: PhotoSession = {
  userName: "",
  photos: [],
  selectedTemplate: DEFAULT_TEMPLATE,
  selectedFilter: "normal",
  timer: 5,
  finalImage: undefined,
};

function createDefaultSession(): PhotoSession {
  return {
    ...DEFAULT_SESSION,
    photos: [],
  };
}

function createPhotoId(): string {
  return `photo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createResultId(): string {
  return `result-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getResultStorageKey(resultId: string): string {
  return `${RESULT_STORAGE_PREFIX}${resultId}`;
}

function isTimerDuration(value: unknown): value is TimerDuration {
  return value === 5 || value === 7 || value === 10;
}

function isTemplateId(value: unknown): value is TemplateId {
  return (
    value === "polaroid-stack" ||
    value === "film-strip" ||
    value === "editorial-grid" ||
    value === "diary" ||
    value === "contact-sheet" ||
    value === "scrapbook" ||
    value === "mr-and-mrs" ||
    value === "classic-strip" ||
    value === "bookmark" ||
    value === "square-grid" ||
    value === "brady-bunch" ||
    value === "split-mirror" ||
    value === "coquette" ||
    value === "y2k" ||
    value === "magazine-cover" ||
    value === "windows95" ||
    value === "botanical" ||
    value === "arcade-8bit"
  );
}

function isFilterId(value: unknown): value is FilterId {
  return (
    value === "normal" ||
    value === "bw" ||
    value === "warm" ||
    value === "cool" ||
    value === "vintage" ||
    value === "paparazzi" ||
    value === "sepia-90s" ||
    value === "dreamy" ||
    value === "disposable" ||
    value === "color-gel" ||
    value === "thermal" ||
    value === "vhs" ||
    value === "pop-art" ||
    value === "fisheye"
  );
}

function isValidPhotoItem(value: unknown): value is PhotoItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const photo = value as Partial<PhotoItem>;

  return (
    typeof photo.id === "string" &&
    typeof photo.dataUrl === "string" &&
    photo.dataUrl.startsWith("data:image/") &&
    typeof photo.createdAt === "number" &&
    Number.isFinite(photo.createdAt)
  );
}

function sanitizePhotos(value: unknown): PhotoItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isValidPhotoItem);
}

function parseStoredSession(value: string): PhotoSession | null {
  try {
    const parsed: unknown = JSON.parse(value);

    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }

    const stored = parsed as Partial<PhotoSession>;

    return {
      ...createDefaultSession(),

      userName:
        typeof stored.userName === "string"
          ? stored.userName.slice(0, MAX_NAME_LENGTH)
          : "",

      photos: sanitizePhotos(stored.photos),

      selectedTemplate: isTemplateId(stored.selectedTemplate)
        ? stored.selectedTemplate
        : DEFAULT_TEMPLATE,

      selectedFilter: isFilterId(stored.selectedFilter)
        ? stored.selectedFilter
        : "normal",

      timer: isTimerDuration(stored.timer) ? stored.timer : 5,

      finalImage: undefined,
    };
  } catch {
    return null;
  }
}

export function usePhotoSession() {
  const [session, setSession] = useState<PhotoSession>(createDefaultSession());

  const [resultId, setResultId] = useState<string | null>(null);

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    void Promise.resolve()
      .then(() => {
        try {
          const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);

          if (stored) {
            const parsed = parseStoredSession(stored);

            if (parsed && active) {
              setSession(parsed);
            } else if (!parsed) {
              sessionStorage.removeItem(SESSION_STORAGE_KEY);
            }
          }
        } catch {
          try {
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
          } catch {
            // Storage may be unavailable.
          }
        }
      })
      .finally(() => {
        if (active) {
          setHydrated(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    try {
      const sessionForStorage = {
        ...session,
        finalImage: undefined,
      };

      sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(sessionForStorage),
      );
    } catch {
      // Photo data may exceed browser storage limits.
      // The active React session remains available.
    }
  }, [hydrated, session]);

  const setUserName = useCallback((userName: string) => {
    setSession((current) => ({
      ...current,
      userName: userName.slice(0, MAX_NAME_LENGTH).trimStart(),
    }));
  }, []);

  const setTimer = useCallback((timer: TimerDuration) => {
    setSession((current) => ({
      ...current,
      timer,
    }));
  }, []);

  const addPhoto = useCallback((dataUrl: string) => {
    if (!dataUrl.startsWith("data:image/")) {
      return;
    }

    const photo: PhotoItem = {
      id: createPhotoId(),
      dataUrl,
      createdAt: Date.now(),
    };

    setSession((current) => ({
      ...current,
      photos: [...current.photos, photo],
      finalImage: undefined,
    }));
  }, []);

  const replacePhoto = useCallback((index: number, dataUrl: string) => {
    if (!dataUrl.startsWith("data:image/")) {
      return;
    }

    setSession((current) => {
      if (index < 0 || index >= current.photos.length) {
        return current;
      }

      const photos = [...current.photos];

      photos[index] = {
        ...photos[index],
        dataUrl,
        createdAt: Date.now(),
      };

      return {
        ...current,
        photos,
        finalImage: undefined,
      };
    });
  }, []);

  const deletePhoto = useCallback((index: number) => {
    setSession((current) => {
      if (index < 0 || index >= current.photos.length) {
        return current;
      }

      return {
        ...current,
        photos: current.photos.filter((_, photoIndex) => photoIndex !== index),
        finalImage: undefined,
      };
    });
  }, []);

  const setSelectedTemplate = useCallback((selectedTemplate: TemplateId) => {
    setSession((current) => ({
      ...current,
      selectedTemplate,
      finalImage: undefined,
    }));
  }, []);

  const setSelectedFilter = useCallback((selectedFilter: FilterId) => {
    setSession((current) => ({
      ...current,
      selectedFilter,
      finalImage: undefined,
    }));
  }, []);

  const setFinalImage = useCallback((finalImage: string) => {
    if (!finalImage.startsWith("data:image/")) {
      return;
    }

    setSession((current) => ({
      ...current,
      finalImage,
    }));
  }, []);

  const createDownloadResult = useCallback(
    (finalImage: string): string | null => {
      if (!finalImage.startsWith("data:image/")) {
        return null;
      }

      const id = createResultId();

      try {
        sessionStorage.setItem(getResultStorageKey(id), finalImage);

        setResultId(id);

        return id;
      } catch {
        return null;
      }
    },
    [],
  );

  const getDownloadResult = useCallback((id: string): string | null => {
    if (!id) {
      return null;
    }

    try {
      return sessionStorage.getItem(getResultStorageKey(id));
    } catch {
      return null;
    }
  }, []);

  const clearDownloadResult = useCallback((id: string) => {
    if (!id) {
      return;
    }

    try {
      sessionStorage.removeItem(getResultStorageKey(id));
    } catch {
      // Storage may be unavailable.
    }

    setResultId((current) => (current === id ? null : current));
  }, []);

  const clearSession = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);

      if (resultId) {
        sessionStorage.removeItem(getResultStorageKey(resultId));
      }
    } catch {
      // Storage may be unavailable.
    }

    setSession(createDefaultSession());
    setResultId(null);
  }, [resultId]);

  return {
    session,
    resultId,
    hydrated,

    setUserName,
    setTimer,

    addPhoto,
    replacePhoto,
    deletePhoto,

    setSelectedTemplate,
    setSelectedFilter,

    setFinalImage,

    createDownloadResult,
    getDownloadResult,
    clearDownloadResult,

    clearSession,
  };
}
