export interface WeddingEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  dressCode: string;
  venue: string;
  venueUrl: string;
  note: string;
}

export const WEDDING = {
  groom: {
    firstName: "Brijesh",
    lastName: "Patel",
    fullName: "Brijesh Patel",
    initials: "BP",
    role: "The Groom",
    parents: "S/o Muniben Patel and Ashvin bhai Patel",
    city: "New York",
    phone: "",
    bio: "With warmth in his heart and gratitude for every blessing, Brijesh looks forward to beginning this lifelong journey alongside Meshva.",
    portraitUrl: "/images/couple/brijesh-portrait.jpg",
  },
  bride: {
    firstName: "Meshva",
    lastName: "Dalal",
    fullName: "Meshva Dalal",
    initials: "MD",
    role: "The Bride",
    parents: "D/o Bhavnaben Dalal and Hirenkumar Dalal",
    city: "Chicago",
    phone: "",
    bio: "Graceful and radiant, Meshva brings quiet joy, timeless tradition, and love into every moment shared with family and friends.",
    portraitUrl: "/images/couple/meshva-portrait.jpg",
  },
  shlokaHeading: "॥ श्री गणेशाय नमः ॥",
  shlokaLine: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  date: {
    dayOfWeek: "THURSDAY",
    dayNumber: 30,
    monthName: "DECEMBER",
    monthIndex: 11, // 0-indexed: December
    year: 2027,
    fullDisplay: "30 December 2027",
    fullOrdinal: "30th December 2027",
    shortNumeric: "30 · 12 · 2027",
  },
  venue: {
    name: "Wedding Venue — Gujarat, India",
    address: "Gujarat, India (Exact Venue To Be Announced)",
    phone: "",
    directionsUrl: "https://maps.google.com/?q=Gujarat,+India",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=70.5000%2C21.2000%2C74.2000%2C23.8000&layer=mapnik",
    note: "Exact venue address in Gujarat, muhurat timings, and hospitality details will be shared with confirmed guests soon.",
  },
  events: [
    {
      id: "haldi",
      title: "Haldi Ceremony",
      dateLabel: "DEC 2027",
      timeLabel: "Morning · Time TBA",
      dressCode: "Sunshine Yellow & Florals",
      venue: "Venue to be announced",
      venueUrl: "#how-to-reach",
      note: "A sunlit morning of turmeric, marigolds, music, and laughter.",
    },
    {
      id: "sangeet",
      title: "Sangeet Evening",
      dateLabel: "DEC 2027",
      timeLabel: "Evening · Time TBA",
      dressCode: "Regal Festive & Pastels",
      venue: "Venue to be announced",
      venueUrl: "#how-to-reach",
      note: "An intimate night of dance, melodies, and family celebrations.",
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      dateLabel: "THURSDAY, 30 DEC 2027",
      timeLabel: "Muhurat Time TBA",
      dressCode: "Royal Traditional Attire",
      venue: "Venue to be announced",
      venueUrl: "#how-to-reach",
      note: "The sacred vows uniting Brijesh and Meshva in eternal companionship.",
    },
    {
      id: "reception",
      title: "Grand Reception",
      dateLabel: "THURSDAY, 30 DEC 2027",
      timeLabel: "Evening · Time TBA",
      dressCode: "Formal & Heritage Elegance",
      venue: "Venue to be announced",
      venueUrl: "#how-to-reach",
      note: "Dinner, toasts, and blessings to celebrate the newlyweds.",
    },
  ] satisfies WeddingEvent[],
  envelopeNote:
    "Together with our families, we warmly invite you to celebrate the beginning of our forever. Your blessings and presence will make our day truly unforgettable.",
  polaroidPhotoUrl: "/images/couple/forehead-kiss.jpg",
  gallery: [
    {
      src: "/images/couple/haveli-doorway.jpg",
      caption: "Where heritage meets our forever",
      aspect: "portrait" as const,
      tilt: -2.2,
    },
    {
      src: "/images/couple/seated-ivory-gold.jpg",
      caption: "Quiet moments in gold & ivory",
      aspect: "portrait" as const,
      tilt: 1.6,
    },
    {
      src: "/images/couple/lakeside-walk.jpg",
      caption: "Hand in hand by the water",
      aspect: "landscape" as const,
      tilt: -1.1,
    },
    {
      src: "/images/couple/crimson-brass-doors.jpg",
      caption: "Festive smiles & timeless warmth",
      aspect: "portrait" as const,
      tilt: 2.0,
    },
    {
      src: "/images/couple/horse-walk.jpg",
      caption: "A royal afternoon beneath the trees",
      aspect: "portrait" as const,
      tilt: -1.8,
    },
    {
      src: "/images/couple/horse-kiss.jpg",
      caption: "Stolen moments",
      aspect: "portrait" as const,
      tilt: 1.4,
    },
    {
      src: "/images/couple/city-nights.jpg",
      caption: "City lights & endless laughter",
      aspect: "portrait" as const,
      tilt: -1.5,
    },
    {
      src: "/images/couple/mountain-selfie.jpg",
      caption: "Adventures above the clouds",
      aspect: "landscape" as const,
      tilt: 1.2,
    },
  ],
};
