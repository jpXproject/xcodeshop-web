import React from "react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

export default function AdminTopbar({ title, description, action }) {
  return (
    <div className="flex items-center justify-between px-6 sm:px-8 h-16" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
      <div>
        <h1 className="text-base font-semibold" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>{title}</h1>
        {description && <p className="text-xs mt-0.5" style={{ color: COLORS.textMuted }}>{description}</p>}
      </div>
      {action}
    </div>
  );
}
