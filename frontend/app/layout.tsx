import type { Metadata } from "next";
import { Montserrat, Unbounded } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import Header from "@/components/Header";
import ChatWidget from "@/components/chat/ChatWidget";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammad Azka | Software & AI Engineer",
  description:
    "Portfolio of Mohammad Azka — software and AI engineer building data-driven products, ML platforms, predictive pipelines, and web services.",
  icons: {
    icon: "/assets/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${unbounded.variable}`}>
      <body>
        <Header />
        <main className="main">{children}</main>
        <ChatWidget />
      </body>
    </html>
  );
}
