"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

const links = [
  ["#invite", "Invitation"],
  ["#events", "Programme"],
  ["#venue", "Venue"],
  ["#family", "Our Families"],
  ["#rsvp", "RSVP"],
] as const;

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const userMuted = useRef(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    // Skip the silent intro of the track, on first play and on every loop
    const skipIntro = () => {
      if (a.currentTime < wedding.musicStart) a.currentTime = wedding.musicStart;
    };
    const onEnded = () => {
      a.currentTime = wedding.musicStart;
      a.play().catch(() => {});
    };
    a.addEventListener("loadedmetadata", skipIntro);
    a.addEventListener("play", skipIntro);
    a.addEventListener("ended", onEnded);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    // Music starts with the first tap of the intro (rope / lotus / skip), unless the guest muted it
    const start = () => {
      if (userMuted.current || !a.paused) return;
      a.volume = 0.55;
      a.play().catch(() => {});
    };
    window.addEventListener("wedding:play-music", start);
    return () => {
      a.removeEventListener("loadedmetadata", skipIntro);
      a.removeEventListener("play", skipIntro);
      a.removeEventListener("ended", onEnded);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      window.removeEventListener("wedding:play-music", start);
    };
  }, []);

  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      userMuted.current = false;
      a.volume = 0.55;
      a.play().catch(() => {});
    } else {
      userMuted.current = true;
      a.pause();
    }
  };

  return (
    <nav className={`floating-menu ${open ? "open" : ""}`} aria-label="Navigation">
      {wedding.music && <audio ref={audio} src={wedding.music} preload="auto" />}

      <div className="menu-panel" role="dialog" aria-label="Site navigation" aria-hidden={!open}>
        <img className="menu-bg" src="/assets/menu-background.webp" alt="" aria-hidden="true" />
        <div className="menu-links">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {label}
            </a>
          ))}
        </div>
      </div>

      {wedding.music && (
        <button
          type="button"
          className={`music-btn ${playing ? "playing" : "muted"}`}
          onClick={toggleMusic}
          aria-label={playing ? "Sound off" : "Sound on"}
          aria-pressed={playing}
          title={playing ? "Sound off" : "Sound on"}
        >
          <img src="/assets/music-icon.webp" alt="" />
          <span className="music-slash" aria-hidden="true" />
        </button>
      )}
      <button type="button" className="compass-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        <img src="/assets/compass.webp" alt="" />
      </button>
    </nav>
  );
}
