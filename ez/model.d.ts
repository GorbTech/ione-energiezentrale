/* ============================================================
   iONE EnergieZentrale — configurator model types.
   Every field the demonstration model consumes and produces.
   The model is deliberately UI-free: swap `estimate()` for a
   server API later and these types stay the contract.
   ============================================================ */

export type HouseType = 'detached' | 'semi' | 'terraced' | 'apartment';
export type InsulationLevel = 'original' | 'partly' | 'good' | 'new';
export type ConstructionEra = 'pre1979' | '1979_1994' | '1995_2009' | 'post2010';
export type HeatingFuel = 'gas' | 'gas_old' | 'oil' | 'electric' | 'pellets' | 'coal' | 'heatpump';
export type Distribution = 'underfloor' | 'radiators' | 'fancoils' | 'mixed';
/** What the rooms are heated by today. */
export type ExistingEmitters = Distribution;
/** Connect to what is there, or add fan coils — the only emitter we supply. */
export type EmitterPlan = 'keep' | 'fancoils';
export type SolarPv = 'yes' | 'no' | 'planned';

/** Everything the customer answers in the step-by-step configurator. */
export interface ConfigInput {
  /** Postal code. Used only as a label until a climate database is connected. */
  postcode: string;
  houseType: HouseType;
  /** Heated floor area, m². */
  floorArea: number;
  constructionEra: ConstructionEra;
  insulation: InsulationLevel;
  currentHeating: HeatingFuel;
  existingEmitters: ExistingEmitters;
  emitterPlan: EmitterPlan;
  solarPv: SolarPv;
  /** What the household spends on energy today, € per month. */
  currentMonthlySpend: number;
  /** False when the customer installs with their own trades — equipment only. */
  installationIncluded: boolean;
  /** Owner-occupier: two BEG bonuses are reserved for them. */
  ownerOccupied: boolean;
  /** Taxable household income up to €40,000 — the BEG income bonus. */
  incomeUnder40k: 'yes' | 'no' | 'unknown';
  /** How many surfaces the roof has. */
  roofShape: 'single' | 'gable' | 'hip' | 'flat';
  /** Outside dimensions of the building, metres. */
  buildingLength: number;
  buildingWidth: number;
  /** Which way the roof faces. */
  roofAspect: 'south' | 'south_east' | 'south_west' | 'east' | 'west' | 'north' | 'flat';
  /** How steep it is. */
  roofPitch: 'flat' | 'shallow' | 'standard' | 'steep';
  /** Panels we would supply. Only asked when PV is planned; the array size
   *  is what decides which MPPT fits. */
  panelCount: number;
}

/** A numeric range, € or kWh. Ranges are how estimates are honestly shown. */
export interface Range {
  low: number;
  high: number;
}

/** The recommended hardware set. */
export interface SystemSpec {
  /** Nominal heat-pump output class, kW. */
  heatPumpKw: number;
  /** Calculated design heat load before class rounding, kW. */
  designHeatLoadKw: number;
  /** Combined buffer + domestic-hot-water storage, litres. */
  thermalStorageLitres: number;
  /** Usable battery capacity, kWh. */
  batteryKwh: number;
  /** Fan-coil units, only when cooling is delivered through air. */
  fanCoils: number;
  /** Panels in the planned array. */
  solarPanels: number;
  /** Their combined peak power, kW. */
  arrayKw: number;
  /** Peak power of a single panel, kW. */
  panelKw: number;
  /** How many panels the roof can physically take. */
  roofCapacity: number;
  /** True when the request was cut down to what fits. */
  roofLimited: boolean;
  /** Where the panels ended up. */
  surfaces: Array<{
    aspect: number;
    area: number;
    maxPanels: number;
    panels: number;
    yieldPerKwp: number;
  }>;
  /** False when that panel size is the model's placeholder, not a catalogue row. */
  panelFromCatalog: boolean;
  /** MPPT capacity picked for that array, kW; 0 when nothing fits yet. */
  mpptKw: number;
  /** Design flow temperature of the emitter circuit, °C. */
  flowTempC: number;
  /** Seasonal performance factor assumed for space heating. */
  scopHeating: number;
  /** The circuit the system ends up working with. */
  distribution: Distribution;
  /** True when those emitters can cool as well as heat. */
  coolingIncluded: boolean;
  /** True when the fan coils are ours to deliver. */
  fanCoilsSupplied: boolean;
}

/** Annual energy balance of the proposed system, kWh per year. */
export interface EnergyBalance {
  spaceHeatDemand: number;
  hotWaterDemand: number;
  coolingDemand: number;
  heatPumpElectricity: number;
  householdElectricity: number;
  /** Total electricity before self-generation. */
  totalElectricity: number;
  /** Electricity actually bought from the grid after PV self-consumption. */
  gridElectricity: number;
  /** What the planned array produces in a year, kWh — 0 without a measured yield. */
  pvProduction: number;
  /** How much of that the house uses itself. */
  pvSelfUsed: number;
  /** The remainder. The system does not feed the grid, so this is production
   *  the inverter throttles once the battery is full — not an export. */
  pvCurtailed: number;
  /** That remainder as a share of production. */
  pvCurtailedShare: number;
  /** True once curtailment says the array is larger than the house can use. */
  pvOversized: boolean;
  /** Yield used for the calculation, kWh per kWp per year (PVGIS). */
  pvYieldPerKwp: number;
}

/** € figures. Everything here is an estimate, never a quotation. */
export interface CostEstimate {
  equipment: number;
  installation: Range;
  /** Preliminary public-support range, deducted from the financed sum. */
  publicSupport: Range;
  /** Investment financed after the mid-point of the support range. */
  financedAmount: number;
  financingMonths: number;
  /** Monthly annuity for the financed equipment and installation. */
  monthlyFinancing: number;
  /** One-off acceptance visit, charged when own trades install. */
  commissioning: number;
  /** VAT removed from the battery line because it is supplied with PV. */
  vatRelief: number;
  /** True when we run the support application and finance the net amount.
   *  False on an equipment sale: full price financed, the household claims. */
  subsidyDeducted: boolean;
  /** How the BEG figure was reached. */
  support: {
    /** Total funding share, already capped at 70 %. */
    share: number;
    amount: number;
    /** Project cost minus the lines BEG does not fund. */
    eligible: number;
    /** The same after the €30,000 ceiling. */
    cappedEligible: number;
    capped: boolean;
    /** What was taken out of the eligible cost (battery and inverter). */
    excluded: number;
    lines: Array<{ label: string; share: number }>;
  };
  /** Monthly electricity cost after intelligent optimization. */
  monthlyEnergy: number;
  /** Energy budget (financing + electricity) when we install; the instalment
   *  alone on an equipment sale. Rounded to €5. */
  monthlyTotal: number;
  /** What the household pays today, for comparison. */
  monthlyCurrent: number;
}

/** A priced row from the admin catalogue. All prices are gross (incl. VAT). */
export interface CatalogItem {
  id?: number;
  kind: 'heat_pump' | 'thermal_storage' | 'battery' | 'fan_coil' | 'controller' | 'other';
  name: string;
  manufacturer?: string;
  /** kW for heat pumps, kWh for batteries, litres for buffers, pcs otherwise. */
  capacity: number | null;
  capacity_unit?: string;
  price_gross: number;
  install_gross: number;
  connection_gross: number;
  vat_rate?: number;
  currency?: string;
}

export interface Catalog {
  ok?: boolean;
  pricesInclude?: string;
  items: CatalogItem[];
}

/** One line of the assembled system, catalogue-priced or fallen back. */
export interface SelectedItem {
  kind: string;
  name: string;
  manufacturer: string;
  capacity: number;
  unit: string;
  quantity: number;
  /** € gross for the items themselves. */
  equipment: number;
  /** € gross for mounting + connection of those items. */
  installation: number;
  fromCatalog: boolean;
  /** False when the catalogue row exists but carries no price yet. */
  priced: boolean;
}

/** One assumption the demonstration model applied, for disclosure in the UI. */
export interface AssumptionNote {
  label: string;
  value: string;
}

export interface Estimate {
  /** 'catalog' when at least one line came from the admin panel. */
  source: 'catalog' | 'demo';
  /** Mirrors the customer's answer: false means equipment only. */
  installationIncluded: boolean;
  /** The yield record used, when one was available. */
  solar: SolarYield | null;
  /** Kinds the catalogue could not supply, priced from the demo constants. */
  fallbacks: string[];
  /** Kinds in the system that nobody has priced yet. */
  notPriced: string[];
  /** True when the required size exceeds the largest catalogue item. */
  sizeCapped: boolean;
  selection: SelectedItem[];
  system: SystemSpec;
  energy: EnergyBalance;
  cost: CostEstimate;
  assumptions: AssumptionNote[];
}

export interface SolarYield {
  ok?: boolean;
  postcode?: string;
  place?: string;
  lat?: number;
  lon?: number;
  /** Annual yield of one installed kWp at this location, fixed mounting. */
  yieldPerKwp?: number;
  monthlyPerKwp?: number[];
  /** Optimal tilt PVGIS assumed, degrees. */
  slope?: number;
  source?: string;
}

export declare const ROOF_ASPECT_DEG: Record<string, number>;
export declare const ROOF_SHAPES: Record<string, Array<{ offset: number; share: number }>>;
export declare function roofSurfaces(
  input: ConfigInput,
  panelArea: number
): Array<{ aspect: number; area: number; maxPanels: number }>;
export declare const ROOF_PITCH_DEG: Record<string, number>;
/** Largest array the house can still absorb, in panels. */
export declare function recommendPanels(
  input: ConfigInput,
  catalog?: Catalog,
  solar?: SolarYield
): number;

export declare function estimate(
  input: ConfigInput,
  catalog?: Catalog,
  solar?: SolarYield
): Estimate;
export declare const EXAMPLE_INPUT: ConfigInput;
export declare const DEFAULT_INPUT: ConfigInput;
