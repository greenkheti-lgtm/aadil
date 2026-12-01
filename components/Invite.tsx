import { wedding } from "@/lib/wedding";
import Countdown from "./Countdown";
import GuestGreeting from "./GuestGreeting";

/** Deterministic petals so server and client markup match. */
const petals = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  size: 8 + ((i * 7) % 7),
  dur: 11 + ((i * 3) % 9),
  delay: -((i * 1.7) % 14),
}));

export default function Invite() {
  const { groom, bride } = wedding;
  return (
    <section className="section invite" id="invite" aria-labelledby="inviteTitle">
      <div className="invite-pattern" aria-hidden="true" />
      <img className="corner tl" src="/assets/shr-div-floral-corner-top-left.webp" alt="" aria-hidden="true" />
      <img className="corner tr" src="/assets/shr-div-floral-corner-top-right.webp" alt="" aria-hidden="true" />
      <div className="petals" aria-hidden="true">
        {petals.map((p, i) => (
          <span key={i} style={{ left: p.left, width: p.size, height: p.size * 0.62, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />
        ))}
      </div>

      <div className="invite-inner">
        <GuestGreeting />

        <div className="bismillah-block reveal">
          <p className="bismillah" lang="ar">{wedding.bismillah}</p>
          <blockquote className="verse">
            <p>“{wedding.verse.text}”</p>
            <cite>{wedding.verse.ref}</cite>
          </blockquote>
          <img className="divider-lotus" src="/assets/inv-div-lotus-divider.webp" alt="" aria-hidden="true" />
          <p className="opening">“{wedding.opening}”</p>
          <p className="memory">
            {wedding.memory.line}
            <strong>{wedding.memory.names}</strong>
          </p>
        </div>

        <div className="arch-card reveal">
          <img className="arch-frame" src="/assets/inv-fr-card.webp" alt="" aria-hidden="true" draggable={false} />
          <div className="arch-text">
            <p className="arch-kicker">{wedding.inviteLine}</p>
            <h2 className="arch-name" id="inviteTitle">{groom.full}</h2>
            <p className="arch-parent">{groom.parent}</p>
            <p className="arch-place">({groom.place})</p>
            <span className="weds-badge">weds</span>
            <h2 className="arch-name">{bride.full}</h2>
            <p className="arch-parent">{bride.parent}</p>
            <p className="arch-place">({bride.place})</p>
            <img className="arch-div" src="/assets/inv-div-lotus-divider.webp" alt="" aria-hidden="true" />
            <p className="arch-date">{wedding.dateLabel}</p>
          </div>
        </div>

        <div className="reveal">
          <Countdown to={wedding.countdownTo} label="Nikah" />
        </div>

        <a className="btn-gold reveal" href="#events">View Programme</a>
      </div>

      <div className="border-strip bottom" aria-hidden="true" />
    </section>
  );
}
