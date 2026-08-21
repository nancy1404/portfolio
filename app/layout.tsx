import type { Metadata } from "next";
import { Newsreader, Instrument_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Nancy Nakyung Kwak — Statistics, Data Science & Applied Research",
  description:
    "Portfolio of Nancy Nakyung Kwak, exploring applied statistics, data science, research, uncertainty, and decision-making across real-world problems.",
  openGraph: {
    title: "Nancy Nakyung Kwak — Statistics, Data Science & Applied Research",
    description:
      "Portfolio of Nancy Nakyung Kwak, exploring applied statistics, data science, research, uncertainty, and decision-making across real-world problems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

