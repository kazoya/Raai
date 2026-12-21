"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useFarm } from "@/components/farm-state";
import { useLang } from "@/components/language";
import { Badge, Card } from "@/components/ui";
import { SPECIES_META, type Species } from "@/lib/farm";

export default function AnimalsPage() {
  const { t } = useLang();
  const { animals } = useFarm();
  const [species, setSpecies] = useState<Species | "all">("all");
  const rows = useMemo(
    () => animals.filter((animal) => species === "all" || animal.species === species),
    [animals, species],
  );
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-bold">{t("بطاقات القطيع", "Flock cards")}</h1>
      <div className="flex flex-wrap gap-2">
        <Filter current={species} value="all" label={t("الكل", "All")} onClick={setSpecies} />
        {(Object.keys(SPECIES_META) as Species[]).map((key) => (
          <Filter key={key} current={species} value={key} label={t(SPECIES_META[key].ar, SPECIES_META[key].en)} onClick={setSpecies} />
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((animal) => (
          <Link key={animal.id} href={`/animals/${animal.id}`}>
            <Card className="h-full hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-bold">{t(animal.nameAr, animal.nameEn)}</p>
                  <p className="text-sm text-muted-foreground">{animal.id} · {t(animal.breedAr, animal.breedEn)}</p>
                </div>
                <Badge tone={animal.online ? "olive" : "danger"}>{animal.online ? t("متصل", "Online") : t("منقطع", "Offline")}</Badge>
              </div>
              <p className="mt-3 text-sm leading-7">
                {t(SPECIES_META[animal.species].ar, SPECIES_META[animal.species].en)} · {animal.weightKg} {t("كغ", "kg")} · {t("جهاز", "Device")} {animal.device}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Filter({
  current,
  value,
  label,
  onClick,
}: {
  current: string;
  value: Species | "all";
  label: string;
  onClick: (value: Species | "all") => void;
}) {
  return (
    <button type="button" className={`min-h-11 rounded-full px-4 text-sm font-bold ${current === value ? "bg-olive text-[#f6f1e7]" : "bg-card"}`} onClick={() => onClick(value)}>
      {label}
    </button>
  );
}
