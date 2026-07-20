import React from "react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

export default function EmptyState({ icon: Icon, title, description, action, className = "" }) {
  return (
    <div
      className={`text-center py-14 rounded-xl ${className}`}
      style={{ background: COLORS.card, border: `1px solid ${COLORS.border}` }}
    >
      {Icon && <Icon size={26} className="mx-auto mb-3" style={{ color: COLORS.textMuted }} />}
      {title && (
        <h3 className="text-sm font-medium mb-1" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>
          {title}
        </h3>
      )}
      {description && (
        <p className="text-xs max-w-xs mx-auto" style={{ color: COLORS.textMuted }}>
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
