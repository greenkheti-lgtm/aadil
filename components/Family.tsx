import { wedding } from "@/lib/wedding";
import { formatPhone } from "@/lib/format";

function NameCard({ title, names, icon, className = "" }: { title: string; names: string[]; icon?: string; className?: string }) {
  return (
    <article className={`name-card reveal ${className}`}>
      <img className="nc-corner tl" src="/assets/shr-div-floral-corner-top-left.webp" alt="" aria-hidden="true" />
      <img className="nc-corner tr" src="/assets/shr-div-floral-corner-top-right.webp" alt="" aria-hidden="true" />
      {icon && <img className="nc-icon" src={icon} alt="" aria-hidden="true" />}
      <h3>{title}</h3>
      <div className="nc-rule" aria-hidden="true" />
      <ul>
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Family() {
  const h = wedding.host;
  return (
    <section className="section family" id="family" aria-labelledby="famTitle">
      <header className="section-head reveal">
        <p className="eyebrow">With love &amp; duas</p>
        <h2 className="title" id="famTitle">Our Families</h2>
        <img className="vine-div" src="/assets/inv-div-lotus-divider.webp" alt="" aria-hidden="true" />
      </header>

      <article className="host-card reveal">
        <p className="host-overline">{h.heading}</p>
        <h3>{h.name}</h3>
        <p className="host-title">({h.title})</p>
        <p className="host-addr">{h.address}</p>
        <div className="phones">
          {h.phones.map((p) => (
            <a key={p} href={`tel:+91${p}`} className="phone-chip">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" /></svg>
              {formatPhone(p)}
            </a>
          ))}
        </div>
      </article>

      <div className="name-grid">
        <NameCard title="Special Request" names={wedding.specialRequest} />
        <NameCard title="R.S.V.P." names={wedding.rsvpNames} className="wide" />
        <NameCard title="Sweet Request" names={wedding.sweetRequest} icon="/assets/shr-mot-lotus-flower.webp" />
      </div>
    </section>
  );
}
