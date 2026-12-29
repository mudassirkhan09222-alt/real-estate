/**
 * Home page property grid — shows first 6 published projects.
 * When no projects exist, shows graceful placeholder cards with a "Register Interest" CTA.
 * Real projects from the DB replace placeholders automatically once published.
 */
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PropertyCard } from "./PropertyCard";
import { ArrowRight } from "lucide-react";
import type { PaginatedResult, Property } from "@/lib/types";

export function PropertyGrid({ initial }: { initial: PaginatedResult<Property> }) {
  const items = initial.items.slice(0, 6);
  const isEmpty = items.length === 0;

  return (
    <section id="properties" className="scroll-mt-20" style={{ backgroundColor: "#FAF6EF" }}>
      <div className="estatio-container py-16 md:py-24">

        <AnimatedSection>
          <SectionHeading
            eyebrow="Our Projects"
            title="Latest Projects & Properties"
            subtitle="A selection of our current listings. Click any project for full details."
          />
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isEmpty ? (
            <div className="col-span-full py-16 text-center flex flex-col items-center gap-6">
              <p style={{
                fontFamily: "var(--font-heading), 'Lora', Georgia, serif",
                fontStyle:  "italic",
                fontSize:   "clamp(1.3rem, 2.5vw, 1.8rem)",
                fontWeight: 400,
                color:      "rgba(28,18,8,0.35)",
              }}>
                No projects yet
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "rgba(28,18,8,0.5)", maxWidth: "36ch", lineHeight: 1.7 }}>
                New listings are added regularly. Register your interest and we&apos;ll notify you when projects go live.
              </p>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition-all hover:-translate-y-0.5"
                style={{
                  background:    "#C8A96E",
                  color:         "#1C1208",
                  fontFamily:    "var(--font-sans)",
                  letterSpacing: "0.1em",
                  textDecoration:"none",
                  textTransform: "uppercase",
                  boxShadow:     "0 4px 16px rgba(200,169,110,0.35)",
                }}
              >
                Register Interest
              </a>
            </div>
          ) : items.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>

        {/* CTA row */}
        <AnimatedSection delay={0.1} className="mt-12 flex flex-col items-center gap-4">
          {!isEmpty && (
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background:   "#1C1208",
                color:        "#FAF6EF",
                fontFamily:   "var(--font-sans)",
                letterSpacing:"0.06em",
                boxShadow:    "0 4px 20px rgba(28,18,8,0.18)",
              }}
            >
              View All Projects
              <ArrowRight size={16} />
            </Link>
          )}
        </AnimatedSection>

      </div>
    </section>
  );
}
