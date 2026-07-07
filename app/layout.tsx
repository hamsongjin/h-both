import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "에이치바스 | 인천 욕실 인테리어 · 서울/경기 욕실 리모델링",
  description:
    "에이치바스는 인천·서울·경기 주거 욕실 인테리어와 리모델링 상담을 전화로 안내하는 욕실 전문업체입니다.",
  icons: {
    icon: "/logo_fill_green.png",
    shortcut: "/logo_fill_green.png",
    apple: "/logo_fill_green.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
