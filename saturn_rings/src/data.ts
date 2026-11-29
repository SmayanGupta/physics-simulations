// Distances are measured from Saturn's centre, in kilometres.

export const SATURN_RADIUS_KM = 60_268;
export const SATURN_DENSITY = 0.687; // g/cm³
export const ICE_DENSITY = 0.92; // g/cm³

/** Roche limit: d = k · R · (ρ_planet / ρ_moon)^(1/3) */
export function rocheLimit(k: number, planetRadius: number, planetDensity: number, moonDensity: number): number {
  return k * planetRadius * Math.cbrt(planetDensity / moonDensity);
}

export const RIGID_K = 1.26;
export const FLUID_K = 2.44;

export const ROCHE_RIGID_KM = rocheLimit(RIGID_K, SATURN_RADIUS_KM, SATURN_DENSITY, ICE_DENSITY);
export const ROCHE_FLUID_KM = rocheLimit(FLUID_K, SATURN_RADIUS_KM, SATURN_DENSITY, ICE_DENSITY);

export interface Ring {
  name: string;
  inner: number;
  outer: number;
  /** 0–1, how bright / dense the ring looks */
  opacity: number;
}

export const RINGS: Ring[] = [
  { name: "D", inner: 66_900, outer: 74_510, opacity: 0.18 },
  { name: "C", inner: 74_658, outer: 92_000, opacity: 0.42 },
  { name: "B", inner: 92_000, outer: 117_580, opacity: 0.95 },
  { name: "A", inner: 122_170, outer: 136_775, opacity: 0.7 },
  { name: "F", inner: 140_000, outer: 140_400, opacity: 0.8 },
];

export const CASSINI_DIVISION = { inner: 117_580, outer: 122_170 };

export interface Moon {
  name: string;
  distance: number;
  labelled: boolean;
}

export const MOONS: Moon[] = [
  { name: "Pan", distance: 133_584, labelled: true },
  { name: "Daphnis", distance: 136_505, labelled: false },
  { name: "Atlas", distance: 137_670, labelled: false },
  { name: "Prometheus", distance: 139_380, labelled: false },
  { name: "Pandora", distance: 141_720, labelled: false },
  { name: "Epimetheus", distance: 151_410, labelled: false },
  { name: "Janus", distance: 151_460, labelled: true },
  { name: "Mimas", distance: 185_540, labelled: true },
];
