import { useState, useEffect } from "react";

/**
 * Countdown — Live countdown timer to the wedding day
 * Strictly ONE-LINE mobile responsiveness across all devices.
 */
export default function Countdown({ data }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(data.weddingDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(data.weddingDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [data.weddingDate]);

  function calculateTimeLeft(targetDate) {
    const difference = new Date(targetDate) - new Date();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      completed: false,
    };
  }

  const items = [
    { label: "Days", shortLabel: "Days", value: timeLeft.days },
    { label: "Hours", shortLabel: "Hours", value: timeLeft.hours },
    { label: "Minutes", shortLabel: "Mins", value: timeLeft.minutes },
    { label: "Seconds", shortLabel: "Secs", value: timeLeft.seconds },
  ];

  return (
    <section className="countdown-section" id="countdown">
      <div className="countdown-eyebrow reveal">
        Counting down every moment until our sacred union
      </div>

      <div className="countdown-grid-single-line reveal reveal-d1" role="timer" aria-label="Countdown">
        {items.map((item) => (
          <div key={item.label} className="cd-card">
            <span className="cd-num">
              {String(item.value).padStart(2, "0")}
            </span>
            <span className="cd-label">
              <span className="cd-label-full">{item.label}</span>
              <span className="cd-label-short">{item.shortLabel}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="countdown-sub reveal reveal-d2">
        {timeLeft.completed
          ? "Today is the day! Joyous celebrations are underway!"
          : `${data.weddingDay}, ${data.weddingDateDisplay} · ${data.location}`}
      </div>
    </section>
  );
}
