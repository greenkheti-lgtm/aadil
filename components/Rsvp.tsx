"use client";

import { useEffect, useRef } from "react";
import { wedding } from "@/lib/wedding";
import { buildIcs, formatPhone, googleCalendarUrl, shortDate } from "@/lib/format";

const title = `${wedding.groom.short} weds ${wedding.bride.short}`;

function useFireworks(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d")!;
    type P = { x: number; y: number; vx: number; vy: number; life: number; hue: number };
    let parts: P[] = [];
    let raf = 0;
    let visible = false;
    let last = 0;
    const colors = [42, 345, 330, 38, 12];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * devicePixelRatio;
      canvas.height = r.height * devicePixelRatio;
    };
    const burst = () => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.08 + Math.random() * 0.3);
      const hue = colors[(Math.random() * colors.length) | 0];
      for (let i = 0; i < 46; i++) {
        const a = (i / 46) * Math.PI * 2;
        const s = (1.2 + Math.random() * 2.2) * devicePixelRatio;
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue });
      }
    };
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (t - last > 1300) {
        burst();
        last = t;
      }
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025 * devicePixelRatio;
        p.vx *= 0.985;
        p.life -= 0.012;
        ctx.fillStyle = `hsla(${p.hue},90%,70%,${p.life})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [ref]);
}

export default function Rsvp() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useFireworks(canvas);
  const mainEvents = wedding.events.filter((e) => e.main);
  const wa = `https://wa.me/${wedding.rsvp.whatsapp}?text=${encodeURIComponent(wedding.rsvp.message)}`;

  const downloadIcs = () => {
    const blob = new Blob([buildIcs(wedding.events, title)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "adil-azrah-wedding.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="section rsvp" id="rsvp" aria-labelledby="rsvpTitle">
      <div className="rsvp-bg" aria-hidden="true" />
      <canvas ref={canvas} className="fireworks" aria-hidden="true" />
      <img className="rsvp-lotus" src="/assets/rsvp-div-finale-lotus.webp" alt="" aria-hidden="true" />

      <div className="rsvp-content">
        <p className="eyebrow reveal">Join the celebration</p>
        <h2 className="rsvp-title reveal" id="rsvpTitle">Will you join us?</h2>
        <p className="rsvp-body reveal">
          Your presence and duas will make our happiness complete. Insha Allah, we look forward to celebrating with you and your family.
        </p>

        <div className="reveal">
          <a className="btn-gold big" href={wa} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7a11.6 11.6 0 0 1-4.6-4 5.2 5.2 0 0 1-1.1-2.8 3 3 0 0 1 1-2.2 1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.9 2.1a.6.6 0 0 1 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6a8 8 0 0 0 1.5 1.9 7.4 7.4 0 0 0 2.2 1.3c.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3a2.5 2.5 0 0 1-.2 1.3Z" /></svg>
            Yes, Insha Allah I&apos;ll be there
          </a>
          <p className="helper">Opens WhatsApp to confirm your presence.</p>
        </div>

        <div className="rsvp-call reveal">
          <p>or call the family</p>
          <div className="phones">
            {wedding.host.phones.map((p) => (
              <a key={p} href={`tel:+91${p}`} className="phone-chip dark">
                {formatPhone(p)}
              </a>
            ))}
          </div>
        </div>

        <div className="save-date reveal">
          <p className="save-head">Save the date</p>
          <div className="cal-btns">
            {mainEvents.map((ev) => (
              <a key={ev.id} className="cal-btn" href={googleCalendarUrl(ev, title)} target="_blank" rel="noopener noreferrer">
                + {ev.name} · {shortDate(ev.start)}
              </a>
            ))}
            <button type="button" className="cal-btn" onClick={downloadIcs}>
              ⤓ All events (Apple / Outlook)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
