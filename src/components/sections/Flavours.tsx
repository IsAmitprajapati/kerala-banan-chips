"use client";

/* eslint-disable @next/next/no-img-element -- pack images are generated client-side as data URLs */
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { flavours, type Flavour } from "@/lib/site";
import { ensureFonts, packDataUrl } from "@/lib/packArt";
import { useCart } from "../Cart";
import { ChipIcon } from "../decor";

function Heat({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`Spice level ${level} of 3`}>
      {[1, 2, 3].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`h-4 w-4 ${i <= level ? "text-chilli" : "text-current opacity-25"}`} aria-hidden>
          <path fill="currentColor" d="M14 3c1 0 1.6.8 1.4 1.7 3.2.9 5 3.7 4.3 7.6-.9 5-6.6 9.3-14 8.6-1.5-.1-1.8-1.6-.6-2.3 5.2-2.9 6.6-6 7.2-10.2C11 6.8 12.4 6 13.2 5.6 13 4.4 13.2 3 14 3z" />
        </svg>
      ))}
    </span>
  );
}

function Card({ f, img, index }: { f: Flavour; img?: string; index: number }) {
  const { add } = useCart();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [14, -14]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-18, 18]), { stiffness: 200, damping: 20 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.45), transparent 50%)`;
  const [burst, setBurst] = useState(0);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };
  const dark = f.id !== "original";

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateX: 30 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      className="[perspective:1100px]"
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, background: `linear-gradient(160deg, ${f.top}, ${f.topDark})` }}
        className={`relative flex h-full flex-col rounded-[2rem] p-6 shadow-[0_30px_60px_-20px_rgba(12,42,19,0.5)] [transform-style:preserve-3d] ${
          dark ? "text-cream" : "text-forest"
        }`}
        data-cursor
      >
        <motion.div className="pointer-events-none absolute inset-0 rounded-[2rem]" style={{ background: glare }} />
        <div className="flex items-center justify-between [transform:translateZ(30px)]">
          <span className="font-script text-xl">{f.malayalam}</span>
          <Heat level={f.heat} />
        </div>

        <div className="relative mx-auto my-4 h-64 w-44 [transform-style:preserve-3d] [transform:translateZ(70px)]">
          {img ? (
            <img src={img} alt={`${f.name} pack`} className="h-full w-full rounded-xl object-cover shadow-2xl" draggable={false} />
          ) : (
            <div className="h-full w-full animate-pulse rounded-xl bg-white/20" />
          )}
          <ChipIcon className="absolute -left-8 bottom-2 h-12 w-14 [transform:translateZ(40px)_rotate(-20deg)]" />
          <ChipIcon className="absolute -right-6 top-6 h-10 w-12 [transform:translateZ(60px)_rotate(30deg)]" />
          {/* add-to-cart chip burst */}
          {burst > 0 &&
            Array.from({ length: 8 }, (_, i) => (
              <motion.span
                key={`${burst}-${i}`}
                className="absolute left-1/2 top-1/2"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                animate={{ x: Math.cos((i / 8) * Math.PI * 2) * 120, y: Math.sin((i / 8) * Math.PI * 2) * 120 - 40, opacity: 0, scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <ChipIcon className="h-7 w-8" />
              </motion.span>
            ))}
        </div>

        <div className="[transform:translateZ(40px)]">
          <h3 className="font-display text-3xl">{f.name.toUpperCase()}</h3>
          <p className="mt-2 text-sm opacity-85">{f.description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-5 [transform:translateZ(50px)]">
          <p>
            <span className="font-display text-3xl">₹{f.price}</span>
            <span className="ml-1 text-sm opacity-75">/ {f.weight}</span>
          </p>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              add(f.id);
              setBurst((b) => b + 1);
            }}
            className={`rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition ${
              dark ? "bg-cream text-forest hover:bg-mango" : "bg-forest text-cream hover:bg-chilli"
            }`}
          >
            Add +
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Flavours() {
  const [imgs, setImgs] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    ensureFonts().then(() => {
      if (!alive) return;
      const out: Record<string, string> = {};
      for (const f of flavours) out[f.id] = packDataUrl(f);
      setImgs(out);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section id="flavours" className="grain relative overflow-hidden bg-mango py-28 sm:py-36">
      <div className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-chilli/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-leaf/25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-script text-3xl text-chilli">
            Pick your crunch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="font-display text-6xl text-forest sm:text-8xl"
          >
            OUR FLAVOURS
          </motion.h2>
          <p className="mx-auto mt-3 max-w-xl text-forest/80">Hover a pack to tilt it in 3D. Tap “Add +” to fill your order.</p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {flavours.map((f, i) => (
            <Card key={f.id} f={f} img={imgs[f.id]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
