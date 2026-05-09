import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SOOP 댓글 링크 검색기",
  description: "SOOP 하이라이트 댓글 링크 검색",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="relative min-h-screen overflow-hidden">
          {/* 배경 */}
          <div className="absolute inset-0 bg-[#0a0a0a]" />

          {/* 컨텐츠 */}
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}