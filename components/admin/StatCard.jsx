import React from "react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";
import Card from "../ui/Card";

export default function StatCard({ icon: Icon, label, value, trend, trendUp = true }) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(244,180,0,0.1)" }}>
          <Icon size={16} style={{ color: COLORS.primary }} />
        </div>
        {trend && (
          <span className="text-[11px] font-medium" style={{ color: trendUp ? COLORS.success : COLORS.danger }}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-xl font-semibold" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>{value}</p>
      <p className="text-xs mt-0.5" style={{ color: COLORS.textMuted }}>{label}</p>
    </Card>
  );
}
