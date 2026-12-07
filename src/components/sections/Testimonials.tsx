"use client";

import { motion } from "motion/react";
import { testimonials } from "@/lib/site";
import { ChipIcon } from "../decor";

export default function Testimonials() {
  const n = testimonials.length;
  return (
    <section id="love" className="relative overflow-hidden bg-forest py-28 text-cream sm:py-36">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <p className="font-script text-3xl text-mango">Crunch reviews</p>
        <h2 className="font-display text-5xl sm:text-7xl">LOVED ACROSS THE GLOBE</h2>
      </div>

      {/* 3D rotating ring of cards */}
      <div className="group relative mx-auto mt-16 h-[360px] [perspective:1400px] sm:h-[400px]">
        <div
          className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d] group-hover:[animation-play-state:paused]"
          style={{ animation: "ring 40s linear infinite" }}
        >
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="absolute -left-[130px] -top-[150px] h-[300px] w-[260px] rounded-3xl border border-cream/10 bg-gradient-to-br from-mango to-turmeric p-6 text-forest shadow-2xl [backface-visibility:hidden] sm:-left-[150px] sm:w-[300px]"
              style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(var(--ring-r))` }}
            >
              <ChipIcon className="h-10 w-12" />
              <div className="mt-2 flex text-chilli" aria-label="5 stars">
                {"★★★★★"}
              </div>
              <blockquote className="mt-3 text-lg font-medium leading-snug">“{t.text}”</blockquote>
              <figcaption className="absolute bottom-6 left-6">
                <p className="font-display text-xl">{t.name.toUpperCase()}</p>
                <p className="text-sm opacity-70">{t.city}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 text-center text-sm text-cream/60">
        Hover to pause
      </motion.p>
      <style>{`#love{--ring-r:240px}@media(min-width:640px){#love{--ring-r:320px}}`}</style>
    </section>
  );
}
