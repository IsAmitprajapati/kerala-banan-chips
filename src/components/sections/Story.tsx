"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChipIcon, PalmRow } from "../decor";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const card2Y = useTransform(scrollYProgress, [0, 1], [220, -220]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const chip1 = useTransform(scrollYProgress, [0, 1], [300, -400]);
  const chip2 = useTransform(scrollYProgress, [0, 1], [100, -600]);
  const chipR = useTransform(scrollYProgress, [0, 1], [0, 540]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-forest py-28 text-cream sm:py-40">
      {/* parallax backwater photo */}
      <motion.div style={{ y: bgY }} className="absolute inset-[-15%_0] opacity-30">
        <Image src="/images/backwater-scene.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/70 to-forest" />

      {/* giant moving word */}
      <motion.p style={{ x: bigX }} className="font-display pointer-events-none absolute top-10 whitespace-nowrap text-[22vw] leading-none text-cream/[0.06]">
        UPPERI • ഉപ്പേരി • UPPERI
      </motion.p>

      <motion.div style={{ y: chip1, rotate: chipR }} className="absolute left-[6%] top-1/2 z-10">
        <ChipIcon className="h-16 w-20 opacity-90" />
      </motion.div>
      <motion.div style={{ y: chip2, rotate: chipR }} className="absolute right-[10%] top-[70%] z-10">
        <ChipIcon className="h-24 w-28" />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-script text-3xl text-mango"
          >
            Our Story
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-display mt-2 text-5xl leading-[0.95] sm:text-7xl"
          >
            A CRUNCH BORN ON THE <span className="text-mango">BACKWATERS</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-6 space-y-4 text-lg text-cream/80"
          >
            <p>
              In every Malayali home, the sound of Nendran slices hitting hot coconut oil means one thing: a festival is coming. Upperi is the
              first thing served on the Onam sadya leaf, and the last thing left in the tin.
            </p>
            <p>
              We still make ours that way. Small batches, a big bronze uruli, pure coconut oil and a splash of turmeric salt water at the end.
              No shortcuts, no palm oil, no preservatives.
            </p>
          </motion.div>
          <div className="mt-8 flex gap-8">
            {[
              ["Since", "1987"],
              ["Batches / day", "40+"],
              ["Farms", "120"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-display text-4xl text-mango">{v}</p>
                <p className="text-sm text-cream/70">{k}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[520px] [perspective:1200px] sm:h-[600px]">
          <motion.div
            style={{ y: cardY, rotateY: rotate }}
            className="absolute left-0 top-6 h-[70%] w-[65%] overflow-hidden rounded-[2rem] border-4 border-mango shadow-2xl"
          >
            <Image src="/images/chips-heap.jpg" alt="Banana chips frying in a large uruli in Palakkad" fill sizes="(max-width:1024px) 65vw, 35vw" className="object-cover" />
          </motion.div>
          <motion.div
            style={{ y: card2Y, rotateY: rotate }}
            className="absolute bottom-0 right-0 h-[58%] w-[58%] overflow-hidden rounded-[2rem] border-4 border-cream shadow-2xl"
          >
            <Image src="/images/kadalikkula.jpg" alt="A bunch of raw Nendran bananas on the tree" fill sizes="(max-width:1024px) 58vw, 30vw" className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: -12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.3 }}
            className="absolute right-[8%] top-[6%] grid h-32 w-32 place-items-center rounded-full bg-chilli text-center shadow-xl"
          >
            <p className="font-display text-lg leading-tight">
              100%
              <br />
              COCONUT
              <br />
              OIL
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-40 text-deep/70">
        <PalmRow count={14} className="h-full" />
      </div>
    </section>
  );
}
