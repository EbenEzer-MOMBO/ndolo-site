"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";

const PEOPLE = [
  {
    name: "Inès, 26",
    sub: "Lyon, France",
    img: "/images/ines.jpg",
    alt: "Portrait d’une jeune femme souriante au coucher du soleil",
  },
  {
    name: "Yann, 28",
    sub: "Libreville, Gabon",
    img: "/images/yann.jpg",
    alt: "Portrait d’un jeune homme qui rit en terrasse",
  },
  {
    name: "Awa, 24",
    sub: "Dakar, Sénégal",
    img: "/images/awa.jpg",
    alt: "Portrait d’une jeune femme sur une promenade en bord de mer",
  },
  {
    name: "Samir, 27",
    sub: "Montréal, Canada",
    img: "/images/samir.jpg",
    alt: "Portrait d’un jeune homme adossé à un mur coloré",
  },
];

const EASE = "transform 460ms cubic-bezier(.2,.8,.2,1), opacity 460ms ease";
const SLOTS = [
  { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, zIndex: 4 },
  { transform: "translate(30px, 12px) rotate(6deg) scale(0.95)", opacity: 1, zIndex: 3 },
  { transform: "translate(-28px, 22px) rotate(-7deg) scale(0.9)", opacity: 1, zIndex: 2 },
  { transform: "translate(-28px, 22px) rotate(-7deg) scale(0.9)", opacity: 0, zIndex: 1 },
];

type Dir = "left" | "right";

/** Pile de cartes du hero : défile seule toutes les 3,6 s, pause de 9 s après un clic. */
export function SwipeStack({ autoplay = true }: { autoplay?: boolean }) {
  const [top, setTop] = useState(0);
  const [fly, setFly] = useState<Dir | null>(null);
  const [matched, setMatched] = useState(false);
  const state = useRef({ top: 0, fly: null as Dir | null, paused: 0 });
  const t2 = useRef<ReturnType<typeof setTimeout>>(undefined);

  const swipe = (dir: Dir) => {
    const s = state.current;
    if (s.fly) return;
    s.fly = dir;
    setFly(dir);
    setMatched(false);
    t2.current = setTimeout(() => {
      const cur = s.top;
      s.top = (cur + 1) % 4;
      s.fly = null;
      setTop(s.top);
      setFly(null);
      setMatched(dir === "right" && cur % 2 === 0);
    }, 460);
  };
  const swipeRef = useRef(swipe);
  swipeRef.current = swipe;

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !autoplay) return;
    const timer = setInterval(() => {
      if (state.current.paused && Date.now() < state.current.paused) return;
      swipeRef.current("right");
    }, 3600);
    return () => {
      clearInterval(timer);
      clearTimeout(t2.current);
    };
  }, [autoplay]);

  const user = (dir: Dir) => {
    state.current.paused = Date.now() + 9000;
    swipe(dir);
  };

  return (
    <>
      <div style={{ position: "relative", width: "340px", height: "470px" }}>
        {PEOPLE.map((p, i) => {
          const pos = (i - top + 4) % 4;
          const st: CSSProperties = {
            position: "absolute",
            left: 0,
            top: 0,
            transition: pos === 3 ? "none" : EASE,
            ...SLOTS[pos],
          };
          if (pos === 0 && fly) {
            st.transform =
              fly === "right" ? "translate(150%, -8%) rotate(24deg)" : "translate(-150%, -8%) rotate(-24deg)";
            st.opacity = 0;
          }
          return (
            <article key={p.name} style={st} aria-hidden={pos === 0 ? "false" : "true"}>
              <div
                style={{
                  width: "340px",
                  height: "470px",
                  borderRadius: "32px",
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "0 16px 40px rgba(60,25,5,0.18)",
                  background: "#F6E9E0",
                }}
              >
                <img
                  src={p.img}
                  alt={p.alt}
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
                    left: "20px",
                    right: "20px",
                    bottom: "20px",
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
                      height: "28px",
                      padding: "0 10px",
                      borderRadius: "9999px",
                      background: "rgba(255,255,255,0.92)",
                      color: "#21140D",
                      font: "600 12px/16px Urbanist, sans-serif",
                    }}
                  >
                    <Icon name="sealCheck" size={16} />
                    Vérifié
                  </span>
                  <span style={{ font: "800 26px/30px Urbanist, sans-serif", letterSpacing: "-0.01em" }}>{p.name}</span>
                  <span style={{ font: "500 18px/26px Urbanist, sans-serif" }}>{p.sub}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: "0",
          right: "0",
          bottom: "0",
          display: "flex",
          justifyContent: "center",
          gap: "28px",
        }}
      >
        <button
          type="button"
          onClick={() => user("left")}
          aria-label="Passer ce profil"
          className="btn"
          style={{
            width: "64px",
            minHeight: "64px",
            height: "64px",
            padding: "0",
            background: "#4B3A31",
            color: "#FFFFFF",
            boxShadow: "0 6px 16px rgba(60,25,5,0.18)",
          }}
        >
          <Icon name="x" size={30} />
        </button>
        <button
          type="button"
          onClick={() => user("right")}
          aria-label="Liker ce profil"
          className="btn"
          style={{
            width: "64px",
            minHeight: "64px",
            height: "64px",
            padding: "0",
            background: "#F75B49",
            color: "#FFFFFF",
            boxShadow: "0 8px 24px rgba(247,91,73,0.45)",
          }}
        >
          <Icon name="heart" size={30} />
        </button>
      </div>
      {matched && (
        <div
          className="pop toast"
          role="status"
          style={{
            position: "absolute",
            left: "-46px",
            top: "150px",
            zIndex: "9",
            background: "#FFFFFF",
            borderRadius: "9999px",
            padding: "12px 22px 12px 12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            boxShadow: "0 16px 40px rgba(60,25,5,0.25)",
            font: "800 20px/24px Urbanist, sans-serif",
          }}
        >
          <span
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "9999px",
              background: "#F5B700",
              color: "#21140D",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="sparkle" size={24} />
          </span>
          C’est un match !
        </div>
      )}
    </>
  );
}
