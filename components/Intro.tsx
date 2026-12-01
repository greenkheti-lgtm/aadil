"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";
import { useGuest } from "./useGuest";

type Phase = "dark" | "lit" | "ready" | "opening" | "done";

export default function Intro() {
  const [phase, setPhase] = useState<Phase>("dark");
  const [pull, setPull] = useState(0);
  const drag = useRef<{ y: number; moved: boolean; max: number } | null>(null);
  const guest = useGuest();

  // Always start the invitation from the top: no browser scroll restoration, no smooth scroll-up
  const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    toTop();
  }, []);

  const finish = useCallback(() => {
    window.dispatchEvent(new Event("wedding:play-music"));
    toTop();
    document.body.classList.remove("intro-active");
    toTop();
    setPhase("done");
  }, []);

  const light = useCallback(() => {
    setPhase((p) => (p === "dark" ? "lit" : p));
    window.dispatchEvent(new Event("wedding:play-music"));
  }, []);

  useEffect(() => {
    if (phase !== "lit") return;
    const t = setTimeout(() => setPhase("ready"), 2600);
    return () => clearTimeout(t);
  }, [phase]);

  const open = () => {
    if (phase !== "ready" && phase !== "lit") return;
    toTop();
    window.dispatchEvent(new Event("wedding:play-music"));
    setPhase("opening");
    setTimeout(finish, 1300);
  };

  // Rope: drag down (or tap) to light the courtyard
  const onDown = (e: React.PointerEvent) => {
    if (phase !== "dark") return;
    const btn = e.currentTarget as HTMLElement;
    btn.setPointerCapture?.(e.pointerId);
    const img = btn.querySelector("img");
    // never pull further than the hidden part of the rope, so the top stays fixed
    const max = img ? img.offsetHeight * 0.4 : 60;
    drag.current = { y: e.clientY, moved: false, max };
    setPull(0);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dy = Math.max(0, Math.min(drag.current.max, e.clientY - drag.current.y));
    if (dy > 4) drag.current.moved = true;
    setPull(dy);
  };
  const onUp = () => {
    if (!drag.current) return;
    const { moved, max } = drag.current;
    drag.current = null;
    if (!moved || pull > max * 0.45) {
      setPull(max * 0.8);
      setTimeout(() => setPull(0), 260);
      setTimeout(light, 220);
    } else setPull(0);
  };

  if (phase === "done") return null;
  const lit = phase !== "dark";

  return (
    <section className={`intro phase-${phase}`} id="home" aria-label="Opening scene">
      <div className="intro-backdrop" aria-hidden="true">
        <img src="/assets/hro-bg-courtyard-dark.webp" alt="" />
        <img className="lit-layer" src="/assets/hro-bg-courtyard-lit.webp" alt="" />
      </div>

      <div className="intro-stage">
        <img className="intro-bg" src="/assets/hro-bg-courtyard-dark.webp" alt="" aria-hidden="true" fetchPriority="high" />
        <img className="intro-bg lit-layer" src="/assets/hro-bg-courtyard-lit.webp" alt="" aria-hidden="true" />
        <div className="intro-glow" aria-hidden="true" />

        <img className="intro-lantern l" src="/assets/shr-mot-jhoomer-hanging.webp" alt="" aria-hidden="true" />
        <img className="intro-lantern r" src="/assets/shr-mot-jhoomer-hanging.webp" alt="" aria-hidden="true" />
        <img className="intro-floral l" src="/assets/shr-mot-floral-bush-cluster.webp" alt="" aria-hidden="true" />
        <img className="intro-floral r" src="/assets/shr-mot-floral-bush-cluster.webp" alt="" aria-hidden="true" />

        <div className="intro-sparkles" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 37) % 90 + 5}%`, animationDelay: `${(i * 0.73) % 6}s`, animationDuration: `${7 + (i % 5)}s` }} />
          ))}
        </div>

        <button
          type="button"
          className={`rope ${drag.current ? "dragging" : ""}`}
          aria-label="Pull the rope to light up the celebration"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && light()}
          style={{ "--pull": `${pull}px` } as React.CSSProperties}
          disabled={lit}
        >
          {/* Long rope: its top part sits above the screen, so pulling slides it down while the top stays attached */}
          <img src="/assets/rope-long.webp" alt="" draggable={false} />
        </button>

        <div className="intro-hint" aria-hidden={lit}>
          {guest && (
            <p className="intro-guest">
              <span>Specially for</span>
              {guest}
            </p>
          )}
          <span className="hint-arrow" />
          <p>Pull the rope to light us up</p>
        </div>

        <div className="intro-reveal" aria-live="polite">
          <h1 className="intro-names">
            <span>{wedding.groom.full}</span>
            <span className="amp">&amp;</span>
            <span>{wedding.bride.full}</span>
          </h1>
          <div className="intro-ornament" aria-hidden="true"><i /><b /><i /></div>
          <p className="intro-date">{wedding.dateLabel}</p>
          <p className="intro-place">{wedding.heroPlace}</p>
        </div>

        <div className="lotus-cta">
          <button type="button" className="lotus-btn" onClick={open} aria-label="Open the invitation" tabIndex={lit ? 0 : -1}>
            <img className="lotus-burst" src="/assets/fx-ovl-lotus-glow-burst.webp" alt="" />
            <img className="lotus-closed" src="/assets/rvl-btn-lotus-closed.webp" alt="" draggable={false} />
            <img className="lotus-open" src="/assets/rvl-btn-lotus-open.webp" alt="" draggable={false} />
          </button>
          <p>Tap the lotus to open the invitation</p>
        </div>
      </div>

      <button type="button" className="skip-intro" onClick={finish}>
        skip intro
      </button>
    </section>
  );
}
