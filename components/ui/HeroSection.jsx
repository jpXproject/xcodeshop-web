'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { COLORS, FONT_HEADING, SHADOWS, GRADIENTS } from '@/lib/tokens';

/**
 * HeroSection Component
 * 
 * Displays header image with gradient overlay and CTA buttons
 * Uses Supabase Storage URL for image
 */
export default function HeroSection({
  imageUrl,
  title = '🐟 Fish It Items & 💎 Robux',
  subtitle = 'Terpercaya & Aman',
  description = 'Belanja item favorit dengan harga terbaik. Proses cepat, aman, dan terpercaya sejak 2023.',
  cta1 = { label: '🛒 Belanja Sekarang', action: () => {} },
  cta2 = { label: '📍 Lacak Pesanan', action: () => {} },
  height = '500px',
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Debug logging
  useEffect(() => {
    console.log('🎨 HeroSection rendered with imageUrl:', imageUrl);
  }, [imageUrl]);

  const handleImageLoad = () => {
    console.log('✅ Image loaded successfully');
    setImageLoaded(true);
  };

  const handleImageError = (error) => {
    console.error('❌ Failed to load hero image:', imageUrl, error);
    setImageError(true);
  };

  return (
    <div
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{
        height: height,
        background: COLORS.bg,
      }}
    >
      {/* Background Fallback Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: GRADIENTS.blue,
          opacity: imageLoaded ? 0 : 1,
          transition: 'opacity 0.5s ease-in-out',
        }}
      />

      {/* Background Image */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
          onLoad={handleImageLoad}
          onError={handleImageError}
          crossOrigin="anonymous"
        />
      )}

      {/* Gradient Overlay - Dark */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(15, 20, 25, 0.7) 0%, rgba(15, 20, 25, 0.5) 50%, rgba(15, 20, 25, 0.7) 100%)',
        }}
      />

      {/* Gradient Overlay - Accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 20% 50%, ${COLORS.primary}15 0%, transparent 50%),
                       radial-gradient(circle at 80% 50%, ${COLORS.secondary}15 0%, transparent 50%)`,
        }}
      />

      {/* Debug Info - Only in dev */}
      {process.env.NODE_ENV === 'development' && imageError && (
        <div
          className="absolute top-4 right-4 z-50 p-3 rounded-lg text-xs max-w-xs"
          style={{
            background: '#FF475720',
            border: '1px solid #FF4757',
            color: '#FF4757',
          }}
        >
          ⚠️ Image failed to load. Check URL and CORS settings.
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-4xl"
            style={{
              background: GRADIENTS.blue,
              boxShadow: SHADOWS.lg,
            }}
          >
            🎉
          </div>
        </div>

        {/* Main Title */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4"
          style={{
            color: '#FFFFFF',
            fontFamily: FONT_HEADING,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
          }}
        >
          {title}
        </h1>

        {/* Subtitle with Gradient */}
        <h2
          className="text-xl sm:text-2xl font-bold mb-4"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {subtitle}
        </h2>

        {/* Description */}
        <p
          className="text-base sm:text-lg mb-8 max-w-xl mx-auto"
          style={{
            color: '#E8EAED',
            textShadow: '0 1px 5px rgba(0, 0, 0, 0.5)',
          }}
        >
          {description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary Button */}
          <button
            onClick={cta1.action}
            className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105 active:scale-95"
            style={{
              background: COLORS.primary,
              color: '#FFFFFF',
              boxShadow: SHADOWS.lg,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = SHADOWS.lg)}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = SHADOWS.lg)}
          >
            {cta1.label}
            <ChevronRight size={20} />
          </button>

          {/* Secondary Button */}
          <button
            onClick={cta2.action}
            className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#FFFFFF',
              border: `2px solid ${COLORS.primary}`,
              boxShadow: SHADOWS.md,
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            {cta2.label}
          </button>
        </div>

        {/* Stats Bottom */}
        <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { label: 'Pelanggan', value: '5K+' },
            { label: 'Produk', value: '39+' },
            { label: 'Rating', value: '4.9⭐' },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${COLORS.primary}30`,
                backdropFilter: 'blur(10px)',
              }}
              className="p-3 rounded-lg"
            >
              <div className="text-xs sm:text-sm" style={{ color: '#9CA3AF' }}>
                {stat.label}
              </div>
              <div className="text-lg sm:text-2xl font-bold mt-1" style={{ color: COLORS.primary }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div
        className="absolute top-10 left-10 w-20 h-20 rounded-full opacity-20 pointer-events-none"
        style={{
          background: COLORS.primary,
          filter: 'blur(30px)',
        }}
      />
      <div
        className="absolute bottom-10 right-10 w-32 h-32 rounded-full opacity-20 pointer-events-none"
        style={{
          background: COLORS.secondary,
          filter: 'blur(40px)',
        }}
      />
    </div>
  );
}
