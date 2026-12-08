import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PeriodLabel, PeriodProvider, PeriodToggle, Price } from "@/components/Pricing";

export const metadata: Metadata = { title: "Formules" };

export default function FormulesPage() {
  return (
    <PeriodProvider>
      <main>
        <section className="pxs" style={{ position: "relative", padding: "72px 0 40px" }}>
          <div
            className="px k2"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "-220px",
              width: "900px",
              height: "900px",
              marginLeft: "-450px",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "9999px",
                background: "radial-gradient(circle, #FDD9C1 0%, rgba(253,217,193,0.5) 45%, rgba(253,217,193,0) 70%)",
              }}
            ></div>
          </div>
          <div
            className="px k3 m2 hide-m"
            aria-hidden="true"
            style={{ position: "absolute", left: "9%", top: "110px" }}
          >
            <img
              className="fl rl"
              src="/images/coeur-3d.png"
              alt=""
              style={{ width: "120px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
            />
          </div>
          <div
            className="px k4 m4 hide-m"
            aria-hidden="true"
            style={{ position: "absolute", right: "10%", top: "150px" }}
          >
            <img
              className="fl b rr"
              src="/images/etincelle-3d.png"
              alt=""
              style={{ width: "96px", display: "block", filter: "drop-shadow(0 14px 18px rgba(245,183,0,0.4))" }}
            />
          </div>
          <div
            className="wrap"
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "24px",
            }}
          >
            <p className="eyebrow rv">Formules</p>
            <h1 className="h-xl rv dl1" style={{ fontSize: "clamp(44px, 6.2cqw, 88px)", maxWidth: "980px" }}>
              Gratuit pour rencontrer. <span className="grad">Plus de contrôle</span> si tu veux.
            </h1>
            <p className="lead rv dl2" style={{ maxWidth: "600px" }}>
              On ne te vend pas des matchs. On te fait gagner du temps et on te laisse décider de ce que tu montres.
            </p>
            <div
              className="rv dl3"
              role="group"
              aria-label="Durée de l’abonnement"
              style={{
                display: "inline-flex",
                gap: "4px",
                padding: "6px",
                borderRadius: "9999px",
                background: "#FFFFFF",
                boxShadow: "0 6px 16px rgba(60,25,5,0.10)",
              }}
            >
              <PeriodToggle />
            </div>
          </div>
        </section>
        <section style={{ padding: "16px 0 88px" }}>
          <div
            className="wrap g3"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            <article
              className="card lift rv"
              style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <span className="chip" style={{ background: "#F6E9E0", color: "#21140D", alignSelf: "flex-start" }}>
                Gratuit
              </span>
              <div>
                <p style={{ margin: "0", font: "800 48px/52px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                  0 FCFA
                </p>
                <p style={{ margin: "6px 0 0", font: "600 16px/22px Urbanist, sans-serif", color: "#5C463A" }}>
                  Pour toujours
                </p>
              </div>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#5C463A" }}>
                L’essentiel pour rencontrer quelqu’un.
              </p>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  flex: "1",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>3 likes par jour</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Swipe, match et chat</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Stories</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Vérification du profil</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Blocage et signalement</span>
                </li>
              </ul>
              <Link className="btn btn-out" href="/#telecharger">
                Commencer
              </Link>
            </article>
            <article
              className="card lift rv dl1"
              style={{
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                boxShadow: "0 0 0 3px #F26A2E, 0 16px 40px rgba(242,106,46,0.22)",
              }}
            >
              <span className="chip" style={{ background: "#FFE4D2", color: "#B0420F", alignSelf: "flex-start" }}>
                Ndolo+
              </span>
              <div>
                <p style={{ margin: "0", font: "800 48px/52px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                  <Price plan="plus" /> FCFA
                </p>
                <p style={{ margin: "6px 0 0", font: "600 16px/22px Urbanist, sans-serif", color: "#5C463A" }}>
                  <PeriodLabel />
                </p>
              </div>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#5C463A" }}>
                Swipe sans compter et garde la main.
              </p>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  flex: "1",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Likes illimités</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>1 Super like par jour</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Annuler le dernier swipe</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Filtres avancés</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Carte interactive</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Stories privées</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#17703C", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Sans publicité</span>
                </li>
              </ul>
              <Link className="btn btn-cta" href="/#telecharger">
                Choisir Ndolo+
              </Link>
            </article>
            <article
              className="card lift rv dl2"
              style={{
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                background: "#21140D",
                color: "#FFFFFF",
              }}
            >
              <span
                className="chip"
                style={{ background: "rgba(255,255,255,0.12)", color: "#FFFFFF", alignSelf: "flex-start" }}
              >
                <span style={{ color: "#FFB37A", display: "inline-flex" }}>
                  <Icon name="crown" size={20} />
                </span>
                Premium
              </span>
              <div>
                <p style={{ margin: "0", font: "800 48px/52px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                  <Price plan="premium" /> FCFA
                </p>
                <p style={{ margin: "6px 0 0", font: "600 16px/22px Urbanist, sans-serif", color: "#DCC9BD" }}>
                  <PeriodLabel />
                </p>
              </div>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Tout voir, tout contrôler.
              </p>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  flex: "1",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Tout Ndolo+</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Vois qui t’a liké</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Vois qui a visité ton profil</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>5 Super likes par jour</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>1 Boost par semaine</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Mode incognito</span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    font: "500 16px/24px Urbanist, sans-serif",
                  }}
                >
                  <span style={{ color: "#FFB37A", flex: "none", marginTop: "3px" }}>
                    <Icon name="check" size={18} />
                  </span>
                  <span>Accusés de lecture et like prioritaire</span>
                </li>
              </ul>
              <Link className="btn btn-light" href="/#telecharger">
                Choisir Premium
              </Link>
            </article>
          </div>
          <div className="wrap">
            <p
              className="rv"
              style={{
                margin: "24px 0 0",
                font: "500 15px/22px Urbanist, sans-serif",
                color: "#5C463A",
                textAlign: "center",
              }}
            >
              Prix de référence en FCFA. Le store affiche la devise de ton pays.
            </p>
          </div>
        </section>
        <section className="sec-pad" style={{ padding: "24px 0 104px" }}>
          <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <p className="eyebrow">Comparer</p>
              <h2 className="h-lg">Tout ce qui change, ligne par ligne.</h2>
            </div>
            <div className="card rv cmp-box" style={{ padding: "12px 28px 28px", overflowX: "auto" }}>
              <div className="cmp" style={{ minWidth: "640px" }}>
                <div
                  className="lab"
                  style={{
                    borderTop: "0",
                    font: "800 13px/16px Urbanist, sans-serif",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#5C463A",
                  }}
                >
                  Fonction
                </div>
                <div className="c" style={{ borderTop: "0" }}>
                  <span className="chip" style={{ background: "#F6E9E0", color: "#21140D" }}>
                    Gratuit
                  </span>
                </div>
                <div className="c hl" style={{ borderTop: "0", borderRadius: "16px 16px 0 0" }}>
                  <span className="chip" style={{ background: "#FFFFFF", color: "#B0420F" }}>
                    Ndolo+
                  </span>
                </div>
                <div className="c" style={{ borderTop: "0" }}>
                  <span className="chip" style={{ background: "#21140D", color: "#FFFFFF" }}>
                    <span style={{ color: "#FFB37A", display: "inline-flex" }}>
                      <Icon name="crown" size={18} />
                    </span>
                    Premium
                  </span>
                </div>
                <div className="sec">Rencontrer</div>
                <div className="lab">Swipe, match et chat</div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Stories</div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Likes par jour</div>
                <div className="c">3</div>
                <div className="c hl">Illimités</div>
                <div className="c">Illimités</div>
                <div className="lab">Super likes par jour</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">1</div>
                <div className="c">5</div>
                <div className="lab">Annuler le dernier swipe</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Filtres avancés</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Sans publicité</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="sec">Contrôle</div>
                <div className="lab">Vérification du profil</div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Blocage et signalement</div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Carte interactive</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Stories privées, pour tes matches</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Mode incognito</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Accusés de lecture</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="sec">Visibilité</div>
                <div className="lab">Voir qui t’a liké</div>
                <div className="c">Flouté</div>
                <div className="c hl">Flouté</div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Voir qui a visité ton profil</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Like prioritaire</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c">
                  <span style={{ color: "#17703C", display: "inline-flex" }} role="img" aria-label="Inclus">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="lab">Boost</div>
                <div className="c">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c hl">
                  <span style={{ color: "#7A6255" }} role="img" aria-label="Non inclus">
                    —
                  </span>
                </div>
                <div className="c">1 par semaine</div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec-pad" style={{ padding: "0 0 104px" }}>
          <div
            className="wrap g2"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 1.2fr)",
              gap: "56px",
              alignItems: "start",
            }}
          >
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="eyebrow">Abonnements</p>
              <h2 className="h-lg">Bon à savoir.</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <details className="faq rv">
                <summary>
                  Puis-je rester en gratuit ?
                  <span className="car">
                    <Icon name="caretDown" size={18} />
                  </span>
                </summary>
                <p>
                  Oui, aussi longtemps que tu veux. Le gratuit inclut le swipe, les matchs, le chat, les stories et tous
                  les outils de sécurité.
                </p>
              </details>
              <details className="faq rv">
                <summary>
                  Quelles durées sont proposées ?
                  <span className="car">
                    <Icon name="caretDown" size={18} />
                  </span>
                </summary>
                <p>
                  Ndolo+ et Premium existent à la semaine, au mois ou sur 6 mois. Plus la durée est longue, plus le prix
                  par semaine baisse.
                </p>
              </details>
              <details className="faq rv">
                <summary>
                  Quels moyens de paiement sont acceptés ?
                  <span className="car">
                    <Icon name="caretDown" size={18} />
                  </span>
                </summary>
                <p>[À COMPLÉTER : moyens de paiement disponibles selon le store et le pays]</p>
              </details>
              <details className="faq rv">
                <summary>
                  Comment annuler mon abonnement ?
                  <span className="car">
                    <Icon name="caretDown" size={18} />
                  </span>
                </summary>
                <p>[À COMPLÉTER : procédure d’annulation selon le moyen de paiement]</p>
              </details>
            </div>
          </div>
        </section>
        <section className="pxs" style={{ padding: "0 12px 56px" }}>
          <div
            className="rv"
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              borderRadius: "48px",
              background: "linear-gradient(135deg, #F26A2E, #E8412F)",
              color: "#FFFFFF",
              position: "relative",
              overflow: "hidden",
              padding: "64px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "24px",
              boxShadow: "0 24px 60px rgba(232,65,47,0.35)",
            }}
          >
            <div
              className="px k3 m2 hide-m"
              aria-hidden="true"
              style={{ position: "absolute", left: "8%", top: "30px" }}
            >
              <img
                className="fl rl"
                src="/images/coeur-3d.png"
                alt=""
                style={{
                  width: "130px",
                  display: "block",
                  filter: "brightness(1.15) drop-shadow(0 18px 24px rgba(120,20,10,0.4))",
                }}
              />
            </div>
            <h2 className="h-lg" style={{ color: "#FFFFFF", maxWidth: "760px" }}>
              Commence gratuitement. Tu verras bien.
            </h2>
            <div
              className="stack-m"
              style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}
            >
              <span className="btn btn-light" aria-disabled="true" style={{ gap: "12px", padding: "0 26px", cursor: "default", opacity: 0.8 }}>
                <Icon name="apple" size={26} />
                <span style={{ textAlign: "left", lineHeight: "1.1" }}>
                  <span style={{ display: "block", font: "600 12px/14px Urbanist, sans-serif", opacity: "0.8" }}>
                    Bientôt sur
                  </span>
                  App Store
                </span>
              </span>{" "}
              <span className="btn btn-light" aria-disabled="true" style={{ gap: "12px", padding: "0 26px", cursor: "default", opacity: 0.8 }}>
                <Icon name="googlePlay" size={26} />
                <span style={{ textAlign: "left", lineHeight: "1.1" }}>
                  <span style={{ display: "block", font: "600 12px/14px Urbanist, sans-serif", opacity: "0.8" }}>
                    Bientôt sur
                  </span>
                  Google Play
                </span>
              </span>
            </div>
          </div>
        </section>
      </main>
    </PeriodProvider>
  );
}
