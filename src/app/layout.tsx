import type { Metadata } from "next";
import type { ReactNode } from 'react';
import { ShaderAnimation } from "@/components/ui/shader-animation";

import "./globals.css";

export const metadata: Metadata = {
  title: "Deep Akbari",
  description: "AI engineer and CS student at USF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <ShaderAnimation className="w-full h-full" />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
