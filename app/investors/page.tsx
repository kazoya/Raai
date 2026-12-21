"use client";

import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";

export default function InvestorsPage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("عرض المستثمر", "Investor brief")}</h1>
      <Card>
        <h2 className="text-xl font-bold">{t("السؤال", "The question")}</h2>
        <p className="mt-3 text-sm leading-7">
          {t(
            "هل يمكن بناء مشروع أردني منخفض التكلفة يساعد المربي على تقليل خسارة القطيع وإدارة الصحة والتكاثر، ثم يتوسع؟ الجواب المشروط: نعم كنظام طبقات، لا كجهاز GPS لكل خروف. الشرط هو تجربة حقل صغيرة قبل التصنيع.",
            "Can a low-cost Jordanian project help a keeper cut flock loss and manage health and breeding, then expand? The conditional answer: yes as a layered system, not as a GPS unit on every sheep. The condition is a small field trial before manufacturing.",
          )}
        </p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-bold">{t("نموذج الإيراد", "Revenue model")}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-7">
            <li>{t("بيع عتاد بهامش بعد التجربة، لا قبله.", "Hardware margin after the trial, not before.")}</li>
            <li>{t("اشتراك شهري للسجل والتنبيه.", "A monthly subscription for records and alerts.")}</li>
            <li>{t("تركيب وصيانة للبوابة.", "Gateway install and maintenance.")}</li>
            <li>{t("لاحقاً: ربط بيطري وتأمين بعد بيانات خسارة.", "Later: vet and insurance links after loss data exists.")}</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-bold">{t("المخاطر", "Risks")}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-7">
            <li>{t("المربي قد لا يدفع اشتراكاً بعد شراء الجهاز.", "The keeper may not pay a subscription after buying the device.")}</li>
            <li>{t("البطارية والتغطية لم تُختبرا في مرعى أردني.", "Battery and coverage have not been tested on a Jordanian pasture.")}</li>
            <li>{t("اعتماد التردد قد يؤخر الإطلاق.", "Radio approval may delay launch.")}</li>
            <li>{t("تنبيه كاذب يفقد الثقة أسرع من غياب التنبيه.", "A false alert loses trust faster than a missing alert.")}</li>
          </ul>
        </Card>
      </div>
      <Card>
        <h2 className="font-bold">{t("أفضل نقطة بداية", "Best starting point")}</h2>
        <p className="mt-3 text-sm leading-7">
          {t(
            "ابدأ بقطيع ضأن 50–150 رأساً في المفرق أو إربد: RFID للجميع، وجهازا موقع على النعجة القائدة والكبش، وطبيب يراجع التنبيهات أسبوعياً. لا تبدأ بالأبقار الحلوب ولا بالسياج الافتراضي.",
            "Start with a 50–150 head sheep flock in Mafraq or Irbid: RFID on every head, location devices on the lead ewe and the ram, and a veterinarian who reviews alerts weekly. Do not start with dairy cattle or virtual fencing.",
          )}
        </p>
      </Card>
      <Notice>{t("هذا العرض لا يطلب استثماراً ولا يعرض تقييماً للشركة. الأرقام في صفحة الجدوى افتراضات.", "This brief does not solicit investment or present a company valuation. Figures on the feasibility page are assumptions.")}</Notice>
    </div>
  );
}
