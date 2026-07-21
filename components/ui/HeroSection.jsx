"use client";

import React, { useState, useEffect } from "react";
import { COLORS, FONT_HEADING, FONT_BODY, GRADIENTS } from "@/lib/tokens";
import { fetchPublicSettings } from "@/lib/settings-service";
import Button from "./Button";

/**
 * Gaming Hero: brand + headline + CTA with animated glow effects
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
  const [glowPulse, setGlowPulse] = useState(false);
  const [settings, setSettings] = useState({ header_image_url: "" });

  // Animate glow pulse
  useEffect(() => {
    const interval = setInterval(() => setGlowPulse((v) => !v), 2000);
    return () => clearInterval(interval);
  }, []);

  // Fetch header image from settings
  useEffect(() => {
    fetchPublicSettings()
      .then((s) => {
        if (s.header_image_url) {
          setSettings({ header_image_url: s.header_image_url });
        }
      })
      .catch(console.error);
  }, []);

  // Use custom header image if set, otherwise use prop
  const heroImageUrl = settings.header_image_url || imageUrl;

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
      {!imageError && heroImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroImageUrl}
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
              radial-gradient(ellipse 100% 80% at 80% 20%, rgba(226,35,26,0.25) 0%, transparent 50%),
              radial-gradient(ellipse 60% 50% at 20% 80%, rgba(139,147,167,0.08) 0%, transparent 40%),
              linear-gradient(180deg, #12151C 0%, #0B0D10 100%)
            `,
          }}
        />
      )}

      {/* Animated glow orb */}
      <div
        className="absolute w-64 h-64 rounded-full blur-[100px] transition-opacity duration-[2000ms]"
        style={{
          background: "radial-gradient(circle, rgba(226,35,26,0.3) 0%, transparent 70%)",
          top: "10%",
          right: "15%",
          opacity: glowPulse ? 0.6 : 0.3,
        }}
      />

      {/* Secondary glow */}
      <div
        className="absolute w-40 h-40 rounded-full blur-[80px]"
        style={{
          background: "radial-gradient(circle, rgba(245,197,24,0.15) 0%, transparent 70%)",
          bottom: "20%",
          left: "10%",
          opacity: glowPulse ? 0.4 : 0.2,
        }}
      />

      <div className="absolute inset-0 pointer-events-none" style={{ background: GRADIENTS.hero }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10 pt-16">
        <p
          className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
          style={{
            color: COLORS.primary,
            textShadow: "0 0 20px rgba(226,35,26,0.5)",
          }}
        >
          {brand}
        </p>
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] max-w-xl mb-6"
          style={{
            fontFamily: FONT_HEADING,
            color: COLORS.text,
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-300">
            {headline.split(".")[0]}.
          </span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #E2231A 0%, #F5C518 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {headline.split(".")[1]?.trim() || ""}
          </span>
        </h1>
        <Button
          variant="primary"
          size="md"
          onClick={cta.action}
          className="!px-6 !py-3 !shadow-[0_4px_20px_rgba(226,35,26,0.4)] hover:!shadow-[0_4px_30px_rgba(226,35,26,0.6)]"
        >
          {cta.label}
        </Button>
      </div>
    </section>
  );
}
