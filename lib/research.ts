export type Source = { label: string; url: string; date: string };

export const SOURCES = {
  dos2025: {
    label: "دائرة الإحصاءات العامة، الكتاب الإحصائي السنوي 2025",
    url: "https://dosweb.dos.gov.jo/databank/yearbook/YearBook_2025.pdf",
    date: "2025",
  },
  dos2024: {
    label: "دائرة الإحصاءات العامة، بيان أعداد الضأن والماعز 2024",
    url: "https://dosweb.dos.gov.jo/DataBank/News/Agri/2025/livestock_2024.pdf",
    date: "2025-06-04",
  },
  jordanTimesEid: {
    label: "Jordan Times / وزارة الزراعة، أسعار الأضاحي المتوقعة",
    url: "https://jordantimes.com/news/local/772000-sheep-head-available-for-eid-al-adha-season-agriculture-ministry",
    date: "2026-05-14",
  },
  alghad: {
    label: "الغد، سوق الأضاحي",
    url: "https://alghad.com/Section-181/%D8%A7%D9%82%D8%AA%D8%B5%D8%A7%D8%AF/%D8%B3%D9%88%D9%82-%D8%A7%D9%84%D8%A3%D8%B6%D8%A7%D8%AD%D9%8A-%D8%A7%D8%B1%D8%AA%D9%81%D8%A7%D8%B9-%D8%A7%D9%84%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D9%88%D8%B6%D8%B9%D9%81-%D8%A8%D8%A7%D9%84%D8%B7%D9%84%D8%A8-2022801",
    date: "2025-06-02",
  },
  trackpro: {
    label: "TrackPro Global, LoRa GPS collar reference price",
    url: "https://www.lora8.net/en/blog/how-much-does-a-lora-gps-collar-for-cattle-and-sheep-cost",
    date: "2026-08-25",
  },
  herdwize: {
    label: "Herdwize, GPS vs RFID vs activity monitoring",
    url: "https://www.herdwize.com/blog/herd-tracking-technology-comparison",
    date: "2026-03-10",
  },
  embeint: {
    label: "Embeint Tauro / CERES pricing sheet",
    url: "https://www.embeint.com/documents/international-tauro-pricing-feb-2026.pdf",
    date: "2026-02",
  },
  sensehub: {
    label: "SenseHub Dairy NZ plans",
    url: "https://www.sensehub.co.nz/monitoring/plans-and-pricing/",
    date: "2024-09-17",
  },
  nofence: {
    label: "Nofence sheep and goat pricing",
    url: "https://www.nofence.com/product-page-sg/",
    date: "2026",
  },
  ceres: {
    label: "Terra Optics / Ceres Tag cost breakdown",
    url: "https://terraoptics.io/pricing.html",
    date: "2026",
  },
  rak: {
    label: "RAK WisGate public store prices",
    url: "https://store.rakwireless.com/collections/wisgate-lorawan-gateways",
    date: "2026-12",
  },
  cpcon: {
    label: "CPCON RFID ear tag cost ranges",
    url: "https://cpcongroup.com/insights/article/electronic-ear-tags-for-cattle/",
    date: "2026-03-09",
  },
  trc: {
    label: "HertzWeg summary of Jordan TRC SRD bands",
    url: "https://www.hertzweg.com/blog-jordan-srd-iot-trc-certification",
    date: "2026-07-17",
  },
  faoCamels: {
    label: "FAOSTAT camel stocks via StatsPanda, Jordan 2024",
    url: "https://statspanda.com/camel-population-by-country",
    date: "2024 vintage, reviewed 2026-09-17",
  },
  saraya: {
    label: "سرايا، سرقة 56 رأساً في أم قيس",
    url: "https://www.sarayanews.com/article/1007612",
    date: "2025-05-01",
  },
} as const satisfies Record<string, Source>;

export const MARKET = {
  sheep2025k: 3136.1,
  goats2025k: 912.1,
  cattle2025k: 90,
  camel2024k: 12.5,
  births2024: 2375535,
  slaughterBirths2024: 1226518,
  liveWeightJod: "5–5.5",
  localSacrificeJod: "220–300",
};

export const TECH_ROWS = [
  ["RFID / NFC", "تعريف عند نقطة القراءة", "0.3–1.5 م للسلبي", "بلا بطارية للسلبي", "كل الأنواع", "لا موقع مستمر"],
  ["GPS / GNSS", "موقع 2–5 م حسب السماء المفتوحة", "عالمي", "أعلى استهلاك", "أبقار وإبل ومرعى مفتوح", "ضعيف داخل الحظيرة المسقوفة"],
  ["LoRa / LoRaWAN", "نقل منخفض الطاقة", "كيلومترات في الأرض المفتوحة", "منخفض", "بوابة لكل مرعى", "يحتاج اعتماد TRC وتردد 868"],
  ["Bluetooth LE", "قراءة قريبة ونقل قصير", "عشرات الأمتار", "منخفض", "حظيرة ومشرب", "لا يغطي المرعى وحده"],
  ["NB-IoT / LTE-M", "شبكة خلوية ضيقة", "حسب تغطية المشغل", "متوسط", "حيوان مختار", "رسوم شريحة لكل جهاز"],
  ["خلوي عادي", "تتبع مباشر", "حسب البرج", "مرتفع", "إبل وسرقة", "غير اقتصادي لكل خروف"],
  ["تسارع وجيروسكوب", "نشاط وخمول وخطوة", "على الحيوان", "منخفض", "أبقار وضأن مختار", "لا يشخص مرضاً"],
  ["حرارة", "حرارة سطح أو أذن", "على الحيوان", "منخفض", "مؤشر مبكر", "ليست حرارة جسم مؤكدة"],
  ["اجترار", "زمن مضغ وراحة", "طوق أو أذن نشطة", "منخفض", "أبقار حلوب أولاً", "يحتاج معايرة لكل سلالة"],
  ["كاميرا", "عدّ وسلوك في الحظيرة", "نقطة ثابتة", "كهرباء ثابتة", "حظيرة كبيرة", "لا تغطي المرعى"],
  ["ميزان ذكي", "وزن عند المرور", "ممر", "كهرباء", "نمو وبيع", "قياس متقطع"],
  ["بوابة شمسية", "تجميع وإرسال", "تغطية المرعى", "شبكة أو شمسي", "كل الباقات فوق الاقتصادية", "صيانة موسمية"],
] as const;

export const MOUNT_ROWS = [
  ["طوق", "أبقار، إبل، كباش كبيرة", "مساحة لحساسات وبطارية", "يحتاج ضبط محيط العنق", "غير مناسب للحملان الصغيرة"],
  ["علامة أذن", "ضأن، ماعز، عجول", "تعريف رخيص أو أذن نشطة خفيفة", "خطر تمزق الأذن إن ثقلت", "وزن الجهاز يجب أن يبقى منخفضاً"],
  ["رباط ساق", "قياس خطوة في البحث", "قريب من الحركة", "توحل وفقدان أسهل", "ليس الخيار الأول للرفق"],
  ["مراقبة مركزية", "كل الأنواع", "بلا جهاز على كل رأس", "نقطة قراءة فقط", "لا تكتشف الابتعاد في المرعى"],
] as const;

export const BOM = [
  { item: "علامة RFID LF 134.2 kHz", documented: "$1.50–$4 للرأس", assumption: "2–3 د.أ سعر بيع اقتصادي بعد الشحن", source: "cpcon" },
  { item: "قارئ محمول", documented: "$500–$1,500", assumption: "70–140 د.أ لجهاز اقتصادي مستعمل أو مبسط", source: "cpcon" },
  { item: "طوق LoRa GPS", documented: "$53–$68 مرجع مصنع", assumption: "35–55 د.أ تكلفة هدف بعد تصميم محلي، غير مؤكدة", source: "trackpro" },
  { item: "طوق نشاط متقدم", documented: "SenseHub اشتراك لا شراء منفصل منشور هنا", assumption: "60–120 د.أ هدف تجاري", source: "sensehub" },
  { item: "Ceres Gen6", documented: "$39.99 للجهاز + $4.99/شهر قمر", assumption: "أغلى من هدف المزارع الصغير", source: "ceres" },
  { item: "Nofence غنم/ماعز", documented: "$229–$249 للسنة الأولى ثم $55–$60/سنة", assumption: "سياج افتراضي وليس نموذج راعي الأول", source: "nofence" },
  { item: "بوابة RAK داخلية", documented: "$99–$247", assumption: "150–250 د.أ بعد جمارك وتركيب", source: "rak" },
  { item: "بوابة RAK خارجية", documented: "$337–$525", assumption: "250–450 د.أ مركبة مع لوح شمسي", source: "rak" },
  { item: "Heltec ESP32 LoRa", documented: "حوالي $20–$45 للوحة تطوير", assumption: "نموذج أولي فقط، ليس منتج مزرعة", source: "trackpro" },
] as const;

export const COMPETITORS = [
  {
    name: "SenseHub / Allflex",
    animals: "أبقار حلوب ولحم",
    tech: "طوق أو أذن + قارئ حظيرة",
    price: "نيوزيلندا: 3.83–4.73 د.أ نيوزيلندي/بقرة/شهر لقطعان 500–999، بلا ضريبة",
    model: "اشتراك شهري، العتاد مشمول في بعض الخطط",
    strength: "شبق وصحة واجترار ناضجة",
    weakness: "سعر وبنية مزرعة حلوب كبيرة، ضعيف للضأن الأردني الصغير",
    small: "ضعيف",
  },
  {
    name: "CowManager",
    animals: "أبقار",
    tech: "علامة أذن: أكل، اجترار، حرارة أذن، خصوبة",
    price: "عروض منشورة غير موحدة؛ تقديرات سوقية 65–95 دولاراً/بقرة على 5 سنوات شاملة العتاد والبرمجيات",
    model: "وحدات اشتراك",
    strength: "صحة وخصوبة على الأذن",
    weakness: "موجه للأبقار لا للأغنام الجبلية",
    small: "ضعيف",
  },
  {
    name: "Ceres Tag",
    animals: "أبقار أساساً",
    tech: "أذن قمرية شمسية",
    price: "Gen6 حوالي 39.99 دولاراً + 4.99 دولاراً/شهر في عرض Terra Optics؛ ورقة Embeint فبراير 2026: 379 دولاراً/10 مع اشتراك منفصل",
    model: "جهاز + اشتراك قمر",
    strength: "بلا بوابة في المرعى النائي",
    weakness: "الاشتراك الشهري مرتفع إذا وُضع على كل خروف",
    small: "متوسط للحيوانات العالية القيمة فقط",
  },
  {
    name: "Nofence",
    animals: "أبقار، ضأن، ماعز",
    tech: "طوق سياج افتراضي خلوي",
    price: "غنم/ماعز: 229–249 دولاراً للسنة الأولى، ثم 55–60 دولاراً/سنة",
    model: "شراء طوق + اشتراك",
    strength: "يغني عن بعض السياج الفعلي",
    weakness: "يحتاج تغطية وكل رأس بطوق؛ الحد الأدنى للقطيع منشور",
    small: "مكلف للقطيع الأردني الصغير",
  },
  {
    name: "Halter",
    animals: "أبقار حلوب",
    tech: "طوق شمسي وسياج افتراضي",
    price: "مدخل منشور 9.90 دولاراً/بقرة/شهر، والبنية تُسعّر لكل موقع",
    model: "اشتراك موقع",
    strength: "إدارة مرعى مؤتمتة",
    weakness: "منتج أبقار نيوزيلندي مرتفع الكلفة",
    small: "غير مناسب",
  },
  {
    name: "mOOvement / Smart Paddock",
    animals: "أبقار ومرعى",
    tech: "أذن LoRa + بوابة",
    price: "مقارنات 2026 تضع تكلفة السنة الأولى قرب 143 دولاراً للرأس عند توزيع البوابة على عينة صغيرة",
    model: "عتاد + بوابة",
    strength: "تكلفة اتصال أقل من القمر",
    weakness: "تسقط التغطية إذا تعطلت البوابة",
    small: "ممكن إذا لم يُركّب على كل رأس",
  },
] as const;

export const COMPANY_SCENARIOS = {
  conservative: { farmsY1: 8, farmsY2: 22, farmsY3: 40, arpu: 22, churn: 0.18, cac: 180 },
  base: { farmsY1: 15, farmsY2: 45, farmsY3: 90, arpu: 28, churn: 0.12, cac: 140 },
  optimistic: { farmsY1: 28, farmsY2: 80, farmsY3: 160, arpu: 36, churn: 0.08, cac: 110 },
} as const;

export const STARTUP_COSTS = [
  ["بحث ميداني مع مربيين وأطباء بيطريين", 2500, "افتراض هندسي"],
  ["نموذج أولي: 20 جهازاً + بوابتان + أدوات", 4500, "افتراض فوق أسعار الألواح المنشورة"],
  ["برمجيات المنصة والهاتف لمدة 12 شهراً", 18000, "افتراض فريق صغير"],
  ["استضافة واتصال تجريبي", 1200, "افتراض سحابة مجانية ثم مدفوعة"],
  ["تجربة 15 رأساً لمدة 90 يوماً", 2200, "أعلاف وتنقل وبطاريات، بلا أجور بحث دولية"],
  ["اعتماد تردد وتغليف أولي", 1800, "افتراض، لا عرض TRC موثق هنا"],
  ["تسويق تجريبي محلي", 2000, "افتراض جمعيات وزيارات"],
  ["احتياطي أعطال 20%", 6440, "على البنود أعلاه"],
] as const;
