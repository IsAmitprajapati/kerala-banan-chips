"use client";

import Image from "next/image";
import { DEVELOPER, openDeveloperIntro } from "./developer";

/** Navbar pill: photo + "Developed by Amit Prajapati"; click opens the developer popup */
export default function DeveloperBadge({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openDeveloperIntro}
      title={`View ${DEVELOPER.name}'s profile`}
      aria-label={`Developed by ${DEVELOPER.name}`}
      style={{ fontFamily: "var(--nf-nunito), system-ui, sans-serif" }}
      className={`group flex items-center gap-2 rounded-full border border-forest/15 bg-cream/80 p-1 text-forest shadow-sm outline-none backdrop-blur transition hover:border-forest/30 hover:bg-cream focus-visible:ring-2 focus-visible:ring-mango sm:pr-4 lg:pr-1 xl:pr-4 ${className}`}
    >
      <span className="relative shrink-0">
        <Image
          src={DEVELOPER.photo}
          alt=""
          width={32}
          height={32}
          className="size-8 rounded-full bg-white object-cover object-top ring-2 ring-mango transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-cream bg-[#22c55e]" />
      </span>
      <span className="hidden flex-col text-left leading-tight sm:flex lg:hidden xl:flex">
        <small className="text-[9px] font-bold uppercase tracking-[0.14em] text-forest/55">Developed by</small>
        <span className="whitespace-nowrap text-sm font-extrabold">{DEVELOPER.name}</span>
      </span>
    </button>
  );
}
