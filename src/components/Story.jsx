import { useState } from "react";
import SectionHeader from "./SectionHeader.jsx";

/**
 * Story — Visual timeline of the couple's relationship journey with responsive accordion/dropdown
 */
export default function Story({ data }) {
  const { story } = data;
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section id="sec-story" className="story-section">
      <div className="section-wrap">
        <SectionHeader title={story.title} subtitle={story.subtitle} />

        {/* Elegant Story Dropdown Container */}
        <div className="story-accordion-card reveal">
          <button
            type="button"
            className={`story-accordion-header ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            id="story-dropdown-btn"
          >
            <div className="accordion-title-wrap">
              <span className="accordion-glyph">✦</span>
              <span className="accordion-title">Our Sacred Journey</span>
              <span className="accordion-count">2 Milestones</span>
            </div>
            <div className="accordion-action">
              <span className="accordion-hint">
                {isOpen ? "Click to collapse" : "Click to view"}
              </span>
              <div className={`accordion-chevron ${isOpen ? "rotated" : ""}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </button>

          <div className={`story-accordion-body ${isOpen ? "expanded" : "collapsed"}`}>
            <div className="timeline">
              {story.milestones.map((item, index) => (
                <div
                  key={item.year + item.title}
                  className={`tl-item reveal reveal-d${(index % 4) + 1}`}
                >
                  <div className="tl-dot" />
                  <div className="tl-year">{item.year}</div>
                  <div className="tl-card">
                    <h4 className="tl-title">
                      <span className="tl-icon">{item.icon}</span>
                      {item.title}
                    </h4>
                    <p className="tl-body">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
