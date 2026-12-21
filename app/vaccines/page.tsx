"use client";

import Link from "next/link";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Card, Notice } from "@/components/ui";

export default function VaccinesPage() {
  const { t } = useLang();
  const { animals } = useFarm();
  const rows = animals.flatMap((animal) =>
    animal.vaccines.map((vaccine) => ({ animal, vaccine })),
  );
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("التطعيمات والأدوية", "Vaccines and medicines")}</h1>
      <Notice>
        {t(
          "الجدول سجل يدوي تجريبي. المنصة تذكّر بالموعد ولا تصرف لقاحاً ولا دواء. تكلفة الرعاية البيطرية تُدخل يدوياً في الحاسبة.",
          "This table is a manual demo record. The platform reminds; it does not dispense a vaccine or a drug. Veterinary cost is entered by hand in the calculator.",
        )}
      </Notice>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-start text-muted-foreground">
              <th className="py-2">{t("الحيوان", "Animal")}</th>
              <th>{t("اللقاح", "Vaccine")}</th>
              <th>{t("التاريخ", "Date")}</th>
              <th>{t("الموعد التالي", "Next due")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ animal, vaccine }) => (
              <tr key={`${animal.id}-${vaccine.nameEn}`} className="border-t border-line">
                <td className="py-3">
                  <Link href={`/animals/${animal.id}`} className="font-bold">{t(animal.nameAr, animal.nameEn)}</Link>
                </td>
                <td>{t(vaccine.nameAr, vaccine.nameEn)}</td>
                <td>{vaccine.date}</td>
                <td>{vaccine.next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
