"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Icon } from "@/components/Icon";

const LINKS = [
  { href: "/#produit", label: "Produit", page: "/" },
  { href: "/formules", label: "Formules", page: "/formules" },
  { href: "/securite", label: "Sécurité", page: "/securite" },
  { href: "/#aide", label: "Aide", page: null },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  const cls = (page: string | null) => (page === pathname ? "navlink on" : "navlink");

  return (
    <header className="hdr" style={{ position: "sticky", top: "16px", zIndex: "50", padding: "16px 20px 0" }}>
      <nav
        aria-label="Navigation principale"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          minHeight: "72px",
          padding: "8px 10px 8px 24px",
          borderRadius: "9999px",
          background: "rgba(255,255,255,0.82)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow: "0 6px 16px rgba(60,25,5,0.10)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          position: "relative",
        }}
      >
        <Link href="/" aria-label="Ndolo, accueil" style={{ display: "inline-flex", alignItems: "center" }}>
          <img src="/images/logo-ndolo.png" alt="Ndolo" style={{ height: "34px", width: "auto", display: "block" }} />
        </Link>
        <div className="navlinks" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {LINKS.map((l) => (
            <Link key={l.label} className={cls(l.page)} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            className="hide-m"
            style={{
              font: "700 14px/18px Urbanist, sans-serif",
              color: "#5C463A",
              padding: "0 12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Icon name="globe" size={20} />
            Français
          </span>
          <Link className="btn btn-cta hide-m" href="/#telecharger" style={{ minHeight: "52px", padding: "0 24px" }}>
            Télécharger
          </Link>
          <details className="mnav only-m" ref={menu}>
            <summary aria-label="Ouvrir le menu">
              <Icon name="menu" size={24} />
            </summary>
            <div className="mnav-panel">
              {LINKS.map((l) => (
                <Link key={l.label} className={cls(l.page)} href={l.href} onClick={close}>
                  {l.label}
                </Link>
              ))}
              <Link className="btn btn-cta" href="/#telecharger" style={{ marginTop: "8px" }} onClick={close}>
                Télécharger l’app
              </Link>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
