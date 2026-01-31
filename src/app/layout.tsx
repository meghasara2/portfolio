import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import TargetCursor from "@/components/ui/TargetCursor";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megha Sara Baiju | Portfolio",
  description: "Electronics & Communication Engineering Student | Embedded Systems & IoT Enthusiast | IEEE MTTS Secretary. Passionate about Edge AI, Microcontrollers, and building real-world applications.",
  keywords: ["Megha Sara Baiju", "Portfolio", "ECE", "Data Science", "IEEE", "SRMIST", "IoT", "Embedded Systems", "Arduino", "ESP32"],
  authors: [{ name: "Megha Sara Baiju" }],
  openGraph: {
    title: "Megha Sara Baiju | Portfolio",
    description: "Electronics & Communication Engineering Student | Embedded Systems & IoT Enthusiast | IEEE MTTS Secretary",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Megha Sara Baiju | Portfolio",
    description: "Electronics & Communication Engineering Student | Embedded Systems & IoT Enthusiast | IEEE MTTS Secretary",
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground cursor-none relative`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <TargetCursor />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}

