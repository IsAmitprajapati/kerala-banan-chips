"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { brand, flavours } from "@/lib/site";
import { PalmRow, Waves } from "../decor";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

function useParallax(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth * 0.6);
  return { x, y };
}

const word = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 1.5 } },
};
const letter = {
  hidden: { y: "110%", rotateX: -90, opacity: 0 },
  show: { y: "0%", rotateX: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 160, damping: 16 } },
};

function SplitWord({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span variants={word} initial="hidden" animate="show" className={`block overflow-hidden pb-1 [perspective:600px] ${className ?? ""}`}>
      {text.split("").map((c, i) => (
        <motion.span key={i} variants={letter} className="inline-block origin-bottom">
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const [active, setActive] = useState(flavours[0]);
  const ref = useRef<HTMLElement>(null);
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollRef.current = v;
  });

  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 20 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mxRaw.set((e.clientX / window.innerWidth - 0.5) * 2);
      myRaw.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mxRaw, myRaw]);

  const sun = useParallax(mx, my, -10);
  const far = useParallax(mx, my, -18);
  const mid = useParallax(mx, my, -30);
  const near = useParallax(mx, my, -55);
  const text = useParallax(mx, my, 8);

  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-[170vh]">
      <div className="grain sticky top-0 h-svh overflow-hidden bg-gradient-to-b from-[#FFD35C] via-mango to-turmeric">
        {/* flavour glow */}
        <motion.div
          className="absolute inset-0"
          animate={{ background: `radial-gradient(60% 60% at 70% 45%, ${active.top}88 0%, transparent 70%)` }}
          transition={{ duration: 0.8 }}
        />

        {/* sun */}
        <motion.div style={{ x: sun.x, y: sunY }} className="absolute right-[8%] top-[12%] h-[46vmin] w-[46vmin]">
          <div className="animate-spin-slow absolute inset-0 rounded-full bg-[repeating-conic-gradient(rgba(255,255,255,0.35)_0deg_8deg,transparent_8deg_20deg)]" />
          <div className="absolute inset-[22%] rounded-full bg-gradient-to-br from-[#FFF1A8] to-[#FFC93C] shadow-[0_0_120px_40px_rgba(255,236,150,0.6)]" />
        </motion.div>

        {/* far palms + backwater */}
        <motion.div style={{ x: far.x, y: farY }} className="absolute inset-x-[-5%] bottom-[16%] h-[34vh] text-[#C98A12]/60">
          <PalmRow count={12} className="h-full" />
        </motion.div>
        <motion.div style={{ x: mid.x }} className="absolute inset-x-[-5%] bottom-[10%] h-[12vh]">
          <Waves color="#3B8A3F" className="h-full opacity-70" slow />
        </motion.div>

        {/* 3D canvas */}
        <div className="absolute inset-0 z-10">
          <HeroScene flavour={active} scrollRef={scrollRef} />
        </div>

        {/* near palms + ground */}
        <motion.div style={{ x: near.x, y: nearY }} className="pointer-events-none absolute -left-40 bottom-0 z-20 h-[48vh] text-forest md:-left-48">
          <PalmRow count={2} className="h-full" />
        </motion.div>
        <motion.div style={{ x: near.x, y: nearY }} className="pointer-events-none absolute -right-20 bottom-0 z-20 hidden h-[55vh] text-forest md:block">
          <PalmRow count={2} className="h-full" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 z-20 h-[12vh]">
          <Waves color="#174A20" className="h-full" />
        </div>

        {/* copy */}
        <motion.div
          style={{ x: text.x, y: textY, opacity: textOpacity }}
          className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-start px-5 pt-24 sm:px-8 md:justify-center md:pt-16"
        >
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3 }}
            className="font-script text-2xl text-chilli sm:text-3xl"
          >
            From God&apos;s Own Country
          </motion.p>
          <h1 className="font-display mt-1 text-[16vw] leading-[0.86] text-forest drop-shadow-[0_6px_0_rgba(0,0,0,0.08)] sm:text-[12vw] md:text-[8vw] lg:text-[7rem] [@media(max-height:800px)]:lg:text-[5.6rem]">
            <SplitWord text="KERALA" />
            <SplitWord text="BANANA" className="text-outline text-forest" />
            <SplitWord text="CHIPS" className="text-chilli" />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1 }}
            className="-ml-3 mt-4 max-w-md rounded-2xl bg-[#FFD35C]/55 px-3 py-2 text-base font-medium text-forest backdrop-blur-sm sm:text-lg"
          >
            {brand.promise}. Nendran bananas sliced 1.2 mm thin and fried in 100% pure coconut oil, the way Kerala has done it for generations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a href="#flavours" className="group relative overflow-hidden rounded-full bg-forest px-7 py-3.5 font-bold text-cream shadow-[0_8px_0_#0c2a13] transition active:translate-y-1 active:shadow-[0_4px_0_#0c2a13]">
              <span className="relative z-10">Taste the Crunch</span>
              <span className="absolute inset-0 -translate-x-full bg-chilli transition-transform duration-500 group-hover:translate-x-0" />
            </a>
            <a href="#story" className="rounded-full border-2 border-forest px-6 py-3 font-bold text-forest transition hover:bg-forest hover:text-cream">
              Our Story
            </a>
          </motion.div>

          {/* flavour switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="mt-6 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Choose a flavour"
          >
            {flavours.map((f) => (
              <button
                key={f.id}
                role="radio"
                aria-checked={active.id === f.id}
                onClick={() => setActive(f)}
                className={`relative flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                  active.id === f.id ? "text-cream" : "bg-cream/60 text-forest hover:bg-cream"
                }`}
              >
                {active.id === f.id && (
                  <motion.span layoutId="flav-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 300, damping: 28 }} />
                )}
                <span className="relative h-3 w-3 rounded-full ring-2 ring-cream" style={{ background: f.top }} />
                <span className="relative">{f.name}</span>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-[3vh] right-8 z-30 hidden flex-col items-center text-cream md:flex"
        >
          <span className="text-xs font-semibold tracking-[0.3em]">SCROLL</span>
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="mt-1 h-8 w-5 rounded-full border-2 border-cream">
            <span className="mx-auto mt-1 block h-2 w-1 rounded-full bg-cream" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
