import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sweet Haven — Handcrafted Chocolates & Sweets",
  description:
    "Visit Sweet Haven for handcrafted chocolates and colorful sweets. Shop online or visit us in Portland.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream text-chocolate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
