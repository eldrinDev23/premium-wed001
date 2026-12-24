import { useState, useEffect } from "react";
import SectionHeader from "./SectionHeader.jsx";

const DEFAULT_WISHES = [
  {
    id: "w_1",
    name: "കൃഷ്ണൻ നായർ & ലക്ഷ്മി ദേവി",
    relationBadge: "വരന്റെ മാതാപിതാക്കൾ",
    message: "ഗുരുവായൂരപ്പന്റെ തിരുമുമ്പിൽ ഒന്നാകുന്ന ഞങ്ങളുടെ പ്രിയപ്പെട്ട അർജ്ജുനും മീരയ്ക്കും ആയുരാരോഗ്യ സൗഖ്യങ്ങളും സന്തുഷ്ടമായ ദാമ്പത്യജീവിതവും സർവ്വ ഐശ്വര്യങ്ങളും നേരുന്നു! 🪔",
    time: "Earlier today",
  },
  {
    id: "w_2",
    name: "രാധാകൃഷ്ണൻ & സുമതി",
    relationBadge: "വധുവിന്റെ മാതാപിതാക്കൾ",
    message: "ദീർഘ സുമംഗലീ ഭവഃ! രണ്ട് കുടുംബങ്ങൾ ഒന്നാകുന്ന ഈ പുണ്യവേളയിൽ മക്കൾക്ക് സകല നന്മകളും ആയുസ്സും ആരോഗ്യവും സ്നേഹവും നിറഞ്ഞൊരു കുടുംബജീവിതം ആശംസിക്കുന്നു.",
    time: "Yesterday",
  },
  {
    id: "w_3",
    name: "സുഹൃത്തുക്കളും കുടുംബാംഗങ്ങളും",
    relationBadge: "Friends & Family",
    message: "ജീവിതകാലം മുഴുവൻ ചിരിയും സന്തോഷവും നിറഞ്ഞ സ്നേഹയാത്രയായിരിക്കട്ടെ നിങ്ങളുടെ ദാമ്പത്യം. ഹൃദയം നിറഞ്ഞ വിവാഹ മംഗളാശംസകൾ! 🌸",
    time: "2 days ago",
  },
];

/**
 * Wishes — Elegant Blessings Guestbook with Malayalam Touch & Highlights
 */
export default function Wishes({ data }) {
  const { wishes } = data;

  const [wishList, setWishList] = useState([]);
  const [authorName, setAuthorName] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kerala_wedding_wishes_malayalam");
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        setWishList(parsed);
      } else {
        setWishList(DEFAULT_WISHES);
      }
    } catch {
      setWishList(DEFAULT_WISHES);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) {
      setError("ദയവായി നിങ്ങളുടെ പേരും മംഗളാശംസകളും രേഖപ്പെടുത്തുക. (Please share your name and blessing)");
      return;
    }

    setError("");
    const newWish = {
      id: "w_" + Date.now(),
      name: authorName.trim(),
      relationBadge: "അനുഗ്രഹാശിസ്സുകൾ",
      message: message.trim(),
      time: "Just now",
    };

    const updated = [newWish, ...wishList];
    setWishList(updated);
    try {
      localStorage.setItem("kerala_wedding_wishes_malayalam", JSON.stringify(updated));
    } catch {
      // ignore
    }

    setAuthorName("");
    setMessage("");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <section id="sec-wishes" className="wishes-section">
      <div className="section-wrap">
        <SectionHeader
          title={wishes.title || "മംഗളാശംസകൾ"}
          subtitle="ഹൃദയം നിറഞ്ഞ വിവാഹ മംഗളാശംസകൾ · Share your heartfelt blessings & prayers for the couple 🪔"
        />

        {/* Wish Form with Malayalam Highlights */}
        <div className="wish-form-box reveal">
          {/* Highlight Badge */}
          <div className="wishes-highlight-badge">
            <span className="badge-sparkle">✨</span>
            <span>നവദമ്പതികൾക്ക് ആശംസകൾ നേരൂ</span>
            <span className="badge-sparkle">✨</span>
          </div>

          <div className="wish-form-title malayalam-heading">
            ഹൃദയം നിറഞ്ഞ മംഗളാശംസകൾ രേഖപ്പെടുത്തുക
          </div>
          <p className="wish-form-desc malayalam-sub">
            നിങ്ങളുടെ സ്നേഹവും പ്രാർത്ഥനകളും അർജ്ജുനും മീരയ്ക്കും വലിയൊരു അനുഗ്രഹമാണ്.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="wish-author">
                <span>നിങ്ങളുടെ പേര്</span>
                <span className="field-sublabel">(Your Name)</span>
                <span style={{ color: "var(--color-maroon)" }}>*</span>
              </label>
              <input
                id="wish-author"
                type="text"
                className="form-input malayalam-input"
                placeholder="ഉദാഹരണത്തിന്: രാഹുൽ &amp; ദിവ്യ (e.g. Rahul &amp; Divya)"
                value={authorName}
                onChange={(e) => {
                  setAuthorName(e.target.value);
                  if (error) setError("");
                }}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="wish-msg">
                <span>നിങ്ങളുടെ ആശംസ / പ്രാർത്ഥന</span>
                <span className="field-sublabel">(Your Blessing / Message)</span>
                <span style={{ color: "var(--color-maroon)" }}>*</span>
              </label>
              <textarea
                id="wish-msg"
                rows="3"
                className="form-input malayalam-input"
                placeholder="ആയുരാരോഗ്യ സൗഖ്യങ്ങളും സന്തുഷ്ടമായ ദാമ്പത്യ ജീവിതവും നേരുന്നു... (Write your warm blessings...)"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError("");
                }}
              />
            </div>

            {error && <div className="error-text" style={{ marginBottom: "1rem" }}>{error}</div>}

            <div className="wish-actions">
              <button type="submit" className="wish-submit-btn malayalam-btn" id="send-wish-btn">
                <span>മംഗളാശംസകൾ അയക്കുക</span>
                <span className="btn-lamp">🪔</span>
              </button>
              <span className={`wish-success ${showSuccess ? "visible" : ""}`}>
                {wishes.successMessage}
              </span>
            </div>
          </form>
        </div>

        {/* Wishes Wall Grid */}
        <div className="wish-wall" aria-live="polite">
          {wishList.map((item, index) => (
            <div
              key={item.id}
              className={`wish-card malayalam-wish-card reveal reveal-d${(index % 3) + 1}`}
            >
              <div className="wish-card-top">
                <div className="wish-card-name malayalam-author">✨ {item.name}</div>
                {item.relationBadge && (
                  <span className="wish-relation-pill">{item.relationBadge}</span>
                )}
              </div>
              <p className="wish-card-msg malayalam-body">“{item.message}”</p>
              <div className="wish-card-time">{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
