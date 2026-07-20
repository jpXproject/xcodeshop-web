import React from "react";
import { Waves } from "lucide-react";
import { COLORS, FONT_HEADING } from "../../lib/tokens";

const SERVICE_LINKS = ["Beranda", "Lacak Pesanan", "Hubungi Kami"];
const LEGAL_LINKS = ["Syarat & Ketentuan", "Kebijakan Privasi", "Kebijakan Refund"];

// variant: "full" (brand blurb + 2 link columns, used on Homepage)
//          "simple" (just the brand + copyright, used on narrower pages)
export default function Footer({ variant = "full", maxWidth = "max-w-6xl" }) {
  return (
    <footer style={{ borderTop: `1px solid ${COLORS.border}`, background: COLORS.surface }}>
      {variant === "full" ? (
        <div className={`${maxWidth} mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8`}>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})` }}
              >
                <Waves size={14} color="#0D0D0D" />
              </div>
              <span className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING }}>XCodeShop</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: COLORS.textMuted }}>
              Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold mb-3 tracking-wide" style={{ color: COLORS.text }}>LAYANAN</h5>
            <ul className="space-y-2 text-xs" style={{ color: COLORS.textMuted }}>
              {SERVICE_LINKS.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold mb-3 tracking-wide" style={{ color: COLORS.text }}>LEGAL</h5>
            <ul className="space-y-2 text-xs" style={{ color: COLORS.textMuted }}>
              {LEGAL_LINKS.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
        </div>
      ) : (
        <div className={`${maxWidth} mx-auto px-4 sm:px-6 py-8 text-center text-xs`} style={{ color: COLORS.textMuted }}>
          © 2026 XCodeShop. Seluruh hak dilindungi.
        </div>
      )}

      {variant === "full" && (
        <div
          className="text-center text-[11px] py-4"
          style={{ borderTop: `1px solid ${COLORS.border}`, color: COLORS.textMuted }}
        >
          © 2026 XCodeShop. Seluruh hak dilindungi.
        </div>
      )}
    </footer>
  );
}
