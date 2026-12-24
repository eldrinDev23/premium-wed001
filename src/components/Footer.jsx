/**
 * Footer — Refined bottom bar with couple names, quick links, and blessings
 * Zero Gemini or AI branding.
 */
export default function Footer({ data }) {
  const { groom, bride, weddingDateDisplay, location, footer } = data;

  return (
    <footer className="site-footer">
      <div className="footer-divider">
        <div className="footer-divider-line l" />
        <span className="footer-divider-glyph">✦ 🪔 ✦</span>
        <div className="footer-divider-line r" />
      </div>

      <div className="footer-names">
        {groom.name} &amp; {bride.name}
      </div>

      <div className="footer-date">
        {weddingDateDisplay} · {location}
      </div>

      <nav className="footer-nav">
        <a href="#hero">Home</a>
        <a href="#countdown">Countdown</a>
        <a href="#sec-couple">Couple</a>
        <a href="#sec-story">Story</a>
        <a href="#sec-events">Events</a>
        <a href="#sec-rsvp">RSVP</a>
        <a href="#sec-wishes">Wishes</a>
      </nav>

      <p className="footer-blessing">
        “{footer?.blessing || "May your days be filled with love, laughter, and togetherness."}”
      </p>

      <div
        style={{
          marginTop: "2rem",
          fontSize: "0.72rem",
          color: "rgba(251, 249, 245, 0.4)",
          letterSpacing: "0.08em",
        }}
      >
        Crafted with love for {groom.name} &amp; {bride.name} · Kerala Wedding Celebration
      </div>
    </footer>
  );
}
