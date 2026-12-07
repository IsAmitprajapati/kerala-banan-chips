import * as THREE from "three";
import { drawChipTexture } from "@/lib/packArt";

let chipTex: THREE.CanvasTexture | null = null;

/** One shared chip texture for every chip in every canvas. */
export function getChipTexture() {
  if (chipTex) return chipTex;
  const c = document.createElement("canvas");
  drawChipTexture(c);
  chipTex = new THREE.CanvasTexture(c);
  chipTex.colorSpace = THREE.SRGBColorSpace;
  chipTex.anisotropy = 4;
  return chipTex;
}

/** A thin disc, slightly cupped and wavy like a real fried banana slice. */
export function makeChipGeometry(radius = 0.3, thetaStart = 0, thetaLength = Math.PI * 2, segments = 40) {
  const geo = new THREE.CylinderGeometry(radius, radius, radius * 0.08, segments, 1, false, thetaStart, thetaLength);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r2 = (v.x * v.x + v.z * v.z) / (radius * radius);
    const a = Math.atan2(v.z, v.x);
    v.y += r2 * radius * 0.28 + Math.sin(a * 3) * r2 * radius * 0.05; // cup + wave
    v.x *= 1.08;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function makeChipMaterials() {
  const tex = getChipTexture();
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0 });
  const edge = new THREE.MeshStandardMaterial({ color: "#C8861A", roughness: 0.7 });
  return [edge, face, face]; // side, top cap, bottom cap
}

/** Pillow-shaped pack: a subdivided box whose thickness tapers to sealed edges. */
export function makePackGeometry(w = 2, h = 3, d = 0.55) {
  const geo = new THREE.BoxGeometry(w, h, d, 48, 64, 4);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = Math.abs(x / (w / 2));
    const ny = Math.abs(y / (h / 2));
    const px = Math.pow(Math.max(0, 1 - Math.pow(nx, 3)), 0.5);
    const py = Math.pow(Math.max(0, 1 - Math.pow(ny, 6)), 0.6);
    const puff = px * py;
    const wrinkle = Math.sin(y * 9 + x * 2) * 0.008 * puff;
    pos.setXYZ(i, x * (1 - 0.035 * (1 - py)), y, z * puff + Math.sign(z) * wrinkle);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Tiny procedural "crunch" sound using filtered noise (no audio file). */
export function playCrunch() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const dur = 0.35;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const crackle = Math.random() > 0.97 ? 1 : 0.25;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3) * crackle;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2400;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0.6;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    src.onended = () => ctx.close();
  } catch {
    /* audio is optional */
  }
}

/** Deterministic pseudo-random generator (keeps renders pure). */
export function seeded(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
