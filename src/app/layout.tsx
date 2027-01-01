import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kanchan IAS Academy | Offline Classroom Coaching in Gandhidham",
  description:
    "Focused offline classroom coaching in Gandhidham with 20+ years of teaching experience across Classes 6 to 12 and competitive exams.",
  keywords: [
    "Kanchan IAS Academy",
    "Gandhidham coaching",
    "UPSC GPSC coaching Gandhidham",
    "CBSE ICSE Classes 6 to 12",
  ],
};

export const viewport: Viewport = {
  themeColor: "#F4EDE4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-body">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
