"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/site";

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (el) setDist(Math.max(0, el.scrollWidth - window.innerWidth + 48));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  // slide the whole track so the last card ends on screen
  const x = useTransform(smooth, [0, 1], [0, -dist]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="relative bg-cream" style={{ height: `${steps.length * 80}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8">
          <p className="font-script text-3xl text-chilli">From farm to crunch</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl leading-none text-forest sm:text-7xl">HOW WE MAKE IT</h2>
            <div className="h-2 w-48 overflow-hidden rounded-full bg-forest/10 sm:w-72">
              <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-mango" />
            </div>
          </div>
        </div>

        <div className="relative flex flex-1 items-center">
          <motion.div ref={track} style={{ x }} className="flex w-max gap-6 pl-5 sm:gap-10 sm:pl-[8vw]">
            {steps.map((s, i) => (
              <article
                key={s.no}
                className="group relative h-[58vh] w-[82vw] shrink-0 [perspective:1000px] sm:w-[60vw] lg:w-[42vw]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-forest shadow-2xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(-6deg)_rotateX(4deg)]">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width:640px) 82vw, (max-width:1024px) 60vw, 42vw" className="object-cover opacity-80 transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent" />
                  <span className="font-display absolute -top-6 right-4 text-[11rem] leading-none text-mango/90 drop-shadow-lg">{s.no}</span>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-cream sm:p-8">
                    <h3 className="font-display text-3xl sm:text-5xl">{s.title.toUpperCase()}</h3>
                    <p className="mt-2 max-w-md text-cream/85">{s.text}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <svg className="absolute -right-10 top-1/2 hidden h-6 w-14 text-chilli sm:block" viewBox="0 0 56 24" aria-hidden>
                    <path d="M0 12 H48 M40 4 L50 12 L40 20" stroke="currentColor" strokeWidth="3" fill="none" />
                  </svg>
                )}
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
