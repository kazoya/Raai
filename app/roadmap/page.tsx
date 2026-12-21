"use client";

import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";

const PHASES = [
  ["دراسة الاحتياج", "Need study", "3 أسابيع", "1,200 د.أ", "12 مقابلة مع مربيين وطبيبين", "نصفهم يقبل تجربة مدفوعة أو مشروطة"],
  ["إثبات مفهوم", "Proof of concept", "6 أسابيع", "2,500 د.أ", "قارئ وعلامات ولوحة", "سجل 20 رأساً بلا فقدان هوية"],
  ["نموذج منخفض التكلفة", "Low-cost prototype", "8 أسابيع", "4,500 د.أ", "أجهزة مختبر وبوابة", "إرسال مستقر 14 يوماً في حظيرة"],
  ["تجربة 10–20 رأساً", "Trial on 10–20 heads", "90 يوماً", "2,200 د.أ", "مزرعة واحدة وطبيب", "تنبيه واحد على الأقل يغيّر زيارة"],
  ["تحسين العتاد والقواعد", "Hardware and rules", "8 أسابيع", "3,500 د.أ", "غلاف وبطارية", "لا إصابة أذن ولا توقف بطارية مبكر"],
  ["منتج أولي تجاري", "Commercial MVP", "4 أشهر", "12,000 د.أ", "تطبيق ودعم", "5 مزارع تدفع اشتراكاً"],
  ["تجربة 100 رأس", "100-head trial", "4 أشهر", "6,000 د.أ", "قطيع مختلط", "تكلفة الرأس ضمن هدف الباقة"],
  ["إطلاق تجاري", "Commercial launch", "3 أشهر", "8,000 د.أ", "مبيعات ودعم", "استرداد دعم لا يتجاوز يوماً"],
  ["توسع إقليمي", "Regional expansion", "بعد سنة تشغيل", "حسب السوق", "سعودية وخليج", "نفس المنتج مع تردد واعتماد محلي"],
];

export default function RoadmapPage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("خارطة طريق التنفيذ", "Implementation roadmap")}</h1>
      <Notice>{t("المدد والتكاليف افتراضات تخطيط. أصغر تجربة تثبت الجدوى: 15 رأساً، 90 يوماً، مزرعة واحدة، وطبيب واحد، قبل أي خط تصنيع.", "Durations and costs are planning assumptions. The smallest trial that can test the idea: 15 heads, 90 days, one farm, and one veterinarian, before any production line.")}</Notice>
      <div className="grid gap-3">
        {PHASES.map(([ar, en, time, cost, resource, success], index) => (
          <Card key={en} className="grid gap-2 md:grid-cols-[auto_1fr_auto] md:items-center">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sand font-bold">{index + 1}</span>
            <div>
              <h2 className="font-bold">{t(ar, en)}</h2>
              <p className="text-sm text-muted-foreground">{t(`الموارد: ${resource}. النجاح: ${success}.`, `Resources: ${resource}. Success: ${success}.`)}</p>
            </div>
            <p className="text-sm font-bold text-olive">{time} · {cost}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
