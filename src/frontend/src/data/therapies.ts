export type Therapy = {
  id: string;
  name: string;
  price: string;
  description?: string;
  href: string;
};

export type Therapist = {
  id: string;
  anchorId: string;
  fullName: string;
  nameImageUrl: string;
  photoUrl: string;
  photoAlt: string;
  role: string;
  presentation: string[];
  therapies: Therapy[];
  accent: "sage" | "coral";
};

export const LOGO_URL =
  "https://larrosoir.eco/wp-content/uploads/2026/03/Capture-decran-2026-03-14-a-19.31.12.png";

export const therapists: Therapist[] = [
  {
    id: "christa",
    anchorId: "christa",
    fullName: "Christa Weber",
    nameImageUrl:
      "https://larrosoir.eco/wp-content/uploads/2026/03/Capture-decran-2026-03-14-a-19.31.25.png",
    photoUrl:
      "https://larrosoir.eco/wp-content/uploads/2026/03/Capture-decran-2026-03-03-a-10.14.00.png",
    photoAlt: "Portrait de Christa Weber, thérapeute à L'Arrosoir",
    role: "Thérapeutes du corps et de l'énergie",
    presentation: [
      "Christa Weber vous accueille à L'Arrosoir avec une approche douce et attentive, où chaque séance est pensée comme un temps pour soi, à l'écoute de votre corps et de vos besoins du moment.",
      "Son accompagnement s'appuie sur des pratiques manuelles traditionnelles — réflexologie plantaire, massage, Reiki — ainsi que sur l'hirudothérapie, pour soulager les tensions, favoriser la mobilité et retrouver une sensation durable de détente et de bien-être.",
      "Chaque soin est personnalisé et se déroule dans un cadre chaleureux et confidentiel, à Noiraigue.",
    ],
    therapies: [
      {
        id: "massage-sportif-relaxant",
        name: "Massage Sportif / Relaxant",
        price: "CHF 110.–",
        description:
          "Séance individuelle de 1h15. Une pratique manuelle traditionnelle qui travaille les tensions musculaires et articulaires pour retrouver mobilité et confort.",
        href: "#",
      },
      {
        id: "reflexologie",
        name: "Réflexologie plantaire",
        price: "CHF 110.–",
        description:
          "Un soin des pieds qui vise à relâcher les tensions et à rétablir l'équilibre du corps par la stimulation de zones réflexes.",
        href: "#",
      },
      {
        id: "reiki",
        name: "Reiki",
        price: "CHF 110.–",
        description:
          "Un accompagnement énergétique doux, par l'imposition des mains, pour apaiser le corps et l'esprit.",
        href: "#",
      },
      {
        id: "hirudotherapie",
        name: "Hirudothérapie",
        price: "CHF 110.– + CHF 15.– par sangsue",
        description:
          "L'usage thérapeutique des sangsues pour favoriser la circulation et soulager les congestions locales.",
        href: "#",
      },
    ],
    accent: "sage",
  },
  {
    id: "arthur",
    anchorId: "arthur",
    fullName: "Arthur Avedis",
    nameImageUrl:
      "https://larrosoir.eco/wp-content/uploads/2026/03/Capture-decran-2026-03-14-a-19.31.34.png",
    photoUrl:
      "https://larrosoir.eco/wp-content/uploads/2026/03/Capture-decran-2026-03-03-a-10.15.29.png",
    photoAlt: "Portrait d'Arthur Avedis, praticien à L'Arrosoir",
    role: "Praticien en libération émotionnelle et respiratoire",
    presentation: [
      "Arthur Avedis propose un accompagnement centré sur la libération des blocages émotionnels et le souffle, comme voie vers un mieux-être durable.",
      "Au croisement de l'Emotion Code et de pratiques respiratoires, ses séances vous aident à identifier et relâcher ce qui entrave, pour retrouver de la légèreté, de la clarté et un ancrage plus stable au quotidien.",
      "Les séances se déroulent dans un cadre bienveillant et respectueux, à Noiraigue.",
    ],
    therapies: [
      {
        id: "emotion-code",
        name: "Emotion Code",
        price: "CHF 60.–",
        description:
          "Une méthode douce pour identifier et libérer les émotions prisonnières qui pèsent sur le corps et l'esprit.",
        href: "#",
      },
      {
        id: "respiration",
        name: "Respiration",
        price: "CHF 100.–",
        description:
          "Un travail conscient du souffle pour apaiser le système nerveux et retrouver calme et énergie.",
        href: "#",
      },
      {
        id: "seance-mixte",
        name: "Séance mixte",
        price: "CHF 130.–",
        description:
          "Une séance combinant Emotion Code et travail respiratoire pour un accompagnement complet.",
        href: "#",
      },
    ],
    accent: "coral",
  },
];

export const navItems = [
  { label: "Christa", href: "#christa" },
  { label: "Arthur", href: "#arthur" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  email: "bonjour@larrosoir.eco",
  phone: "+41 32 501 81 33",
  phoneDisplay: "+41 32 501 81 33",
  addressLine: "Rue du Temple 23",
  addressCity: "2103 Noiraigue",
};
