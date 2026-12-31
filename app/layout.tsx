import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import { DevControls } from "@/components/ui/DevControls";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Happy Birthday",
  description: "Website ulang tahun 3D — kejutan untuk 2 Januari.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#140b16] font-sans text-[#fff4ea]">
        <SmoothScroll>{children}</SmoothScroll>
        <DevControls />
      </body>
    </html>
  );
}
