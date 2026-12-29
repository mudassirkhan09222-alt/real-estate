import { Inter, Lora, Montserrat } from "next/font/google";
import "../globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Montserrat loaded for the Hero section — geometric, clean, architectural
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${inter.variable} ${lora.variable} ${montserrat.variable} min-h-screen flex flex-col bg-[#FAF6EF] text-[#1C1208] antialiased`}
    >
      {children}
    </div>
  );
}
