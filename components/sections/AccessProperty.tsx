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

export function AccessProperty() {
  return (
    <section
      id="access"
      className="scroll-mt-16 overflow-hidden"
      style={{ backgroundColor: "#FAF6EF" }}
    >
      <div className="estatio-container py-20 md:py-28">

        {/* ── Heading block ── */}
        <motion.div
          variants={mkVariants(0)} initial="hidden" whileInView="show" viewport={VP}
          className="mb-14 text-center"
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#7A6652",
              marginBottom: "0.75rem",
            }}
          >
            Karachi Real Estate
          </p>

          {/* Row 1: line + "Premium Property" + line */}
          <div className="flex items-center justify-center gap-0">
            <AnimatedDecoLine delay={0.1} />
            <h2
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
              Premium Property
            </h2>
            <AnimatedDecoLine flip delay={0.1} />
          </div>

          {/* Row 2: line + "Experts in Karachi" + line */}
          <div className="flex items-center justify-center gap-0 mt-1">
            <AnimatedDecoLine delay={0.2} />
            <h2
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
              Experts in Karachi
            </h2>
            <AnimatedDecoLine flip delay={0.2} />
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 15,
              color: "rgba(28,18,8,0.6)",
              marginTop: "1rem",
              maxWidth: 480,
              marginInline: "auto",
              lineHeight: 1.7,
            }}
          >
            From DHA to Clifton, F.B. Area to Bahria Town — we find, verify, and secure the right property for you.
          </p>
        </motion.div>

        {/* ── Image + copy block ── */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.15fr_1fr] md:items-start">

          {/* Large left image — Construction site */}
          <motion.div
            variants={mkVariants(0.05)} initial="hidden" whileInView="show" viewport={VP}
            className="relative overflow-hidden rounded-2xl"
            style={{ aspectRatio: "4/3" }}
          >
            <Image
              src="/Construction 1.jpeg"
              alt="Warsi Jee construction site Karachi"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </motion.div>

          {/* Right column: 2 stacked images + text */}
          <div className="flex flex-col gap-4">
            <motion.div variants={mkVariants(0.1)} initial="hidden" whileInView="show" viewport={VP} className="grid grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>
                <Image
                  src="/Construction 2.jpeg"
                  alt="Karachi residential building"
                  fill
                  className="object-cover object-top"
                  sizes="25vw"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>
                <Image
                  src="/Construction 3.jpeg"
                  alt="Karachi apartment building"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            </motion.div>

            {/* Description text */}
            <motion.div variants={mkVariants(0.15)} initial="hidden" whileInView="show" viewport={VP} className="pt-2">
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#7A6652",
                  lineHeight: 1.8,
                }}
              >
                Access verified premium properties across Karachi&apos;s top areas.
                Warsi Jee Construction Company combines transparent financial
                projections, legal support, and secured transactions.
              </p>
              <a
                href="#properties"
                className="mt-5 inline-flex items-center gap-2 transition-opacity hover:opacity-60"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#1C1208",
                  textDecoration: "none",
                }}
              >
                EXPLORE PROPERTIES
                <span className="block h-px w-8 bg-[#1C1208]" />
              </a>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
