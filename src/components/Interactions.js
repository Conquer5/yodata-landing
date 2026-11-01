"use client";
import { useEffect } from "react";

// Progress scroll, spotlight kursor di hero, dan tombol magnetik.
// Semua dimatikan saat reduced motion; spotlight & magnet hanya untuk pointer halus.
export default function Interactions() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--scroll", max > 0 ? scrollY / max : 0);
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const cleanups = [() => removeEventListener("scroll", onScroll)];
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const hero = document.querySelector(".hero");
      if (hero) {
        const move = e => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
          hero.style.setProperty("--my", `${e.clientY - r.top}px`);
          hero.dataset.spot = "on";
        };
        const leave = () => { delete hero.dataset.spot; };
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        cleanups.push(() => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); });
      }
      document.querySelectorAll(".button").forEach(btn => {
        const move = e => {
          const r = btn.getBoundingClientRect();
          btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`;
        };
        const leave = () => { btn.style.translate = ""; };
        btn.addEventListener("pointermove", move);
        btn.addEventListener("pointerleave", leave);
        cleanups.push(() => { btn.removeEventListener("pointermove", move); btn.removeEventListener("pointerleave", leave); leave(); });
      });
    }
    return () => cleanups.forEach(fn => fn());
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
