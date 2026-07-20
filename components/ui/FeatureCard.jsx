import React from "react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";
import Card from "./Card";

export default function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <Card
      hover
      className="flex gap-3 items-start"
      style={{
        borderColor: `${COLORS.primary}66`,
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${COLORS.primary}1a` }}
      >
        <Icon size={19} style={{ color: COLORS.primary }} />
      </div>
      <div>
        <h4 className="text-sm font-medium mb-0.5" style={{ color: COLORS.text, fontFamily: FONT_HEADING }}>
          {title}
        </h4>
        <p className="text-xs leading-relaxed" style={{ color: COLORS.textMuted }}>{desc}</p>
      </div>
    </Card>
  );
}
