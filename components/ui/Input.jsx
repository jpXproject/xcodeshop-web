import React, { useState } from "react";
import { COLORS } from "../../lib/tokens";

// A single form field: label + (input | textarea) + prefix + error/hint.
export default function Input({
  label,
  required = false,
  error,
  hint,
  prefix,
  multiline = false,
  rows = 2,
  className = "",
  ...inputProps
}) {
  const [focused, setFocused] = useState(false);

  const fieldStyle = {
    background: COLORS.surface,
    border: `1px solid ${error ? COLORS.danger : focused ? COLORS.primary : COLORS.border}`,
    color: COLORS.text,
    boxShadow: focused ? "0 0 0 3px rgba(226,35,26,0.15)" : "none",
    transition: "all 0.2s ease",
  };

  const Field = multiline ? "textarea" : "input";

  return (
    <label className={`block mb-4 ${className}`}>
      {label && (
        <span className="text-xs font-medium mb-1.5 block" style={{ color: COLORS.text }}>
          {label} {required && <span style={{ color: COLORS.danger }}>*</span>}
        </span>
      )}

      <div className="flex gap-2">
        {prefix && (
          <span className="rounded-lg px-3 py-2.5 text-sm shrink-0" style={fieldStyle}>
            {prefix}
          </span>
        )}
        <Field
          rows={multiline ? rows : undefined}
          className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none placeholder:text-[#6b6b6b] ${multiline ? "resize-none" : ""}`}
          style={fieldStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...inputProps}
        />
      </div>

      {error ? (
        <span className="text-[11px] mt-1 block" style={{ color: COLORS.danger }}>{error}</span>
      ) : hint ? (
        <span className="text-[11px] mt-1 block" style={{ color: COLORS.textMuted }}>{hint}</span>
      ) : null}
    </label>
  );
}
