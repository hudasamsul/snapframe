"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { LoadingState } from "@/components/shared/loading-state";
import { ResultView } from "@/components/result/result-view";
import { createPhotoFileName, downloadDataUrl } from "@/lib/download";
import { usePhotoSession } from "@/hooks/use-photo-session";

function ResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    session,
    hydrated,
    getDownloadResult,
    clearDownloadResult,
    clearSession,
  } = usePhotoSession();

  const resultId = searchParams.get("id");
  const finalImage = hydrated && resultId ? getDownloadResult(resultId) : null;

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (!resultId) {
      router.replace("/edit");
      return;
    }

    if (!getDownloadResult(resultId)) {
      router.replace("/edit");
    }
  }, [hydrated, resultId, getDownloadResult, router]);

  const fileName = useMemo(
    () => createPhotoFileName(session.userName),
    [session.userName],
  );

  if (!hydrated) {
    return (
      <LoadingState
        title="Preparing your photo..."
        description="Loading your private browser session."
      />
    );
  }

  if (!finalImage || !resultId) {
    return (
      <LoadingState
        title="Returning to the editor..."
        description="No final photo was found in this session."
      />
    );
  }

  const downloadUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/download/${resultId}`
      : `/download/${resultId}`;

  const handleDownload = () => {
    if (!finalImage) {
      return;
    }

    downloadDataUrl(finalImage, fileName);
  };

  const handleCreateAnother = () => {
    clearDownloadResult(resultId);
    clearSession();
    router.push("/");
  };

  return (
    <ResultView
      image={finalImage}
      userName={session.userName}
      downloadUrl={downloadUrl}
      fileName={fileName}
      onDownload={handleDownload}
      onCreateAnother={handleCreateAnother}
    />
  );
}

function ResultPageFallback() {
  return (
    <LoadingState
      title="Preparing your photo..."
      description="Loading your result."
    />
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<ResultPageFallback />}>
      <ResultContent />
    </Suspense>
  );
}
