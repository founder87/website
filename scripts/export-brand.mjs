// Raster exports rendered directly from the vector Sun Moth SVG masters (public/brand/logo-gold.svg & mark-gold.svg).
// Run from website/ after updating the vector masters.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const output = new URL("../public/brand/", import.meta.url);
await mkdir(output, { recursive: true });
const path = name => new URL(name, output).pathname;

const logoSvg = path("logo-gold.svg");
const markSvg = path("mark-gold.svg");

// High-DPI 2x Retina WebP fallback rendered straight from the vector master.
await sharp(logoSvg, { density: 300 })
  .resize(1376)
  .webp({ quality: 98, alphaQuality: 100 })
  .toFile(path("logo-gold.webp"));

// Crisp square icons from the Sun Moth vector mark with subtle margin on obsidian.
async function renderSquareMark(size, padRatio = 0.08) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const markPng = await sharp(markSvg, { density: 300 })
    .resize(inner, inner, { fit: "contain", background: { r: 9, g: 8, b: 7, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: "#090807" } })
    .composite([{ input: markPng, gravity: "center" }])
    .flatten({ background: "#090807" })
    .png()
    .toBuffer();
}

await writeFile(path("favicon-gold.png"), await renderSquareMark(256, 0.06));
await writeFile(path("icon-512.png"), await renderSquareMark(512, 0.08));
await writeFile(path("apple-touch-icon.png"), await renderSquareMark(180, 0.1));
const png32 = await renderSquareMark(32, 0.04);
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(32, 6);
icoHeader.writeUInt8(32, 7);
icoHeader.writeUInt8(0, 8);
icoHeader.writeUInt8(0, 9);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(png32.length, 14);
icoHeader.writeUInt32LE(22, 18);
await writeFile(new URL("../public/favicon.ico", import.meta.url), Buffer.concat([icoHeader, png32]));
const socialBackdropSvg = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="studioGlow" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#d8a650" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="#5c3616" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#090807" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#090807"/>
  <rect width="1200" height="630" fill="url(#studioGlow)"/>
  <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#d8a650" stroke-opacity="0.24" stroke-width="1.5"/>
</svg>
`);
const socialLockup = await sharp(logoSvg, { density: 300 })
  .resize(840, 460, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
await sharp(socialBackdropSvg)
  .composite([{ input: socialLockup, gravity: "center" }])
  .flatten({ background: "#090807" })
  .png()
  .toFile(path("social.png"));

const hexPoints = (cx, cy, r) => {
  const dx = Math.round(r * 0.5);
  const dy = Math.round(r * 0.8660254);
  return `${cx + r},${cy} ${cx + dx},${cy + dy} ${cx - dx},${cy + dy} ${cx - r},${cy} ${cx - dx},${cy - dy} ${cx + dx},${cy - dy}`;
};
const innerRing = [
  [600, 197], [600, 433], [498, 256], [702, 256], [498, 374], [702, 374],
];
const midRing = [
  [396, 197], [804, 197], [396, 315], [804, 315], [396, 433], [804, 433],
  [498, 138], [702, 138], [498, 492], [702, 492],
];
const theGridCardSvg = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="gridGlow" cx="50%" cy="48%" r="55%">
      <stop offset="0%" stop-color="#5ec8e5" stop-opacity="0.22"/>
      <stop offset="52%" stop-color="#19465e" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#070b0f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="coreGlow" cx="50%" cy="50%" r="28%">
      <stop offset="0%" stop-color="#d8a650" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#d8a650" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#070b0f"/>
  <rect width="1200" height="630" fill="url(#gridGlow)"/>
  <rect width="1200" height="630" fill="url(#coreGlow)"/>
  <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#6bcce8" stroke-opacity="0.28" stroke-width="1.5"/>
  <g fill="none">
    <circle cx="600" cy="315" r="250" stroke="#6bcce8" stroke-opacity="0.12" stroke-width="1"/>
    <circle cx="600" cy="315" r="192" stroke="#6bcce8" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="5 9"/>
    <line x1="120" y1="315" x2="1080" y2="315" stroke="#6bcce8" stroke-opacity="0.12" stroke-width="1"/>
    ${midRing.map(([cx, cy]) => `<polygon points="${hexPoints(cx, cy, 68)}" stroke="#6bcce8" stroke-opacity="0.14" stroke-width="1"/>`).join("")}
    ${innerRing.map(([cx, cy]) => `
      <line x1="600" y1="315" x2="${cx}" y2="${cy}" stroke="#d8a650" stroke-opacity="0.26" stroke-width="1.2"/>
      <polygon points="${hexPoints(cx, cy, 68)}" stroke="#7ce0f5" stroke-opacity="0.34" stroke-width="1.4" fill="#5ec8e5" fill-opacity="0.04"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#e8bc6a" fill-opacity="0.65"/>
    `).join("")}
    <polygon points="${hexPoints(600, 315, 68)}" stroke="#e8bc6a" stroke-opacity="0.58" stroke-width="2" fill="#d8a650" fill-opacity="0.08"/>
    <polygon points="${hexPoints(600, 315, 44)}" stroke="#8ce6fa" stroke-opacity="0.42" stroke-width="1.2"/>
  </g>
  <text x="96" y="108" fill="#6bcce8" font-family="monospace" font-size="16" letter-spacing="4">HEX-FORTRESS TOWER DEFENSE · ROGUELITE</text>
  <text x="1104" y="108" fill="#f0d5a3" font-family="monospace" font-size="16" letter-spacing="4" text-anchor="end">COMING SOON</text>
  <line x1="96" y1="132" x2="1104" y2="132" stroke="#d6edf7" stroke-opacity="0.18" stroke-width="1"/>
  <text x="600" y="352" fill="#f3efe6" font-family="Georgia, 'Times New Roman', serif" font-size="112" letter-spacing="8" text-anchor="middle">THE GRID</text>
  <line x1="96" y1="498" x2="1104" y2="498" stroke="#d6edf7" stroke-opacity="0.18" stroke-width="1"/>
  <text x="96" y="534" fill="#a69e92" font-family="monospace" font-size="15" letter-spacing="4">SOLIVANT STUDIOS</text>
  <text x="1104" y="534" fill="#d8a650" font-family="monospace" font-size="15" letter-spacing="4" text-anchor="end">INITIAL RELEASE</text>
</svg>
`);
await sharp(theGridCardSvg).png().toFile(path("social-the-grid.png"));
console.log("Exported approved Sun Moth branding to public/brand/.");
