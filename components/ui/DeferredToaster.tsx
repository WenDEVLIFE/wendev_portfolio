"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { ToasterProps } from "react-hot-toast";

export function DeferredToaster() {
  const [Toaster, setToaster] = useState<ComponentType<ToasterProps> | null>(null);

  useEffect(() => {
    const loadToaster = () => {
      import("react-hot-toast").then(({ Toaster: LoadedToaster }) => {
        setToaster(() => LoadedToaster);
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(loadToaster, { timeout: 2000 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(loadToaster, 1500);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!Toaster) return null;

  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--toast-bg, #171717)",
          color: "var(--toast-fg, #fff)",
          border: "1px solid var(--toast-border, rgba(255,255,255,0.1))",
          borderRadius: "12px",
          fontSize: "14px",
        },
      }}
    />
  );
}
