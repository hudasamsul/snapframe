import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SnapFrame | Private Browser Photobooth",
    template: "%s | SnapFrame",
  },
  description:
    "A private browser-based photobooth for capturing, customizing, and downloading your moments.",
  applicationName: "SnapFrame",
  keywords: [
    "photobooth",
    "photo booth",
    "browser photobooth",
    "snapframe",
    "private photobooth",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
