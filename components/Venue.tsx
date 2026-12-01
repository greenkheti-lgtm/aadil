import { wedding } from "@/lib/wedding";

export default function Venue() {
  const v = wedding.venue;
  return (
    <section className="section venue" id="venue" aria-labelledby="venueTitle">
      <div className="border-strip top" aria-hidden="true" />
      <div className="venue-inner">
        <header className="section-head reveal">
          <p className="eyebrow">{v.eyebrow}</p>
          <h2 className="title" id="venueTitle">The Venue</h2>
          <img className="vine-div" src="/assets/inv-div-lotus-divider.webp" alt="" aria-hidden="true" />
        </header>

        <div className="venue-card reveal">
          <img className="venue-icon" src="/assets/ttk-ico-venue.webp" alt="" aria-hidden="true" />
          <h3>{v.title}</h3>
          {v.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {v.mapImage ? (
            <a className="map-frame map-link" href={v.mapsLink} target="_blank" rel="noopener noreferrer" aria-label={`Open ${v.title} in Google Maps`}>
              <img src={v.mapImage} alt={`Map showing ${v.title}`} loading="lazy" />
              <span className="map-hint">Tap to open in Google Maps</span>
            </a>
          ) : (
            <div className="map-frame">
              <iframe title={`Map to ${v.title}`} src={v.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          )}
          <a className="btn-maroon" href={v.mapsLink} target="_blank" rel="noopener noreferrer">
            Get Directions
          </a>
        </div>

        <div className="barat-note reveal">
          <img src="/assets/ttk-ico-parking.webp" alt="" aria-hidden="true" />
          <div>
            <h4>{wedding.baratJourney.title}</h4>
            <p>{wedding.baratJourney.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
