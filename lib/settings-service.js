/**
 * Public settings service — fetch settings for frontend display.
 */

import { supabase } from "./supabase";

const DEFAULT_SETTINGS = {
  site_name: "XCodeShop",
  logo_url: "",
  header_image_url: "",
  whatsapp: "",
  discord: "",
  email: "",
  instagram: "",
  tiktok: "",
  youtube: "",
  facebook: "",
  telegram: "",
  footer_text: "Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.",
  active_payments: ["qris", "gopay", "dana"],
};

/**
 * Fetch public settings (called from homepage, etc.)
 */
export async function fetchPublicSettings() {
  try {
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error) {
      console.warn("Settings table not ready, using defaults:", error.message);
      return DEFAULT_SETTINGS;
    }

    return data || DEFAULT_SETTINGS;
  } catch (err) {
    console.warn("Error fetching settings, using defaults:", err.message);
    return DEFAULT_SETTINGS;
  }
}
