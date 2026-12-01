import { wedding } from "@/lib/wedding";

export default function Closing() {
  const u = wedding.urduNames;
  return (
    <>
      <section className="section closing" id="closing" aria-labelledby="closingTitle">
        <div className="closing-frame reveal">
          <span className="cf-corner tl" aria-hidden="true" />
          <span className="cf-corner br" aria-hidden="true" />
          <img className="closing-lotus" src="/assets/inv-div-lotus-divider.webp" alt="" aria-hidden="true" />
          <p className="eyebrow">With best compliments</p>
          <p className="compliments">{wedding.compliments}</p>

          <p className="urdu" lang="ur" dir="rtl">
            <span>{u.groom}</span>
            <span className="urdu-heart">{u.joiner}</span>
            <span>{u.bride}</span>
          </p>

          <h2 className="closing-names" id="closingTitle">
            {wedding.groom.short} <span>&amp;</span> {wedding.bride.short}
          </h2>
          <div className="intro-ornament" aria-hidden="true"><i /><b /><i /></div>
          <p className="closing-date">{wedding.dateShort}</p>
        </div>
      </section>
      <footer className="footer">
        <p>Made with love for {wedding.groom.short} &amp; {wedding.bride.short}</p>
      </footer>
    </>
  );
}
