import type { Metadata } from "next";
import { Lora, Be_Vietnam_Pro, JetBrains_Mono, Patrick_Hand } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WanderLog — Sổ ảnh du lịch & Bản đồ ký ức",
  description:
    "Lưu giữ hành trình bằng ảnh GPS, nhật ký viết tay, dán sticker và trang trí sổ ảnh phi bố cục.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${lora.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1B1C1A] selection:bg-[#FADCD5] selection:text-[#1B1C1A]">
        {children}
      </body>
    </html>
  );
}
