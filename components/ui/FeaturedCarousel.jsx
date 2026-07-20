import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COLORS, SHADOWS } from "../../lib/tokens";
import ProductCard from "./ProductCard";

export default function FeaturedCarousel({ products = [], autoScroll = true }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const itemsPerView = typeof window !== "undefined" && window.innerWidth < 640 ? 1 : 3;
  const maxIndex = Math.max(0, products.length - itemsPerView);

  // Auto-scroll effect
  useEffect(() => {
    if (!autoScroll || isHovering || products.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(timer);
  }, [autoScroll, isHovering, maxIndex, products.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  if (products.length === 0) return null;

  return (
    <div
      className="w-full py-8 px-4 sm:px-0"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h2
          className="text-2xl sm:text-3xl font-bold mb-2"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ⭐ Produk Unggulan
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: "0.9rem" }}>
          Pilihan terbaik dengan rating tertinggi
        </p>
      </div>

      {/* Carousel Container */}
      <div className="max-w-7xl mx-auto relative">
        {/* Product Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0"
                style={{
                  width: `${100 / itemsPerView}%`,
                  minWidth: 0,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {products.length > itemsPerView && (
          <>
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-6 sm:ml-0 p-2 rounded-full transition-all hover:scale-110 z-10"
              style={{
                background: COLORS.surface,
                border: `2px solid ${COLORS.primary}`,
                boxShadow: `0 0 15px rgba(0, 217, 255, 0.3)`,
              }}
            >
              <ChevronLeft size={24} style={{ color: COLORS.primary }} />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-6 sm:mr-0 p-2 rounded-full transition-all hover:scale-110 z-10"
              style={{
                background: COLORS.surface,
                border: `2px solid ${COLORS.secondary}`,
                boxShadow: `0 0 15px rgba(255, 0, 110, 0.3)`,
              }}
            >
              <ChevronRight size={24} style={{ color: COLORS.secondary }} />
            </button>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="rounded-full transition-all"
                  style={{
                    width: currentIndex === index ? "24px" : "8px",
                    height: "8px",
                    background:
                      currentIndex === index
                        ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`
                        : COLORS.border,
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
