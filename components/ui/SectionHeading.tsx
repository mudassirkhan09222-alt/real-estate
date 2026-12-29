import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {/* Eyebrow — now the BIG Lora heading */}
      {eyebrow ? (
        <h2
          style={{
            fontFamily:    "var(--font-heading), 'Lora', Georgia, serif",
            fontWeight:    700,
            fontSize:      "clamp(2.4rem, 5vw, 4rem)",
            color:         "#1C1208",
            lineHeight:    1.08,
            letterSpacing: "-0.01em",
            margin:        "0 0 0.6rem",
          }}
        >
          {eyebrow}
        </h2>
      ) : null}

      {/* Title — now the smaller sub-heading */}
      <p
        style={{
          fontFamily:    "var(--font-sans), 'Inter', sans-serif",
          fontWeight:    500,
          fontSize:      "clamp(1.15rem, 2vw, 1.4rem)",
          color:         "#7A6652",
          lineHeight:    1.6,
          margin:        0,
        }}
      >
        {title}
      </p>

      {/* Optional extra subtitle */}
      {subtitle ? (
        <p
          style={{
            fontFamily: "var(--font-sans), 'Inter', sans-serif",
            fontSize:   "0.9rem",
            color:      "#7A6652",
            marginTop:  "0.4rem",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
