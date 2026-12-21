"use client";

import Link from "next/link";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Badge, Card, Notice } from "@/components/ui";

export default function ReproductionPage() {
  const { t } = useLang();
  const { animals } = useFarm();
  const pregnant = animals.filter((animal) => animal.pregnant);
  const young = animals.filter((animal) => animal.ageMonths < 6);
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("الحمل والولادات", "Pregnancy and births")}</h1>
      <Notice>
        {t(
          "تواريخ الحمل هنا مدخلة يدوياً في سجل تجريبي. الجهاز قد يشير إلى اقتراب الولادة، ولا يؤكد الحمل من تلقاء نفسه.",
          "Pregnancy dates here are manual entries in a demo record. A device may flag an approaching birth. It does not confirm pregnancy by itself.",
        )}
      </Notice>
      <Card>
        <h2 className="font-bold">{t("سجلات حمل يدوية", "Manual pregnancy records")}</h2>
        <ul className="mt-3 divide-y divide-line">
          {pregnant.map((animal) => (
            <li key={animal.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <Link href={`/animals/${animal.id}`} className="font-bold">{t(animal.nameAr, animal.nameEn)}</Link>
              <Badge tone="warn">{t(`متبقٍ ${animal.daysToBirth} يوماً حسب السجل`, `${animal.daysToBirth} days left on the record`)}</Badge>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-bold">{t("مواليد ظاهرة في المحاكاة", "Newborns visible in the simulation")}</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {young.map((animal) => (
            <li key={animal.id}>
              <Link href={`/animals/${animal.id}`} className="font-bold">{t(animal.nameAr, animal.nameEn)}</Link>
              {" · "}
              {t(`الأم ${animal.dam} · الوزن ${animal.weightKg} كغ يدوي`, `Dam ${animal.dam} · manual weight ${animal.weightKg} kg`)}
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="font-bold">{t("أنساب مختصرة", "Short pedigrees")}</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          {t("كل بطاقة تعرض الأم والأب إن وُجدا في السجل. النسب لا يُستنتج من المستشعر.", "Each card shows dam and sire when the record has them. Pedigree is not inferred from a sensor.")}
        </p>
      </Card>
    </div>
  );
}
