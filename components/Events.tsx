import { wedding, type WeddingEvent } from "@/lib/wedding";
import { dayKey, longDate, shortDate, timeLabel } from "@/lib/format";

function Farman({ ev, side }: { ev: WeddingEvent; side: "left" | "right" }) {
  return (
    <article className={`farman reveal ${side} ${ev.main ? "main" : ""}`}>
      <img className="farman-rolled" src="/assets/evt-farman-rolled.webp" alt="" aria-hidden="true" draggable={false} />
      <div className="farman-open">
        <img className="farman-paper" src="/assets/evt-farman-open.webp" alt="" aria-hidden="true" draggable={false} />
        <div className="farman-content">
          <img className="farman-icon" src={ev.icon} alt="" aria-hidden="true" />
          <h3 className="farman-name">{ev.name}</h3>
          <div className="farman-rule" aria-hidden="true" />
          <p className="farman-time">
            {shortDate(ev.start)} · {timeLabel(ev)}
          </p>
          {ev.venue && <p className="farman-venue">{ev.venue}</p>}
          {ev.note && <p className="farman-note">{ev.note}</p>}
          {ev.mapsLink && (
            <a className="farman-map" href={ev.mapsLink} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
              Open in Maps
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Events() {
  const days = new Map<string, WeddingEvent[]>();
  for (const ev of wedding.events) {
    const k = dayKey(ev.start);
    days.set(k, [...(days.get(k) ?? []), ev]);
  }
  let n = 0;

  return (
    <section className="section events" id="events" aria-labelledby="evtTitle">
      <div className="stars" aria-hidden="true" />
      <img className="corner tl" src="/assets/shr-div-floral-corner-top-left.webp" alt="" aria-hidden="true" />
      <img className="corner tr" src="/assets/shr-div-floral-corner-top-right.webp" alt="" aria-hidden="true" />
      <div className="evt-jhoomer" aria-hidden="true">
        <img src="/assets/shr-mot-jhoomer-hanging.webp" alt="" />
      </div>
      <img className="evt-leaf" src="/assets/banaleaf.webp" alt="" aria-hidden="true" />

      <header className="section-head reveal">
        <p className="eyebrow script">Insha Allah</p>
        <h2 className="title" id="evtTitle">Programme</h2>
        <img className="vine-div" src="/assets/evt-div-lotus-vine.webp" alt="" aria-hidden="true" />
      </header>

      <div className="journey">
        <img className="journey-vine" src="/assets/evt-pth-ceremonial-vine.webp" alt="" aria-hidden="true" />
        {[...days.entries()].map(([k, evs]) => (
          <div className="day" key={k}>
            <h3 className="day-pill reveal">{longDate(evs[0].start)}</h3>
            {evs.map((ev) => (
              <Farman key={ev.id} ev={ev} side={n++ % 2 === 0 ? "left" : "right"} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
