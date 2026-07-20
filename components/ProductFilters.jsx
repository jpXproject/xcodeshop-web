"use client";

import React from "react";
import { COLORS, FONT_HEADING } from "@/lib/tokens";
import SearchBar from "./ui/SearchBar";
import CategoryChip from "./ui/CategoryChip";

const SORT_OPTIONS = [
  { id: "newest", label: "Terbaru" },
  { id: "best-selling", label: "Paling Laku" },
  { id: "price-low", label: "Harga: Rendah ke Tinggi" },
  { id: "price-high", label: "Harga: Tinggi ke Rendah" },
];

export default function ProductFilters({
  query,
  onQueryChange,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories,
}) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <SearchBar
        value={query}
        onChange={onQueryChange}
        placeholder="Cari nama produk..."
        className="mb-2"
      />

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            label={cat.label}
            active={activeCategory === cat.id}
            onClick={() => onCategoryChange(cat.id)}
          />
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center gap-2">
        <label
          htmlFor="sort-select"
          className="text-xs font-medium"
          style={{ color: COLORS.textMuted }}
        >
          Urutkan:
        </label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="text-xs font-medium rounded-lg px-3 py-2 outline-none cursor-pointer transition-colors hover:border-opacity-100"
          style={{
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            color: COLORS.text,
          }}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
