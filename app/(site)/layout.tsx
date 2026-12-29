import { DM_Sans, Playfair_Display } from "next/font/google";
import "../globals.css";

const dmSans = DM_Sans({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

/**
 * Layout for all public-facing pages (home, property detail).
 * Applies the luxury cream/brown theme + Playfair Display serif.
 * Isolated from the Payload admin panel.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${dmSans.variable} ${playfair.variable} min-h-screen flex flex-col bg-[#FAF6EF] text-[#1C1208] antialiased`}
    >
      {children}
    </div>
  );
}
