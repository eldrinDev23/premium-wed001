import SectionHeader from "./SectionHeader.jsx";

/**
 * Events — Wedding ceremonies and events schedule with highlighted Malayalam touch
 */
export default function Events({ data }) {
  const { events } = data;

  return (
    <section id="sec-events" className="events-section">
      <div className="section-wrap">
        <SectionHeader
          title="മംഗല്യ ചടങ്ങുകൾ"
          subtitle="Celebrations & Ceremonies · ഗുരുവായൂരപ്പന്റെ അനുഗ്രഹത്തോടെ നടക്കുന്ന ശുഭമുഹൂർത്തത്തിലേക്ക് ഏവർക്കും സ്വാഗതം."
        />

        <div className="events-grid">
          {events.map((event, index) => {
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              event.mapQuery || `${event.venue}, ${event.address}`
            )}`;

            return (
              <div
                key={event.id}
                className={`event-card highlight-card reveal reveal-d${(index % 3) + 1}`}
              >
                <div
                  className="event-bar"
                  style={{ background: event.accentColor || "var(--color-gold)" }}
                />

                <div className="event-body">
                  {/* Highlight Badge */}
                  {event.badge && (
                    <div className="event-highlight-tag">
                      <span className="tag-sparkle">✦</span>
                      <span>{event.badge}</span>
                      <span className="tag-sparkle">✦</span>
                    </div>
                  )}

                  <div className="event-header">
                    <div>
                      {/* Malayalam Name Highlighted */}
                      <h3 className="event-name malayalam-title">{event.name}</h3>
                      {event.englishName && (
                        <div className="event-subname">{event.englishName}</div>
                      )}
                    </div>
                    <div className="event-icon-badge" aria-hidden="true">
                      {event.icon}
                    </div>
                  </div>

                  <div className="event-meta">
                    <div className="event-date">
                      <span className="meta-icon">📅</span>
                      <span className="meta-malayalam">{event.dateMalayalam || event.date}</span>
                    </div>
                    <div className="event-time highlight-time">
                      <span className="meta-icon">⏰</span>
                      <span className="meta-malayalam font-bold">{event.timeMalayalam || event.time}</span>
                    </div>
                  </div>

                  <div className="event-venue-box">
                    <div className="event-venue malayalam-text">
                      <span className="meta-icon">📍</span>
                      <span>{event.venueMalayalam || event.venue}</span>
                    </div>
                    <div className="event-loc">{event.addressMalayalam || event.address}</div>
                  </div>

                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-link"
                    title="Get directions on Google Maps"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <span>ഗൂഗിൾ മാപ്പിൽ കാണുക · View on Maps &rarr;</span>
                  </a>

                  <p className="event-desc malayalam-desc">{event.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
