export interface PersonDetails {
  firstName: string;
  fullName: string;
  careOf: string;
  village: string;
  postOffice: string;
  policeStation: string;
  district: string;
  pin: string;
  monogram: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  banglaDate: string;
  time: string;
  venue: string;
}

export interface WeddingDetails {
  arabicBismillah: string;
  sacredHeader: string;
  quranicVerse: string;
  blessingLine: string;
  tagline: string;
  weddingDateDisplay: string;
  banglaDateDisplay: string;
  weddingDateISO: string;
  city: string;
  venueName: string;
  venueAddress: string;
  directions: string[];
  mapUrl: string;
  coupleStory: string;
  groom: PersonDetails;
  bride: PersonDetails;
  events: WeddingEvent[];
  rsvpContacts: { name: string; relation: string; phone: string }[];
  helpPhone: string;
  helpLabel: string;
  defaultInviteNote: string;
}

export const DEFAULT_WEDDING_DETAILS: WeddingDetails = {
  arabicBismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  sacredHeader: "Bismillah-ir-Rahman-ir-Rahim",
  quranicVerse: "And We Created You In Pairs — Surah An-Naba (78:8)",
  blessingLine:
    "In the Name of Allah, the Most Gracious, the Most Merciful — With the duas and blessings of our families",
  tagline:
    "Together with their families, request the honour of your gracious presence & duas on the auspicious occasion of the marriage of",
  weddingDateDisplay: "Sunday, 20th December 2026",
  banglaDateDisplay: "04 Poush 1433 (Nikah) • 05 Poush 1433 (Boubhat)",
  weddingDateISO: "2026-12-20T12:00:00+05:30",
  city: "North 24 Parganas, West Bengal",
  venueName: "Dakshinsarai (Mondol Para, Boro Pukur Dhar)",
  venueAddress:
    "Vill. Dakshinsarai (Mondol Para, Boro Pukur Dhar), P.O. Guma, P.S. Habra, Dist. North 24 Parganas, Pin - 743704",
  directions: [
    "From Guma Railway Station: Take a Toto (12 mins) to Dakshinsarai, Mondol Para (Boro Pukur Dhar).",
    "From Badarhat Bazar: Take a Toto (12 mins) to Dakshinsarai, Mondol Para (Boro Pukur Dhar).",
  ],
  mapUrl: "https://maps.app.goo.gl/FDRafyn62bXF86y2A",
  coupleStory:
    "\"And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.\" — Surah Ar-Rum (30:21)",
  groom: {
    firstName: "Mamud",
    fullName: "Mamud Karim",
    careOf: "Mofujul Hossain Mondol",
    village: "Dakshinsarai",
    postOffice: "Guma",
    policeStation: "Habra",
    district: "North 24 Parganas",
    pin: "743704",
    monogram: "M",
  },
  bride: {
    firstName: "Tanjila",
    fullName: "Tanjila Khatun",
    careOf: "Mofijur Rahaman Mondal",
    village: "Baruihati",
    postOffice: "Prithiba",
    policeStation: "Habra",
    district: "North 24 Parganas",
    pin: "743704",
    monogram: "T",
  },
  events: [
    {
      id: "haldi",
      title: "Haldi Ceremony",
      subtitle: "Gaye Holud & Family Blessings",
      date: "Saturday, 19th December 2026",
      banglaDate: "03 Poush 1433 (Bangla)",
      time: "Morning / Daytime",
      venue: "Respective Family Residences",
    },
    {
      id: "marriage",
      title: "Marriage Day (Nikah)",
      subtitle: "Sacred Nikah Ceremony & Celebration",
      date: "Sunday, 20th December 2026",
      banglaDate: "04 Poush 1433 (Bangla)",
      time: "Nikah & Ceremonies",
      venue: "Baruihati (P.O. Prithiba) & Dakshinsarai",
    },
    {
      id: "boubhat",
      title: "Protibhoj / Boubhat (Walima)",
      subtitle: "Reception & Feast Hosted by Groom's Family",
      date: "Monday, 21st December 2026",
      banglaDate: "05 Poush 1433 (Bangla)",
      time: "12:30 PM onwards",
      venue: "Dakshinsarai (Mondol Para, Boro Pukur Dhar), Guma",
    },
  ],
  rsvpContacts: [
    { name: "Mofujul Hossain Mondol", relation: "Groom's Family (C/o)", phone: "Dakshinsarai, Guma" },
    { name: "Mofijur Rahaman Mondal", relation: "Bride's Family (C/o)", phone: "Baruihati, Prithiba" },
  ],
  helpPhone: "7718626704",
  helpLabel: "Help & Contact",
  defaultInviteNote:
    "Your gracious presence and heartfelt duas at our Marriage & Protibhoj / Boubhat will be our greatest blessing, Insha'Allah.",
};
