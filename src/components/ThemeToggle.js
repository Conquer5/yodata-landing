"use client";

import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function subscribe(callback) {
  window.addEventListener("yodata-theme", callback);
  return () => window.removeEventListener("yodata-theme", callback);
}

function getTheme() {
  return document.documentElement.dataset.theme || "dark";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark");
  const label = `Aktifkan mode ${theme === "dark" ? "terang" : "gelap"}`;

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Mode terang"
      aria-pressed={theme === "light"}
      title={label}
      onClick={() => {
        const next = theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("yodata-theme", next); } catch { /* The toggle also works when browser storage is unavailable. */ }
        window.dispatchEvent(new Event("yodata-theme"));
      }}
    >
      {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}
