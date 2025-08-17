import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LoveWorld",
  description: "A National Infrastructure for Faith-Driven Commerce",
};

export const viewport: Viewport = {
  width: 1280,
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="flex flex-col items-center justify-center overflow-x-hidden">
      <body className="min-h-svh overflow-x-hidden min-w-3xl max-w-[1600px] w-full px-4 md:px-0 antialiased bg-weak-50 text-strong-950">
        {children}
      </body>
    </html>
  );
}
