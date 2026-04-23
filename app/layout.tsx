import type { Metadata } from "next";
import "./globals.css";
import { RingProvider } from "@/components/RingContext";

export const metadata: Metadata = {
  title: "XORING",
  description: "XORING — Human Hub for Smart Ring",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="h-full bg-[#e8e8e8] flex items-center justify-center">
        {/* 桌面: 手机框架 */}
        <div
          className="relative w-full max-w-[402px] h-dvh md:h-[874px] md:rounded-[48px] md:border md:border-[#d0d0d0] overflow-hidden page-bg"
          style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)" }}
        >
          <RingProvider>
            {children}
          </RingProvider>
        </div>
      </body>
    </html>
  );
}
