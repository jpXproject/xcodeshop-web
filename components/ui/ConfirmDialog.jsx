import React from "react";
import Modal from "./Modal";
import Button from "./Button";
import { COLORS } from "../../lib/tokens";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Konfirmasi",
  description,
  confirmLabel = "Ya, Lanjutkan",
  cancelLabel = "Batal",
  danger = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      {description && (
        <p className="text-sm mb-5" style={{ color: COLORS.textMuted }}>
          {description}
        </p>
      )}
      <div className="flex gap-2">
        <Button variant="outline" fullWidth onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant={danger ? "danger" : "primary"}
          fullWidth
          onClick={() => {
            onConfirm && onConfirm();
            onClose && onClose();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
