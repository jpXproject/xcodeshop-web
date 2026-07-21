/**
 * Admin settings service — CRUD for site settings stored in Supabase.
 */

import { supabase } from "./supabase";

const DEFAULT_SETTINGS = {
  site_name: "XCodeShop",
  logo_url: "",
  favicon_url: "",
  header_image_url: "",
  whatsapp: "6281234567890",
  discord: "",
  email: "support@xcodeshop.com",
  instagram: "",
  tiktok: "",
  youtube: "",
  facebook: "",
  telegram: "",
  footer_text: "Toko item dan top up Roblox Fish It yang aman dan cepat untuk pemain di Indonesia.",
  active_payments: ["QRIS", "GoPay", "Dana"],
};

/**
 * Fetch all settings from the settings table.
 */
export async function fetchSettings() {
  try {
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data || DEFAULT_SETTINGS;
  } catch (err) {
    console.error("Error fetching settings:", err);
    // Return defaults if table doesn't exist yet
    return DEFAULT_SETTINGS;
  }
}

/**
 * Save settings - insert or update.
 */
export async function saveSettings(settings) {
  try {
    // Check if settings exist
    const { data: existing } = await supabase
      .from("settings")
      .select("id")
      .limit(1)
      .maybeSingle();

    const payload = {
      site_name: settings.site_name,
      logo_url: settings.logo_url || null,
      favicon_url: settings.favicon_url || null,
      header_image_url: settings.header_image_url || null,
      whatsapp: settings.whatsapp,
      discord: settings.discord || null,
      email: settings.email,
      instagram: settings.instagram || null,
      tiktok: settings.tiktok || null,
      youtube: settings.youtube || null,
      facebook: settings.facebook || null,
      telegram: settings.telegram || null,
      footer_text: settings.footer_text,
      active_payments: settings.active_payments || ["QRIS", "GoPay", "Dana"],
      updated_at: new Date().toISOString(),
    };

    if (existing) {
      const { data, error } = await supabase
        .from("settings")
        .update(payload)
        .eq("id", existing.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from("settings")
        .insert([payload])
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  } catch (err) {
    console.error("Error saving settings:", err);
    throw new Error(err.message || "Gagal menyimpan pengaturan.");
  }
}
