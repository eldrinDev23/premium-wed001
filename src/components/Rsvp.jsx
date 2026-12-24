import { useState } from "react";

/**
 * Rsvp — Elegant RSVP form with attendance options, validation, and WhatsApp confirmation
 */
export default function Rsvp({ data }) {
  const { rsvp, groom, bride } = data;

  const [formData, setFormData] = useState({
    name: "",
    attendance: "yes",
    guests: "2",
    note: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const saved = JSON.parse(localStorage.getItem("kerala_wedding_rsvps") || "[]");
      const existing = Array.isArray(saved) ? saved : [];
      existing.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem("kerala_wedding_rsvps", JSON.stringify(existing));
    } catch {
      // Local storage fallback
    }

    setSubmitted(true);
  };

  const sendWhatsApp = () => {
    const greeting = "Namaskaram";
    const attendText =
      formData.attendance === "yes"
        ? `Joyfully Attending (${formData.guests} guest${Number(formData.guests) > 1 ? "s" : ""})`
        : formData.attendance === "maybe"
        ? "Might Attend"
        : "Regretfully Declining";

    const msg = `${greeting}! Wedding RSVP for ${groom.name} & ${bride.name}:
Name: ${formData.name}
Status: ${attendText}
${formData.note ? `Message: ${formData.note}` : ""}`;

    const url = `https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="sec-rsvp" className="rsvp-section">
      <div className="section-wrap">
        <div className="rsvp-card reveal">
          <div className="rsvp-header">
            <h2 className="rsvp-title">{rsvp.title}</h2>
            <p className="rsvp-subtitle">{rsvp.subtitle}</p>
            <p className="rsvp-note">{rsvp.note}</p>
          </div>

          {submitted ? (
            <div className="rsvp-success-wrap">
              <div className="rsvp-success-icon">🪔</div>
              <h3 className="rsvp-success-heading">RSVP Received</h3>
              <p className="rsvp-success-msg">{rsvp.thankYouMessage}</p>

              {rsvp.whatsappEnabled && (
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={sendWhatsApp}
                >
                  Confirm on WhatsApp
                </button>
              )}

              <button
                type="button"
                className="btn-link"
                style={{ marginTop: "1rem", display: "inline-block" }}
                onClick={() => setSubmitted(false)}
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="rsvp-form">
              <div className="field-group">
                <label className="field-label" htmlFor="rsvp-name">
                  Full Name <span style={{ color: "var(--color-maroon)" }}>*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  className={`form-input ${errors.name ? "error" : ""}`}
                  placeholder="e.g. Rahul Nair"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({});
                  }}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label className="field-label">Attendance</label>
                <div className="radio-group">
                  {rsvp.attendOptions.map((opt) => (
                    <label
                      key={opt.value}
                      className={`radio-label ${
                        formData.attendance === opt.value ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value={opt.value}
                        checked={formData.attendance === opt.value}
                        onChange={() => setFormData({ ...formData, attendance: opt.value })}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.attendance !== "no" && (
                <div className="field-group">
                  <label className="field-label" htmlFor="rsvp-guests">
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    className="form-input"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  >
                    {rsvp.guestOptions.map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="field-group">
                <label className="field-label" htmlFor="rsvp-note">
                  Message / Dietary Needs (optional)
                </label>
                <textarea
                  id="rsvp-note"
                  rows="3"
                  className="form-input"
                  placeholder="Warm wishes, vegetarian preferences, etc."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                />
              </div>

              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <button type="submit" className="btn btn-primary" id="submit-rsvp-btn">
                  Submit RSVP ✦
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
