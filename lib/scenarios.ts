import type { Alert, Animal } from "./farm";

export type ScenarioId =
  | "separation"
  | "low-activity"
  | "health"
  | "estrus"
  | "calving"
  | "water"
  | "heat"
  | "battery"
  | "offline";

export type Scenario = {
  id: ScenarioId;
  animalId: string;
  titleAr: string;
  titleEn: string;
  patch: Partial<Animal>;
  alert: Omit<Alert, "id" | "createdAt" | "acknowledged">;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "separation",
    animalId: "SH-014",
    titleAr: "خروف ابتعد عن القطيع",
    titleEn: "A sheep left the flock",
    patch: { x: 88, y: 12, activity: 12 },
    alert: {
      animalId: "SH-014",
      kind: "separation",
      confidence: 0.82,
      evidence: ["sensor"],
      reasonAr: "نورة خارج السياج الجغرافي، وبقية القطيع ما زالت قرب مركز المرعى.",
      reasonEn: "Noura is outside the geofence while the rest of the flock stays near the pasture center.",
    },
  },
  {
    id: "low-activity",
    animalId: "CW-002",
    titleAr: "بقرة انخفض نشاطها",
    titleEn: "A cow's activity dropped",
    patch: { activity: 16, rumination: 210 },
    alert: {
      animalId: "CW-002",
      kind: "low-activity",
      confidence: 0.71,
      evidence: ["sensor", "inference"],
      reasonAr: "نشاط حليمة أقل بكثير من نمطها خلال آخر 14 يوماً. هذا تنبيه سلوكي وليس تشخيص مرض.",
      reasonEn: "Halima's activity is far below her own 14-day pattern. This is a behavior alert, not a disease diagnosis.",
    },
  },
  {
    id: "health",
    animalId: "CW-002",
    titleAr: "مؤشرات صحية غير معتادة",
    titleEn: "Unusual health signals",
    patch: { tempC: 40.4, activity: 14, rumination: 160, waterIndex: 0.32 },
    alert: {
      animalId: "CW-002",
      kind: "health",
      confidence: 0.58,
      evidence: ["sensor", "inference"],
      reasonAr: "حرارة أعلى من خط الأساس مع خمول وانخفاض شرب. يُعرض للطبيب البيطري ليقرر الفحص.",
      reasonEn: "Temperature is above baseline, with lethargy and lower drinking. Shown so a veterinarian can decide on an exam.",
    },
  },
  {
    id: "estrus",
    animalId: "CW-006",
    titleAr: "مؤشرات شبق محتملة",
    titleEn: "Possible heat signals",
    patch: { activity: 96, rumination: 190 },
    alert: {
      animalId: "CW-006",
      kind: "estrus",
      confidence: 0.67,
      evidence: ["sensor", "inference"],
      reasonAr: "زمردة زادت حركتها وانخفض اجترارها عن نمطها. التلقيح يبقى قرار المربي والطبيب.",
      reasonEn: "Zumurruda is moving more and ruminating less than her own pattern. Breeding remains the farmer and vet's decision.",
    },
  },
  {
    id: "calving",
    animalId: "CW-009",
    titleAr: "اقتراب ولادة محتمل",
    titleEn: "Possible approaching birth",
    patch: { activity: 12, rumination: 90, x: 18, y: 80 },
    alert: {
      animalId: "CW-009",
      kind: "calving",
      confidence: 0.74,
      evidence: ["manual", "sensor", "inference"],
      reasonAr: "سجل الحمل يدوي ويشير إلى يوم متوقع قريب، والنشاط انخفض فجأة. ليست تأكيداً لبدء الولادة.",
      reasonEn: "The manual pregnancy record shows a near due date and activity dropped suddenly. This does not confirm labor has started.",
    },
  },
  {
    id: "water",
    animalId: "GT-007",
    titleAr: "انخفاض استهلاك المياه",
    titleEn: "Lower water use",
    patch: { waterIndex: 0.22 },
    alert: {
      animalId: "GT-007",
      kind: "water",
      confidence: 0.61,
      evidence: ["sensor"],
      reasonAr: "مؤشر مرور بيضاء عند المشرب انخفض عن معدل المجموعة. تحقق من تدفق الماء قبل أي استنتاج صحي.",
      reasonEn: "Bayda's visits to the water point dropped versus the group. Check water flow before any health conclusion.",
    },
  },
  {
    id: "heat",
    animalId: "CM-001",
    titleAr: "ارتفاع الإجهاد الحراري",
    titleEn: "Higher heat stress",
    patch: { tempC: 39.1, activity: 22, waterIndex: 0.95 },
    alert: {
      animalId: "CM-001",
      kind: "heat",
      confidence: 0.7,
      evidence: ["sensor", "inference"],
      reasonAr: "حرارة الجهاز والطقس المحلي مرتفعان، والنشاط انخفض مع زيادة الاقتراب من الماء.",
      reasonEn: "Device temperature and local weather are high, activity fell, and water-point proximity rose.",
    },
  },
  {
    id: "battery",
    animalId: "SH-040",
    titleAr: "بطارية جهاز منخفضة",
    titleEn: "Tracker battery is low",
    patch: { battery: 9 },
    alert: {
      animalId: "SH-040",
      kind: "battery",
      confidence: 0.96,
      evidence: ["sensor"],
      reasonAr: "قراءة البطارية 9%. هذا قياس مباشر من الجهاز وليس استنتاجاً.",
      reasonEn: "Battery reading is 9%. This is a direct device measurement, not an inference.",
    },
  },
  {
    id: "offline",
    animalId: "GT-007",
    titleAr: "فقدان الاتصال بجهاز",
    titleEn: "A device lost its link",
    patch: { online: false },
    alert: {
      animalId: "GT-007",
      kind: "offline",
      confidence: 0.9,
      evidence: ["sensor"],
      reasonAr: "آخر رسالة وصلت قبل 47 دقيقة. قد يكون الحيوان خارج تغطية البوابة أو الجهاز متوقفاً.",
      reasonEn: "The last message arrived 47 minutes ago. The animal may be outside gateway coverage, or the device may be off.",
    },
  },
];
