import React from "react";
import { Search, Loader2 } from "lucide-react";
import { COLORS } from "../../lib/tokens";

export default function SearchBar({ value, onChange, placeholder = "Cari...", onSubmit, loading = false, className = "" }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 ${className}`}
      style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" style={{ color: COLORS.textMuted }} />
      ) : (
        <Search size={16} style={{ color: COLORS.textMuted }} />
      )}
      <input
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSubmit && onSubmit()}
        placeholder={placeholder}
        className="bg-transparent outline-none text-sm w-full placeholder:text-[#6b6b6b]"
        style={{ color: COLORS.text }}
      />
    </div>
  );
}
