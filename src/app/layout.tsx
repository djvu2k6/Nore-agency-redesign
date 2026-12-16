import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { CinemaAtmosphere } from "@/components/layout/CinemaAtmosphere";
import { SoundEngine } from "@/components/layout/SoundEngine";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const pirataOne = localFont({
  src: "../fonts/PirataOne-Regular.ttf",
  variable: "--font-pirata",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NORE. — Built Beyond Ordinary",
  description:
    "Digital design and software engineering studio crafting minimalist, high-craft digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${pirataOne.variable}`}
    >
      <body className="bg-ice-100 text-ink-950 font-sans antialiased overflow-x-hidden">
        <Preloader />
        <CinemaAtmosphere />
        <SoundEngine />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}