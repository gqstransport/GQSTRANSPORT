export const PLACEHOLDER_IMAGES = {
  transport: "/assets/images/bright_transport.png",
  fleet: "/assets/images/bright_fleet.png",
  machinery: "/assets/images/bright_machinery.png",
  logistics: "/assets/images/bright_logistics.png",
  port: "/assets/images/bright_port.png",
  construction: "/assets/images/bright_construction.png",
  oilGas: "/assets/images/bright_oilgas.png",
  safety: "/assets/images/bright_safety.png",
  quality: "/assets/images/ph_quality.png",
  training: "/assets/images/safety_training_1780042079956.png",
  maintenance: "/assets/images/quality_maintenance_1780041945810.png",
  team: "/assets/images/ph_team.png",
  map: "/assets/images/safety_route_1780042059332.png",
  vision: "/assets/images/quality_action_1_1780041987752.png",
  mission: "/assets/images/quality_action_2_1780042006300.png",
  industry1: "/assets/images/ph_transport.png",
  industry2: "/assets/images/ph_construction.png",
  industry3: "/assets/images/ph_logistics.png",
  heroQuality: "/assets/images/quality_equipment_1780041920414.png",
  heroSafety: "/assets/images/ph_safety.png",
  audit: "/assets/images/quality_inspection_1780041901104.png",
  certification: "/assets/images/quality_action_3_1780042023758.png",
  emergency: "/assets/images/safety_drill_1780042104770.png",
  ppe: "/assets/images/safety_briefing_1780042042561.png",
  heroServices: "/assets/images/ph_port.png",
  heroFleet: "/assets/images/ph_machinery.png",
  flatbed: "/assets/images/fleet_flatbed.png",
  lowbed: "/assets/images/fleet_lowbed.png",
  hiab: "/assets/images/fleet_boom_truck.png",
  excavator: "/assets/images/fleet_excavator.png",
  crane: "/assets/images/fleet_crane.png",
  forklift: "/assets/images/fleet_forklift.png",
  iot: "/assets/images/iot_dashboard_1780041858553.png",
} as const;

export type PlaceholderImageId = keyof typeof PLACEHOLDER_IMAGES;

export function getPlaceholderSrc(id: PlaceholderImageId): string {
  return PLACEHOLDER_IMAGES[id];
}

const CATEGORY_PLACEHOLDERS: Record<string, PlaceholderImageId> = {
  "heavy-transport": "transport",
  "heavy-machinery-rental": "machinery",
  "hiab-boom-truck-services": "construction",
  "project-logistics-support": "logistics",
  "industrial-support-services": "port",
};

export function getCategoryPlaceholder(slug: string): PlaceholderImageId {
  return CATEGORY_PLACEHOLDERS[slug] ?? "transport";
}

export function getServicePlaceholder(slug: string): PlaceholderImageId {
  if (slug.includes("transport") || slug.includes("trailer") || slug.includes("cargo")) return "transport";
  if (slug.includes("machinery") || slug.includes("excavator") || slug.includes("crane") || slug.includes("loader") || slug.includes("forklift") || slug.includes("earthmoving")) return "machinery";
  if (slug.includes("hiab") || slug.includes("boom") || slug.includes("lifting")) return "hiab";
  if (slug.includes("logistics") || slug.includes("port") || slug.includes("barge") || slug.includes("mobilization")) return "logistics";
  if (slug.includes("iot") || slug.includes("telematics")) return "iot";
  if (slug.includes("industrial") || slug.includes("support")) return "port";
  return "fleet";
}

const FLEET_PLACEHOLDERS: Record<string, PlaceholderImageId> = {
  flatbed: "flatbed",
  lowbed: "lowbed",
  "heavy-cargo": "transport",
  "boom-trucks": "hiab",
  excavators: "excavator",
  cranes: "crane",
  "wheel-loaders": "machinery",
  forklifts: "forklift",
  earthmoving: "construction",
};

export function getFleetPlaceholder(id: string): PlaceholderImageId {
  return FLEET_PLACEHOLDERS[id] ?? "fleet";
}

const INDUSTRY_PLACEHOLDERS: PlaceholderImageId[] = ["oilGas", "construction", "industry2", "industry1", "port", "industry3"];

export function getIndustryPlaceholder(index: number): PlaceholderImageId {
  return INDUSTRY_PLACEHOLDERS[index % INDUSTRY_PLACEHOLDERS.length];
}
