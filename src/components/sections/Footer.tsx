import { brand, gallery, nav } from "@/lib/site";
import { PalmRow } from "../decor";
import DeveloperCredit from "../developer/DeveloperCredit";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest pt-16 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl">{brand.name.toUpperCase()}</p>
          <p className="font-script mt-1 text-xl text-mango">Kerala&apos;s favourite crunch</p>
          <p className="mt-4 max-w-xs text-sm text-cream/70">Authentic Kerala banana chips, fried in small batches in pure coconut oil.</p>
        </div>
        <div>
          <p className="font-display text-xl text-mango">EXPLORE</p>
          <ul className="mt-3 space-y-2 text-cream/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-mango">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-xl text-mango">SAY HELLO</p>
          <ul className="mt-3 space-y-2 text-cream/80">
            <li>
              <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="hover:text-mango">
                {brand.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="hover:text-mango">
                {brand.email}
              </a>
            </li>
            <li>Thrissur, Kerala, India</li>
          </ul>
        </div>
      </div>

      <p className="font-display pointer-events-none mt-10 select-none whitespace-nowrap text-center text-[19vw] leading-[0.8] text-cream/[0.07]">
        UPPERI
      </p>

      <div className="relative h-40 text-deep">
        <PalmRow count={16} className="absolute inset-0" />
      </div>
      <div className="relative bg-deep px-5 py-6 text-xs text-cream/50 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <a href="#top" className="flex items-center gap-2.5 text-cream">
              <span className="grid size-9 place-items-center rounded-full bg-leaf">
                <span className="font-display text-sm">{brand.short}</span>
              </span>
              <span className="font-display text-base tracking-wide">{brand.name.toUpperCase()}</span>
            </a>
            <DeveloperCredit />
          </div>
          <details className="mt-3 text-center sm:text-left">
            <summary className="cursor-pointer hover:text-cream">Photo credits</summary>
            <ul className="mt-2 space-y-1">
              {gallery.map((g) => (
                <li key={g.src}>{g.credit}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
