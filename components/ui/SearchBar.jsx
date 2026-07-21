import React, { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { COLORS } from "../../lib/tokens";

export default function SearchBar({ value, onChange, placeholder = "Cari...", onSubmit, loading = false, className = "" }) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 transition-all duration-200 ${className}`}
      style={{
        background: COLORS.card,
        border: `1px solid ${focused ? COLORS.primary : COLORS.border}`,
        boxShadow: focused ? "0 0 0 3px rgba(226,35,26,0.15)" : "none",
      }}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" style={{ color: COLORS.textMuted }} />
      ) : (
        <Search size={16} style={{ color: focused ? COLORS.primary : COLORS.textMuted }} />
      )}
      <input
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSubmit && onSubmit()}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="bg-transparent outline-none text-sm w-full placeholder:text-[#6b6b6b]"
        style={{ color: COLORS.text }}
      />
    </div>
  );
}
