"use client";

import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";

const FLOW = [
  ["مستشعرات الحيوان", "Animal sensors"],
  ["جهاز الحافة", "Edge device"],
  ["بوابة", "Gateway"],
  ["شبكة الاتصال", "Network"],
  ["منصة البيانات", "Data platform"],
  ["محرك القواعد ثم التعلم", "Rules, then learning"],
  ["لوحة المربي", "Keeper board"],
  ["دعم بيطري", "Vet support"],
];

export default function ArchitecturePage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("معمارية النظام", "System architecture")}</h1>
      <div className="grid gap-2">
        {FLOW.map(([ar, en], index) => (
          <div key={en} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-olive text-sm font-bold text-white">{index + 1}</span>
            <div className="flex-1 rounded-xl border border-line bg-card px-4 py-3 font-bold">{t(ar, en)}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-bold">{t("الريف ضعيف الاتصال", "Weak rural links")}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-7">
            <li>{t("الجهاز يخزن القراءات إذا انقطعت البوابة.", "The device stores readings if the gateway drops.")}</li>
            <li>{t("البوابة تعيد الإرسال عند عودة الشبكة.", "The gateway forwards again when the network returns.")}</li>
            <li>{t("قرار السياج والبطارية يمكن أن يُحسب على الحافة.", "Fence and battery decisions can be computed at the edge.")}</li>
            <li>{t("الهاتف يعرض آخر حالة محفوظة دون انتظار السحابة.", "The phone shows the last saved state without waiting for the cloud.")}</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-bold">{t("الأمن والملكية", "Security and ownership")}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-7">
            <li>{t("تشفير أثناء النقل والتخزين.", "Encryption in transit and at rest.")}</li>
            <li>{t("أدوار: مربي، عامل، طبيب، دعم فني.", "Roles: keeper, worker, veterinarian, support.")}</li>
            <li>{t("تحديث الجهاز موقّع، مع إمكانية الرجوع.", "Signed device updates, with rollback.")}</li>
            <li>{t("بيانات المزرعة ملك المربي، والتصدير حق له.", "Farm data belongs to the keeper, and export is his right.")}</li>
          </ul>
        </Card>
      </div>
      <Card>
        <h2 className="font-bold">{t("محرك الذكاء الاصطناعي", "AI engine")}</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm leading-7">
          <li>{t("قواعد قابلة للتفسير: بطارية، انقطاع، خروج من السياج.", "Explainable rules: battery, dropout, geofence exit.")}</li>
          <li>{t("خط أساس لكل حيوان حسب العمر والنوع والموسم.", "A baseline for each animal by age, species, and season.")}</li>
          <li>{t("كشف شذوذ، ثم أنماط سلوك، ثم مخاطر متوقعة.", "Anomaly detection, then behavior patterns, then risk scores.")}</li>
          <li>{t("كل تنبيه يحمل درجة ثقة وسبباً والبيانات التي استند إليها.", "Every alert carries a confidence score, a reason, and the data it used.")}</li>
        </ol>
      </Card>
      <Notice>{t("هذه المعمارية تصميم للمنتج. المنصة المنشورة الآن محاكاة واجهة، وليست شبكة أجهزة حية.", "This architecture is a product design. The published platform is an interface simulation, not a live device network.")}</Notice>
    </div>
  );
}
