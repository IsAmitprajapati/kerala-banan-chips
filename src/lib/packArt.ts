// Procedural artwork for the chip pack and the banana chip itself, drawn on a
// 2D canvas. Used as a 3D texture (three.js) and as flat images in cards, so
// there are no heavy image assets for the packs.
import { brand, type Flavour } from "./site";

export const PACK_W = 1024;
export const PACK_H = 1536;

function cssFont(varName: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v || fallback;
}

export async function ensureFonts() {
  if (typeof document === "undefined") return;
  const display = cssFont("--nf-display", "Impact");
  const script = cssFont("--nf-script", "cursive");
  try {
    await Promise.all([
      document.fonts.load(`120px ${display}`),
      document.fonts.load(`60px ${script}`),
    ]);
    await document.fonts.ready;
  } catch {
    /* fonts are a nice-to-have */
  }
}

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 120;
}

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function palm(ctx: CanvasRenderingContext2D, x: number, baseY: number, h: number, lean: number) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineWidth = h * 0.06;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  const topX = x + lean * h;
  const topY = baseY - h;
  ctx.quadraticCurveTo(x + lean * h * 0.2, baseY - h * 0.5, topX, topY);
  ctx.stroke();
  // fronds
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI + (i / 6) * Math.PI + (i % 2 ? 0.15 : -0.1);
    const len = h * (0.5 + (i % 3) * 0.08);
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    const ex = topX + Math.cos(a) * len;
    const ey = topY + Math.sin(a) * len * 0.55 + len * 0.35;
    ctx.quadraticCurveTo(topX + Math.cos(a) * len * 0.5, topY - len * 0.25, ex, ey);
    ctx.lineWidth = h * 0.045;
    ctx.stroke();
  }
  ctx.restore();
}

function chip(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot: number, tint: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const g = ctx.createRadialGradient(-rx * 0.2, -ry * 0.3, 2, 0, 0, rx);
  g.addColorStop(0, "#FFF3B0");
  g.addColorStop(0.55, tint);
  g.addColorStop(1, "#B9770E");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(140,80,10,0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "rgba(120,70,10,0.35)";
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * rx * 0.18, Math.sin(a) * ry * 0.18, rx * 0.08, ry * 0.05, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function kathakali(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  // halo crown (kireedam)
  const rings = ["#C62828", "#F6C431", "#1F5E2A", "#F6C431", "#C62828"];
  rings.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(0, -150, 150 - i * 22, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#FFF6DB";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 128, -150 + Math.sin(a) * 128, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // crown front band
  ctx.fillStyle = "#F6C431";
  ctx.beginPath();
  ctx.moveTo(-95, -60);
  ctx.quadraticCurveTo(0, -150, 95, -60);
  ctx.lineTo(80, -30);
  ctx.quadraticCurveTo(0, -100, -80, -30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#C62828";
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * 30, -70 - (2 - Math.abs(i)) * 10, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  // body (red jacket + white scarf)
  ctx.fillStyle = "#C62828";
  ctx.beginPath();
  ctx.moveTo(-150, 330);
  ctx.quadraticCurveTo(-170, 130, -60, 90);
  ctx.lineTo(60, 90);
  ctx.quadraticCurveTo(170, 130, 150, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF6DB";
  ctx.fillRect(-150, 120, 40, 210);
  ctx.fillRect(110, 120, 40, 210);
  // necklace
  ctx.strokeStyle = "#F6C431";
  ctx.lineWidth = 14;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 90, 50 + i * 26, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // chutti (white frame)
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(0, 22, 100, 105, 0, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = "#C62828";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 22, 92, 96, 0, 0.1, Math.PI - 0.1);
  ctx.stroke();
  // green face
  ctx.fillStyle = "#2FA84F";
  ctx.beginPath();
  ctx.ellipse(0, 0, 76, 92, 0, 0, Math.PI * 2);
  ctx.fill();
  // forehead mark
  ctx.fillStyle = "#F6C431";
  ctx.beginPath();
  ctx.moveTo(0, -80);
  ctx.lineTo(14, -45);
  ctx.lineTo(-14, -45);
  ctx.fill();
  // eyes
  for (const d of [-1, 1]) {
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.moveTo(d * 12, -30);
    ctx.quadraticCurveTo(d * 40, -48, d * 66, -26);
    ctx.lineTo(d * 64, -22);
    ctx.quadraticCurveTo(d * 40, -40, d * 12, -26);
    ctx.fill();
    ctx.fillStyle = "#FFE3E3";
    ctx.beginPath();
    ctx.ellipse(d * 38, -12, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.arc(d * 36, -12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(d * 14, -12);
    ctx.lineTo(d * 70, -18);
    ctx.stroke();
  }
  // nose + lips
  ctx.fillStyle = "#1E7D3A";
  ctx.beginPath();
  ctx.ellipse(0, 18, 10, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#D62828";
  ctx.beginPath();
  ctx.moveTo(-34, 50);
  ctx.quadraticCurveTo(0, 38, 34, 50);
  ctx.quadraticCurveTo(0, 74, -34, 50);
  ctx.fill();
  ctx.restore();
}

/** Front of the pack. */
export function drawPackFront(canvas: HTMLCanvasElement, f: Flavour) {
  canvas.width = PACK_W;
  canvas.height = PACK_H;
  const ctx = canvas.getContext("2d")!;
  const display = cssFont("--nf-display", "Impact");
  const script = cssFont("--nf-script", "cursive");
  const dark = isDark(f.top);
  const ink = dark ? "#FFF6DB" : "#174A20";

  // background
  const g = ctx.createLinearGradient(0, 0, 0, PACK_H);
  g.addColorStop(0, f.top);
  g.addColorStop(0.7, f.topDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PACK_W, PACK_H);

  // faint houseboat / town line pattern
  ctx.globalAlpha = 0.09;
  ctx.strokeStyle = dark ? "#fff" : "#6b3b00";
  ctx.lineWidth = 3;
  const r = rand(7);
  for (let row = 0; row < 6; row++) {
    const y = 300 + row * 120;
    ctx.beginPath();
    for (let x = 0; x < PACK_W; x += 60) {
      const h = 30 + r() * 40;
      ctx.moveTo(x, y);
      ctx.lineTo(x + 30, y - h);
      ctx.lineTo(x + 60, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // sunburst behind kathakali
  ctx.save();
  ctx.translate(770, 800);
  ctx.fillStyle = dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.18)";
  for (let i = 0; i < 18; i++) {
    ctx.rotate((Math.PI * 2) / 18);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-40, -600);
    ctx.lineTo(40, -600);
    ctx.fill();
  }
  ctx.restore();

  // crimp bands
  for (const y of [0, PACK_H - 70]) {
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.fillRect(0, y, PACK_W, 70);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    for (let x = 0; x < PACK_W; x += 16) ctx.fillRect(x, y, 6, 70);
  }

  // logo badge
  ctx.fillStyle = "#1F7A33";
  ctx.beginPath();
  ctx.arc(512, 270, 140, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FFF6DB";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(512, 270, 124, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#FFF6DB";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const words = brand.name.split(" ");
  ctx.font = `68px ${display}`;
  ctx.fillText(words[0] ?? "", 512, 240);
  ctx.fillText(words.slice(1).join(" "), 512, 310);

  // veg mark
  ctx.strokeStyle = "#1F7A33";
  ctx.lineWidth = 6;
  ctx.fillStyle = "#fff";
  ctx.fillRect(880, 110, 70, 70);
  ctx.strokeRect(880, 110, 70, 70);
  ctx.fillStyle = "#1F7A33";
  ctx.beginPath();
  ctx.arc(915, 145, 20, 0, Math.PI * 2);
  ctx.fill();

  // title
  ctx.textAlign = "left";
  ctx.fillStyle = ink;
  ctx.shadowColor = "rgba(0,0,0,0.18)";
  ctx.shadowOffsetY = 6;
  ctx.font = `150px ${display}`;
  ctx.fillText("KERALA", 70, 530);
  ctx.font = `128px ${display}`;
  ctx.fillText("BANANA", 70, 660);
  ctx.fillText("CHIPS", 70, 785);
  ctx.shadowColor = "transparent";

  // ribbon
  ctx.fillStyle = "#1F5E2A";
  ctx.beginPath();
  ctx.moveTo(50, 850);
  ctx.lineTo(470, 850);
  ctx.lineTo(440, 890);
  ctx.lineTo(470, 930);
  ctx.lineTo(50, 930);
  ctx.lineTo(80, 890);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF6DB";
  ctx.font = `60px ${script}`;
  ctx.textAlign = "center";
  ctx.fillText(f.subtitle, 262, 893);

  // kathakali
  kathakali(ctx, 770, 830, 0.95);

  // round badge
  ctx.save();
  ctx.translate(190, 1060);
  ctx.rotate(-0.2);
  ctx.fillStyle = "#1F7A33";
  ctx.beginPath();
  ctx.arc(0, 0, 105, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FFF6DB";
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 90, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#FFF6DB";
  ctx.font = `40px ${display}`;
  ctx.fillText("SUPER", 0, -30);
  ctx.fillText("THIN", 0, 10);
  ctx.font = `32px ${script}`;
  ctx.fillText("chips", 0, 50);
  ctx.restore();

  // palms
  ctx.strokeStyle = "#174A20";
  const pr = rand(3);
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 120 + pr() * 40;
    palm(ctx, x, 1190, 110 + pr() * 90, (pr() - 0.5) * 0.4);
  }

  // green bottom wave
  ctx.fillStyle = f.bottom;
  ctx.beginPath();
  ctx.moveTo(0, 1180);
  ctx.bezierCurveTo(300, 1120, 650, 1240, PACK_W, 1160);
  ctx.lineTo(PACK_W, PACK_H);
  ctx.lineTo(0, PACK_H);
  ctx.closePath();
  ctx.fill();

  // chip pile
  const cr = rand(11);
  for (let i = 0; i < 46; i++) {
    const x = 120 + cr() * 780;
    const y = 1300 + (cr() - 0.5) * 140 * (1 - Math.abs(x - 512) / 600);
    chip(ctx, x, y, 52 + cr() * 22, 34 + cr() * 14, cr() * Math.PI, f.chip);
  }

  // weight
  ctx.fillStyle = "#FFF6DB";
  ctx.textAlign = "right";
  ctx.font = `44px ${display}`;
  ctx.fillText(`NET WT. ${f.weight.toUpperCase()}`, 960, 1440);
  ctx.textAlign = "left";
  ctx.font = `40px ${display}`;
  ctx.fillText(f.name.toUpperCase(), 64, 1440);
}

/** Back of the pack: simpler, with story + nutrition box. */
export function drawPackBack(canvas: HTMLCanvasElement, f: Flavour) {
  canvas.width = PACK_W / 2;
  canvas.height = PACK_H / 2;
  const ctx = canvas.getContext("2d")!;
  const display = cssFont("--nf-display", "Impact");
  const W = canvas.width, H = canvas.height;
  ctx.fillStyle = f.bottom;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = f.top;
  ctx.fillRect(0, 0, W, 150);
  ctx.fillStyle = isDark(f.top) ? "#FFF6DB" : "#174A20";
  ctx.font = `48px ${display}`;
  ctx.textAlign = "center";
  ctx.fillText(brand.name.toUpperCase(), W / 2, 100);
  ctx.fillStyle = "#FFF6DB";
  ctx.font = `34px ${display}`;
  ctx.fillText("NUTRITION / 30g", W / 2, 220);
  ctx.strokeStyle = "#FFF6DB";
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 250, W - 120, 300);
  const rows = [["Energy", "158 kcal"], ["Fat", "9.8 g"], ["Carbs", "17 g"], ["Protein", "0.6 g"], ["Sodium", "62 mg"]];
  ctx.font = `26px ${display}`;
  rows.forEach(([k, v], i) => {
    ctx.textAlign = "left";
    ctx.fillText(k, 80, 300 + i * 55);
    ctx.textAlign = "right";
    ctx.fillText(v, W - 80, 300 + i * 55);
  });
  ctx.textAlign = "center";
  ctx.font = `28px ${display}`;
  ctx.fillText("FRIED IN 100% COCONUT OIL", W / 2, 620);
  ctx.fillText("MADE IN KERALA", W / 2, 670);
}

/** Top-down texture of a single banana chip. */
export function drawChipTexture(canvas: HTMLCanvasElement, tint = "#F2C94C") {
  const S = 256;
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
  g.addColorStop(0, "#FFF0A8");
  g.addColorStop(0.5, tint);
  g.addColorStop(0.86, "#D9961F");
  g.addColorStop(1, "#9A5A08");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // seed core
  ctx.fillStyle = "rgba(120,70,10,0.45)";
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    ctx.beginPath();
    ctx.ellipse(S / 2 + Math.cos(a) * 16, S / 2 + Math.sin(a) * 16, 12, 6, a, 0, Math.PI * 2);
    ctx.fill();
  }
  // radial fibres + speckles
  const r = rand(5);
  ctx.strokeStyle = "rgba(170,110,20,0.18)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    const a = r() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(S / 2 + Math.cos(a) * 30, S / 2 + Math.sin(a) * 30);
    ctx.lineTo(S / 2 + Math.cos(a) * 110, S / 2 + Math.sin(a) * 110);
    ctx.stroke();
  }
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = `rgba(${r() > 0.5 ? "255,250,220" : "150,90,10"},${0.15 + r() * 0.25})`;
    ctx.beginPath();
    ctx.arc(r() * S, r() * S, 1 + r() * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Flat pack image as a data URL, for 2D cards. */
export function packDataUrl(f: Flavour) {
  const c = document.createElement("canvas");
  drawPackFront(c, f);
  return c.toDataURL("image/webp", 0.85);
}
