import React from "react";
import { Loader2 } from "lucide-react";
import { COLORS } from "../../lib/tokens";

// size: "sm" | "md" | "lg". Set `block` to center it in a full-height area.
export default function Loading({ label, size = "md", block = false }) {
  const px = { sm: 14, md: 20, lg: 28 }[size];

  const content = (
    <div className="flex items-center gap-2 justify-center">
      <Loader2 size={px} className="animate-spin" style={{ color: COLORS.primary }} />
      {label && <span className="text-sm" style={{ color: COLORS.textMuted }}>{label}</span>}
    </div>
  );

  if (!block) return content;

  return <div className="py-14 flex items-center justify-center">{content}</div>;
}
