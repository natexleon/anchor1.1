import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "ANCHOR | D-Ring Wrist Straps",
  description: "Metal D-ring wrist straps engineered for maximum cable efficiency."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className={`${montserrat.variable} overflow-x-hidden`}>{children}</body>
    </html>
  );
}
