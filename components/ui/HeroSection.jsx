"use client";

import React, { useState } from "react";
import { COLORS, FONT_HEADING, FONT_BODY, GRADIENTS } from "@/lib/tokens";
import Button from "./Button";

/**
 * Compact hero: brand + one headline + one CTA + full-bleed visual
 */
export default function HeroSection({
  imageUrl,
  brand = "XCodeShop",
  headline = "Item Fish It & Robux. Cepat. Aman.",
  cta = { label: "Belanja Sekarang", action: () => {} },
  height = "min(52vh, 420px)",
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden flex items-end"
      style={{
        minHeight: height,
        background: COLORS.bg,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Full-bleed visual */}
      {!imageError && imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: imageLoaded ? 1 : 0, transition: "opacity 0.4s ease" }}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 70% 40%, rgba(226,35,26,0.22) 0%, transparent 55%),
              linear-gradient(160deg, #12151C 0%, #0B0D10 100%)
            `,
          }}
        />
      )}

      <div className="absolute inset-0 pointer-events-none" style={{ background: GRADIENTS.hero }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10 pt-16">
        <p
          className="text-xs font-semibold tracking-[0.18em] uppercase mb-3"
          style={{ color: COLORS.primary }}
        >
          {brand}
        </p>
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] max-w-xl mb-6"
          style={{ fontFamily: FONT_HEADING, color: COLORS.text }}
        >
          {headline}
        </h1>
        <Button variant="primary" size="md" onClick={cta.action} className="!px-6 !py-3">
          {cta.label}
        </Button>
      </div>
    </section>
  );
}
