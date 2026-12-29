"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { AnimatedDecoLine } from "@/components/ui/AnimatedDecoLine";

const mkVariants = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.85, delay } },
});
const VP = { once: true as const, margin: "-80px" as const };

const CARDS = [
  {
    num: "01",
    title: "Property\nDiscovery",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
    alt: "Property keys handover",
  },
  {
    num: "02",
    title: "Site\nViewing",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    alt: "Construction site viewing",
  },
  {
    num: null,
    title: "Secure\nTransaction",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80",
    alt: "Secure handshake deal",
    isCenter: true,
  },
  {
    num: "03",
    title: "Legal\nVerification",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
    alt: "Legal document signing",
  },
  {
    num: "04",
    title: "Title\nTransfer",
    img: "https://images.unsplash.com/photo-1582718289011-4f4df31e2b96?auto=format&fit=crop&w=600&q=80",
    alt: "Karachi city buildings",
  },
];

export function InvestmentsProtected() {
  return (
    <section
      id="how-it-works"
      className="overflow-hidden scroll-mt-16"
      style={{ backgroundColor: "#FAF6EF" }}
    >
      <div className="estatio-container py-20 md:py-28">

        {/* Heading */}
        <motion.div variants={mkVariants(0)} initial="hidden" whileInView="show" viewport={VP} className="mb-16 text-center">

          {/* Row 1: line + "Your Investment" + line */}
          <div className="flex items-center justify-center gap-0">
            <AnimatedDecoLine delay={0.1} />
            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                color: "#1C1208",
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                margin: 0,
                paddingInline: "1.5rem",
                whiteSpace: "nowrap",
              }}
            >
              Your Investment
            </motion.h2>
            <AnimatedDecoLine flip delay={0.1} />
          </div>

          {/* Row 2: line + "Protected" + line */}
          <div className="flex items-center justify-center gap-0 mt-1">
            <AnimatedDecoLine delay={0.2} />
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                color: "#1C1208",
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                margin: 0,
                paddingInline: "1.5rem",
                whiteSpace: "nowrap",
              }}
            >
              Protected
            </motion.p>
            <AnimatedDecoLine flip delay={0.2} />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 15,
              color: "rgba(28,18,8,0.55)",
              marginTop: "1rem",
              maxWidth: 420,
              marginInline: "auto",
              lineHeight: 1.7,
            }}
          >
            From discovery to title transfer — every step secured and verified.
          </motion.p>
        </motion.div>

        {/* 5 arch cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-center gap-3 md:gap-4"
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
              className="flex flex-col"
            >
              <ArchCard card={card} />
            </motion.div>
          ))}
        </motion.div>

        {/* Discover button */}
        <motion.div variants={mkVariants(0.3)} initial="hidden" whileInView="show" viewport={VP} className="mt-12 flex justify-center">
          <a
            href="#contact-form"
            style={{
              display:       "inline-flex",
              alignItems:    "center",
              justifyContent:"center",
              background:    "#C8A96E",
              color:         "#1C1208",
              borderRadius:  "999px",
              paddingInline: "48px",
              paddingBlock:  "13px",
              fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
              fontSize:      "12px",
              fontWeight:    700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration:"none",
              transition:    "opacity 0.2s",
              boxShadow:     "0 4px 16px rgba(200,169,110,0.35)",
            }}
          >
            Get Started
          </a>
        </motion.div>

      </div>
    </section>
  );
}

function ArchCard({ card }: { card: typeof CARDS[number] }) {
  const isCenter = !!(card as { isCenter?: boolean }).isCenter;

  return (
    <div
      className="relative flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-2"
      style={{
        width: isCenter ? "clamp(130px,14vw,190px)" : "clamp(110px,12vw,165px)",
        height: isCenter ? "clamp(240px,28vw,370px)" : "clamp(200px,22vw,300px)",
        border: "1.5px solid rgba(28,18,8,0.15)",
        borderRadius: "999px 999px 18px 18px",
        background: "#FAF6EF",
        marginBottom: isCenter ? 0 : "clamp(16px,3vw,40px)",
        boxShadow: isCenter ? "0 8px 32px rgba(28,18,8,0.12)" : "none",
      }}
    >
      {/* Number badge */}
      {card.num && (
        <span
          className="absolute top-3 left-0 right-0 text-center"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: "rgba(28,18,8,0.4)",
          }}
        >
          {card.num}
        </span>
      )}

      {/* Photo */}
      <div
        className="relative overflow-hidden"
        style={{ flex: "0 0 55%", borderRadius: "999px 999px 0 0" }}
      >
        <Image
          src={card.img}
          alt={card.alt}
          fill
          className="object-cover"
          sizes="180px"
        />
      </div>

      {/* Label */}
      <div className="flex flex-1 flex-col items-center justify-center px-3 text-center">
        <p
          className="whitespace-pre-line"
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: "clamp(0.75rem, 1.4vw, 1rem)",
            lineHeight: 1.25,
            color: "#1C1208",
          }}
        >
          {card.title}
        </p>
        {isCenter && (
          <p
            className="mt-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 9,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: "rgba(28,18,8,0.45)",
              textTransform: "uppercase",
            }}
          >
            Warsi Jee
          </p>
        )}
      </div>
    </div>
  );
}
