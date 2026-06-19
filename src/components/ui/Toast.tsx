"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/uiStore";
import { Toast as ToastType } from "@/types";

const CONFIG = {
  success: { icon: CheckCircle2, color: "text-emerald-500", bar: "bg-emerald-500" },
  error: { icon: XCircle, color: "text-red-500", bar: "bg-red-500" },
  warning: { icon: AlertTriangle, color: "text-amber-500", bar: "bg-amber-500" },
  info: { icon: Info, color: "text-blue-500", bar: "bg-blue-500" },
};

function ToastItem({ toast }: { toast: ToastType }) {
  const [visible, setVisible] = useState(false);
  const removeToast = useUIStore((s) => s.removeToast);
  const cfg = CONFIG[toast.type];

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => removeToast(toast.id), 300);
  };

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "pointer-events-auto w-full max-w-sm bg-white rounded-2xl shadow-apple-lg overflow-hidden",
        "transition-all duration-300 ease-out",
        visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      )}
      style={{ border: "0.5px solid rgba(0,0,0,0.08)" }}
    >
      <div className={`h-0.5 w-full ${cfg.bar}`} aria-hidden="true" />
      <div className="flex items-start gap-3 p-4">
        <cfg.icon size={17} className={cn(cfg.color, "shrink-0 mt-0.5")} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-neutral-900" style={{ letterSpacing: "-0.01em" }}>{toast.title}</p>
          {toast.description && <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{toast.description}</p>}
        </div>
        <button onClick={handleClose} aria-label="Dismiss" className="shrink-0 text-neutral-300 hover:text-neutral-600 transition-colors p-0.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
          <X size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  if (toasts.length === 0) return null;
  return (
    <div aria-label="Notifications" className="fixed bottom-6 right-6 z-[500] flex flex-col gap-2.5 pointer-events-none w-full max-w-sm">
      {toasts.map((toast) => <ToastItem key={toast.id} toast={toast} />)}
    </div>
  );
}

export default ToastContainer;
