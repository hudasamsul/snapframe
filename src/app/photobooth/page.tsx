"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { NameGate } from "@/components/photobooth/name-gate";
import { CameraExperience } from "@/components/photobooth/camera-experience";
import { PhotoboothHeader } from "@/components/photobooth/photobooth-header";
import { usePhotoSession } from "@/hooks/use-photo-session";

export default function PhotoboothPage() {
  const router = useRouter();

  const {
    session,
    hydrated,
    setUserName,
    setTimer,
    addPhoto,
    replacePhoto,
    deletePhoto,
  } = usePhotoSession();

  const [started, setStarted] = useState(false);

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505]">
        <div className="size-5 animate-spin rounded-full border-2 border-white/10 border-t-white" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-6 lg:px-8">
        <PhotoboothHeader userName={started ? session.userName : ""} />

        <div className="flex flex-1 items-center py-8 sm:py-10">
          {!started ? (
            <NameGate
              initialName={session.userName}
              onContinue={(name) => {
                setUserName(name);
                setStarted(true);
              }}
            />
          ) : (
            <div className="w-full">
              <CameraExperience
                userName={session.userName}
                timer={session.timer}
                photos={session.photos}
                onTimerChange={setTimer}
                onAddPhoto={addPhoto}
                onReplacePhoto={replacePhoto}
                onDeletePhoto={deletePhoto}
                onContinue={() => {
                  router.push("/edit");
                }}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
