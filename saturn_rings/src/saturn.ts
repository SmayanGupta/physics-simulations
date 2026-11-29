import { RINGS, CASSINI_DIVISION, SATURN_RADIUS_KM } from "./data";

/** Draws a tilted Saturn with rings as an SVG string. */
export function saturnSvg(): string {
  const planetR = 120;
  const scale = planetR / SATURN_RADIUS_KM;
  const tilt = -18;
  const squash = 0.26;

  const ringColour: Record<string, string> = {
    D: "#A9BB98",
    C: "#B9C8AA",
    B: "#E4EADC",
    A: "#C9D5BC",
    F: "#E4EADC",
  };

  const ringCircles = RINGS.map((ring) => {
    const mid = ((ring.inner + ring.outer) / 2) * scale;
    const width = Math.max((ring.outer - ring.inner) * scale, 1.2);
    return `<circle r="${mid.toFixed(1)}" fill="none" stroke="${ringColour[ring.name]}" stroke-opacity="${ring.opacity}" stroke-width="${width.toFixed(1)}" />`;
  }).join("");

  // A few faint ringlets inside the B ring for texture
  const ringlets = Array.from({ length: 9 }, (_, i) => {
    const r = (94_000 + i * 2_600) * scale;
    return `<circle r="${r.toFixed(1)}" fill="none" stroke="#34412F" stroke-opacity="0.18" stroke-width="0.8" />`;
  }).join("");

  const cassiniMid = ((CASSINI_DIVISION.inner + CASSINI_DIVISION.outer) / 2) * scale;
  const ringGroup = (clipId: string) => `
    <g clip-path="url(#${clipId})">
      <g transform="translate(300 300) rotate(${tilt}) scale(1 ${squash})">
        ${ringCircles}
        ${ringlets}
        <circle r="${cassiniMid.toFixed(1)}" fill="none" stroke="#1A211C" stroke-opacity="0.35" stroke-width="2" />
      </g>
    </g>`;

  const bands = [
    { y: -120, h: 26, c: "#CDB98F" },
    { y: -78, h: 18, c: "#E8DBBB" },
    { y: -48, h: 30, c: "#C7B289" },
    { y: -6, h: 14, c: "#E3D3AE" },
    { y: 18, h: 34, c: "#D2BF97" },
    { y: 64, h: 18, c: "#BFA97F" },
    { y: 92, h: 40, c: "#CDB98F" },
  ]
    .map((b) => `<rect x="-160" y="${b.y}" width="320" height="${b.h}" fill="${b.c}" />`)
    .join("");

  return `
  <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="clip-back">
        <path d="${halfPlane(tilt, "back")}" />
      </clipPath>
      <clipPath id="clip-front">
        <path d="${halfPlane(tilt, "front")}" />
      </clipPath>
      <clipPath id="clip-planet"><circle r="${planetR}" /></clipPath>
      <radialGradient id="shade" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#FFF8E6" stop-opacity="0.35" />
        <stop offset="55%" stop-color="#000" stop-opacity="0" />
        <stop offset="100%" stop-color="#0E120F" stop-opacity="0.65" />
      </radialGradient>
    </defs>
    ${ringGroup("clip-back")}
    <g transform="translate(300 300) rotate(${tilt})">
      <g clip-path="url(#clip-planet)">
        <circle r="${planetR}" fill="#E3D3AE" />
        <g transform="scale(${(planetR / 150).toFixed(3)})">${bands}</g>
        <ellipse cx="0" cy="${(planetR * 0.55).toFixed(0)}" rx="${planetR + 20}" ry="14" fill="#1A211C" opacity="0.22" />
      </g>
      <circle r="${planetR}" fill="url(#shade)" />
    </g>
    ${ringGroup("clip-front")}
  </svg>`;
}

/** A big half-plane, split along the ring's tilted major axis. */
function halfPlane(tiltDeg: number, side: "back" | "front"): string {
  const t = (tiltDeg * Math.PI) / 180;
  const ux = Math.cos(t);
  const uy = Math.sin(t);
  // normal pointing "down" in the tilted frame
  const nx = -uy;
  const ny = ux;
  const s = side === "front" ? 1 : -1;
  const L = 800;
  const cx = 300;
  const cy = 300;
  const p1 = [cx - ux * L, cy - uy * L];
  const p2 = [cx + ux * L, cy + uy * L];
  const p3 = [p2[0] + s * nx * L, p2[1] + s * ny * L];
  const p4 = [p1[0] + s * nx * L, p1[1] + s * ny * L];
  return `M${p1.join(" ")} L${p2.join(" ")} L${p3.join(" ")} L${p4.join(" ")} Z`;
}
