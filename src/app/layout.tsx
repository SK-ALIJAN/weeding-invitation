import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { WeddingProvider } from "@/context/WeddingContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#8C6A2E",
};

export const metadata: Metadata = {
  title: "Mamud Karim weds Tanjila Khatun | Nikah & Protibhoj Invitation",
  description:
    "Bismillah-ir-Rahman-ir-Rahim — Marriage Invitation of Mamud Karim & Tanjila Khatun (Haldi: 19 Dec, Marriage: 20 Dec, Protibhoj / Boubhat: 21 Dec 2026 / 05 Poush 1433).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${plusJakarta.variable} ${amiri.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F9F4EA] text-[#4A3B28] font-sans selection:bg-[#8C6A2E] selection:text-[#FEFBF5]">
        <WeddingProvider>{children}</WeddingProvider>
      </body>
    </html>
  );
}
