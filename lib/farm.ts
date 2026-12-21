export type Species = "sheep" | "cattle" | "goats" | "camels";
export type Evidence = "sensor" | "manual" | "inference";
export type AlertKind =
  | "separation"
  | "low-activity"
  | "health"
  | "estrus"
  | "calving"
  | "water"
  | "heat"
  | "battery"
  | "offline";

export type Animal = {
  id: string;
  nameAr: string;
  nameEn: string;
  species: Species;
  sex: "female" | "male";
  breedAr: string;
  breedEn: string;
  ageMonths: number;
  weightKg: number;
  dam: string;
  sire: string;
  device: "rfid" | "activity" | "gps" | "collar";
  battery: number;
  online: boolean;
  x: number;
  y: number;
  activity: number;
  rumination: number;
  tempC: number;
  waterIndex: number;
  pregnant: boolean;
  daysToBirth: number | null;
  milkLiters: number | null;
  vaccines: { nameAr: string; nameEn: string; date: string; next: string }[];
  notesAr: string;
  notesEn: string;
};

export type Alert = {
  id: string;
  animalId: string;
  kind: AlertKind;
  confidence: number;
  evidence: Evidence[];
  reasonAr: string;
  reasonEn: string;
  createdAt: string;
  acknowledged: boolean;
};

export const SPECIES_META = {
  sheep: { ar: "ضأن", en: "Sheep" },
  cattle: { ar: "أبقار", en: "Cattle" },
  goats: { ar: "ماعز", en: "Goats" },
  camels: { ar: "إبل", en: "Camels" },
} as const;

export const BASE_ANIMALS: Animal[] = [
  {
    id: "SH-014",
    nameAr: "نورة",
    nameEn: "Noura",
    species: "sheep",
    sex: "female",
    breedAr: "عواسي",
    breedEn: "Awassi",
    ageMonths: 28,
    weightKg: 52,
    dam: "SH-003",
    sire: "SH-001",
    device: "gps",
    battery: 71,
    online: true,
    x: 78,
    y: 22,
    activity: 18,
    rumination: 410,
    tempC: 39.1,
    waterIndex: 0.82,
    pregnant: true,
    daysToBirth: 18,
    milkLiters: null,
    vaccines: [
      { nameAr: "جدري الأغنام", nameEn: "Sheep pox", date: "2026-03-12", next: "2027-03-12" },
      { nameAr: "تسمم معوي", nameEn: "Clostridial", date: "2026-09-02", next: "2027-03-02" },
    ],
    notesAr: "نعجة قائدة في المرعى الشمالي.",
    notesEn: "Lead ewe on the north pasture.",
  },
  {
    id: "SH-021",
    nameAr: "سعدة",
    nameEn: "Saada",
    species: "sheep",
    sex: "female",
    breedAr: "عواسي",
    breedEn: "Awassi",
    ageMonths: 36,
    weightKg: 58,
    dam: "SH-008",
    sire: "SH-001",
    device: "activity",
    battery: 88,
    online: true,
    x: 42,
    y: 48,
    activity: 64,
    rumination: 460,
    tempC: 38.8,
    waterIndex: 0.9,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "جدري الأغنام", nameEn: "Sheep pox", date: "2026-03-12", next: "2027-03-12" },
    ],
    notesAr: "سجل تكاثر يدوي مكتمل.",
    notesEn: "Manual breeding record is complete.",
  },
  {
    id: "SH-033",
    nameAr: "هجمة",
    nameEn: "Hajma",
    species: "sheep",
    sex: "female",
    breedAr: "عواسي",
    breedEn: "Awassi",
    ageMonths: 22,
    weightKg: 46,
    dam: "SH-021",
    sire: "SH-009",
    device: "rfid",
    battery: 100,
    online: true,
    x: 46,
    y: 54,
    activity: 70,
    rumination: 430,
    tempC: 38.7,
    waterIndex: 0.86,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "تسمم معوي", nameEn: "Clostridial", date: "2026-09-02", next: "2027-03-02" },
    ],
    notesAr: "تعريف فقط. لا تتبع مستمر.",
    notesEn: "Identification only. No continuous tracking.",
  },
  {
    id: "SH-040",
    nameAr: "فحل المفرق",
    nameEn: "Mafraq ram",
    species: "sheep",
    sex: "male",
    breedAr: "عواسي",
    breedEn: "Awassi",
    ageMonths: 40,
    weightKg: 78,
    dam: "—",
    sire: "—",
    device: "gps",
    battery: 18,
    online: true,
    x: 38,
    y: 40,
    activity: 55,
    rumination: 390,
    tempC: 38.9,
    waterIndex: 0.74,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "جدري الأغنام", nameEn: "Sheep pox", date: "2026-03-12", next: "2027-03-12" },
    ],
    notesAr: "كبش القطيع. بطارية الجهاز منخفضة في المحاكاة.",
    notesEn: "Flock ram. Device battery is low in the simulation.",
  },
  {
    id: "GT-007",
    nameAr: "بيضاء",
    nameEn: "Bayda",
    species: "goats",
    sex: "female",
    breedAr: "بلدي جبلي",
    breedEn: "Local mountain",
    ageMonths: 30,
    weightKg: 38,
    dam: "GT-002",
    sire: "GT-001",
    device: "activity",
    battery: 63,
    online: false,
    x: 61,
    y: 62,
    activity: 22,
    rumination: 280,
    tempC: 39.4,
    waterIndex: 0.41,
    pregnant: true,
    daysToBirth: 6,
    milkLiters: null,
    vaccines: [
      { nameAr: "طاعون المجترات الصغيرة", nameEn: "PPR", date: "2026-04-18", next: "2027-04-18" },
    ],
    notesAr: "ماعز حلوب صغير. الاتصال منقطع في سيناريو المحاكاة.",
    notesEn: "Small dairy goat. Link is dropped in the simulation scenario.",
  },
  {
    id: "GT-011",
    nameAr: "شقراء",
    nameEn: "Shaqra",
    species: "goats",
    sex: "female",
    breedAr: "شامي",
    breedEn: "Damascus",
    ageMonths: 24,
    weightKg: 44,
    dam: "GT-004",
    sire: "GT-001",
    device: "rfid",
    battery: 100,
    online: true,
    x: 55,
    y: 58,
    activity: 66,
    rumination: 360,
    tempC: 38.9,
    waterIndex: 0.8,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "طاعون المجترات الصغيرة", nameEn: "PPR", date: "2026-04-18", next: "2027-04-18" },
    ],
    notesAr: "تعريف إلكتروني فقط.",
    notesEn: "Electronic identification only.",
  },
  {
    id: "CW-002",
    nameAr: "حليمة",
    nameEn: "Halima",
    species: "cattle",
    sex: "female",
    breedAr: "هولشتاين محلي",
    breedEn: "Local Holstein",
    ageMonths: 48,
    weightKg: 540,
    dam: "CW-000",
    sire: "AI-14",
    device: "collar",
    battery: 82,
    online: true,
    x: 28,
    y: 70,
    activity: 31,
    rumination: 390,
    tempC: 39.6,
    waterIndex: 0.55,
    pregnant: false,
    daysToBirth: null,
    milkLiters: 18.4,
    vaccines: [
      { nameAr: "حمى قلاعية", nameEn: "FMD", date: "2026-02-01", next: "2026-08-01" },
      { nameAr: "بروسيلا", nameEn: "Brucella", date: "2025-11-20", next: "2026-11-20" },
    ],
    notesAr: "بقرة حلوب. انخفاض النشاط استنتاج احتمالي وليس تشخيصاً.",
    notesEn: "Dairy cow. Lower activity is a probabilistic signal, not a diagnosis.",
  },
  {
    id: "CW-006",
    nameAr: "زمردة",
    nameEn: "Zumurruda",
    species: "cattle",
    sex: "female",
    breedAr: "هولشتاين محلي",
    breedEn: "Local Holstein",
    ageMonths: 40,
    weightKg: 510,
    dam: "CW-001",
    sire: "AI-09",
    device: "collar",
    battery: 91,
    online: true,
    x: 33,
    y: 66,
    activity: 92,
    rumination: 250,
    tempC: 38.7,
    waterIndex: 0.77,
    pregnant: false,
    daysToBirth: null,
    milkLiters: 21.1,
    vaccines: [
      { nameAr: "حمى قلاعية", nameEn: "FMD", date: "2026-02-01", next: "2026-08-01" },
    ],
    notesAr: "ارتفاع النشاط مع انخفاض الاجترار يُعرض كمؤشر شبق محتمل.",
    notesEn: "Higher activity with lower rumination is shown as a possible heat signal.",
  },
  {
    id: "CW-009",
    nameAr: "ليلى",
    nameEn: "Layla",
    species: "cattle",
    sex: "female",
    breedAr: "هولشتاين محلي",
    breedEn: "Local Holstein",
    ageMonths: 54,
    weightKg: 560,
    dam: "CW-002",
    sire: "AI-03",
    device: "collar",
    battery: 76,
    online: true,
    x: 24,
    y: 74,
    activity: 24,
    rumination: 180,
    tempC: 38.6,
    waterIndex: 0.7,
    pregnant: true,
    daysToBirth: 1,
    milkLiters: 9.2,
    vaccines: [
      { nameAr: "حمى قلاعية", nameEn: "FMD", date: "2026-02-01", next: "2026-08-01" },
    ],
    notesAr: "حمل مؤكد بسجل بيطري يدوي. الجهاز يراقب اقتراب الولادة فقط.",
    notesEn: "Pregnancy is confirmed by a manual veterinary record. The device watches for calving signs only.",
  },
  {
    id: "CM-001",
    nameAr: "وضحاء",
    nameEn: "Wadha",
    species: "camels",
    sex: "female",
    breedAr: "مجاهيم محلية",
    breedEn: "Local Majaheem-type",
    ageMonths: 84,
    weightKg: 430,
    dam: "—",
    sire: "—",
    device: "gps",
    battery: 54,
    online: true,
    x: 72,
    y: 78,
    activity: 48,
    rumination: 320,
    tempC: 37.4,
    waterIndex: 0.62,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "جدري الإبل", nameEn: "Camel pox", date: "2026-01-15", next: "2027-01-15" },
    ],
    notesAr: "ناقة في المرعى المفتوح. الموقع من جهاز GPS محاكى.",
    notesEn: "Open-range camel. Location comes from a simulated GPS device.",
  },
  {
    id: "CM-004",
    nameAr: "صامل",
    nameEn: "Samil",
    species: "camels",
    sex: "male",
    breedAr: "مجاهيم محلية",
    breedEn: "Local Majaheem-type",
    ageMonths: 96,
    weightKg: 520,
    dam: "—",
    sire: "—",
    device: "rfid",
    battery: 100,
    online: true,
    x: 68,
    y: 82,
    activity: 40,
    rumination: 300,
    tempC: 37.2,
    waterIndex: 0.6,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [],
    notesAr: "فحل. التعريف فقط حتى تتوفر تجربة ميدانية للإبل.",
    notesEn: "Stud camel. Identification only until a camel field trial exists.",
  },
  {
    id: "SH-055",
    nameAr: "حمل الربيع",
    nameEn: "Spring lamb",
    species: "sheep",
    sex: "male",
    breedAr: "عواسي",
    breedEn: "Awassi",
    ageMonths: 3,
    weightKg: 18,
    dam: "SH-014",
    sire: "SH-040",
    device: "rfid",
    battery: 100,
    online: true,
    x: 44,
    y: 50,
    activity: 80,
    rumination: 120,
    tempC: 39.2,
    waterIndex: 0.7,
    pregnant: false,
    daysToBirth: null,
    milkLiters: null,
    vaccines: [
      { nameAr: "تسمم معوي", nameEn: "Clostridial", date: "2026-11-02", next: "2027-02-02" },
    ],
    notesAr: "مولود. الوزن مدخل يدوياً من ميزان الحظيرة.",
    notesEn: "Newborn. Weight was entered manually from the pen scale.",
  },
];

export const BASE_ALERTS: Alert[] = [
  {
    id: "A-1",
    animalId: "SH-014",
    kind: "separation",
    confidence: 0.78,
    evidence: ["sensor"],
    reasonAr: "الموقع خارج حدود المرعى لمدة 22 دقيقة، والقطيع ما زال قرب المشرب.",
    reasonEn: "Position has been outside the pasture fence for 22 minutes while the flock stays near the water point.",
    createdAt: "2026-12-21T06:40:00+03:00",
    acknowledged: false,
  },
  {
    id: "A-2",
    animalId: "CW-002",
    kind: "low-activity",
    confidence: 0.64,
    evidence: ["sensor", "inference"],
    reasonAr: "النشاط أقل من خط الأساس الشخصي بـ 46% ليومين، مع حرارة أذن مرتفعة قليلاً.",
    reasonEn: "Activity is 46% below this cow's own baseline for two days, with a slightly higher ear temperature.",
    createdAt: "2026-12-21T05:10:00+03:00",
    acknowledged: false,
  },
];

export const ACTIVITY_SERIES = [
  { day: "15", herd: 62, cow: 58, sheep: 66 },
  { day: "16", herd: 64, cow: 55, sheep: 68 },
  { day: "17", herd: 61, cow: 49, sheep: 64 },
  { day: "18", herd: 63, cow: 41, sheep: 67 },
  { day: "19", herd: 60, cow: 36, sheep: 62 },
  { day: "20", herd: 65, cow: 33, sheep: 70 },
  { day: "21", herd: 63, cow: 31, sheep: 18 },
];

export const WATER_SERIES = [
  { hour: "06", liters: 42 },
  { hour: "08", liters: 88 },
  { hour: "10", liters: 61 },
  { hour: "12", liters: 34 },
  { hour: "14", liters: 22 },
  { hour: "16", liters: 29 },
  { hour: "18", liters: 71 },
];
