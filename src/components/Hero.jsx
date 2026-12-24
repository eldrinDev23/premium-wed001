import MandalaIcon from "./MandalaIcon.jsx";

/**
 * Hero — Full-screen section with couple names, date, and background effects
 */
export default function Hero({ data }) {
  const greeting = data.greetings;

  return (
    <section id="hero" className="hero-section">
      {/* Background mandala */}
      <div className="hero-bg-mandala">
        <MandalaIcon size={500} />
      </div>

      {/* Ambient orbs */}
      <div className="hero-orbs">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      {/* Glassmorphic content card */}
      <div className="hero-card">
        <div className="hero-greeting-wrap">
          <div className="hero-greeting-symbol">{greeting.symbol}</div>
          <div className="hero-greeting-text">{greeting.text}</div>
          <div className="hero-greeting-sub">{greeting.subtitle}</div>
        </div>

        <div className="hero-eyebrow">The Wedding of</div>
        <h1 className="hero-name">{data.groom.name}</h1>
        <div className="hero-amp">&amp;</div>
        <h1 className="hero-name">{data.bride.name}</h1>
        <div className="hero-dateline">
          {data.weddingDateDisplay} · {data.location}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="scroll-cue">
        <div className="scroll-line" />
      </div>
    </section>
  );
}
