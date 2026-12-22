import type { Metadata } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "COLDFRONT — Stack Your Weather | Artisanal Ice Cream Studio",
  description:
    "Six small-batch ice cream forecasts churned for exact sub-zero moods. Explore Whiteout, Monsoon, Golden Hour, Sunbreak, Thunderstorm, and Black Ice.",
  openGraph: {
    title: "COLDFRONT — Stack Your Weather",
    description:
      "Small-batch artisanal ice cream forecasts served at exact sub-zero temperatures.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-clip bg-[#1F1775] font-sans text-[#F5F3FF] selection:bg-white/25 selection:text-current">
        {children}
      </body>
    </html>
  );
}
