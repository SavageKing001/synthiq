import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Synthiq — Multi-AI Ensemble Intelligence",
  description:
    "Three AI minds. One verified answer. ChatGPT, Claude, and Gemini working together for higher-confidence outputs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0F172A] text-slate-50 antialiased`}>
        {children}
      </body>
    </html>
  );
}
