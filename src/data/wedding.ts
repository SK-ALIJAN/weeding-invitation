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
  sacredHeader: "বিসমিল্লাহির রাহমানির রাহিম",
  quranicVerse: "আর আমি তোমাদেরকে জোড়ায় জোড়ায় সৃষ্টি করেছি — সূরা আন-নাবা (৭৮:৮)",
  blessingLine:
    "পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে — আমাদের উভয় পরিবারের দোয়া ও শুভাশীর্বাদ সহ",
  tagline:
    "উভয় পরিবারের পক্ষ থেকে সাদর আমন্ত্রণ ও দোয়া প্রার্থনা — শুভ বিবাহ অনুষ্ঠানে আপনাদের সানুগ্রহ উপস্থিতি একান্তভাবে কাম্য",
  weddingDateDisplay: "রবিবার, ২০শে ডিসেম্বর ২০২৬",
  banglaDateDisplay: "০৪ পৌষ ১৪৩৩ (নিকাহ) • ০৫ পৌষ ১৪৩৩ (বৌভাত)",
  weddingDateISO: "2026-12-20T12:00:00+05:30",
  city: "উত্তর ২৪ পরগনা, পশ্চিমবঙ্গ",
  venueName: "দক্ষিণসরাই (মণ্ডল পাড়া, বড় পুকুর ধার)",
  venueAddress:
    "গ্রাম: দক্ষিণসরাই (মণ্ডল পাড়া, বড় পুকুর ধার), ডাকঘর: গুমা, থানা: হাবড়া, জেলা: উত্তর ২৪ পরগনা, পিন - ৭৪৩৭০৪",
  directions: [
    "গুমা রেলওয়ে স্টেশন থেকে: টোটোযোগে (১২ মিনিট) দক্ষিণসরাই, মণ্ডল পাড়া (বড় পুকুর ধার)।",
    "বাদারহাট বাজার থেকে: টোটোযোগে (১২ মিনিট) দক্ষিণসরাই, মণ্ডল পাড়া (বড় পুকুর ধার)।",
  ],
  mapUrl: "https://maps.app.goo.gl/FDRafyn62bXF86y2A",
  coupleStory:
    "\"আর তাঁর নিদর্শনাবলীর মধ্যে রয়েছে যে, তিনি তোমাদের মধ্য থেকেই তোমাদের জন্য সঙ্গিনী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি লাভ করো এবং তিনি তোমাদের মধ্যে ভালোবাসা ও দয়া সৃষ্টি করেছেন।\" — সূরা আর-রূম (৩০:২১)",
  groom: {
    firstName: "মামুদ",
    fullName: "মামুদ করিম",
    careOf: "মফুজুল হোসেন মণ্ডল",
    village: "দক্ষিণসরাই",
    postOffice: "গুমা",
    policeStation: "হাবড়া",
    district: "উত্তর ২৪ পরগনা",
    pin: "৭৪৩৭০৪",
    monogram: "ম",
  },
  bride: {
    firstName: "তানজিলা",
    fullName: "তানজিলা খাতুন",
    careOf: "মফিজুর রহমান মণ্ডল",
    village: "বারুইহাটি",
    postOffice: "পৃথিবা",
    policeStation: "হাবড়া",
    district: "উত্তর ২৪ পরগনা",
    pin: "৭৪৩৭০৪",
    monogram: "ত",
  },
  events: [
    {
      id: "haldi",
      title: "গায়ে হলুদ",
      subtitle: "হলুদ সন্ধ্যা ও পারিবারিক দোয়া",
      date: "শনিবার, ১৯শে ডিসেম্বর ২০২৬",
      banglaDate: "০৩ পৌষ ১৪৩৩ (বঙ্গাব্দ)",
      time: "সকাল / দিনব্যাপী",
      venue: "উভয় পরিবারের নিজ নিজ বাসভবন",
    },
    {
      id: "marriage",
      title: "শুভ বিবাহ (নিকাহ)",
      subtitle: "পবিত্র নিকাহ অনুষ্ঠান ও শুভাশীর্বাদ",
      date: "রবিবার, ২০শে ডিসেম্বর ২০২৬",
      banglaDate: "০৪ পৌষ ১৪৩৩ (বঙ্গাব্দ)",
      time: "নিকাহ ও মাঙ্গলিক অনুষ্ঠান",
      venue: "বারুইহাটি (ডাকঘর: পৃথিবা) ও দক্ষিণসরাই",
    },
    {
      id: "boubhat",
      title: "প্রীতিভোজ / বৌভাত (ওয়ালিমা)",
      subtitle: "বরপক্ষের আয়োজনে প্রীতিভোজ ও অভ্যর্থনা",
      date: "সোমবার, ২১শে ডিসেম্বর ২০২৬",
      banglaDate: "০৫ পৌষ ১৪৩৩ (বঙ্গাব্দ)",
      time: "দুপুর ১২:৩০ ঘটিকা হইতে",
      venue: "দক্ষিণসরাই (মণ্ডল পাড়া, বড় পুকুর ধার), গুমা",
    },
  ],
  rsvpContacts: [
    { name: "মফুজুল হোসেন মণ্ডল", relation: "বরপক্ষ (যত্নে)", phone: "দক্ষিণসরাই, গুমা" },
    { name: "মফিজুর রহমান মণ্ডল", relation: "কনেপক্ষ (যত্নে)", phone: "বারুইহাটি, পৃথিবা" },
  ],
  helpPhone: "৭৭১৮৬২৬৭০৪",
  helpLabel: "সাহায্য ও যোগাযোগ",
  defaultInviteNote:
    "আমাদের শুভ বিবাহ ও প্রীতিভোজ / বৌভাত অনুষ্ঠানে আপনাদের সানুগ্রহ উপস্থিতি এবং আন্তরিক দোয়া আমাদের একান্ত কাম্য, ইনশাআল্লাহ।",
};
