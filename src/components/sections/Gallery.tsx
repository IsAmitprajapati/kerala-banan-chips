"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { gallery } from "@/lib/site";

function Column({ items, y, className }: { items: typeof gallery; y: MotionValue<string>; className?: string }) {
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-5 ${className ?? ""}`}>
      {items.map((g) => (
        <div key={g.src} className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
          <Image src={g.src} alt={g.alt} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
            <p className="text-sm font-semibold text-cream">{g.alt}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-12%", "6%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["4%", "-24%"]);
  const cols = [gallery.slice(0, 3), gallery.slice(3, 5), gallery.slice(5, 8)];

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-3xl text-chilli">#KeralaCrunch</p>
            <h2 className="font-display text-5xl text-forest sm:text-7xl">SCENES FROM KERALA</h2>
          </div>
          <p className="max-w-sm text-forest/75">Backwaters, bronze urulis and banana groves. Everything that goes into every pack.</p>
        </div>
        <div className="grid h-[110vh] grid-cols-2 gap-5 overflow-hidden md:grid-cols-3">
          <Column items={cols[0]} y={y1} />
          <Column items={cols[1]} y={y2} className="pt-24" />
          <Column items={cols[2]} y={y3} className="hidden md:flex" />
        </div>
      </div>
    </section>
  );
}
