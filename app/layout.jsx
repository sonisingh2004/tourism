import { Suspense } from "react";
import { Cormorant_Garamond, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import MotionProvider from "@/components/ui/MotionProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Odisha Vacations — India's Best Kept Secret",
    template: "%s | Odisha Vacations",
  },
  description:
    "Discover the soul of Odisha — from the 13th-century Sun Temple at Konark and Puri's sacred coastline to Chilika's tranquil waters, Similipal's forests, living crafts and vibrant festivals.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-background text-foreground selection:bg-brand-secondary selection:text-white"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-brand-secondary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-background focus:shadow-lg focus:outline-2 focus:outline-brand-gold"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Suspense fallback={<div className="h-18 bg-brand-secondary-dark" />}>
            <Header />
          </Suspense>
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
