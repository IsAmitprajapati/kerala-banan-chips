"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const ChipLabScene = dynamic(() => import("../three/ChipLabScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-mango/70">Heating the oil…</div>,
});

const facts = [
  { k: "1.2 mm", v: "Sliced super-thin for a light, glassy snap." },
  { k: "Nendran", v: "Kerala's own banana: firm, sweet, golden when fried." },
  { k: "Coconut oil", v: "Gives the nutty aroma no other oil can." },
  { k: "Turmeric salt", v: "Splashed in at the end for colour and even seasoning." },
];

export default function ChipLab() {
  const [broken, setBroken] = useState(false);
  const [crunches, setCrunches] = useState(0);

  return (
    <section id="lab" className="relative overflow-hidden bg-deep py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mango/25 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr_1fr]">
        <div>
          <p className="font-script text-3xl text-mango">Crunch Lab</p>
          <h2 className="font-display mt-1 text-5xl leading-none sm:text-6xl">ANATOMY OF A PERFECT CHIP</h2>
          <p className="mt-4 text-cream/75">Drag to spin the chip in 3D. Click it to hear the crunch and break it apart. Click again to put it back together.</p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-cream/10 px-5 py-2">
            <span className="text-sm text-cream/70">Crunches</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={crunches}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="font-display text-2xl text-mango"
              >
                {crunches}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px]" data-cursor>
          <ChipLabScene
            broken={broken}
            onToggle={() => {
              if (!broken) setCrunches((c) => c + 1);
              setBroken(!broken);
            }}
          />
          <AnimatePresence>
            {broken && (
              <motion.p
                initial={{ scale: 0, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="font-display pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 text-6xl text-mango drop-shadow-[0_4px_0_#C62828]"
              >
                CRUNCH!
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <ul className="space-y-4">
          {facts.map((f, i) => (
            <motion.li
              key={f.k}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="rounded-2xl border border-cream/10 bg-cream/5 p-4 backdrop-blur transition hover:border-mango/60 hover:bg-cream/10"
            >
              <p className="font-display text-2xl text-mango">{f.k}</p>
              <p className="text-sm text-cream/75">{f.v}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
