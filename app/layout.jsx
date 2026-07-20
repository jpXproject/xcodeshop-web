import "./globals.css";

export const metadata = {
  title: "XCodeShop — Toko Item & Top Up Roblox Fish It",
  description:
    "Toko digital item dan top up Roblox Fish It untuk pemain di Indonesia. Proses cepat, aman, dan otomatis via QRIS, e-wallet, dan bank transfer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
