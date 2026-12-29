"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

const BUDGETS = [
  "PKR 50 Lakh – 1 Crore",
  "PKR 1 Crore – 3 Crore",
  "PKR 3 Crore – 5 Crore",
  "PKR 5 Crore – 10 Crore",
  "PKR 10 Crore+",
];
const GOALS = [
  "Rental Income", "Sale / Purchase", "Property Transfer", "Lease / Rent", "Investment",
];
const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Hyderabad", "Quetta", "Peshawar",
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 0.8], [0, reduce ? 0 : -40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const onExplore = () => {
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[620px] overflow-hidden"
      aria-label="Warsi Jee Construction Company — Hero"
    >
      {/* Background image — modern architectural building */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-[1.08]">
        <Image
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2400&q=90"
          alt="Modern luxury villa with pool — Warsi Jee Construction"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        {/* Gradient scrim — clean dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80" />
      </motion.div>

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 pb-24 pt-36 text-center"
      >
        {/* Tagline with gold lines on both sides */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 w-full max-w-2xl mb-6"
        >
          <span style={{ flex: 1, height: 1, background: "#C8A96E", opacity: 0.8 }} />
          <span
            style={{
              fontFamily:    "var(--font-sans), 'Inter', sans-serif",
              fontWeight:    700,
              fontSize:      "clamp(0.55rem, 1vw, 0.7rem)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color:         "#C8A96E",
              whiteSpace:    "nowrap",
            }}
          >
            Building the Future with Excellence
          </span>
          <span style={{ flex: 1, height: 1, background: "#C8A96E", opacity: 0.8 }} />
        </motion.div>

        {/* Company name — 2 lines */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily:    "var(--font-heading), 'Lora', Georgia, serif",
            fontWeight:    700,
            fontSize:      "clamp(2.4rem, 7vw, 6rem)",
            letterSpacing: "-0.01em",
            lineHeight:    1.08,
            color:         "#ffffff",
            margin:        0,
          }}
        >
          Warsi Jee<br />Construction Company
        </motion.h1>

        {/* Gold divider line */}
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          style={{
            display:         "block",
            width:           "5rem",
            height:          "1px",
            background:      "#C8A96E",
            opacity:         0.8,
            marginTop:       "1.4rem",
            transformOrigin: "center",
          }}
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-sans), 'Inter', sans-serif",
            fontWeight: 400,
            fontSize:   "clamp(0.9rem, 1.5vw, 1.05rem)",
            lineHeight: 1.8,
            color:      "rgba(255,255,255,0.75)",
            marginTop:  "1.4rem",
            maxWidth:   "38ch",
          }}
        >
          We turn your vision into reality through innovative design,
          quality construction, and trusted expertise.
        </motion.p>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
          onClick={onExplore}
          style={{
            marginTop:     "2rem",
            background:    "#C8A96E",
            color:         "#1C1208",
            border:        "none",
            borderRadius:  "999px",
            padding:       "15px 56px",
            fontFamily:    "var(--font-sans), 'Inter', sans-serif",
            fontWeight:    700,
            fontSize:      "0.75rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            cursor:        "pointer",
            transition:    "opacity 0.2s, transform 0.2s",
            boxShadow:     "0 4px 24px rgba(200,169,110,0.4)",
            flexShrink:    0,
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1";    e.currentTarget.style.transform = "translateY(0)"; }}
        >
          Explore Our Projects
        </motion.button>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* Filter column */
function FilterCol({
  label,
  defaultValue,
  options,
}: {
  label: string;
  defaultValue: string;
  options: string[];
}) {
  return (
    <div className="relative px-5 py-4">
      <p
        style={{
          fontFamily: "'Montserrat', var(--font-sans), sans-serif",
          fontSize: 9,
          fontWeight: 600,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.45)",
          marginBottom: 6,
        }}
      >
        {label}
      </p>
      <div className="flex items-center justify-between gap-2">
        <select
          defaultValue={defaultValue}
          className="w-full bg-transparent outline-none cursor-pointer appearance-none"
          style={{
            fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
            fontWeight: 500,
            fontSize: 14,
            color: "#ffffff",
          }}
        >
          {options.map((o) => (
            <option key={o} value={o} style={{ background: "#1C1208", color: "#fff" }}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown size={13} className="shrink-0 text-white/40" />
      </div>
    </div>
  );
}
