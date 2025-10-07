import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Darshana - Explore Indian Philosophy",
  description: "Your beginner-friendly guide to ancient wisdom. Discover the profound teachings of Indian philosophical traditions.",
  keywords: "Indian philosophy, Darshana, Vedanta, Buddhism, Yoga, ancient wisdom, spiritual traditions",
  authors: [{ name: "Darshana Team" }],
  openGraph: {
    title: "Darshana - Explore Indian Philosophy",
    description: "Your beginner-friendly guide to ancient wisdom",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background text-text">
        {children}
      </body>
    </html>
  );
}