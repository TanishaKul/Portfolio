import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanisha Kulshrestha | Cybersecurity & Systems Portfolio",
  description:
    "Cybersecurity undergraduate and security enthusiast specializing in Linux, networking, system hardening, and security automation.",
  keywords: [
    "Cybersecurity",
    "Linux",
    "Networking",
    "Security Automation",
    "System Hardening",
    "Tanisha Kulshrestha",
    "Portfolio",
  ],
  authors: [{ name: "Tanisha Kulshrestha" }],
  openGraph: {
    title: "Tanisha Kulshrestha | Cybersecurity & Systems Portfolio",
    description:
      "B.Tech CSE student focused on cybersecurity, Linux, networking, system hardening, and security automation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070a09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#070a09] text-[#e9f1eb] font-sans antialiased overflow-x-hidden selection:bg-[#72f39a] selection:text-[#061008]">
        {children}
      </body>
    </html>
  );
}
