/**
 * SectionHeader — Reusable elegant section title with divider
 */
export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-header reveal">
      <h2 className="section-title">{title}</h2>
      <div className="section-divider">
        <div className="section-divider-line l" />
        <span className="section-divider-glyph">✦</span>
        <div className="section-divider-line r" />
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
