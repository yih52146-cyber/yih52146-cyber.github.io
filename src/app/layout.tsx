import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { WoodblockRails } from "@/components/WoodblockRails";
import { TopNav } from "@/components/TopNav";
import { siteProfile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${siteProfile.name} — AI 产品经理实习作品集`,
  description: siteProfile.metaDescription,
  openGraph: {
    title: `${siteProfile.name} · AI 产品实验手账`,
    description: siteProfile.metaDescription,
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:wght@300;400;700&family=DM+Sans:wght@400;500;700&family=Geist+Mono:wght@400;500;600&family=Gochi+Hand&family=Instrument+Serif:ital@0;1&family=Noto+Serif+SC:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="jz-desk-bg min-h-screen antialiased md:px-[48px]">
        <SmoothScrollProvider>
          <NoiseOverlay />
          <WoodblockRails />
          <TopNav />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
