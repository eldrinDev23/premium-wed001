/**
 * Wedding Data Configuration — Authentic Kerala Hindu Wedding
 * ─────────────────────────────────────────────────
 * Rich Malayalam touch with traditional highlights for Muhurtham & Wishes.
 */

const weddingData = {
  // ── Theme ──────────────────────────────────────
  theme: "hindu",

  // ── Couple ─────────────────────────────────────
  groom: {
    name: "Arjun",
    malayalamName: "അർജ്ജുൻ",
    fullName: "Arjun Krishnan Nair",
    parentLabel: "Son of (മകൻ)",
    parents: "Krishnan Nair & Lakshmi Devi (കൃഷ്ണൻ നായർ & ലക്ഷ്മി ദേവി)",
    family: "Thekke Veedu (തെക്കേ വീട്)",
    location: "Thrissur, Kerala",
    bio: "A passionate architect who believes in building dreams — both in design and in life.",
    malayalamRole: "വരൻ (Groom)",
  },
  bride: {
    name: "Meera",
    malayalamName: "മീര",
    fullName: "Meera Radhakrishnan",
    parentLabel: "Daughter of (മകൾ)",
    parents: "Radhakrishnan & Sumathi (രാധാകൃഷ്ണൻ & സുമതി)",
    family: "Padinjare Veedu (പടിഞ്ഞാറേ വീട്)",
    location: "Palakkad, Kerala",
    bio: "A creative spirit whose warmth and quiet confidence light up every room.",
    malayalamRole: "വധു (Bride)",
  },

  // ── Wedding Date ───────────────────────────────
  weddingDate: "2026-12-18T09:30:00+05:30",
  weddingDateDisplay: "18 December 2026",
  weddingDateMalayalam: "2026 ഡിസംബർ 18 · വെള്ളിയാഴ്ച",
  weddingDay: "Friday",
  rsvpDeadlineDisplay: "1 December 2026",

  // ── Location ───────────────────────────────────
  location: "Thrissur, Kerala (തൃശ്ശൂർ)",

  // ── Greeting (Traditional Malayalam & Sanskrit) ─
  greetings: {
    symbol: "ॐ",
    text: "ഓം ശ്രീ ഗണേശായ നമഃ",
    englishText: "Shree Ganeshaaya Namaha",
    subtitle: "സർവ്വമംഗള മാംഗല്യേ ശിവേ സർവ്വാർത്ഥ സാധികേ 🪔",
    blessingNote: "ഗുരുവായൂരപ്പന്റെ തിരുസന്നിധിയിൽ വെച്ച് നടക്കുന്ന മംഗല്യ മഹോത്സവം",
  },

  // ── Our Story (Concise, Dropdown format) ────────
  story: {
    title: "Our Story",
    malayalamTitle: "ഞങ്ങളുടെ സ്നേഹയാത്ര",
    subtitle: "A journey of two souls and two families, brought together with divine blessings.",
    milestones: [
      {
        year: "2025",
        title: "Our Paths Crossed",
        malayalamTitle: "കണ്ടുമുട്ടിയ നിമിഷം",
        description: "A chance meeting in Kerala became a deep friendship built on shared laughter, long conversations, and dreams for the future.",
        icon: "✦",
      },
      {
        year: "2026",
        title: "The Next Chapter",
        malayalamTitle: "പുതിയ ജീവിതത്തിലേക്ക്",
        description: "With our families' loving blessings, we begin our life together. We look forward to celebrating this auspicious day with you.",
        icon: "🪔",
      },
    ],
  },

  // ── Events (Highlighted Muhurtham & Sadhya in Malayalam)
  events: [
    {
      id: "ceremony",
      name: "ശുഭ മുഹൂർത്തം",
      englishName: "Muhurtham (Wedding Ceremony)",
      badge: "★ പ്രധാന മുഹൂർത്തം ★",
      highlightTitle: "മംഗല്യ മുഹൂർത്തം",
      icon: "🪔",
      date: "Friday, 18 December 2026",
      dateMalayalam: "2026 ഡിസംബർ 18, വെള്ളിയാഴ്ച",
      time: "9:30 AM",
      timeMalayalam: "രാവിലെ 9:30 ന് (ശുഭ മുഹൂർത്തം)",
      venue: "Guruvayur Sree Krishna Temple Auditorium",
      venueMalayalam: "ഗുരുവായൂർ ശ്രീകൃഷ്ണ ക്ഷേത്ര ഓഡിറ്റോറിയം",
      address: "Guruvayur, Thrissur, Kerala",
      addressMalayalam: "ഗുരുവായൂർ, തൃശ്ശൂർ",
      mapQuery: "Guruvayur Sree Krishna Temple Auditorium, Kerala",
      description: "ഗുരുവായൂരപ്പന്റെ അനുഗ്രഹത്തോടെ, ബന്ധുമിത്രാദികളുടെ സാന്നിധ്യത്തിൽ നടക്കുന്ന അർജ്ജുന്റെയും മീരയുടെയും താലികെട്ട് മഹോത്സവം.",
      englishDesc: "The sacred union of Arjun and Meera, solemnized in the divine presence of Lord Guruvayurappan.",
      accentColor: "var(--color-gold)",
    },
    {
      id: "reception",
      name: "സദ്യയും സൽക്കാരവും",
      englishName: "Sadhya & Grand Reception",
      badge: "★ കേരളീയ വിരുന്ന് ★",
      highlightTitle: "വിഭവസമൃദ്ധമായ സദ്യ",
      icon: "🎉",
      date: "Friday, 18 December 2026",
      dateMalayalam: "2026 ഡിസംബർ 18, വെള്ളിയാഴ്ച",
      time: "12:30 PM – 4:00 PM",
      timeMalayalam: "ഉച്ചയ്ക്ക് 12:30 PM മുതൽ 4:00 PM വരെ",
      venue: "Grand Palace Convention Centre",
      venueMalayalam: "ഗ്രാൻഡ് പാലസ് കൺവെൻഷൻ സെന്റർ",
      address: "MG Road, Thrissur, Kerala",
      addressMalayalam: "എം.ജി റോഡ്, തൃശ്ശൂർ",
      mapQuery: "Grand Palace Convention Centre, Thrissur",
      description: "പരമ്പരാഗത കേരളീയ വിഭവസമൃദ്ധമായ സദ്യയും, നവദമ്പതികൾക്കൊപ്പമുള്ള സ്നേഹസംഗമവും സൽക്കാരവും.",
      englishDesc: "Join us for a traditional Kerala Sadhya feast, heartfelt toasts, and an afternoon of celebration.",
      accentColor: "var(--color-maroon)",
    },
  ],

  couplePhoto: "/images/couple-portrait.jpg",

  // ── RSVP ───────────────────────────────────────
  rsvp: {
    title: "Join Our Celebration",
    malayalamTitle: "ഞങ്ങളുടെ സന്തോഷത്തിൽ പങ്കുചേരുക",
    subtitle: "നിങ്ങളുടെ സാന്നിധ്യമാണ് ഞങ്ങളുടെ ഏറ്റവും വലിയ അനുഗ്രഹം",
    note: "Your love and presence on our special day is all we ask for. Please RSVP to help us prepare a warm Kerala welcome for you.",
    whatsappNumber: "919876543210",
    whatsappEnabled: true,
    attendOptions: [
      { label: "സന്തോഷത്തോടെ പങ്കെടുക്കും (Accept)", value: "yes" },
      { label: "പങ്കെടുക്കാൻ കഴിയില്ല (Decline)", value: "no" },
      { label: "തീരുമാനിച്ചിട്ടില്ല (Maybe)", value: "maybe" },
    ],
    guestOptions: [1, 2, 3, 4, 5],
    thankYouMessage: "നന്ദി! നിങ്ങളുടെ സാന്നിധ്യത്താൽ ഞങ്ങൾ അനുഗ്രഹീതരാണ്. (Nanni! We are blessed by your presence).",
  },

  // ── Wishes (Highlighted Malayalam Touch) ───────
  wishes: {
    title: "മംഗളാശംസകൾ",
    englishTitle: "Blessings & Wishes",
    highlightBadge: "ഹൃദയം നിറഞ്ഞ മംഗളാശംസകൾ",
    subtitle: "നവദമ്പതികൾക്ക് നിങ്ങളുടെ സ്നേഹവും ഹൃദയം നിറഞ്ഞ പ്രാർത്ഥനകളും അനുഗ്രഹങ്ങളും പങ്കുവെക്കുക 🪔",
    englishSubtitle: "Share your heartfelt prayers, ashirvaadam, and warm wishes for Arjun & Meera.",
    successMessage: "✓ നിങ്ങളുടെ മംഗളാശംസകൾ സ്നേഹത്തോടെ സ്വീകരിച്ചു — നന്ദി!",
    defaultWishes: [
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
    ],
  },

  // ── Footer ─────────────────────────────────────
  footer: {
    blessing: "ആയുരാരോഗ്യ സൗഖ്യങ്ങളും സന്തുഷ്ടമായ ദാമ്പത്യ ജീവിതവും നേരുന്നു · Hand in hand, heart to heart, starting on our journey to forever.",
  },

  // ── Social / OG Meta ───────────────────────────
  meta: {
    title: "Arjun & Meera — 18 December 2026 · Thrissur, Kerala",
    description: "You are cordially invited to the wedding of Arjun and Meera on 18 December 2026 in Thrissur, Kerala.",
  },
};

export default weddingData;
