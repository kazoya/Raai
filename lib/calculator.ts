export const USD_PER_JOD = 1 / 0.709;
export const JOD_PER_USD = 0.709;
export const PRICING_AS_OF = "2026-12-21";

export type Species = "sheep" | "cattle" | "goats" | "camels";
export type PackageId = "economy" | "smart" | "pro";
export type Connectivity = "lora" | "cellular" | "hybrid" | "rfid";
export type ScenarioId = "conservative" | "base" | "optimistic";

export type CalculatorInput = {
  species: Species;
  heads: number;
  areaDunum: number;
  connectivity: Connectivity;
  packageId: PackageId;
  devices: number;
  gateways: number;
  advancedShare: number;
  monthlySubJod: number;
  annualFeedJod: number;
  annualVetJod: number;
  annualLossJod: number;
  tagJod: number;
  readerJod: number;
  activityJod: number;
  gpsJod: number;
  collarJod: number;
  gatewayJod: number;
  installJod: number;
  connectivityYearJod: number;
  maintenanceRate: number;
  lossRecovery: number;
  productivityGain: number;
};

export type CalculatorResult = {
  identifiedHeads: number;
  advancedHeads: number;
  gpsHeads: number;
  hardwareJod: number;
  gatewayTotalJod: number;
  installTotalJod: number;
  capexJod: number;
  monthlyJod: number;
  annualOpexJod: number;
  tco5Jod: number;
  costPerAnimalJod: number;
  potentialSavingsJod: number;
  netAnnualJod: number;
  paybackMonths: number | null;
  breakEvenHeads: number | null;
  capexUsd: number;
  annualOpexUsd: number;
  tco5Usd: number;
};

export const PACKAGE_DEFAULTS: Record<
  PackageId,
  Pick<
    CalculatorInput,
    | "tagJod"
    | "readerJod"
    | "activityJod"
    | "gpsJod"
    | "collarJod"
    | "gatewayJod"
    | "installJod"
    | "connectivityYearJod"
    | "monthlySubJod"
    | "maintenanceRate"
    | "advancedShare"
  >
> = {
  economy: {
    tagJod: 2.5,
    readerJod: 90,
    activityJod: 0,
    gpsJod: 0,
    collarJod: 0,
    gatewayJod: 0,
    installJod: 40,
    connectivityYearJod: 0,
    monthlySubJod: 8,
    maintenanceRate: 0.04,
    advancedShare: 0,
  },
  smart: {
    tagJod: 2.5,
    readerJod: 90,
    activityJod: 24,
    gpsJod: 48,
    collarJod: 0,
    gatewayJod: 220,
    installJod: 120,
    connectivityYearJod: 36,
    monthlySubJod: 18,
    maintenanceRate: 0.08,
    advancedShare: 0.15,
  },
  pro: {
    tagJod: 2.5,
    readerJod: 120,
    activityJod: 28,
    gpsJod: 55,
    collarJod: 85,
    gatewayJod: 320,
    installJod: 220,
    connectivityYearJod: 72,
    monthlySubJod: 35,
    maintenanceRate: 0.1,
    advancedShare: 0.35,
  },
};

export const SPECIES_VALUE_JOD: Record<Species, number> = {
  sheep: 230,
  goats: 200,
  cattle: 1400,
  camels: 1800,
};

export function defaultInput(partial?: Partial<CalculatorInput>): CalculatorInput {
  const pkg = PACKAGE_DEFAULTS.smart;
  return {
    species: "sheep",
    heads: 100,
    areaDunum: 80,
    connectivity: "lora",
    packageId: "smart",
    devices: 100,
    gateways: 1,
    advancedShare: pkg.advancedShare,
    monthlySubJod: pkg.monthlySubJod,
    annualFeedJod: 18000,
    annualVetJod: 2200,
    annualLossJod: 3500,
    tagJod: pkg.tagJod,
    readerJod: pkg.readerJod,
    activityJod: pkg.activityJod,
    gpsJod: pkg.gpsJod,
    collarJod: pkg.collarJod,
    gatewayJod: pkg.gatewayJod,
    installJod: pkg.installJod,
    connectivityYearJod: pkg.connectivityYearJod,
    maintenanceRate: pkg.maintenanceRate,
    lossRecovery: 0.35,
    productivityGain: 0.04,
    ...partial,
  };
}

export function applyPackage(input: CalculatorInput, packageId: PackageId): CalculatorInput {
  const pkg = PACKAGE_DEFAULTS[packageId];
  return {
    ...input,
    packageId,
    ...pkg,
    devices: input.heads,
    gateways:
      packageId === "economy"
        ? 0
        : Math.max(1, Math.ceil(input.areaDunum / 400) || 1),
  };
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function suggestedGateways(areaDunum: number, connectivity: Connectivity) {
  if (connectivity === "rfid") return 0;
  if (connectivity === "cellular") return 0;
  return Math.max(1, Math.ceil(Math.max(areaDunum, 1) / 400));
}

export function calculate(raw: CalculatorInput): CalculatorResult {
  const heads = Math.max(1, Math.round(raw.heads));
  const devices = Math.max(0, Math.round(raw.devices));
  const identifiedHeads = Math.min(heads, Math.max(devices, heads));
  const advancedShare = clamp(raw.advancedShare, 0, 1);
  const advancedHeads =
    raw.packageId === "economy" ? 0 : Math.round(heads * advancedShare);
  const gpsHeads =
    raw.packageId === "economy"
      ? 0
      : raw.packageId === "smart"
        ? Math.round(advancedHeads * 0.4)
        : Math.round(advancedHeads * 0.55);
  const activityHeads = Math.max(0, advancedHeads - gpsHeads);
  const collarHeads = raw.packageId === "pro" ? Math.round(advancedHeads * 0.25) : 0;
  const gateways = Math.max(0, Math.round(raw.gateways));

  const hardwareJod =
    identifiedHeads * raw.tagJod +
    (identifiedHeads > 0 ? raw.readerJod : 0) +
    activityHeads * raw.activityJod +
    gpsHeads * raw.gpsJod +
    collarHeads * raw.collarJod;

  const gatewayTotalJod = gateways * raw.gatewayJod;
  const installTotalJod = raw.installJod + heads * 0.35;
  const capexJod = hardwareJod + gatewayTotalJod + installTotalJod;

  const connectivityMonth =
    raw.connectivity === "rfid"
      ? 0
      : raw.connectivity === "cellular"
        ? (advancedHeads * 1.8) / 1
        : raw.connectivityYearJod / 12 + (raw.connectivity === "hybrid" ? advancedHeads * 0.6 : 0);

  const maintenanceMonth = (capexJod * raw.maintenanceRate) / 12;
  const monthlyJod = raw.monthlySubJod + connectivityMonth + maintenanceMonth;
  const annualOpexJod = monthlyJod * 12;
  const tco5Jod = capexJod + annualOpexJod * 5;
  const costPerAnimalJod = tco5Jod / heads / 5;

  const lossSave = Math.max(0, raw.annualLossJod) * clamp(raw.lossRecovery, 0, 0.8);
  const productivitySave =
    (Math.max(0, raw.annualFeedJod) + Math.max(0, raw.annualVetJod)) *
    clamp(raw.productivityGain, 0, 0.2);
  const potentialSavingsJod = lossSave + productivitySave;
  const netAnnualJod = potentialSavingsJod - annualOpexJod;
  const paybackMonths =
    netAnnualJod > 0 ? (capexJod / netAnnualJod) * 12 : null;

  const value = SPECIES_VALUE_JOD[raw.species];
  const breakEvenHeads =
    raw.lossRecovery > 0 && value > 0
      ? Math.ceil(capexJod / (value * raw.lossRecovery))
      : null;

  return {
    identifiedHeads,
    advancedHeads,
    gpsHeads,
    hardwareJod,
    gatewayTotalJod,
    installTotalJod,
    capexJod,
    monthlyJod,
    annualOpexJod,
    tco5Jod,
    costPerAnimalJod,
    potentialSavingsJod,
    netAnnualJod,
    paybackMonths,
    breakEvenHeads,
    capexUsd: capexJod * USD_PER_JOD,
    annualOpexUsd: annualOpexJod * USD_PER_JOD,
    tco5Usd: tco5Jod * USD_PER_JOD,
  };
}

export function jodToUsd(jod: number) {
  return jod * USD_PER_JOD;
}
