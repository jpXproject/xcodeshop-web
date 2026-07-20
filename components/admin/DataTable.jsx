import React from "react";
import { COLORS } from "../../lib/tokens";
import EmptyState from "../ui/EmptyState";
import { Inbox } from "lucide-react";

// columns: [{ key, label, render?: (row) => node, className? }]
export default function DataTable({ columns, rows, rowKey = "id", emptyLabel = "Belum ada data" }) {
  if (!rows || rows.length === 0) {
    return <EmptyState icon={Inbox} title="Kosong" description={emptyLabel} />;
  }

  return (
    <div className="overflow-x-auto rounded-xl" style={{ border: `1px solid ${COLORS.border}` }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: COLORS.surface, borderBottom: `1px solid ${COLORS.border}` }}>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`text-left font-medium px-4 py-3 text-xs whitespace-nowrap ${col.className || ""}`}
                style={{ color: COLORS.textMuted }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row[rowKey] ?? i}
              style={{
                background: COLORS.card,
                borderBottom: i < rows.length - 1 ? `1px solid ${COLORS.border}` : "none",
              }}
            >
              {columns.map((col) => (
                <td key={col.key} className={`px-4 py-3 align-middle ${col.className || ""}`} style={{ color: COLORS.text }}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
