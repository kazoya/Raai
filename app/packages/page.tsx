"use client";

import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";
import { COMPETITORS } from "@/lib/research";

const PACKS = [
  {
    id: "economy",
    ar: "اقتصادي",
    en: "Economy",
    targetAr: "مزرعة 10–80 رأساً تريد سجلاً ومنع الخلط.",
    targetEn: "A 10–80 head farm that wants records and less mixing.",
    deviceAr: "2–4 د.أ للرأس علامة، قارئ 70–140 د.أ",
    deviceEn: "JOD 2–4 per head for a tag, reader JOD 70–140",
    gatewayAr: "لا بوابة. قراءة عند الفرز.",
    gatewayEn: "No gateway. Reads happen at sorting.",
    monthAr: "8 د.أ للمزرعة",
    monthEn: "JOD 8 per farm",
    batteryAr: "العلامة السلبية بلا بطارية",
    batteryEn: "Passive tag, no battery",
    limitsAr: "لا موقع مستمر ولا تنبيه ليلي للابتعاد.",
    limitsEn: "No continuous location and no night separation alert.",
  },
  {
    id: "smart",
    ar: "ذكي",
    en: "Smart",
    targetAr: "قطيع 50–300 مع مرعى أو خطر سرقة.",
    targetEn: "A 50–300 flock with pasture or theft risk.",
    deviceAr: "RFID للجميع + نشاط 18–35 د.أ + GPS 35–55 د.أ للمختار",
    deviceEn: "RFID for all + activity JOD 18–35 + GPS JOD 35–55 on selected heads",
    gatewayAr: "150–450 د.أ حسب الداخل أو الخارج",
    gatewayEn: "JOD 150–450, indoor or outdoor",
    monthAr: "18 د.أ + اتصال البوابة",
    monthEn: "JOD 18 plus gateway backhaul",
    batteryAr: "6–18 شهراً حسب الإرسال، افتراض غير مختبر",
    batteryEn: "6–18 months depending on reporting, untested assumption",
    limitsAr: "التغطية تسقط إذا تعطلت البوابة.",
    limitsEn: "Coverage drops if the gateway fails.",
  },
  {
    id: "pro",
    ar: "احترافي",
    en: "Professional",
    targetAr: "أبقار حلوب أو مزرعة تريد ربط الطبيب والمخزون.",
    targetEn: "Dairy cattle, or a farm that wants vet and stock links.",
    deviceAr: "طوق متقدم 60–120 د.أ للرأس المختار",
    deviceEn: "Advanced collar JOD 60–120 on the selected head",
    gatewayAr: "بوابة خارجية + احتياطي اتصال",
    gatewayEn: "Outdoor gateway plus a backup link",
    monthAr: "35 د.أ + لكل رأس مراقب",
    monthEn: "JOD 35 plus each monitored head",
    batteryAr: "شمسي أو شحن موسمي، حسب التصميم",
    batteryEn: "Solar or seasonal charge, depending on design",
    limitsAr: "التعلم الآلي ينتظر بيانات حقل كافية.",
    limitsEn: "Machine learning waits for enough field data.",
  },
];

export default function PackagesPage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("الباقات والمنافسون", "Packages and competitors")}</h1>
      <Notice>{t("أسعار راعي افتراضات بيع أولية. أسعار المنافسين من صفحاتهم أو من مراجعات منشورة، مع تاريخ المصدر في صفحة الأجهزة.", "Raai prices are early selling assumptions. Competitor prices come from their pages or published reviews, with source dates on the hardware page.")}</Notice>
      <div className="grid gap-4 lg:grid-cols-3">
        {PACKS.map((pack) => (
          <Card key={pack.id}>
            <h2 className="text-xl font-bold">{t(pack.ar, pack.en)}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7">
              <li>{t(pack.targetAr, pack.targetEn)}</li>
              <li>{t("الجهاز", "Device")}: {t(pack.deviceAr, pack.deviceEn)}</li>
              <li>{t("البوابة", "Gateway")}: {t(pack.gatewayAr, pack.gatewayEn)}</li>
              <li>{t("الاشتراك", "Subscription")}: {t(pack.monthAr, pack.monthEn)}</li>
              <li>{t("البطارية", "Battery")}: {t(pack.batteryAr, pack.batteryEn)}</li>
              <li>{t("التركيب والصيانة", "Install and maintenance")}: {t("تركيب مرة واحدة، وصيانة 4–10% من التأسيس سنوياً كافتراض.", "One-time install, and 4–10% of setup per year as an assumption.")}</li>
              <li>{t("القيد", "Limit")}: {t(pack.limitsAr, pack.limitsEn)}</li>
            </ul>
          </Card>
        ))}
      </div>
      <Card className="overflow-x-auto">
        <h2 className="font-bold">{t("منافسون", "Competitors")}</h2>
        <table className="mt-3 w-full min-w-[980px] text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-2 text-start">{t("الحل", "Solution")}</th>
              <th className="text-start">{t("الحيوانات", "Animals")}</th>
              <th className="text-start">{t("السعر المنشور", "Published price")}</th>
              <th className="text-start">{t("المزارع الصغيرة", "Small farms")}</th>
              <th className="text-start">{t("الضعف", "Weakness")}</th>
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((row) => (
              <tr key={row.name} className="border-t border-line align-top">
                <td className="py-2 pe-3 font-bold">{row.name}</td>
                <td className="pe-3">{row.animals}</td>
                <td className="pe-3">{row.price}</td>
                <td className="pe-3">{row.small}</td>
                <td>{row.weakness}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <h2 className="font-bold">{t("فجوة يمكن العمل عليها", "A gap worth working")}</h2>
        <p className="mt-3 text-sm leading-7">
          {t(
            "الحلول العالمية ناضجة في الأبقار الحلوب والاشتراك المرتفع. المربي الأردني يملك غالباً ضأناً وماعزاً، ويريد سجلاً عربياً وتنبيهاً على الهاتف دون وضع GPS على كل خروف. التعاون المنطقي: طبيب بيطري يعتمد التنبيه، جمعية مربي المواشي للتجربة، ومورد علف لسجل المخزون. التأمين يأتي بعد وجود بيانات خسارة حقيقية.",
            "Global tools are mature for dairy cattle and higher subscriptions. A Jordanian keeper often holds sheep and goats, and wants an Arabic record and a phone alert without a GPS unit on every ewe. Sensible partners: a veterinarian who reviews alerts, the livestock breeders association for a trial, and a feed supplier for stock records. Insurance comes after real loss data exists.",
          )}
        </p>
      </Card>
    </div>
  );
}
