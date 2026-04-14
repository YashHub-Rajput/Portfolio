import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Yash Rajput | Creative Developer",
  description: "Scrollytelling experimental portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} min-h-screen antialiased scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground relative">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
