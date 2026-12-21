"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { BASE_ALERTS, BASE_ANIMALS, type Alert, type Animal } from "@/lib/farm";
import { SCENARIOS, type ScenarioId } from "@/lib/scenarios";

type FarmState = {
  animals: Animal[];
  alerts: Alert[];
  running: ScenarioId | null;
  run: (id: ScenarioId) => void;
  acknowledge: (id: string) => void;
  reset: () => void;
};

const FarmContext = createContext<FarmState | null>(null);

export function FarmProvider({ children }: { children: React.ReactNode }) {
  const [animals, setAnimals] = useState<Animal[]>(BASE_ANIMALS);
  const [alerts, setAlerts] = useState<Alert[]>(BASE_ALERTS);
  const [running, setRunning] = useState<ScenarioId | null>(null);

  const value = useMemo<FarmState>(
    () => ({
      animals,
      alerts,
      running,
      run(id) {
        const scenario = SCENARIOS.find((item) => item.id === id);
        if (!scenario) return;
        setRunning(id);
        setAnimals((current) =>
          current.map((animal) =>
            animal.id === scenario.animalId ? { ...animal, ...scenario.patch } : animal,
          ),
        );
        setAlerts((current) => [
          {
            ...scenario.alert,
            id: `SIM-${id}-${Date.now()}`,
            createdAt: new Date().toISOString(),
            acknowledged: false,
          },
          ...current,
        ]);
      },
      acknowledge(id) {
        setAlerts((current) =>
          current.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)),
        );
      },
      reset() {
        setAnimals(BASE_ANIMALS);
        setAlerts(BASE_ALERTS);
        setRunning(null);
      },
    }),
    [alerts, animals, running],
  );

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
}

export function useFarm() {
  const value = useContext(FarmContext);
  if (!value) throw new Error("useFarm must be used inside FarmProvider");
  return value;
}
