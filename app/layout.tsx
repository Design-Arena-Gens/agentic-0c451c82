import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Agentic Call Answering",
  description:
    "AI-augmented call answering desk with live call summaries, automations, and agent assist"
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={inter.variable}>
    <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
  </html>
);

export default RootLayout;
