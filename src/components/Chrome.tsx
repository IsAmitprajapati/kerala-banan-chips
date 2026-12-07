"use client";

// Site "chrome": loader, navbar, scroll progress bar and custom cursor.
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/site";
import { useCart } from "./Cart";
import { ChipIcon } from "./decor";
import DeveloperBadge from "./developer/DeveloperBadge";

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 9);
      setPct(Math.floor(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 250);
      }
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-mango"
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div animate={{ rotate: 360, rotateX: [0, 40, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}>
            <ChipIcon className="h-24 w-28 drop-shadow-xl" />
          </motion.div>
          <p className="font-display mt-6 text-5xl text-forest">{brand.name.toUpperCase()}</p>
          <p className="font-script mt-1 text-xl text-forest/80">frying fresh… {pct}%</p>
          <div className="mt-4 h-1.5 w-56 overflow-hidden rounded-full bg-forest/15">
            <div className="h-full bg-forest transition-[width] duration-100" style={{ width: `${pct}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-chilli" style={{ scaleX }} />;
}

export function Navbar() {
  const { count, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6"
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled ? "bg-cream/80 shadow-lg shadow-forest/10 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf text-cream shadow-inner">
            <span className="font-display text-lg">{brand.short}</span>
          </span>
          <span className="font-display text-xl tracking-wide text-forest sm:text-2xl">{brand.name.toUpperCase()}</span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="group relative text-sm font-semibold text-forest">
                {n.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-chilli transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <DeveloperBadge />
          <a
            href="#order"
            className="relative flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-bold text-cream transition hover:bg-chilli"
          >
            <span>Order</span>
            <motion.span
              key={bump}
              initial={{ scale: 1.8, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className="grid h-6 min-w-6 place-items-center rounded-full bg-mango px-1 text-xs text-forest"
            >
              {count}
            </motion.span>
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-cream/70 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-forest transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-forest transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl bg-cream/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            {nav.map((n) => (
              <li key={n.href}>
                <a onClick={() => setOpen(false)} href={n.href} className="font-display block px-3 py-2 text-2xl text-forest">
                  {n.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const rx = useSpring(x, { stiffness: 150, damping: 20 });
  const ry = useSpring(y, { stiffness: 150, damping: 20 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- capability check on mount
    setEnabled(true);
    document.documentElement.classList.add("cursor-none-fine");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest("a,button,[data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("cursor-none-fine");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: sx, y: sy }}>
        <motion.div className="-ml-3.5 -mt-3" animate={{ rotate: hover ? 180 : 0, scale: hover ? 0.6 : 1 }}>
          <ChipIcon className="h-6 w-7 drop-shadow" />
        </motion.div>
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[199] rounded-full border-2 border-forest/60 mix-blend-multiply"
        style={{ x: rx, y: ry }}
        animate={{ width: hover ? 64 : 36, height: hover ? 64 : 36, marginLeft: hover ? -32 : -18, marginTop: hover ? -32 : -18, backgroundColor: hover ? "rgba(246,178,26,0.35)" : "rgba(0,0,0,0)" }}
      />
    </>
  );
}
