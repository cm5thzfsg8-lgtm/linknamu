import type { Metadata, Viewport } from "next";
import { Jua } from "next/font/google";
import "./globals.css";

// 둥글고 굵은 한글 글꼴. 한글 글자 범위도 받아야 하므로 preload는 끔
const jua = Jua({ weight: "400", subsets: ["latin"], preload: false, variable: "--font-jua" });

export const metadata: Metadata = {
  title: "돼지쌤네 학교",
  description: "돼지쌤의 학습지도 링크를 한곳에서 만나 보세요.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#bfe3fa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jua.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
