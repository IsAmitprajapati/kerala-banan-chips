"use client";

import { AnimatePresence, motion } from "motion/react";
import { brand, flavours } from "@/lib/site";
import { useCart } from "../Cart";
import { Waves } from "../decor";

export default function Order() {
  const { items, set, total, count } = useCart();

  const message = encodeURIComponent(
    `Hi ${brand.name}! I'd like to order:\n` +
      flavours
        .filter((f) => items[f.id])
        .map((f) => `• ${f.name} × ${items[f.id]}`)
        .join("\n") +
      `\nTotal: ₹${total}`,
  );

  return (
    <section id="order" className="relative overflow-hidden bg-mango pb-40 pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="font-script text-3xl text-chilli">Fresh from the uruli</p>
          <h2 className="font-display text-6xl leading-[0.9] text-forest sm:text-8xl">
            ORDER YOUR
            <br />
            <span className="text-chilli">CRUNCH</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-forest/80">
            Fried to order and shipped across India within 48 hours. Free delivery on orders above ₹499.
          </p>
          <ul className="mt-6 space-y-2 font-semibold text-forest">
            {["Same-day packing", "Nitrogen-flushed for freshness", "Cash on delivery available"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-xs text-cream">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] bg-cream p-6 shadow-[0_40px_80px_-30px_rgba(12,42,19,0.6)] sm:p-8"
        >
          <h3 className="font-display text-3xl text-forest">YOUR BASKET</h3>
          <ul className="mt-4 divide-y divide-forest/10">
            {flavours.map((f) => {
              const q = items[f.id] ?? 0;
              return (
                <li key={f.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-8 rounded-md shadow" style={{ background: `linear-gradient(${f.top}, ${f.bottom})` }} />
                    <div>
                      <p className="font-semibold text-forest">{f.name}</p>
                      <p className="text-sm text-forest/60">
                        ₹{f.price} · {f.weight}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => set(f.id, q - 1)}
                      className="grid h-8 w-8 place-items-center rounded-full bg-forest/10 font-bold text-forest hover:bg-forest hover:text-cream"
                      aria-label={`Remove one ${f.name}`}
                    >
                      −
                    </button>
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={q}
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        className="w-6 text-center font-bold text-forest"
                      >
                        {q}
                      </motion.span>
                    </AnimatePresence>
                    <button
                      onClick={() => set(f.id, q + 1)}
                      className="grid h-8 w-8 place-items-center rounded-full bg-forest font-bold text-cream hover:bg-chilli"
                      aria-label={`Add one ${f.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-forest/20 pt-4">
            <span className="font-semibold text-forest/70">Total ({count} packs)</span>
            <span className="font-display text-4xl text-forest">₹{total}</span>
          </div>
          <a
            href={count ? `${brand.whatsapp}?text=${message}` : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!count}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-4 text-lg font-bold transition ${
              count ? "bg-[#25D366] text-white shadow-[0_6px_0_#128C7E] hover:brightness-105 active:translate-y-1 active:shadow-[0_2px_0_#128C7E]" : "cursor-not-allowed bg-forest/15 text-forest/50"
            }`}
          >
            {count ? "Order on WhatsApp" : "Add some chips first"}
          </a>
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24">
        <Waves color="#174A20" className="h-full" />
      </div>
    </section>
  );
}
