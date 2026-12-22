import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/landing/footer";
import { PageContainer } from "@/components/shared/page-container";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How SnapFrame handles your camera, your photos, and the name you enter.",
};

const sections = [
  {
    title: "Camera",
    body: "SnapFrame uses your camera only after you allow it in your browser. The stream is shown on your screen and is not sent to a server. You can withdraw camera access at any time in your browser settings.",
  },
  {
    title: "Photos",
    body: "Photos you take or choose from your device are edited and combined inside your browser. SnapFrame does not upload them.",
  },
  {
    title: "What is stored",
    body: "The name you enter, your photos, your template, filter, and timer choices, and your finished image are kept in your browser's session storage. They stay on your device and are normally removed when you close the tab.",
  },
  {
    title: "Downloads",
    body: "When you download a photo, it is saved to your device. The name you entered becomes part of the filename, and the file stays there until you delete it.",
  },
  {
    title: "Accounts and tracking",
    body: "SnapFrame has no accounts and includes no analytics or advertising scripts. The service that hosts the site may keep standard request logs, such as IP addresses. Those logs do not contain your photos.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <main className="flex-1 py-8 sm:py-12">
        <PageContainer>
          <div className="max-w-2xl">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              SnapFrame
            </Link>

            <h1 className="mt-8 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Privacy
            </h1>

            <p className="mt-4 text-base leading-7 text-zinc-400">
              Your photos are processed on your device and are never uploaded by
              SnapFrame.
            </p>

            <div className="mt-12 space-y-10">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-lg font-medium">{section.title}</h2>

                  <p className="mt-2 text-base leading-7 text-zinc-400">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
