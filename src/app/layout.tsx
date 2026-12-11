import type { Metadata } from "next";
import type { ReactNode } from 'react';
import PortfolioDock from './components/PortfolioDock';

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
        <PortfolioDock />
        {children}
      </body>
    </html>
  );
}
