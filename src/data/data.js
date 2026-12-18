// ============================================================================
// DONNÉES PRODUITS & FINITIONS
// ============================================================================
export const FINISHES = {
  titanium: {
    id: "titanium",
    name: "Titane naturel",
    hex: "#A6A29A",
    shade: "#87837B",
    light: "#C7C3BC",
  },
  midnight: {
    id: "midnight",
    name: "Noir sidéral",
    hex: "#2C2C2E",
    shade: "#161618",
    light: "#48484A",
  },
  silver: {
    id: "silver",
    name: "Argent",
    hex: "#E3E4E6",
    shade: "#C0C2C5",
    light: "#F5F6F8",
  },
  sand: {
    id: "sand",
    name: "Sable doux",
    hex: "#D6CFC4",
    shade: "#B5AEA3",
    light: "#EAE5DD",
  },
};

export const PRODUCTS = [
  {
    id: "aura-studio-max",
    name: "Aura Studio Max",
    category: "Audio",
    badge: "Nouveau",
    basePrice: 549,
    description:
      "Casque circum-auriculaire sans fil en aluminium usiné avec réduction de bruit adaptative H3.",
    svgType: "headphones",
    finishes: ["titanium", "midnight", "silver", "sand"],
    editions: [
      {
        id: "standard",
        label: "Édition Standard",
        sub: "USB-C & Bluetooth 5.4",
        priceAdd: 0,
      },
      {
        id: "pro",
        label: "Édition Studio Pro",
        sub: "DAC lossless intégré + étui rigide",
        priceAdd: 80,
      },
    ],
  },
  {
    id: "aura-pods-pro",
    name: "Aura Pods Pro",
    category: "Audio",
    badge: "Populaire",
    basePrice: 279,
    description:
      "Écouteurs intra-auriculaires ultra-légers avec son spatial dynamique et boîtier de charge sans fil.",
    svgType: "earbuds",
    finishes: ["silver", "midnight", "titanium"],
    editions: [
      {
        id: "standard",
        label: "Standard",
        sub: "Boîtier MagCharge",
        priceAdd: 0,
      },
      {
        id: "anc",
        label: "Édition Silence+",
        sub: "Embouts mémoire de forme inclus",
        priceAdd: 40,
      },
    ],
  },
  {
    id: "aura-key",
    name: "Aura Key",
    category: "Bureau",
    badge: "Nouveau",
    basePrice: 219,
    description:
      "Clavier mécanique minimaliste à profil bas. Châssis monobloc en aluminium anodisé et frappe feutrée.",
    svgType: "keyboard",
    finishes: ["silver", "midnight", "titanium"],
    editions: [
      {
        id: "tkl",
        label: "Format 75% (Compact)",
        sub: "Idéal pour un bureau épuré",
        priceAdd: 0,
      },
      {
        id: "full",
        label: "Format Complet",
        sub: "Avec pavé numérique dédié",
        priceAdd: 30,
      },
    ],
  },
  {
    id: "aura-home",
    name: "Aura Home",
    category: "Audio",
    badge: "",
    basePrice: 149,
    description:
      "Enceinte de bureau compacte à rayonnement 360° pour une scène sonore équilibrée dans toute la pièce.",
    svgType: "speaker",
    finishes: ["midnight", "silver", "titanium", "sand"],
    editions: [
      {
        id: "single",
        label: "Enceinte unique",
        sub: "Son stéréo adaptatif",
        priceAdd: 0,
      },
      {
        id: "pair",
        label: "Duo Stéréo",
        sub: "2 enceintes appairées",
        priceAdd: 129,
      },
    ],
  },
  {
    id: "aura-dock-mag",
    name: "Aura Dock Mag",
    category: "Accessoires",
    badge: "",
    basePrice: 129,
    description:
      "Station de charge magnétique 3-en-1 en acier brossé. Alimente casque, écouteurs et téléphone sans câble visible.",
    svgType: "dock",
    finishes: ["titanium", "midnight", "silver"],
    editions: [
      {
        id: "std",
        label: "Charge 15W",
        sub: "Câble tressé 1.5m inclus",
        priceAdd: 0,
      },
      {
        id: "max",
        label: "Charge 25W Pro",
        sub: "Adaptateur secteur 65W inclus",
        priceAdd: 45,
      },
    ],
  },
  {
    id: "aura-stand",
    name: "Aura Stand",
    category: "Bureau",
    badge: "",
    basePrice: 89,
    description:
      "Support de casque sculptural en aluminium taillé dans la masse avec coussinet de repos en silicone doux.",
    svgType: "stand",
    finishes: ["silver", "titanium", "midnight"],
    editions: [
      {
        id: "classic",
        label: "Support Simple",
        sub: "Base lestée antidérapante",
        priceAdd: 0,
      },
      {
        id: "hub",
        label: "Avec Hub USB-C",
        sub: "2 ports USB-C intégrés à la base",
        priceAdd: 40,
      },
    ],
  },
];

export const WARRANTIES = [
  {
    id: "none",
    label: "Aucune protection supplémentaire",
    sub: "Garantie légale 2 ans incluse",
    priceAdd: 0,
  },
  {
    id: "auracare",
    label: "AuraCare+ (2 ans)",
    sub: "Dommages accidentels & remplacement express",
    priceAdd: 49,
  },
];

export const CATEGORIES = ["Tout", "Audio", "Bureau", "Accessoires"];

export const formatPrice = (val) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(val);
