import type { ReactNode } from "react";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import { SITE_ORIGIN } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
