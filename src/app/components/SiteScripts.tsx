"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __GUX_SCRIPTS_LOADED__?: boolean;
  }
}

const SCRIPT_SEQUENCE = [
  "/scrub-engine.js",
  "/interiores.js",
  "/app.js",
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function SiteScripts() {
  useEffect(() => {
    if (window.__GUX_SCRIPTS_LOADED__) return;
    window.__GUX_SCRIPTS_LOADED__ = true;

    let cancelled = false;
    (async () => {
      for (const src of SCRIPT_SEQUENCE) {
        if (cancelled) return;
        try {
          await loadScript(src);
        } catch (err) {
          console.error(err);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
