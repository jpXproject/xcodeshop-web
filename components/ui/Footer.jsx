import React, { useState, useEffect } from "react";
import Link from "next/link";
import { COLORS, FONT_HEADING } from "../../lib/tokens";
import { fetchPublicSettings } from "../../lib/settings-service";
import { Zap, MessageCircle, Send } from "lucide-react";

const SERVICE_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Lacak Pesanan", href: "/track" },
  { label: "Hubungi Kami", href: "#contact" },
];
const LEGAL_LINKS = [
  { label: "Syarat & Ketentuan", href: "#tos" },
  { label: "Kebijakan Privasi", href: "#privacy" },
  { label: "Kebijakan Refund", href: "#refund" },
];

// variant: "full" (brand blurb + 2 link columns, used on Homepage)
//          "simple" (just the brand + copyright, used on narrower pages)
export default function Footer({ variant = "full", maxWidth = "max-w-6xl" }) {
  const [settings, setSettings] = useState({
    site_name: "XCodeShop",
    footer_text: "Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.",
    whatsapp: "",
    discord: "",
    telegram: "",
    instagram: "",
    youtube: "",
    facebook: "",
  });

  useEffect(() => {
    fetchPublicSettings()
      .then(setSettings)
      .catch(console.error);
  }, []);

  return (
    <footer style={{ borderTop: `1px solid ${COLORS.border}`, background: COLORS.surface }}>
      {variant === "full" ? (
        <div className={`${maxWidth} mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8`}>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(226,35,26,0.5)]"
                style={{ background: COLORS.primary, color: COLORS.primaryText, fontFamily: FONT_HEADING }}
              >
                XC
              </div>
              <span className="text-sm font-semibold" style={{ fontFamily: FONT_HEADING, color: COLORS.text }}>
                {settings.site_name || "XCodeShop"}
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: COLORS.textMuted }}>
              {settings.footer_text}
            </p>
            {/* Social Media Badges */}
            <div className="flex flex-wrap gap-2">
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md transition-all duration-200 hover:scale-105"
                  style={{ background: "#25D36620", border: "1px solid #25D36640", color: "#25D366" }}
                >
                  <MessageCircle size={12} /> WhatsApp
                </a>
              )}
              {settings.discord && (
                <a
                  href={settings.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md transition-all duration-200 hover:scale-105"
                  style={{ background: "#5865F220", border: "1px solid #5865F240", color: "#5865F2" }}
                >
                  <Send size={12} /> Discord
                </a>
              )}
              {settings.telegram && (
                <a
                  href={`https://t.me/${settings.telegram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md transition-all duration-200 hover:scale-105"
                  style={{ background: "#0088CC20", border: "1px solid #0088CC40", color: "#0088CC" }}
                >
                  <Send size={12} /> Telegram
                </a>
              )}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold mb-3 tracking-wide flex items-center gap-2" style={{ color: COLORS.text }}>
              <Zap size={12} style={{ color: COLORS.primary }} /> LAYANAN
            </h5>
            <ul className="space-y-2 text-xs" style={{ color: COLORS.textMuted }}>
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ color: "inherit" }} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold mb-3 tracking-wide" style={{ color: COLORS.text }}>
              LEGAL
            </h5>
            <ul className="space-y-2 text-xs" style={{ color: COLORS.textMuted }}>
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ color: "inherit" }} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className={`${maxWidth} mx-auto px-4 sm:px-6 py-8 text-center text-xs`} style={{ color: COLORS.textMuted }}>
          © 2026 {settings.site_name || "XCodeShop"}. Seluruh hak dilindungi.
        </div>
      )}

      {variant === "full" && (
        <div
          className="text-center text-[11px] py-4"
          style={{ borderTop: `1px solid ${COLORS.border}`, color: COLORS.textMuted }}
        >
          © 2026 {settings.site_name || "XCodeShop"}. Seluruh hak dilindungi.
        </div>
      )}
    </footer>
  );
}
