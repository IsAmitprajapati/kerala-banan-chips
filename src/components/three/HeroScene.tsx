"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import type { Flavour } from "@/lib/site";
import { drawPackBack, drawPackFront, ensureFonts } from "@/lib/packArt";
import { makeChipGeometry, makeChipMaterials, makePackGeometry, seeded } from "./shared";

type Props = {
  flavour: Flavour;
  scrollRef: RefObject<number>; // 0..1 progress through hero
};

const pointer = { x: 0, y: 0 };

function useWindowPointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function Pack({ flavour, scrollRef }: Props) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef({ target: 0, current: 0 });
  const geo = useMemo(() => makePackGeometry(), []);
  const { viewport } = useThree();
  const mobile = viewport.width < 6;

  const materials = useMemo(() => {
    const front = document.createElement("canvas");
    drawPackFront(front, flavour);
    const back = document.createElement("canvas");
    drawPackBack(back, flavour);
    const ft = new THREE.CanvasTexture(front);
    const bt = new THREE.CanvasTexture(back);
    for (const t of [ft, bt]) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    }
    const edge = new THREE.MeshPhysicalMaterial({ color: flavour.topDark, roughness: 0.4, clearcoat: 1 });
    const make = (map: THREE.Texture) =>
      new THREE.MeshPhysicalMaterial({ map, roughness: 0.32, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.18 });
    return [edge, edge, edge, edge, make(ft), make(bt)];
  }, [flavour]);

  useEffect(() => {
    return () => {
      materials.forEach((m) => {
        (m as THREE.MeshPhysicalMaterial).map?.dispose();
        m.dispose();
      });
    };
  }, [materials]);

  // a full spin whenever the flavour changes
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    spin.current.target += Math.PI * 2;
  }, [flavour]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const s = scrollRef.current ?? 0;
    spin.current.current = THREE.MathUtils.damp(spin.current.current, spin.current.target, 4, dt);
    const idle = Math.sin(state.clock.elapsedTime * 0.6) * 0.25;
    g.rotation.y = spin.current.current + idle + pointer.x * 0.45 + s * Math.PI * 1.2;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.2 + s * 0.4, 4, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -0.08 + pointer.x * 0.05, 4, dt);
    const baseX = mobile ? 0 : viewport.width * 0.2;
    const baseY = mobile ? -viewport.height * 0.22 : 0.15;
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + pointer.x * 0.15, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, baseY - s * 1.5, 3, dt);
    const sc = (mobile ? 0.62 : 1) * (1 - s * 0.25);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, sc, 4, dt));
  });

  return (
    <group ref={group} scale={0.01}>
      <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.6}>
        <mesh geometry={geo} material={materials} />
      </Float>
    </group>
  );
}

function FloatingChips({ count = 26 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => makeChipGeometry(0.3), []);
  const mats = useMemo(() => makeChipMaterials(), []);
  const { viewport } = useThree();
  const data = useMemo(() => {
    const r = seeded(1234);
    const rnd = (a: number, b: number) => a + r() * (b - a);
    return Array.from({ length: count }, () => ({
      pos: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-3, 1.5)),
      rot: new THREE.Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6)),
      spin: new THREE.Vector3(rnd(-0.6, 0.6), rnd(-0.8, 0.8), rnd(-0.4, 0.4)),
      speed: rnd(0.2, 0.6),
      scale: rnd(0.55, 1.25),
      phase: rnd(0, Math.PI * 2),
      depth: rnd(0.3, 1),
    }));
  }, [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const hw = viewport.width / 2 + 0.5;
    const hh = viewport.height / 2 + 0.6;
    data.forEach((d, i) => {
      d.rot.x += d.spin.x * dt;
      d.rot.y += d.spin.y * dt;
      d.rot.z += d.spin.z * dt;
      // slowly drift upward and wrap around
      let y = d.pos.y * hh + ((t * d.speed * 0.6 + d.phase) % (hh * 2));
      if (y > hh) y -= hh * 2;
      dummy.position.set(
        d.pos.x * hw + Math.sin(t * d.speed + d.phase) * 0.3 + pointer.x * 0.4 * d.depth,
        y + pointer.y * 0.3 * d.depth,
        d.pos.z,
      );
      dummy.rotation.copy(d.rot);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={mesh} args={[geo, mats, count]} frustumCulled={false} />;
}

export default function HeroScene({ flavour, scrollRef }: Props) {
  useWindowPointer();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    ensureFonts().then(() => setFontsReady(true));
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {fontsReady && (
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7], fov: 35 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={visible ? "always" : "never"}
          style={{ pointerEvents: "none" }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fff3d6" />
          <directionalLight position={[-5, -2, 2]} intensity={0.6} color="#9fe3a8" />
          <Environment resolution={128}>
            <Lightformer intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} />
            <Lightformer intensity={1.5} color="#ffd27a" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
            <Lightformer intensity={1.2} color="#ffffff" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
          </Environment>
          <Pack flavour={flavour} scrollRef={scrollRef} />
          <FloatingChips />
          <ContactShadows position={[0, -2.3, 0]} opacity={0.3} scale={12} blur={2.8} far={5} color="#5a3a00" />
        </Canvas>
      )}
    </div>
  );
}
