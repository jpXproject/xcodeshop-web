import React from "react";
import { COLORS } from "../../lib/tokens";

export function Skeleton({ width = "100%", height = "1rem", rounded = "0.5rem", className = "" }) {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        borderRadius: rounded,
        background: COLORS.surface,
        animation: "skeleton-pulse 1.4s ease-in-out infinite",
      }}
    />
  );
}

// Preset matching ProductCard's dimensions, used while product data loads.
export function SkeletonProductCard() {
  return (
    <div className="rounded-xl overflow-hidden" style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}>
      <Skeleton height="7rem" rounded="0" />
      <div className="p-3.5 flex flex-col gap-2">
        <Skeleton width="40%" height="0.8rem" />
        <Skeleton width="90%" height="0.9rem" />
        <Skeleton width="60%" height="1.1rem" />
        <div className="flex gap-2 mt-1">
          <Skeleton height="2rem" />
          <Skeleton height="2rem" />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
