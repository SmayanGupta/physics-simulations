import {
  RINGS,
  CASSINI_DIVISION,
  MOONS,
  SATURN_RADIUS_KM,
  ROCHE_RIGID_KM,
  ROCHE_FLUID_KM,
} from "./data";

const fmt = (km: number) => `${Math.round(km / 1000).toLocaleString("en-GB")}k km`;

/** Saturn's rings, moons and Roche limits drawn to scale along one line. */
export function scaleChartSvg(): string {
  const W = 1000;
  const H = 300;
  const left = 30;
  const right = 970;
  const maxKm = 195_000;
  const x = (km: number) => left + (km / maxKm) * (right - left);
  const ringY = 170;
  const ringH = 46;

  const planet = `<circle cx="${x(0)}" cy="${ringY}" r="${x(SATURN_RADIUS_KM) - x(0)}" class="sc-planet" />`;

  const rocheBand = `
    <rect x="${x(ROCHE_RIGID_KM)}" y="40" width="${x(ROCHE_FLUID_KM) - x(ROCHE_RIGID_KM)}" height="220" class="sc-roche-band" />
    <line x1="${x(ROCHE_RIGID_KM)}" x2="${x(ROCHE_RIGID_KM)}" y1="40" y2="260" class="sc-roche-line" />
    <line x1="${x(ROCHE_FLUID_KM)}" x2="${x(ROCHE_FLUID_KM)}" y1="40" y2="260" class="sc-roche-line" />
    <text x="${x(ROCHE_RIGID_KM) + 6}" y="54" class="sc-label sc-label--sage">rigid limit · ${fmt(ROCHE_RIGID_KM)}</text>
    <text x="${x(ROCHE_FLUID_KM) - 6}" y="54" class="sc-label sc-label--sage" text-anchor="end">fluid limit · ${fmt(ROCHE_FLUID_KM)}</text>`;

  const rings = RINGS.map((r) => {
    const w = Math.max(x(r.outer) - x(r.inner), 2);
    const cx = (x(r.inner) + x(r.outer)) / 2;
    return `
      <rect x="${x(r.inner)}" y="${ringY - ringH / 2}" width="${w}" height="${ringH}" class="sc-ring" style="opacity:${r.opacity}" />
      <text x="${cx}" y="${ringY + ringH / 2 + 20}" class="sc-label" text-anchor="middle">${r.name}</text>`;
  }).join("");

  const cassini = `<text x="${(x(CASSINI_DIVISION.inner) + x(CASSINI_DIVISION.outer)) / 2}" y="${ringY - ringH / 2 - 10}" class="sc-label sc-label--small" text-anchor="middle">Cassini gap</text>`;

  let level = 0;
  const moons = MOONS.map((m) => {
    const mx = x(m.distance);
    let label = "";
    if (m.labelled) {
      const ly = level % 2 === 0 ? 104 : 84;
      level++;
      label = `
        <line x1="${mx}" x2="${mx}" y1="${ly + 4}" y2="${ringY - ringH / 2 - 4}" class="sc-leader" />
        <text x="${mx}" y="${ly}" class="sc-label sc-label--dark" text-anchor="middle">${m.name}</text>`;
    }
    return `${label}<circle cx="${mx}" cy="${ringY}" r="${m.name === "Mimas" ? 5 : 3}" class="sc-moon" />`;
  }).join("");

  const ticks = [0, 50_000, 100_000, 150_000]
    .map(
      (km) => `
      <line x1="${x(km)}" x2="${x(km)}" y1="272" y2="278" class="sc-axis" />
      <text x="${x(km)}" y="294" class="sc-label sc-label--small" text-anchor="middle">${km === 0 ? "centre" : fmt(km)}</text>`,
    )
    .join("");

  return `
  <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scale drawing of Saturn's rings, moons and Roche limits">
    ${rocheBand}
    ${planet}
    <text x="${x(SATURN_RADIUS_KM) / 2 + 10}" y="${ringY + 5}" class="sc-label sc-label--planet" text-anchor="middle">Saturn</text>
    ${rings}
    ${cassini}
    ${moons}
    <line x1="${left}" x2="${right}" y1="275" y2="275" class="sc-axis" />
    ${ticks}
  </svg>`;
}

interface Stage {
  title: string;
  body: string;
  icon: string;
}

const planetArc = `<circle cx="-30" cy="40" r="52" class="ti-planet" />`;
const roche = `<line x1="74" x2="74" y1="0" y2="80" class="ti-roche" />`;

function dots(points: [number, number][], r = 2.4, cls = "ti-dot"): string {
  return points.map(([px, py]) => `<circle cx="${px}" cy="${py}" r="${r}" class="${cls}" />`).join("");
}

function arcDots(cx: number, cy: number, radius: number, from: number, to: number, n: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const a = from + ((to - from) * i) / (n - 1);
    const jitter = ((i * 37) % 7) - 3;
    return [cx + (radius + jitter) * Math.cos(a), cy + (radius + jitter) * Math.sin(a)] as [number, number];
  });
}

export const STAGES: Stage[] = [
  {
    title: "Drift inward",
    body: "Tides between the moon and the planet slowly shrink its orbit over millions of years. It edges closer, still in one piece.",
    icon: `${planetArc}${roche}<circle cx="128" cy="40" r="13" class="ti-moon" /><path d="M108 24 Q 96 12 84 22" class="ti-arrow" marker-end="url(#ti-arr)" />`,
  },
  {
    title: "Stretch",
    body: "Near the Roche limit the tidal pull turns the moon into an egg shape, its long axis pointing straight at the planet.",
    icon: `${planetArc}${roche}<ellipse cx="104" cy="40" rx="26" ry="11" class="ti-moon" />`,
  },
  {
    title: "Peel apart",
    body: "Once inside, loose material escapes from the two pointed ends first. The moon doesn't explode; it sheds.",
    icon: `${planetArc}${roche}<ellipse cx="104" cy="40" rx="20" ry="10" class="ti-moon" />${dots([[76, 36], [68, 42], [60, 35], [132, 44], [139, 38], [146, 46]])}`,
  },
  {
    title: "Smear into an arc",
    body: "Pieces closer to the planet orbit faster than pieces farther out, so the debris stretches into a long curved stream.",
    icon: `${planetArc}${roche}${dots(arcDots(-30, 40, 80, -0.5, 0.5, 13))}<circle cx="112" cy="40" r="5" class="ti-moon" />`,
  },
  {
    title: "Flatten into a ring",
    body: "Bits bump into each other and lose energy. Over many orbits the stream spreads all the way round and settles into a thin, flat disc.",
    icon: `<ellipse cx="80" cy="40" rx="70" ry="22" class="ti-ring" /><ellipse cx="80" cy="40" rx="52" ry="15" class="ti-ring ti-ring--faint" /><circle cx="80" cy="40" r="16" class="ti-planet" />`,
  },
  {
    title: "Sort at the line",
    body: "Inside the Roche limit, material can't clump back together, so it stays a ring. Anything that spreads outside can gather into small new moons.",
    icon: `${planetArc}${roche}${dots(arcDots(-30, 40, 72, -0.55, 0.55, 11))}<circle cx="120" cy="34" r="8" class="ti-moon" />${dots([[104, 54], [136, 52]], 2)}`,
  },
];

const ARROW_DEFS = `<defs>
  <marker id="ti-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0,0 L10,5 L0,10 z" class="ti-arrowhead" />
  </marker>
</defs>`;

export function timelineHtml(): string {
  return STAGES.map(
    (s, i) => `
    <article class="stage">
      <svg viewBox="0 0 160 80" class="stage__icon" aria-hidden="true">
        ${s.icon.includes("ti-arr") ? ARROW_DEFS : ""}
        ${s.icon}
      </svg>
      <span class="stage__num">${String(i + 1).padStart(2, "0")}</span>
      <h3>${s.title}</h3>
      <p>${s.body}</p>
    </article>`,
  ).join("");
}

