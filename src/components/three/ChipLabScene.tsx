"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { makeChipGeometry, makeChipMaterials, playCrunch, seeded } from "./shared";

const SHARDS = 7;

function BreakableChip({ broken, onToggle }: { broken: boolean; onToggle: () => void }) {
  const mats = useMemo(() => makeChipMaterials(), []);
  const shards = useMemo(() => {
    const rnd = seeded(42);
    const out = [] as { geo: THREE.BufferGeometry; dir: THREE.Vector3; spin: THREE.Vector3 }[];
    let start = 0;
    for (let i = 0; i < SHARDS; i++) {
      const len = ((Math.PI * 2) / SHARDS) * (0.75 + rnd() * 0.5);
      const thisLen = i === SHARDS - 1 ? Math.PI * 2 - start : len;
      const mid = start + thisLen / 2;
      out.push({
        geo: makeChipGeometry(1.2, start, thisLen, 24),
        // cylinder theta runs from +z towards +x
        dir: new THREE.Vector3(Math.sin(mid), (rnd() - 0.3) * 0.5, Math.cos(mid)),
        spin: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(2),
      });
      start += thisLen;
    }
    return out;
  }, []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const k = useRef(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hover ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hover]);

  useFrame((_, dt) => {
    k.current = THREE.MathUtils.damp(k.current, broken ? 1 : 0, broken ? 6 : 3.5, dt);
    shards.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      const e = k.current;
      m.position.copy(s.dir).multiplyScalar(e * 0.6);
      m.rotation.set(s.spin.x * e, s.spin.y * e, s.spin.z * e);
    });
  });

  return (
    <group
      rotation={[0.9, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      {shards.map((s, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          geometry={s.geo}
          material={mats}
        />
      ))}
    </group>
  );
}

function Crumbs() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => makeChipGeometry(0.12, 0, Math.PI * 0.9, 10), []);
  const mats = useMemo(() => makeChipMaterials(), []);
  const n = 18;
  const seeds = useMemo(
    () => {
      const rnd = seeded(9);
      return Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2, r: 2 + rnd() * 0.8, y: (rnd() - 0.5) * 1.6, s: 0.5 + rnd() }));
    },
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((st) => {
    const t = st.clock.elapsedTime * 0.25;
    seeds.forEach((d, i) => {
      dummy.position.set(Math.cos(d.a + t) * d.r, d.y + Math.sin(t * 3 + i) * 0.15, Math.sin(d.a + t) * d.r);
      dummy.rotation.set(t * 3 + i, t * 2, i);
      dummy.scale.setScalar(d.s);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    });
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mats, n]} />;
}

export default function ChipLabScene({ broken, onToggle }: { broken: boolean; onToggle: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.2, 5.2], fov: 40 }}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={2.4} color="#fff1c9" />
        <pointLight position={[-3, -1, 2]} intensity={8} color="#ffb347" />
        <Environment resolution={64}>
          <Lightformer intensity={2} position={[0, 4, 3]} scale={[6, 2, 1]} />
          <Lightformer intensity={1} color="#ffcf6b" position={[-4, 0, 0]} rotation-y={Math.PI / 2} scale={[4, 4, 1]} />
        </Environment>
        <BreakableChip
          broken={broken}
          onToggle={() => {
            if (!broken) playCrunch();
            onToggle();
          }}
        />
        <Crumbs />
        <ContactShadows position={[0, -1.6, 0]} opacity={0.4} scale={8} blur={2.4} far={4} color="#3d2600" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.4} minPolarAngle={0.5} maxPolarAngle={2} />
      </Canvas>
    </div>
  );
}
