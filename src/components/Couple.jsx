import SectionHeader from "./SectionHeader.jsx";
import OrnamentalSeparator from "./OrnamentalSeparator.jsx";

/**
 * Couple — Introductions of the bride, groom, and their families
 */
export default function Couple({ data }) {
  const { groom, bride, couplePhoto } = data;

  return (
    <section id="sec-couple" className="couple-section">
      <div className="section-wrap">
        <SectionHeader
          title="The Couple &amp; Families"
          subtitle="Two souls, two families, united with love and blessings under Kerala skies."
        />

        {/* Combined Couple Portrait Card */}
        {couplePhoto && (
          <div className="couple-card reveal">
            <div className="couple-img-wrap">
              <img
                src={couplePhoto}
                alt={`${groom.name} & ${bride.name}`}
                loading="lazy"
              />
            </div>
            <div className="couple-details">
              <h3 className="couple-title">
                {groom.name} &amp; {bride.name}
              </h3>
              <p className="couple-subtitle">Together with our beloved families</p>
            </div>
          </div>
        )}

        <OrnamentalSeparator />

        {/* Individual Profile Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            maxWidth: "850px",
            margin: "0 auto",
          }}
        >
          {/* Groom Card */}
          <div className="profile-card reveal reveal-d1">
            <div className="profile-tag">The Groom</div>
            <h3 className="profile-name">{groom.name}</h3>
            <p className="profile-bio">{groom.bio}</p>
            <div className="profile-relation">{groom.parentLabel}</div>
            <div className="profile-parents">{groom.parents}</div>
            <div className="profile-origin">
              {groom.family} · {groom.location}
            </div>
          </div>

          {/* Bride Card */}
          <div className="profile-card reveal reveal-d2">
            <div className="profile-tag">The Bride</div>
            <h3 className="profile-name">{bride.name}</h3>
            <p className="profile-bio">{bride.bio}</p>
            <div className="profile-relation">{bride.parentLabel}</div>
            <div className="profile-parents">{bride.parents}</div>
            <div className="profile-origin">
              {bride.family} · {bride.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
