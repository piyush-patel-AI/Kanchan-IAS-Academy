import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kanchan IAS Academy | Offline Classroom Coaching in Gandhidham",
  description:
    "Perseverance in Action — Offline classroom coaching in Gandhidham, Gujarat for Classes 6–12, UPSC, GPSC, Banking, SSC, CTET/TET, CUET & CLAT.",
  keywords: [
    "Kanchan IAS Academy",
    "Gandhidham coaching",
    "UPSC GPSC coaching Gandhidham",
    "CBSE ICSE Classes 6 to 12",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">{children}</body>
    </html>
  );
}
