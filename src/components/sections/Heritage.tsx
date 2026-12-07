"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Heritage() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0.1, 0.45], [18, 0]);
  const radius = useTransform(scrollYProgress, [0.1, 0.45], [48, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% ${inset}% ${inset}% round ${radius}px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const leftX = useTransform(scrollYProgress, [0, 1], ["-30%", "10%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["30%", "-10%"]);

  return (
    <section ref={ref} aria-label="Kerala heritage" className="relative h-[160vh] bg-cream">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src="/images/kathakali.jpg" alt="A Kathakali artist having traditional green face paint applied" fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-deep/50" />
        </motion.div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center overflow-hidden text-center text-cream">
          <motion.p style={{ x: leftX }} className="font-display whitespace-nowrap text-[14vw] leading-[0.9] drop-shadow-2xl">
            THE TASTE OF
          </motion.p>
          <motion.p style={{ x: rightX }} className="font-display whitespace-nowrap text-[14vw] leading-[0.9] text-mango drop-shadow-2xl">
            GOD&apos;S OWN
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-script mt-4 max-w-xl px-6 text-2xl text-cream/90 sm:text-3xl"
          >
            Like the colours of Kathakali, every chip carries the soul of Kerala.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
