"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "PROPERTIES",   href: "/#properties" },
  { label: "HOW IT WORKS", href: "/#how-it-works" },
  { label: "PROJECTS",     href: "/projects" },
  { label: "TERMS",        href: "/#terms" },
];

export function Navbar({ forceSolid = false }: { forceSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const solid = forceSolid || scrolled || open;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background:           "transparent",
        backdropFilter:       "none",
        WebkitBackdropFilter: "none",
        borderBottom:         "none",
      }}
    >
      <nav className="estatio-container flex h-18 min-h-[68px] items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <div className="relative h-16 w-36 overflow-hidden">
            <Image
              src="/Real 2.png"
              alt="Warsi Jee Construction Company"
              fill
              className="object-contain object-left"
              sizes="136px"
              priority
            />
          </div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-5 py-2 text-[11px] font-bold tracking-[0.12em] transition-all duration-200 hover:opacity-80"
              style={{
                background:    "#ffffff",
                color:         "#1C1208",
                fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                border:        "none",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CONTACT US — same white pill */}
        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/923122249346"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-6 py-2.5 text-[11px] font-bold tracking-[0.12em] transition-all hover:opacity-80"
            style={{
              background:    "#ffffff",
              color:         "#1C1208",
              fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border:        "none",
            }}
            aria-label="Contact on WhatsApp"
          >
            CONTACT US
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "translate-y-[5px] rotate-45"  : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "opacity-0"                    : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${open ? "-translate-y-[5px] -rotate-45": ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/10 bg-[#120d0a]/95 backdrop-blur-md md:hidden"
          >
            <div className="estatio-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full px-4 py-2.5 text-[11px] font-bold tracking-[0.1em] text-center uppercase"
                  style={{
                    background:    "#ffffff",
                    color:         "#1C1208",
                    fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
                    letterSpacing: "0.1em",
                  }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://wa.me/923122249346"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full px-4 py-2.5 text-center text-[11px] font-bold uppercase"
                style={{
                  background:    "#ffffff",
                  color:         "#1C1208",
                  fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                CONTACT US
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
