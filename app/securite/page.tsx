import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Sécurité" };

export default function SecuritePage() {
  return (
    <main>
      <section className="pxs" style={{ position: "relative", padding: "72px 0 56px" }}>
        <div
          className="px k2"
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-160px",
            top: "-160px",
            width: "820px",
            height: "820px",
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
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.85fr)",
            gap: "40px",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            className="center-m"
            style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start" }}
          >
            <p className="eyebrow rv">Sécurité</p>
            <h1 className="h-xl rv dl1" style={{ fontSize: "clamp(48px, 7cqw, 96px)" }}>
              Ta sécurité <span className="grad">d’abord.</span>
            </h1>
            <p className="lead rv dl2" style={{ maxWidth: "540px" }}>
              Une rencontre, ça commence par se sentir à l’aise. Sur Ndolo, les outils pour te protéger sont gratuits,
              pour tout le monde.
            </p>
            <Link className="btn btn-cta rv dl3" href="/#telecharger">
              Télécharger l’app
            </Link>
          </div>
          <div
            className="hide-m"
            style={{
              position: "relative",
              height: "420px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              aria-hidden="true"
              className="ring"
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                borderRadius: "9999px",
                background: "rgba(250,132,58,0.25)",
              }}
            ></span>{" "}
            <span
              aria-hidden="true"
              className="ring b"
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                borderRadius: "9999px",
                background: "rgba(250,132,58,0.25)",
              }}
            ></span>
            <div className="px k3 m2" aria-hidden="true">
              <img
                className="fl rr"
                src="/images/bouclier-3d.png"
                alt=""
                style={{ width: "300px", display: "block", filter: "drop-shadow(0 30px 44px rgba(232,65,47,0.4))" }}
              />
            </div>
            <div className="px k4 m4" aria-hidden="true" style={{ position: "absolute", left: "20px", top: "30px" }}>
              <img
                className="fl b rl"
                src="/images/etincelle-3d.png"
                alt=""
                style={{ width: "80px", display: "block", filter: "drop-shadow(0 14px 18px rgba(245,183,0,0.4))" }}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "64px 0" }}>
        <div
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div
            className="vis"
            style={{
              position: "relative",
              height: "420px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              aria-hidden="true"
              className="px kr1"
              style={{
                position: "absolute",
                width: "400px",
                height: "400px",
                borderRadius: "9999px",
                background: "#FDD9C1",
              }}
            ></div>
            <div
              className="px k1 m1"
              style={{
                position: "relative",
                width: "300px",
                height: "380px",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 16px 40px rgba(60,25,5,0.18)",
                background: "#F6E9E0",
              }}
            >
              <img
                src="/images/profil-verifie.jpg"
                alt="Portrait d’une jeune femme qui rit, profil vérifié"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  bottom: "0",
                  height: "48%",
                  background: "linear-gradient(180deg, rgba(20,10,5,0), rgba(20,10,5,0.82))",
                }}
              ></div>
              <div
                style={{
                  position: "absolute",
                  left: "18px",
                  bottom: "18px",
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    alignSelf: "flex-start",
                    height: "30px",
                    padding: "0 12px",
                    borderRadius: "9999px",
                    background: "rgba(255,255,255,0.92)",
                    color: "#21140D",
                    font: "600 13px/16px Urbanist, sans-serif",
                  }}
                >
                  <Icon name="sealCheck" size={18} />
                  Vérifié
                </span>{" "}
                <span style={{ font: "800 26px/30px Urbanist, sans-serif" }}>Naomi, 29</span>{" "}
                <span style={{ font: "500 18px/26px Urbanist, sans-serif" }}>Abidjan, Côte d’Ivoire</span>
              </div>
            </div>
            <div
              className="px k4 m4 hide-m"
              aria-hidden="true"
              style={{ position: "absolute", right: "30px", top: "10px" }}
            >
              <img
                className="fl rr"
                src="/images/bouclier-3d.png"
                alt=""
                style={{ width: "120px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
              />
            </div>
          </div>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <p className="eyebrow">Vérification</p>
            <h2 className="h-md" style={{ fontSize: "clamp(32px, 3.6cqw, 52px)" }}>
              Des profils vérifiés, clairement signalés.
            </h2>
            <p className="lead">
              Le badge « Vérifié » t’indique qu’un profil a fait contrôler son identité. Tu sais à qui tu parles avant
              même le premier message.
            </p>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Demande de vérification depuis ton profil</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Badge visible sur la carte de swipe et le profil</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Gratuit pour tout le monde</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "64px 0" }}>
        <div
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <p className="eyebrow">Blocage et signalement</p>
            <h2 className="h-md" style={{ fontSize: "clamp(32px, 3.6cqw, 52px)" }}>
              Tu dis stop, ça s’arrête.
            </h2>
            <p className="lead">
              Un comportement te dérange ? Bloque le profil et signale-le, directement depuis la conversation ou la
              fiche du profil.
            </p>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Blocage en un geste, sans justification à donner</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>La personne bloquée ne te voit plus</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Signalement d’un profil ou d’un message</span>
              </li>
            </ul>
          </div>
          <div
            className=""
            style={{
              position: "relative",
              height: "420px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              aria-hidden="true"
              className="px kr1"
              style={{
                position: "absolute",
                width: "400px",
                height: "400px",
                borderRadius: "9999px",
                background: "#FCDDE6",
              }}
            ></div>
            <div
              className="px k1 m1"
              style={{
                position: "relative",
                width: "360px",
                maxWidth: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "9999px",
                  padding: "10px 18px 10px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow: "0 6px 16px rgba(60,25,5,0.10)",
                }}
              >
                <img
                  src="/images/yann.jpg"
                  alt=""
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    objectFit: "cover",
                    objectPosition: "50% 28%",
                    display: "block",
                    flex: "none",
                  }}
                />
                <span style={{ display: "flex", flexDirection: "column", flex: "1" }}>
                  <span style={{ font: "700 17px/22px Urbanist, sans-serif" }}>Yann</span>
                  <span style={{ font: "500 14px/20px Urbanist, sans-serif", color: "#5C463A" }}>
                    Envoyer un message
                  </span>
                </span>
              </div>
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "24px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  boxShadow: "0 16px 40px rgba(60,25,5,0.18)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    minHeight: "48px",
                    font: "700 17px/22px Urbanist, sans-serif",
                    color: "#C62828",
                  }}
                >
                  <Icon name="prohibitBold" size={22} />
                  Bloquer ce profil
                </span>{" "}
                <span style={{ height: "1px", background: "#EBDACE" }}></span>{" "}
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    minHeight: "48px",
                    font: "700 17px/22px Urbanist, sans-serif",
                  }}
                >
                  <Icon name="flagBold" size={22} />
                  Signaler
                </span>
              </div>
            </div>
            <div className="px k3 m2 hide-m" style={{ position: "absolute", right: "6px", bottom: "40px" }}>
              <span
                className="chip fl b"
                style={{ background: "#DDF4E5", color: "#17703C", boxShadow: "0 6px 16px rgba(60,25,5,0.14)" }}
              >
                <Icon name="check" size={18} />
                Profil bloqué
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "64px 0" }}>
        <div
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div
            className="vis"
            style={{
              position: "relative",
              height: "420px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "0",
                borderRadius: "32px",
                background: "#F6E9E0",
                overflow: "hidden",
                boxShadow: "0 16px 40px rgba(60,25,5,0.14)",
              }}
            >
              <div className="px kr1" aria-hidden="true" style={{ position: "absolute", inset: "-80px" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "-10%",
                    top: "38%",
                    width: "130%",
                    height: "22px",
                    background: "#FFFFFF",
                    transform: "rotate(-12deg)",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "34%",
                    top: "-10%",
                    width: "18px",
                    height: "130%",
                    background: "#FFFFFF",
                    transform: "rotate(14deg)",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "70%",
                    top: "-10%",
                    width: "26px",
                    height: "130%",
                    background: "#FFFFFF",
                    transform: "rotate(-9deg)",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "8%",
                    top: "8%",
                    width: "190px",
                    height: "120px",
                    borderRadius: "40px",
                    background: "#D8F4E6",
                  }}
                ></span>
              </div>
            </div>
            <div className="px k2 m1" style={{ position: "relative" }}>
              <span
                aria-hidden="true"
                className="ring"
                style={{
                  position: "absolute",
                  inset: "-70px",
                  borderRadius: "9999px",
                  background: "rgba(250,132,58,0.3)",
                }}
              ></span>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "-70px",
                  borderRadius: "9999px",
                  background: "rgba(250,132,58,0.18)",
                  border: "2px dashed #F26A2E",
                }}
              ></span>
              <span
                style={{
                  position: "relative",
                  display: "block",
                  padding: "4px",
                  borderRadius: "9999px",
                  background: "#FFFFFF",
                }}
              >
                <img
                  src="/images/ines.jpg"
                  alt=""
                  style={{
                    width: "88px",
                    height: "88px",
                    borderRadius: "9999px",
                    objectFit: "cover",
                    objectPosition: "50% 28%",
                    display: "block",
                    flex: "none",
                  }}
                />
              </span>
            </div>
            <div className="px k3 m2" style={{ position: "absolute", left: "24px", bottom: "28px" }}>
              <span className="chip fl" style={{ background: "#21140D", color: "#FFFFFF" }}>
                <Icon name="ghost" size={20} />
                Zone approximative
              </span>
            </div>
          </div>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <p className="eyebrow">Discrétion</p>
            <h2 className="h-md" style={{ fontSize: "clamp(32px, 3.6cqw, 52px)" }}>
              Ta position reste floue. Exprès.
            </h2>
            <p className="lead">
              Sur la carte, Ndolo n’affiche qu’une zone approximative, jamais tes coordonnées exactes. Et tu peux
              disparaître de la carte quand tu veux.
            </p>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Position arrondie, jamais exacte</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Masquage sur la carte gratuit</span>
              </li>
              <li
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  font: "500 17px/26px Urbanist, sans-serif",
                  color: "#21140D",
                }}
              >
                <span style={{ color: "#17703C", flex: "none", marginTop: "4px" }}>
                  <Icon name="check" size={18} />
                </span>
                <span>Mode incognito avec Premium</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section
        className="sec-pad radius-m"
        style={{
          background: "linear-gradient(180deg, #33190A, #140B06 60%)",
          color: "#FFF3EA",
          padding: "104px 0",
          borderRadius: "48px 48px 0 0",
          marginTop: "40px",
        }}
      >
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "680px" }}>
            <p className="eyebrow" style={{ color: "#FF9F66" }}>
              L’esprit Ndolo
            </p>
            <h2 className="h-lg" style={{ color: "#FFF3EA" }}>
              Trois règles simples.
            </h2>
          </div>
          <div
            className="g3"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}
          >
            <article
              className="rv "
              style={{
                background: "#211510",
                border: "1px solid #3D2A20",
                borderRadius: "24px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span style={{ font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.03em", color: "#FF9F66" }}>
                1
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>
                Sois toi-même
              </h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Tes vraies photos, ton vrai prénom. C’est comme ça que les belles rencontres commencent.
              </p>
            </article>
            <article
              className="rv dl1"
              style={{
                background: "#211510",
                border: "1px solid #3D2A20",
                borderRadius: "24px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span style={{ font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.03em", color: "#FF9F66" }}>
                2
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>
                Respecte les autres
              </h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Un non est un non. Reste courtois, même quand ça ne matche pas.
              </p>
            </article>
            <article
              className="rv dl2"
              style={{
                background: "#211510",
                border: "1px solid #3D2A20",
                borderRadius: "24px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span style={{ font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.03em", color: "#FF9F66" }}>
                3
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>
                Signale ce qui ne va pas
              </h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Si quelque chose te met mal à l’aise, dis-le nous depuis l’app.
              </p>
            </article>
          </div>
          <div className="rv stack-m" style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
            <Link className="btn btn-light" href="/regles-communaute">
              Lire les règles de la communauté <Icon name="arrowRight" size={20} />
            </Link>{" "}
            <span
              style={{
                font: "500 16px/24px Urbanist, sans-serif",
                color: "#DCC9BD",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Icon name="envelope" size={22} />
              Une urgence ? Écris-nous : support@ndolo.online
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
