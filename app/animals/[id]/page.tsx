"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Badge, Card, Notice, Stat } from "@/components/ui";
import { SPECIES_META } from "@/lib/farm";

export default function AnimalPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLang();
  const { animals, alerts, acknowledge } = useFarm();
  const animal = animals.find((item) => item.id === id);
  if (!animal) {
    return (
      <Card>
        <p>{t("هذا الرأس غير موجود في المحاكاة.", "This animal is not in the simulation.")}</p>
        <Link href="/animals" className="mt-3 inline-flex min-h-11 items-center font-bold text-clay">{t("العودة للقطيع", "Back to the flock")}</Link>
      </Card>
    );
  }
  const related = alerts.filter((alert) => alert.animalId === animal.id);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge>{animal.id}</Badge>
          <h1 className="mt-3 text-3xl font-bold">{t(animal.nameAr, animal.nameEn)}</h1>
          <p className="text-sm text-muted-foreground">{t(SPECIES_META[animal.species].ar, SPECIES_META[animal.species].en)} · {t(animal.breedAr, animal.breedEn)}</p>
        </div>
        <Link href="/animals" className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-bold">{t("كل البطاقات", "All cards")}</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t("العمر", "Age")} value={`${Math.floor(animal.ageMonths / 12)} ${t("سنة", "y")}`} hint={`${animal.ageMonths % 12} ${t("شهر", "mo")}`} />
        <Stat label={t("الوزن اليدوي", "Manual weight")} value={`${animal.weightKg}`} hint={t("كغ من الميزان", "kg from the scale")} />
        <Stat label={t("النشاط المحاكى", "Simulated activity")} value={`${animal.activity}`} />
        <Stat label={t("البطارية", "Battery")} value={animal.device === "rfid" ? "—" : `${animal.battery}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-bold">{t("السجل", "Record")}</h2>
          <ul className="mt-3 space-y-2 text-sm leading-7">
            <li>{t("الأم", "Dam")}: {animal.dam}</li>
            <li>{t("الأب", "Sire")}: {animal.sire}</li>
            <li>{t("الجهاز", "Device")}: {animal.device}</li>
            <li>{t("الحمل", "Pregnancy")}: {animal.pregnant ? t(`مسجل يدوياً، متبقٍ ${animal.daysToBirth} يوماً حسب السجل`, `Manually recorded, ${animal.daysToBirth} days left on the record`) : t("لا يوجد سجل حمل", "No pregnancy record")}</li>
            <li>{t("الحليب", "Milk")}: {animal.milkLiters ? `${animal.milkLiters} ${t("لتر في آخر قياس يدوي", "L at the last manual reading")}` : t("لا جهاز حليب", "No milk meter")}</li>
          </ul>
          <p className="mt-3 text-sm leading-7">{t(animal.notesAr, animal.notesEn)}</p>
        </Card>
        <Card>
          <h2 className="font-bold">{t("التنبيهات", "Alerts")}</h2>
          {related.length === 0 ? <p className="mt-3 text-sm">{t("لا تنبيه مفتوح.", "No open alert.")}</p> : null}
          <ul className="mt-3 space-y-3">
            {related.map((alert) => (
              <li key={alert.id} className="rounded-xl bg-[#f7f3ea] p-3 text-sm leading-7">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="clay">{Math.round(alert.confidence * 100)}%</Badge>
                  <span>{alert.evidence.join(" · ")}</span>
                </div>
                <p className="mt-2">{t(alert.reasonAr, alert.reasonEn)}</p>
                {!alert.acknowledged ? (
                  <button type="button" className="mt-2 min-h-11 rounded-full bg-olive px-4 text-xs font-bold text-white" onClick={() => acknowledge(alert.id)}>
                    {t("اطلعت، القرار عندي", "I have seen this")}
                  </button>
                ) : (
                  <p className="mt-2 text-xs">{t("أُغلق بقرار المربي داخل المحاكاة.", "Closed by the keeper inside the simulation.")}</p>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Notice>{t("اعتماد التنبيه هنا لا يرسل علاجاً ولا يبلغ جهة خارجية.", "Acknowledging an alert here does not send treatment or notify an outside party.")}</Notice>
    </div>
  );
}
