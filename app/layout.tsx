import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tan Jun Keat — AI Software Developer",
  description:
    "Portfolio of Tan Jun Keat, an AI Software Developer specialising in LLM applications, intelligent agents, and full-stack web development with Next.js.",
  openGraph: {
    title: "Tan Jun Keat — AI Software Developer",
    description:
      "Portfolio of Tan Jun Keat, an AI Software Developer specialising in LLM applications, intelligent agents, and full-stack web development with Next.js.",
    type: "website",
    url: "https://junkeat.dev",
    siteName: "junkeat.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tan Jun Keat — AI Software Developer",
    description:
      "Portfolio of Tan Jun Keat, an AI Software Developer specialising in LLM applications, intelligent agents, and full-stack web development with Next.js.",
  },
  metadataBase: new URL("https://junkeat.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
