import React from "react";
import { COLORS } from "../../lib/tokens";

export default function CategoryTabs({
  categories = [
    { id: "all", label: "Semua", emoji: "📦" },
    { id: "fish", label: "Fish It", emoji: "🐟" },
    { id: "robux", label: "Top Up Robux", emoji: "🎮" },
    { id: "promo", label: "Promo", emoji: "🔥" },
  ],
  activeCategory = "all",
  onCategoryChange,
}) {
  return (
    <div className="w-full overflow-x-auto py-4 px-4 sm:px-0">
      <div className="flex gap-3 min-w-min">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange?.(category.id)}
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 whitespace-nowrap font-medium text-sm"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`
                  : `linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(255, 0, 110, 0.05))`,
                border: isActive
                  ? `2px solid ${COLORS.primary}`
                  : `1px solid ${COLORS.border}`,
                color: isActive ? COLORS.background : COLORS.text,
                boxShadow: isActive
                  ? `0 0 20px rgba(0, 217, 255, 0.4), 0 0 40px rgba(255, 0, 110, 0.2)`
                  : "none",
                transform: isActive ? "scale(1.05)" : "scale(1)",
              }}
            >
              <span className="text-lg">{category.emoji}</span>
              {category.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
