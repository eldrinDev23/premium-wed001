import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "Countdown", href: "#countdown" },
  { label: "Couple", href: "#sec-couple" },
  { label: "Story", href: "#sec-story" },
  { label: "Events", href: "#sec-events" },
  { label: "RSVP", href: "#sec-rsvp" },
  { label: "Wishes", href: "#sec-wishes" },
];

export default function Header({ data }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const monogram = `${data.groom.name.charAt(0)} & ${data.bride.name.charAt(0)}`;

  return (
    <>
      <header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        id="site-header"
      >
        <div className="header-inner">
          <a className="header-monogram" href="#hero">
            {monogram}
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                className="nav-link"
                href={item.href}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`nav-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}
