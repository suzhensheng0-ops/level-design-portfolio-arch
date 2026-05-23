import type { Metadata } from "next";
import { Noto_Sans_SC, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const notoSansSc = Noto_Sans_SC({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "关卡策划作品集 | 建筑学方法驱动",
  description: "建筑学表达方法驱动的关卡策划个人主页与项目详情。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${notoSansSc.variable} ${ibmPlexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
