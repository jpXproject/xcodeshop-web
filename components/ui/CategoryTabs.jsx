import React from "react";
import { COLORS } from "../../lib/tokens";

export default function CategoryTabs({
  categories = [],
  activeCategory = "semua",
  onCategoryChange,
}) {
  return (
    <div className="w-full overflow-x-auto pb-1 -mx-1 px-1">
      <div className="flex gap-2 min-w-min">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange?.(category.id)}
              className="px-3.5 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-all duration-200 hover:scale-105"
              style={{
                background: isActive ? COLORS.primary : COLORS.surface,
                color: isActive ? COLORS.primaryText : COLORS.textMuted,
                border: `1px solid ${isActive ? COLORS.primary : COLORS.border}`,
                boxShadow: isActive ? "0 0 15px rgba(226,35,26,0.3)" : "none",
              }}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
