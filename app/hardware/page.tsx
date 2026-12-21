"use client";

import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";
import { BOM, MOUNT_ROWS, SOURCES, TECH_ROWS } from "@/lib/research";

export default function HardwarePage() {
  const { t } = useLang();
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("الأجهزة والتقنيات", "Devices and technologies")}</h1>
      <Notice>
        {t(
          "الأسعار الموثقة من صفحات عامة بتاريخ البحث 21 كانون الأول 2026. سعر البيع في الباقات افتراض تجاري، وليس عرض مورد.",
          "Documented prices come from public pages researched on 21 December 2026. Package selling prices are commercial assumptions, not supplier quotes.",
        )}
      </Notice>
      <Card className="overflow-x-auto">
        <h2 className="font-bold">{t("مقارنة التقنيات", "Technology comparison")}</h2>
        <table className="mt-3 w-full min-w-[760px] text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-2 text-start">{t("التقنية", "Technology")}</th>
              <th className="text-start">{t("ماذا تعطي", "What it gives")}</th>
              <th className="text-start">{t("المدى", "Range")}</th>
              <th className="text-start">{t("الطاقة", "Power")}</th>
              <th className="text-start">{t("الأنسب", "Best fit")}</th>
              <th className="text-start">{t("القيد", "Limit")}</th>
            </tr>
          </thead>
          <tbody>
            {TECH_ROWS.map((row) => (
              <tr key={row[0]} className="border-t border-line align-top">
                {row.map((cell) => (
                  <td key={cell} className="py-2 pe-3">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card className="overflow-x-auto">
        <h2 className="font-bold">{t("أين يُثبَّت الجهاز", "Where the device sits")}</h2>
        <table className="mt-3 w-full min-w-[720px] text-sm">
          <tbody>
            {MOUNT_ROWS.map((row) => (
              <tr key={row[0]} className="border-t border-line align-top">
                {row.map((cell) => (
                  <td key={cell} className="py-2 pe-3">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {t(
            "طوق البقرة أثقل مما يحتمله حمل أو جدي. علامة الأذن النشطة يجب أن تبقى خفيفة. الإبل في المرعى المفتوح تحتاج موقعاً، لا قارئاً عند باب الحظيرة فقط.",
            "A cattle collar is heavier than a lamb or kid should carry. An active ear tag must stay light. Open-range camels need location, not only a reader at the pen gate.",
          )}
        </p>
      </Card>
      <Card className="overflow-x-auto">
        <h2 className="font-bold">{t("جدول المكونات", "Bill of materials")}</h2>
        <table className="mt-3 w-full min-w-[720px] text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-2 text-start">{t("البند", "Item")}</th>
              <th className="text-start">{t("سعر موثق", "Documented")}</th>
              <th className="text-start">{t("افتراض المشروع", "Project assumption")}</th>
            </tr>
          </thead>
          <tbody>
            {BOM.map((row) => (
              <tr key={row.item} className="border-t border-line align-top">
                <td className="py-2 pe-3">{row.item}</td>
                <td className="pe-3">
                  {row.documented}
                  <div className="text-xs text-muted-foreground">
                    <a className="underline" href={SOURCES[row.source].url} target="_blank" rel="noreferrer">{SOURCES[row.source].label}</a>
                    {" · "}
                    {SOURCES[row.source].date}
                  </div>
                </td>
                <td>{row.assumption}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <h2 className="font-bold">{t("تصنيع محلي مقابل الشراء", "Local build versus buying")}</h2>
        <p className="mt-3 text-sm leading-7">
          {t(
            "لوحة ESP32 مع راديو LoRa تصلح لنموذج أولي في المختبر. جهاز المزرعة يحتاج غلافاً مقاوماً للماء والغبار، هوائياً، بطارية آمنة، واختبار سقوط وعض. شراء طوق جاهز أسرع للتجربة الأولى، والتصنيع المحلي يصبح منطقياً بعد أن يثبت أن المربي يستخدم التنبيه.",
            "An ESP32 board with a LoRa radio is enough for a lab prototype. A farm device needs a dust- and water-resistant case, an antenna, a safe battery, and drop and chew tests. Buying a ready collar is faster for the first trial. Local manufacturing becomes sensible after keepers actually use the alert.",
          )}
        </p>
        <p className="mt-3 text-sm leading-7">
          {t(
            "الأردن يستخدم نطاق 868 ميغاهرتز لأجهزة LoRaWAN حسب ملخص تنظيمي منشور، بحد 25 ميلي واط. الاعتماد النهائي يرجع إلى هيئة تنظيم قطاع الاتصالات، ولم يُطلب عرض سعر منها في هذا التصور.",
            "Jordan uses the 868 MHz band for LoRaWAN devices according to a published regulatory summary, with a 25 mW limit. Final approval sits with the Telecommunications Regulatory Commission. No TRC quote was requested for this concept.",
          )}
        </p>
      </Card>
    </div>
  );
}
