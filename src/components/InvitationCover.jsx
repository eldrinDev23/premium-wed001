import { useState } from "react";
import MandalaIcon from "./MandalaIcon.jsx";
import { triggerPartyPopper } from "../utils/confetti.js";

/**
 * InvitationCover — Full-screen elegant opening screen with smooth fade/scale transition
 * and celebratory party popper confetti cannon blast.
 */
export default function InvitationCover({ data, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);
  const greeting = data.greetings;

  const handleOpenClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <div
      className={`invitation-cover ${isOpening ? "opening" : ""}`}
      id="invitation-cover"
    >
      {/* Corner ornaments */}
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />

      <div className="cover-card">
        {/* Rotating Mandala */}
        <div className="cover-mandala">
          <MandalaIcon size={180} />
        </div>

        {/* Greeting */}
        <div className="cover-symbol">{greeting.symbol}</div>
        <div className="cover-greeting-text">{greeting.text}</div>
        <div className="cover-greeting-sub">{greeting.subtitle}</div>

        {/* Couple Names */}
        <div className="cover-eyebrow">The Wedding of</div>
        <div className="cover-names">{data.groom.name}</div>
        <div className="cover-amp">&amp;</div>
        <div className="cover-names">{data.bride.name}</div>
        <div className="cover-date">
          {data.weddingDateDisplay} · {data.location}
        </div>

        {/* Open button */}
        <button
          className="btn cover-open-btn"
          onClick={handleOpenClick}
          id="open-invitation-btn"
          disabled={isOpening}
          aria-label="Open Invitation"
        >
          {isOpening ? "Opening..." : "Open Invitation ✦"}
        </button>
      </div>
    </div>
  );
}

function CornerOrnament({ position }) {
  return (
    <div className={`cover-ornament ${position}`}>
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 0 Q30 5 55 55"
          stroke="var(--color-gold)"
          strokeWidth="0.8"
          fill="none"
        />
        <path
          d="M0 10 Q25 12 50 50"
          stroke="var(--color-gold)"
          strokeWidth="0.5"
          fill="none"
        />
        <circle cx="5" cy="5" r="2" fill="var(--color-gold)" />
      </svg>
    </div>
  );
}
