import React from "react";

// Fonts + keyframes shared by every page. Rendered once per page root.
// In the real Next.js app this belongs in app/layout.jsx instead.
export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

      @keyframes ping-ring {
        0% { transform: scale(0.8); opacity: 0.6; }
        100% { transform: scale(2.2); opacity: 0; }
      }
      @keyframes toast-in {
        from { transform: translateY(8px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      @keyframes skeleton-pulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1; }
      }
      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `}</style>
  );
}
