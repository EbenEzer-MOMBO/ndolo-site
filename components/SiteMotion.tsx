"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Parallaxe au scroll (--p sur chaque .pxs), suivi du pointeur (--mx/--my sur .nd-root)
 * et apparition des .rv à l'entrée dans l'écran. Repris du script des maquettes ;
 * relancé à chaque changement de page.
 */
export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".nd-root");
    if (!root) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    root.classList.add("motion");

    const scopes = Array.from(root.querySelectorAll<HTMLElement>(".pxs"));
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 900;
      const still = reduce || vh > 2200;
      for (const el of scopes) {
        let p = 0;
        if (!still) {
          const r = el.getBoundingClientRect();
          p = Math.max(-1.2, Math.min(1.2, (r.top + r.height / 2 - vh / 2) / vh));
        }
        el.style.setProperty("--p", p.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const w = window.innerWidth || 1;
      const h = Math.min(window.innerHeight || 1, 1100);
      root.style.setProperty("--mx", ((e.clientX / w - 0.5) * 2).toFixed(3));
      root.style.setProperty("--my", Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2)).toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    root.addEventListener("pointermove", onMove);
    update();

    const items = Array.from(root.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io?.unobserve(en.target);
            }
          }
        },
        { threshold: 0.12 },
      );
      items.forEach((el) => io!.observe(el));
    } else {
      items.forEach((el) => el.classList.add("in"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      root.removeEventListener("pointermove", onMove);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
