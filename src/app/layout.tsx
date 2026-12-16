import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Galada,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
} from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { MusicProvider } from "@/context/MusicContext";
import { WeddingProvider } from "@/context/WeddingContext";
import { FallingStars } from "@/components/FallingStars";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-serif-display",
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const galada = Galada({
  variable: "--font-script",
  subsets: ["bengali", "latin"],
  weight: ["400"],
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-sans-body",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090D16",
};

export const metadata: Metadata = {
  title: "মামুদ করিম ও তানজিলা খাতুনের শুভ বিবাহ | নিকাহ ও প্রীতিভোজের আমন্ত্রণপত্র",
  description:
    "বিসমিল্লাহির রাহমানির রাহিম — মামুদ করিম ও তানজিলা খাতুনের শুভ বিবাহের আমন্ত্রণপত্র (গায়ে হলুদ: ১৯ ডিসেম্বর, শুভ বিবাহ: ২০ ডিসেম্বর, প্রীতিভোজ / বৌভাত: ২১ ডিসেম্বর ২০২৬ / ০৫ পৌষ ১৪৩৩)।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`dark ${notoSerifBengali.variable} ${galada.variable} ${notoSansBengali.variable} ${amiri.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F9F4EA] dark:bg-[#080C16] text-[#4A3B28] dark:text-[#F4EAD6] font-sans selection:bg-[#8C6A2E] selection:text-[#FEFBF5] dark:selection:bg-[#D4AF63] dark:selection:text-[#080C16]">
        <ThemeProvider>
          <FallingStars />
          <MusicProvider>
            <WeddingProvider>
              <div className="relative z-[2] flex-1 flex flex-col">{children}</div>
            </WeddingProvider>
          </MusicProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
