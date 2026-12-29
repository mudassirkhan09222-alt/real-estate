import Link from "next/link";
import { Bath, Bed, Maximize2 } from "lucide-react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { formatCompactPrice, formatNumber } from "@/lib/format";
import type { Property } from "@/lib/types";

export function PropertyCard({ property }: { property: Property }) {
  const cover       = property.images[0];
  const isSoldOut   = (property as Property & { availability?: string }).availability === "sold_out";

  return (
    <Link href={`/property/${property.id}`} className="group block focus-visible:outline-none">
      <article
        className="relative overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg"
        style={{
          borderRadius: "16px",
          border:       "1px solid rgba(28,18,8,0.1)",
          background:   "#FAF6EF",
        }}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "4/3", background: "#F2ECE1" }}>
          {cover ? (
            <OptimizedImage
              src={cover.url}
              alt={cover.alt || property.title}
              fill
              blurDataURL={cover.blurDataURL}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : null}

          {/* Sold-out dim */}
          {isSoldOut && <div className="absolute inset-0 bg-black/40" />}

          {/* Status badge — white pill like navbar CONTACT US */}
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {isSoldOut ? (
              <span
                style={{
                  background:    "#dc2626",
                  color:         "#ffffff",
                  borderRadius:  "999px",
                  padding:       "4px 12px",
                  fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
                  fontSize:      10,
                  fontWeight:    700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Sold Out
              </span>
            ) : (
              <span
                style={{
                  background:    "#16a34a",
                  color:         "#ffffff",
                  borderRadius:  "999px",
                  padding:       "4px 12px",
                  fontFamily:    "var(--font-montserrat), 'Montserrat', sans-serif",
                  fontSize:      10,
                  fontWeight:    700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Available
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Region + type */}
          <div className="flex items-center justify-between gap-2">
            <span
              style={{
                fontFamily:    "var(--font-sans), 'Inter', sans-serif",
                fontSize:      10,
                fontWeight:    700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color:         "#7A6652",
              }}
            >
              {property.region}
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize:   11,
                color:      "#7A6652",
              }}
            >
              {property.type}
            </span>
          </div>

          {/* Title — Lora */}
          <h3
            style={{
              fontFamily:    "var(--font-heading), 'Lora', Georgia, serif",
              fontWeight:    600,
              fontSize:      "1.15rem",
              color:         "#1C1208",
              lineHeight:    1.25,
              marginTop:     "0.5rem",
              marginBottom:  "0.2rem",
            }}
          >
            {property.title}
          </h3>

          {/* Location */}
          <p
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize:   13,
              color:      "#7A6652",
            }}
          >
            {property.location}
          </p>

          {/* Price — Lora */}
          <p
            style={{
              fontFamily:   "var(--font-heading), 'Lora', Georgia, serif",
              fontWeight:   700,
              fontSize:     "1.3rem",
              color:        "#1C1208",
              marginTop:    "0.75rem",
              lineHeight:   1,
            }}
          >
            {property.price > 0
              ? formatCompactPrice(property.price, property.currency)
              : `${property.currency} —`}
          </p>

          {/* Specs */}
          {(property.bedrooms > 0 || property.bathrooms > 0 || property.areaSqft > 0) && (
            <div
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize:   12,
                color:      "#7A6652",
              }}
            >
              {property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Bed size={13} /> {property.bedrooms} bed
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Bath size={13} /> {property.bathrooms} bath
                </span>
              )}
              {property.areaSqft > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 size={13} /> {formatNumber(property.areaSqft)} ft²
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
