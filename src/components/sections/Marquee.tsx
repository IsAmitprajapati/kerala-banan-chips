import { ChipIcon } from "../decor";

const words = ["Super Thin", "Coconut Oil Fried", "Nendran Bananas", "No Preservatives", "Small Batch", "Onam Special", "Made in Kerala"];

function Row({ reverse, className }: { reverse?: boolean; className?: string }) {
  const items = [...words, ...words];
  return (
    <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} ${className ?? ""}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {items.map((w, i) => (
            <span key={i} className="font-display flex items-center gap-6 px-6 text-4xl sm:text-6xl">
              {w.toUpperCase()}
              <ChipIcon className="h-8 w-10 sm:h-10 sm:w-12" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Highlights" className="relative z-10 -mt-[10vh] overflow-hidden bg-forest py-10">
      <div className="-rotate-2 bg-mango py-3 text-forest shadow-xl">
        <Row />
      </div>
      <div className="mt-2 rotate-1 bg-chilli py-3 text-cream shadow-xl">
        <Row reverse className="[&_span]:text-outline-cream" />
      </div>
    </section>
  );
}
