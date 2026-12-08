import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SwipeStack } from "@/components/SwipeStack";

export default function HomePage() {
  return (
    <main>
      <section className="pxs" style={{ position: "relative", padding: "56px 0 40px" }}>
        <div
          className="px k2"
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-180px",
            top: "-140px",
            width: "860px",
            height: "860px",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "9999px",
              background:
                "radial-gradient(circle at 50% 50%, #FDD9C1 0%, rgba(253,217,193,0.55) 45%, rgba(253,217,193,0) 70%)",
            }}
          ></div>
        </div>
        <div
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gap: "40px",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            className="center-m"
            style={{ display: "flex", flexDirection: "column", gap: "28px", alignItems: "flex-start" }}
          >
            <span className="chip rv" style={{ background: "#FFE4D2", color: "#B0420F" }}>
              <Icon name="flame" size={20} />
              L’app de rencontres solaire
            </span>
            <h1 className="h-xl rv dl1">
              Trouve
              <br />
              ton <span className="grad">ndolo.</span>
            </h1>
            <p className="lead rv dl2" style={{ maxWidth: "520px" }}>
              Des rencontres chaleureuses, directes, sans prise de tête. Swipe, matche, discute, où que tu sois dans le
              monde.
            </p>
            <div className="rv dl3 center-m stack-m" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <a className="btn btn-cta" href="#telecharger">
                <Icon name="download" size={22} />
                Télécharger l’app
              </a>{" "}
              <a className="btn btn-out" href="#telecharger">
                Créer un compte
              </a>
            </div>
            <a
              className="rv dl3"
              href="#produit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                font: "700 16px/20px Urbanist, sans-serif",
                textDecoration: "none",
                minHeight: "44px",
              }}
            >
              Découvrir comment ça marche <Icon name="arrowRight" size={18} style={{ transform: "rotate(90deg)" }} />
            </a>
          </div>
          <div
            className="hero-vis"
            style={{
              position: "relative",
              height: "640px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "420px",
                height: "420px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #FA843A, #F75B49)",
                opacity: "0.16",
              }}
              className="ring"
            ></div>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "420px",
                height: "420px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #FA843A, #F75B49)",
                opacity: "0.16",
              }}
              className="ring b"
            ></div>
            <div className="px k1 m1 stage" style={{ position: "relative", width: "340px", height: "560px" }}>
              <SwipeStack />
            </div>
            <div className="px k3 m2 ms" aria-hidden="true" style={{ position: "absolute", left: "0", top: "30px" }}>
              <img
                className="fl rl"
                src="/images/coeur-3d.png"
                alt=""
                style={{ width: "132px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
              />
            </div>
            <div
              className="px k4 m4 ms"
              aria-hidden="true"
              style={{ position: "absolute", right: "-6px", top: "70px" }}
            >
              <img
                className="fl b rr"
                src="/images/etincelle-3d.png"
                alt=""
                style={{ width: "96px", display: "block", filter: "drop-shadow(0 14px 18px rgba(245,183,0,0.4))" }}
              />
            </div>
            <div
              className="px kr1 m3 ms"
              aria-hidden="true"
              style={{ position: "absolute", right: "8px", bottom: "96px" }}
            >
              <img
                className="fl c rr"
                src="/images/bulle-3d.png"
                alt=""
                style={{ width: "120px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
              />
            </div>
            <div
              className="px kr2 m2 hide-m"
              aria-hidden="true"
              style={{ position: "absolute", left: "26px", bottom: "150px" }}
            >
              <span
                className="chip fl b"
                style={{ background: "#FFFFFF", color: "#21140D", boxShadow: "0 6px 16px rgba(60,25,5,0.14)" }}
              >
                <span style={{ color: "#F75B49", display: "inline-flex" }}>
                  <Icon name="heart" size={20} />
                </span>
                Nouveau like
              </span>
            </div>
          </div>
        </div>
      </section>
      <div style={{ padding: "20px 0 28px", overflow: "hidden" }}>
        <div className="mq" aria-hidden="true">
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Musique
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Sport
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Cinéma
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Voyage
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Sorties
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Danse
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Rando
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Séries
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Cuisine
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Concerts
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Musique
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Sport
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Cinéma
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Voyage
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Sorties
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Danse
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Rando
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Séries
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Cuisine
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Concerts
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Musique
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Sport
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Cinéma
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Voyage
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Sorties
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Danse
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Rando
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Séries
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Cuisine
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Concerts
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Musique
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Sport
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Cinéma
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Voyage
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Sorties
          </span>
          <span className="chip" style={{ background: "#F3DCFB", color: "#6E2A8A" }}>
            <Icon name="music" size={20} />
            Danse
          </span>
          <span className="chip" style={{ background: "#FAF0B4", color: "#6A5300" }}>
            <Icon name="barbell" size={20} />
            Rando
          </span>
          <span className="chip" style={{ background: "#D3F0FB", color: "#0B5874" }}>
            <Icon name="clapperboard" size={20} />
            Séries
          </span>
          <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
            <Icon name="airplane" size={20} />
            Cuisine
          </span>
          <span className="chip" style={{ background: "#FCDDE6", color: "#8A1F45" }}>
            <Icon name="martini" size={20} />
            Concerts
          </span>
        </div>
      </div>
      <section id="produit" className="sec-pad" style={{ padding: "96px 0 72px" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
            <p className="eyebrow">Comment ça marche</p>
            <h2 className="h-lg">Trois gestes, une rencontre.</h2>
          </div>
          <div
            className="g3"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}
          >
            <article
              className="card lift rv "
              style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "9999px",
                    background: "#FFE4D2",
                    color: "#B0420F",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="user" size={32} />
                </span>{" "}
                <span
                  style={{ font: "800 64px/64px Urbanist, sans-serif", letterSpacing: "-0.04em", color: "#F6E9E0" }}
                >
                  1
                </span>
              </div>
              <h3 style={{ margin: "0", font: "800 26px/30px Urbanist, sans-serif", letterSpacing: "-0.01em" }}>
                Crée ton profil
              </h3>
              <p style={{ margin: "0", font: "500 17px/26px Urbanist, sans-serif", color: "#5C463A" }}>
                Tes photos, tes centres d’intérêt, ce que tu cherches. Tu dis qui tu es, simplement.
              </p>
            </article>
            <article
              className="card lift rv dl1"
              style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "9999px",
                    background: "#FAF0B4",
                    color: "#6A5300",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="flame" size={32} />
                </span>{" "}
                <span
                  style={{ font: "800 64px/64px Urbanist, sans-serif", letterSpacing: "-0.04em", color: "#F6E9E0" }}
                >
                  2
                </span>
              </div>
              <h3 style={{ margin: "0", font: "800 26px/30px Urbanist, sans-serif", letterSpacing: "-0.01em" }}>
                Swipe
              </h3>
              <p style={{ margin: "0", font: "500 17px/26px Urbanist, sans-serif", color: "#5C463A" }}>
                À droite si ça te plaît, à gauche sinon. Tu vas à ton rythme, sans pression.
              </p>
            </article>
            <article
              className="card lift rv dl2"
              style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "9999px",
                    background: "#FCDDE6",
                    color: "#8A1F45",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="chat" size={32} />
                </span>{" "}
                <span
                  style={{ font: "800 64px/64px Urbanist, sans-serif", letterSpacing: "-0.04em", color: "#F6E9E0" }}
                >
                  3
                </span>
              </div>
              <h3 style={{ margin: "0", font: "800 26px/30px Urbanist, sans-serif", letterSpacing: "-0.01em" }}>
                Discute
              </h3>
              <p style={{ margin: "0", font: "500 17px/26px Urbanist, sans-serif", color: "#5C463A" }}>
                Quand c’est réciproque, c’est un match. La conversation s’ouvre, à toi de jouer.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "72px 0" }}>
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
              height: "600px",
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
                width: "460px",
                height: "460px",
                borderRadius: "9999px",
                background: "#FDD9C1",
              }}
            ></div>
            <div className="px k1 m1">
              <div className="phone">
                <div style={{ padding: "26px 18px 0", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <span style={{ font: "700 24px/30px Urbanist, sans-serif" }}>Stories</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <span
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "9999px",
                        padding: "3px",
                        background: "linear-gradient(135deg,#FA843A,#F75B49)",
                        display: "inline-block",
                        flex: "none",
                      }}
                    >
                      <img
                        src="/images/ines.jpg"
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "9999px",
                          objectFit: "cover",
                          objectPosition: "50% 28%",
                          display: "block",
                          border: "2px solid #FFF5EE",
                        }}
                      />
                    </span>
                    <span
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "9999px",
                        padding: "3px",
                        background: "linear-gradient(135deg,#FA843A,#F75B49)",
                        display: "inline-block",
                        flex: "none",
                      }}
                    >
                      <img
                        src="/images/yann.jpg"
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "9999px",
                          objectFit: "cover",
                          objectPosition: "50% 28%",
                          display: "block",
                          border: "2px solid #FFF5EE",
                        }}
                      />
                    </span>
                    <span
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "9999px",
                        padding: "3px",
                        background: "linear-gradient(135deg,#FA843A,#F75B49)",
                        display: "inline-block",
                        flex: "none",
                      }}
                    >
                      <img
                        src="/images/samir.jpg"
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "9999px",
                          objectFit: "cover",
                          objectPosition: "50% 28%",
                          display: "block",
                          border: "2px solid #FFF5EE",
                        }}
                      />
                    </span>
                    <span
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "9999px",
                        padding: "3px",
                        background: "linear-gradient(135deg,#FA843A,#F75B49)",
                        display: "inline-block",
                        flex: "none",
                      }}
                    >
                      <img
                        src="/images/profil-verifie.jpg"
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "9999px",
                          objectFit: "cover",
                          objectPosition: "50% 28%",
                          display: "block",
                          border: "2px solid #FFF5EE",
                        }}
                      />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "366px",
                      borderRadius: "24px",
                      overflow: "hidden",
                      position: "relative",
                      background: "#F6E9E0",
                    }}
                  >
                    <img
                      src="/images/awa.jpg"
                      alt="Story d’une jeune femme sur une promenade en bord de mer"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: "12px",
                        right: "12px",
                        top: "12px",
                        display: "flex",
                        gap: "4px",
                      }}
                    >
                      <span style={{ flex: "1", height: "4px", borderRadius: "9999px", background: "#FFFFFF" }}></span>{" "}
                      <span
                        style={{
                          flex: "1",
                          height: "4px",
                          borderRadius: "9999px",
                          background: "rgba(255,255,255,0.45)",
                          overflow: "hidden",
                        }}
                      >
                        <span
                          className="bar"
                          style={{ display: "block", height: "100%", background: "#FFFFFF", width: "60%" }}
                        ></span>
                      </span>{" "}
                      <span
                        style={{
                          flex: "1",
                          height: "4px",
                          borderRadius: "9999px",
                          background: "rgba(255,255,255,0.45)",
                        }}
                      ></span>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        right: "0",
                        bottom: "0",
                        height: "45%",
                        background: "linear-gradient(180deg, rgba(20,10,5,0), rgba(20,10,5,0.82))",
                      }}
                    ></div>
                    <span
                      style={{
                        position: "absolute",
                        left: "16px",
                        bottom: "14px",
                        color: "#FFFFFF",
                        font: "700 17px/22px Urbanist, sans-serif",
                      }}
                    >
                      Awa · il y a 2 h
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px k3 m2 hide-m" style={{ position: "absolute", right: "10px", top: "110px" }}>
              <span
                className="chip fl"
                style={{ background: "#21140D", color: "#FFFFFF", boxShadow: "0 16px 40px rgba(60,25,5,0.25)" }}
              >
                <span style={{ color: "#FFB37A", display: "inline-flex" }}>
                  <Icon name="lock" size={20} />
                </span>
                Réservée à tes matches
              </span>
            </div>
            <div
              className="px k4 m4 hide-m"
              aria-hidden="true"
              style={{ position: "absolute", left: "20px", bottom: "60px" }}
            >
              <img
                className="fl b rl"
                src="/images/bulle-3d.png"
                alt=""
                style={{ width: "118px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
              />
            </div>
          </div>
          <div
            className="rv"
            style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}
          >
            <p className="eyebrow">Stories</p>
            <h2 className="h-lg">Montre ta journée, pas seulement ton profil.</h2>
            <p className="lead">
              Une story en dit plus qu’une bio. Publie un moment, réponds à celui des autres, et lance la conversation
              sans chercher la phrase parfaite.
            </p>
            <span className="chip" style={{ background: "#FFE4D2", color: "#B0420F" }}>
              Stories privées avec Ndolo+
            </span>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "72px 0" }}>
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
            className="rv"
            style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}
          >
            <p className="eyebrow">Carte interactive</p>
            <h2 className="h-lg">Qui est dans le coin ?</h2>
            <p className="lead">
              Retrouve tes matches sur la carte. Ta position reste toujours approximative, et tu peux te masquer quand
              tu veux.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span className="chip" style={{ background: "#D8F4E6", color: "#16613D" }}>
                <Icon name="eyeSlash" size={20} />
                Position approximative
              </span>{" "}
              <span className="chip" style={{ background: "#FFE4D2", color: "#B0420F" }}>
                Inclus dans Ndolo+
              </span>
            </div>
          </div>
          <div style={{ position: "relative", height: "520px" }}>
            <div
              style={{
                position: "absolute",
                inset: "20px 0",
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
                    top: "34%",
                    width: "130%",
                    height: "22px",
                    background: "#FFFFFF",
                    transform: "rotate(-12deg)",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "-10%",
                    top: "66%",
                    width: "130%",
                    height: "14px",
                    background: "#FFFFFF",
                    transform: "rotate(8deg)",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "30%",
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
                    left: "68%",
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
                    left: "6%",
                    top: "6%",
                    width: "190px",
                    height: "130px",
                    borderRadius: "40px",
                    background: "#D8F4E6",
                  }}
                ></span>{" "}
                <span
                  style={{
                    position: "absolute",
                    right: "8%",
                    bottom: "10%",
                    width: "240px",
                    height: "150px",
                    borderRadius: "60px",
                    background: "#D3F0FB",
                  }}
                ></span>
              </div>
            </div>
            <div className="px k2 m1" style={{ position: "absolute", left: "16%", top: "22%" }}>
              <span
                aria-hidden="true"
                className="ring"
                style={{
                  position: "absolute",
                  inset: "-34px",
                  borderRadius: "9999px",
                  background: "rgba(250,132,58,0.35)",
                }}
              ></span>
              <span style={{ position: "relative", display: "block" }}>
                <span
                  style={{
                    width: "84px",
                    height: "84px",
                    borderRadius: "9999px",
                    padding: "3px",
                    background: "linear-gradient(135deg,#FA843A,#F75B49)",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/yann.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
              </span>
            </div>
            <div className="px k3 m2" style={{ position: "absolute", right: "18%", top: "36%" }}>
              <span
                aria-hidden="true"
                className="ring b"
                style={{
                  position: "absolute",
                  inset: "-34px",
                  borderRadius: "9999px",
                  background: "rgba(250,132,58,0.35)",
                }}
              ></span>
              <span style={{ position: "relative", display: "block" }}>
                <span
                  style={{
                    width: "96px",
                    height: "96px",
                    borderRadius: "9999px",
                    padding: "3px",
                    background: "linear-gradient(135deg,#FA843A,#F75B49)",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/profil-verifie.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
              </span>
            </div>
            <div className="px k1 m3" style={{ position: "absolute", left: "40%", bottom: "14%" }}>
              <span
                aria-hidden="true"
                className="ring c"
                style={{
                  position: "absolute",
                  inset: "-30px",
                  borderRadius: "9999px",
                  background: "rgba(250,132,58,0.35)",
                }}
              ></span>
              <span style={{ position: "relative", display: "block" }}>
                <span
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "9999px",
                    padding: "3px",
                    background: "linear-gradient(135deg,#FA843A,#F75B49)",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/samir.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
              </span>
            </div>
            <div className="px k4 m4 hide-m" aria-hidden="true" style={{ position: "absolute", right: "2%", top: "0" }}>
              <img
                className="fl rr"
                src="/images/coeur-3d.png"
                alt=""
                style={{ width: "104px", display: "block", filter: "drop-shadow(0 18px 24px rgba(232,65,47,0.35))" }}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="pxs sec-pad" style={{ padding: "72px 0 96px" }}>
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
              height: "480px",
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
                background: "rgba(142,79,224,0.28)",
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
                background: "rgba(142,79,224,0.28)",
              }}
            ></span>
            <div
              className="px k1 m1"
              style={{ position: "relative", width: "340px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                className="rise"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "9999px",
                  padding: "10px 18px 10px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow: "0 0 0 3px #8E4FE0, 0 16px 40px rgba(142,79,224,0.35)",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/ines.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
                <span style={{ display: "flex", flexDirection: "column", flex: "1" }}>
                  <span style={{ font: "700 17px/22px Urbanist, sans-serif" }}>Toi</span>
                  <span style={{ font: "600 12px/16px Urbanist, sans-serif", color: "#7A6255" }}>
                    En tête pendant 30 min
                  </span>
                </span>
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "9999px",
                    background: "linear-gradient(135deg, #8E4FE0, #C266E8)",
                    color: "#FFFFFF",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="lightning" size={24} />
                </span>
              </div>
              <div
                className="sink"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "9999px",
                  padding: "10px 18px 10px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow: "0 6px 16px rgba(60,25,5,0.10)",
                  opacity: "0.9",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/samir.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
                <span style={{ font: "700 17px/22px Urbanist, sans-serif" }}>Samir</span>
              </div>
              <div
                className="sink"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "9999px",
                  padding: "10px 18px 10px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  boxShadow: "0 6px 16px rgba(60,25,5,0.10)",
                  opacity: "0.75",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "9999px",
                    display: "inline-block",
                    flex: "none",
                  }}
                >
                  <img
                    src="/images/profil-verifie.jpg"
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      objectPosition: "50% 28%",
                      display: "block",
                      border: "2px solid #FFF5EE",
                    }}
                  />
                </span>
                <span style={{ font: "700 17px/22px Urbanist, sans-serif" }}>Naomi</span>
              </div>
            </div>
            <div className="px k3 m2 hide-m" style={{ position: "absolute", right: "10px", top: "40px" }}>
              <span
                className="chip fl"
                style={{ background: "#DFEBFC", color: "#1F63C6", boxShadow: "0 6px 16px rgba(60,25,5,0.14)" }}
              >
                <Icon name="star" size={20} />
                Super like
              </span>
            </div>
            <div
              className="px k4 m4 hide-m"
              aria-hidden="true"
              style={{ position: "absolute", left: "10px", bottom: "20px" }}
            >
              <img
                className="fl c rl"
                src="/images/etincelle-3d.png"
                alt=""
                style={{ width: "92px", display: "block", filter: "drop-shadow(0 14px 18px rgba(245,183,0,0.4))" }}
              />
            </div>
          </div>
          <div
            className="rv"
            style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}
          >
            <p className="eyebrow">Boost et Super like</p>
            <h2 className="h-lg">Passe devant quand ça compte.</h2>
            <p className="lead">
              Le Boost place ton profil en tête pendant 30 minutes. Le Super like dit clairement que quelqu’un
              t’intéresse vraiment.
            </p>
            <Link className="btn btn-out" href="/formules">
              Voir les formules <Icon name="arrowRight" size={20} />
            </Link>
          </div>
        </div>
      </section>
      <section
        className="pxs sec-pad radius-m"
        style={{
          background: "linear-gradient(180deg, #33190A, #140B06 60%)",
          color: "#FFF3EA",
          padding: "104px 0",
          position: "relative",
          overflow: "hidden",
          borderRadius: "48px 48px 0 0",
        }}
      >
        <div className="px k4 m2 hide-m" aria-hidden="true" style={{ position: "absolute", right: "6%", top: "90px" }}>
          <img
            className="fl rr"
            src="/images/bouclier-3d.png"
            alt=""
            style={{ width: "190px", display: "block", filter: "drop-shadow(0 24px 40px rgba(232,65,47,0.45))" }}
          />
        </div>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px", position: "relative" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "680px" }}>
            <p className="eyebrow" style={{ color: "#FF9F66" }}>
              Sécurité
            </p>
            <h2 className="h-lg" style={{ color: "#FFF3EA" }}>
              Ta sécurité d’abord.
            </h2>
            <p className="lead" style={{ color: "#DCC9BD" }}>
              Tu décides de ce que tu montres et de qui peut te parler. Les outils pour te protéger sont gratuits, pour
              tout le monde.
            </p>
          </div>
          <div
            className="g4"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "20px" }}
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
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "9999px",
                  background: "#4A2614",
                  color: "#FF9F66",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="sealCheck" size={26} />
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>
                Vérification
              </h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Un badge « Vérifié » signale les profils dont l’identité a été contrôlée.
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
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "9999px",
                  background: "#4A2614",
                  color: "#FF9F66",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="prohibit" size={26} />
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>Blocage</h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Bloque quelqu’un en un geste. Vous ne vous voyez plus, la conversation disparaît.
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
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "9999px",
                  background: "#4A2614",
                  color: "#FF9F66",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="flag" size={26} />
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>Signalement</h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Signale un profil ou un message déplacé directement depuis l’app.
              </p>
            </article>
            <article
              className="rv dl3"
              style={{
                background: "#211510",
                border: "1px solid #3D2A20",
                borderRadius: "24px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "9999px",
                  background: "#4A2614",
                  color: "#FF9F66",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="ghost" size={26} />
              </span>
              <h3 style={{ margin: "0", font: "700 22px/28px Urbanist, sans-serif", color: "#FFF3EA" }}>Discrétion</h3>
              <p style={{ margin: "0", font: "500 16px/24px Urbanist, sans-serif", color: "#DCC9BD" }}>
                Position approximative sur la carte, et la possibilité de t’en masquer à tout moment.
              </p>
            </article>
          </div>
          <Link className="btn btn-light rv" href="/securite" style={{ alignSelf: "flex-start" }}>
            Tout sur la sécurité <Icon name="arrowRight" size={20} />
          </Link>
        </div>
      </section>
      <section className="sec-pad" style={{ padding: "104px 0" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
            <p className="eyebrow">Formules</p>
            <h2 className="h-lg">Gratuit pour rencontrer. Plus de contrôle si tu veux.</h2>
          </div>
          <div
            className="g3"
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
              <p style={{ margin: "0", font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                0 FCFA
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
              <a className="btn btn-out" href="#telecharger">
                Commencer
              </a>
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
              <p style={{ margin: "0", font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                3 900 FCFA{" "}
                <span style={{ font: "600 17px/24px Urbanist, sans-serif", color: "#5C463A", letterSpacing: "0" }}>
                  par mois
                </span>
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
                  <span>Carte interactive et stories privées</span>
                </li>
              </ul>
              <Link className="btn btn-cta" href="/formules">
                Choisir Ndolo+
              </Link>
            </article>
            <article
              className="lift rv dl2 card"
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
              <p style={{ margin: "0", font: "800 44px/48px Urbanist, sans-serif", letterSpacing: "-0.02em" }}>
                7 500 FCFA{" "}
                <span style={{ font: "600 17px/24px Urbanist, sans-serif", color: "#DCC9BD", letterSpacing: "0" }}>
                  par mois
                </span>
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
                  <span>5 Super likes par jour, 1 Boost par semaine</span>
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
                  <span>Mode incognito et accusés de lecture</span>
                </li>
              </ul>
              <Link className="btn btn-light" href="/formules">
                Choisir Premium
              </Link>
            </article>
          </div>
          <p className="rv" style={{ margin: "0", font: "500 15px/22px Urbanist, sans-serif", color: "#5C463A" }}>
            Prix de référence en FCFA. Le store affiche la devise de ton pays. Formules à la semaine, au mois ou sur 6
            mois.
          </p>
        </div>
      </section>
      <section
        className="pxs"
        style={{ position: "relative", overflow: "hidden", background: "#21140D", color: "#FFFFFF" }}
      >
        <div className="px kr2" aria-hidden="true" style={{ position: "absolute", inset: "-140px 0" }}>
          <img
            src="/images/partout.jpg"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            background: "linear-gradient(90deg, rgba(20,10,5,0.88) 0%, rgba(20,10,5,0.55) 55%, rgba(20,10,5,0.2) 100%)",
          }}
        ></div>
        <div className="sec-pad" style={{ position: "relative", padding: "120px 0 56px" }}>
          <div className="wrap rv" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <p className="eyebrow" style={{ color: "#FFB37A" }}>
              Sans frontières
            </p>
            <h2 className="h-lg" style={{ color: "#FFFFFF", maxWidth: "640px" }}>
              Ndolo, c’est partout.
            </h2>
            <p className="lead" style={{ color: "#FFFFFF", maxWidth: "520px" }}>
              Ton profil te suit. Les distances, la langue et la devise s’adaptent à l’endroit où tu te trouves.
            </p>
          </div>
          <div
            aria-hidden="true"
            style={{ marginTop: "64px", display: "flex", flexDirection: "column", gap: "12px", overflow: "hidden" }}
          >
            <div className="mq">
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Libreville
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lyon
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Dakar
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Montréal
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Abidjan
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Bruxelles
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Libreville
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lyon
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Dakar
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Montréal
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Abidjan
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Bruxelles
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Libreville
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lyon
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Dakar
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Montréal
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Abidjan
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Bruxelles
              </span>
            </div>
            <div className="mq rev">
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Douala
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Paris
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Kinshasa
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Genève
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Casablanca
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lomé
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Douala
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Paris
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Kinshasa
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Genève
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Casablanca
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lomé
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Douala
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Paris
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Kinshasa
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Genève
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Casablanca
              </span>
              <span
                className="chip"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  height: "48px",
                  padding: "0 22px",
                  fontSize: "17px",
                }}
              >
                <Icon name="mapPin" size={20} />
                Lomé
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="aide" className="sec-pad" style={{ padding: "104px 0" }}>
        <div
          className="wrap g2"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 1.2fr)",
            gap: "56px",
            alignItems: "start",
          }}
        >
          <div
            className="rv"
            style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}
          >
            <p className="eyebrow">Questions fréquentes</p>
            <h2 className="h-lg">Des questions ? Normal.</h2>
            <p className="lead">Tout le monde en a au moins une avant de se lancer.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <details className="faq rv ">
              <summary>
                Ndolo est-il gratuit ?
                <span className="car">
                  <Icon name="caretDown" size={18} />
                </span>
              </summary>
              <p>
                Oui. Tu peux swiper, matcher, discuter et publier des stories gratuitement, avec 3 likes par jour.
                Ndolo+ et Premium ajoutent les likes illimités et plus de contrôle.
              </p>
            </details>
            <details className="faq rv dl1">
              <summary>
                Dans quels pays puis-je utiliser Ndolo ?
                <span className="car">
                  <Icon name="caretDown" size={18} />
                </span>
              </summary>
              <p>
                Partout. Ndolo n’est lié à aucun pays : les profils, les distances et la devise s’adaptent à ta
                position.
              </p>
            </details>
            <details className="faq rv dl1">
              <summary>
                Comment obtenir le badge « Vérifié » ?
                <span className="car">
                  <Icon name="caretDown" size={18} />
                </span>
              </summary>
              <p>
                Tu fais une demande de vérification depuis ton profil. Une fois ta demande validée, le badge apparaît
                sur ton profil.
              </p>
            </details>
            <details className="faq rv dl2">
              <summary>
                Ma position exacte est-elle visible ?
                <span className="car">
                  <Icon name="caretDown" size={18} />
                </span>
              </summary>
              <p>
                Non. La carte n’affiche qu’un point approximatif, jamais tes coordonnées exactes, et tu peux te masquer
                de la carte à tout moment.
              </p>
            </details>
            <details className="faq rv dl2">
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
      <section id="telecharger" className="pxs" style={{ padding: "0 12px 56px" }}>
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            borderRadius: "48px",
            background: "linear-gradient(135deg, #F26A2E, #E8412F)",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(232,65,47,0.35)",
          }}
        >
          <div
            className="px k3 m2 hide-m"
            aria-hidden="true"
            style={{ position: "absolute", right: "300px", top: "-30px" }}
          >
            <img
              className="fl rl"
              src="/images/coeur-3d.png"
              alt=""
              style={{
                width: "150px",
                display: "block",
                filter: "brightness(1.15) drop-shadow(0 18px 24px rgba(120,20,10,0.4))",
              }}
            />
          </div>
          <div
            className="px k2 m4 hide-m"
            aria-hidden="true"
            style={{ position: "absolute", left: "46%", bottom: "96px" }}
          >
            <img
              className="fl b rr"
              src="/images/etincelle-3d.png"
              alt=""
              style={{ width: "84px", display: "block", filter: "drop-shadow(0 14px 18px rgba(120,20,10,0.35))" }}
            />
          </div>
          <div
            className="g2 rv cta-pad"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 0.6fr)",
              gap: "40px",
              alignItems: "center",
              padding: "72px 64px 56px",
              position: "relative",
            }}
          >
            <div
              className="center-m"
              style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start" }}
            >
              <h2 className="h-lg" style={{ color: "#FFFFFF", fontSize: "clamp(40px, 5.4cqw, 76px)" }}>
                Ton ndolo ne va pas se swiper tout seul.
              </h2>
              <p style={{ margin: "0", font: "600 20px/28px Urbanist, sans-serif", color: "#FFFFFF" }}>
                L’app arrive bientôt. Reste dans les parages.
              </p>
              <div className="center-m stack-m" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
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
            <div
              className="hide-m"
              style={{
                justifySelf: "end",
                background: "#FFFFFF",
                borderRadius: "32px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                color: "#21140D",
                boxShadow: "0 16px 40px rgba(120,20,10,0.3)",
              }}
            >
              <div
                style={{
                  width: "176px",
                  height: "176px",
                  borderRadius: "16px",
                  border: "2px dashed #9C8273",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  color: "#5C463A",
                  font: "700 14px/18px Urbanist, sans-serif",
                }}
              >
                <Icon name="qrCode" size={56} />
                Bientôt
              </div>
              <span style={{ font: "700 15px/20px Urbanist, sans-serif" }}>L’app arrive bientôt</span>
            </div>
          </div>
          <div
            aria-hidden="true"
            style={{ borderTop: "1px solid rgba(255,255,255,0.3)", padding: "18px 0", overflow: "hidden" }}
          >
            <div className="mq fast" style={{ gap: "0" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Télécharge Ndolo
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Swipe
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Matche
                <Icon name="heart" size={22} />
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "28px",
                  font: "800 28px/36px Urbanist, sans-serif",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  paddingRight: "28px",
                }}
              >
                Discute
                <Icon name="heart" size={22} />
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
