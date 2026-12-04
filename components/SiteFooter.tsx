import Link from "next/link";
import { Icon } from "@/components/Icon";

/** Barre « Télécharger » collée en bas de l'écran, mobile uniquement (.only-m). */
export function MobileCta() {
  return (
    <div className="only-m mcta">
      <Link className="btn btn-cta" href="/#telecharger" style={{ width: "100%" }}>
        <Icon name="download" size={22} />
        Télécharger Ndolo
      </Link>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ background: "#140B06", color: "#FFF3EA", padding: "72px 0 40px" }}>
      <div className="wrap">
        <div
          className="g4f"
          style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(3, minmax(0, 1fr))", gap: "48px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <img
              src="/images/logo-ndolo.png"
              alt="Ndolo"
              style={{ height: "40px", width: "172px", display: "block" }}
            />
            <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD", maxWidth: "320px" }}>
              Des rencontres chaleureuses, directes, solaires. Partout dans le monde.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <a className="soc" href="#" aria-label="Instagram">
                <Icon name="instagram" size={22} />
              </a>
              <a className="soc" href="#" aria-label="TikTok">
                <Icon name="tiktok" size={22} />
              </a>
              <a className="soc" href="#" aria-label="Facebook">
                <Icon name="facebook" size={22} />
              </a>
              <a className="soc" href="#" aria-label="X">
                <Icon name="xLogo" size={22} />
              </a>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p
              style={{
                margin: "0 0 10px",
                font: "800 13px/16px Urbanist, sans-serif",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#AE978A",
              }}
            >
              Produit
            </p>
            <Link className="flink" href="/#produit">
              Fonctionnalités
            </Link>
            <Link className="flink" href="/formules">
              Formules
            </Link>
            <Link className="flink" href="/securite">
              Sécurité
            </Link>
            <Link className="flink" href="/#telecharger">
              Télécharger
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p
              style={{
                margin: "0 0 10px",
                font: "800 13px/16px Urbanist, sans-serif",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#AE978A",
              }}
            >
              Aide
            </p>
            <Link className="flink" href="/#aide">
              Questions fréquentes
            </Link>
            <a className="flink" href="mailto:support@ndolo.online">
              Nous contacter
            </a>
            <a className="flink" href="#">
              Règles de la communauté
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p
              style={{
                margin: "0 0 10px",
                font: "800 13px/16px Urbanist, sans-serif",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#AE978A",
              }}
            >
              Légal
            </p>
            <Link className="flink" href="/confidentialite">
              Confidentialité
            </Link>
            <Link className="flink" href="/securite-enfants">
              Sécurité des enfants
            </Link>
            <a className="flink" href="#">
              Conditions d’utilisation
            </a>
            <a className="flink" href="#">
              Cookies
            </a>
          </div>
        </div>
        <div
          style={{
            marginTop: "56px",
            paddingTop: "24px",
            borderTop: "1px solid #3D2A20",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "space-between",
            font: "500 14px/20px Urbanist, sans-serif",
            color: "#AE978A",
          }}
        >
          <span>© 2026 Ndolo. Tous droits réservés.</span>{" "}
          <span>Photos de modèles générées par IA, à titre d’illustration.</span>
        </div>
      </div>
    </footer>
  );
}
