/**
 * ─────────────────────────────────────────────────────────────
 *  SAARI WEDDING DETAILS YAHAN HAIN — sirf is file ko edit karo.
 *  (All invitation text lives here; components only read it.)
 * ─────────────────────────────────────────────────────────────
 */

export type WeddingEvent = {
  id: string;
  name: string;
  /** ISO local date-time in IST, e.g. "2026-12-16T18:00" */
  start: string;
  /** Text shown instead of a plain time, e.g. "6:00 PM onwards" */
  timeLabel?: string;
  venue?: string;
  mapsLink?: string;
  note?: string;
  icon: string;
  main?: boolean;
};

const maps = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const wedding = {
  groom: {
    short: "Adil",
    full: "Dr. Adil Khan",
    parent: "S/o Mr. Alam Ali Khan",
    place: "Village Doongri Kalan, Jaipur",
  },
  bride: {
    short: "Azrah",
    full: "Azrah Khan",
    parent: "D/o Mr. Azaz Khan",
    place: "Village Gagwana, Ajmer",
  },

  /** Main date shown in hero + countdown target (Nikah) */
  dateLabel: "Wednesday, 16 December 2026",
  dateShort: "16 · December · 2026",
  countdownTo: "2026-12-16T18:00:00+05:30",
  heroPlace: "Jaipur · Ajmer",

  urduNames: { groom: "عادل", joiner: "ہمراہ", bride: "ازراہ" },

  bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  verse: {
    text: "And among His signs is that He created for you from yourselves mates that you may find tranquility in them, and He has placed between you affection and mercy.",
    ref: "Surah Ar-Rum (30:21)",
  },
  opening: "In the Name of Allah, the Most Beneficent and the Most Merciful",
  memory: {
    line: "In the loving memory of our beloved grandparents",
    names: "Late Mr. Mehar Khan & Late Mrs. Khani Khatun",
  },
  inviteLine: "We are delighted to invite you to the Nikah Ceremony of",

  events: [
    {
      id: "haldi",
      name: "Haldi / Mehandi",
      start: "2026-12-15T19:00",
      note: "An evening of turmeric, henna, songs and laughter with the family.",
      icon: "/assets/evt-ico-haldi.webp",
    },
    {
      id: "barat",
      name: "Departure of Barat",
      start: "2026-12-16T13:00",
      venue: "From our residence to Hotel Ramada, Gagwana, Ajmer Road, Ajmer",
      mapsLink: maps("Hotel Ramada Gagwana Ajmer Road Ajmer"),
      note: "Join the Barat as it sets off for Ajmer with music and joy.",
      icon: "/assets/shr-mot-floral-bush-cluster.webp",
    },
    {
      id: "nikah",
      name: "Nikah",
      start: "2026-12-16T18:00",
      venue: "Hotel Ramada, Gagwana, Ajmer Road, Ajmer",
      mapsLink: maps("Hotel Ramada Gagwana Ajmer Road Ajmer"),
      note: "Two hearts, one promise — Insha Allah, for a lifetime.",
      icon: "/assets/evt-ico-nikah-couple.webp",
      main: true,
    },
    {
      id: "bhat",
      name: "Bhat",
      start: "2026-12-18T10:00",
      note: "A warm family ritual of blessings and gifts.",
      icon: "/assets/evt-ico-custom-jharokha.webp",
    },
    {
      id: "walima",
      name: "Dawat-e-Walima",
      start: "2026-12-18T18:00",
      timeLabel: "6:00 PM onwards (Dinner)",
      venue: "Ranbanka Marriage Garden, Sirsi Road, Near Sanskar School, Jaipur",
      mapsLink: "https://www.google.com/maps/place/Ranbanka+Marriage+Garden/@26.9220277,75.7352994,17z",
      note: "Join us for the Walima dinner and celebrate the newlyweds.",
      icon: "/assets/shr-mot-chhatri-ornate.webp",
      main: true,
    },
  ] as WeddingEvent[],

  venue: {
    eyebrow: "Dawat-e-Walima · Friday, 18 December 2026",
    title: "Ranbanka Marriage Garden",
    lines: ["Sirsi Road,", "Near Sanskar School, Jaipur"],
    mapsLink: "https://www.google.com/maps/place/Ranbanka+Marriage+Garden/@26.9220277,75.7352994,17z",
    /** Map picture shown on the page (tap opens Google Maps). Set to "" to use the live embed below instead. */
    mapImage: "/assets/venue-map.webp",
    embed:
      "https://maps.google.com/maps?q=26.9220277,75.7352994&z=16&output=embed",
  },

  baratJourney: {
    title: "Barat Journey · Wednesday, 16 December",
    text: "The Barat departs at 1:00 PM from our residence to Hotel Ramada, Gagwana, Ajmer Road, Ajmer. Nikah at 6:00 PM, Insha Allah.",
  },

  host: {
    heading: "A Cordial Invitation From",
    name: "Mr. Alam Ali Khan Pathan",
    title: "Retd. Senior Nursing Officer, S.M.S. Hospital",
    address: "D-131, Sanjay Nagar, Jhotwara, Jaipur – 302012",
    phones: ["9414339776", "8003359057", "9828440660"],
  },

  specialRequest: [
    "Mr. Chhitar Khan (Fufaji)",
    "Mr. Rohail Ahmed Khan (Administrative Officer)",
    "Er. Ashfaq Khan",
  ],
  sweetRequest: ["Ruhaan", "Zufeen", "Azlaan", "Halima"],
  rsvpNames: [
    "Haji Ali Hasan Khan (Retd. Raj. Police)",
    "Haji Chhitar Khan (Retd. Raj. Police)",
    "Haji Nazar Mohd. Khan (Retd. Raj. Police)",
    "Haji Alaf Khan (Retd. Teacher)",
    "Mr. Asgar Khan (A.O.)",
    "Mr. Jameel Ahmed Khan (A.A.O.)",
  ],
  compliments: "All Parwar-zai Family, Relatives & Friends",

  rsvp: {
    /** WhatsApp number with country code, no "+" — confirm with the family */
    whatsapp: "919414339776",
    message:
      "Assalamu Alaikum! Insha Allah, I'll be there to celebrate the Nikah of Adil & Azrah. 🌙",
  },

  /** Optional background music: put a file at public/music.m4a and set "/music.m4a" */
  music: "/music.m4a",
  /** Seconds to skip at the start of the track (it opens with ~2.5s of silence) */
  musicStart: 2.5,
};

export type Wedding = typeof wedding;
