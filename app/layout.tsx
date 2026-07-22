import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Anton } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import CursorFX from "./components/CursorFX";
import { Analytics } from "@vercel/analytics/next";
// import ReactScanDevTool from "./components/ReactScanDevTools";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Sameer Paudel | Full Stack Developer",
  description:
    "Portfolio of Sameer Paudel — full stack developer building with Next.js, React, TypeScript, and bun.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sameer Paudel",
  alternateName: "triordeep",
  url: "https://sameerp.com.np",
  sameAs: [
    "https://x.com/itsstrange_sam",
    "https://www.linkedin.com/in/strangesam",
    "https://github.com/Sameer292",
    "https://www.facebook.com/sameer8848/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${anton.variable} antialiased bg-black`}
      >
        <Analytics />
        <ThemeProvider>
          <CursorFX color="bg-white border border-black/60" />
          {/* <ReactScanDevTool /> */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
