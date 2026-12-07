"use client";

import Image from "next/image";
import { DEVELOPER, openDeveloperIntro } from "./developer";

/** "© 2026 · Developed by Amit Prajapati" with the profile photo; click opens the developer popup */
export default function DeveloperCredit({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openDeveloperIntro}
      title={`View ${DEVELOPER.name}'s profile`}
      className={`group inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-xs text-cream/70 outline-none transition-colors hover:bg-cream/10 focus-visible:ring-2 focus-visible:ring-mango ${className}`}
    >
      <Image
        src={DEVELOPER.photo}
        alt=""
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-full bg-white object-cover object-top ring-2 ring-mango transition-transform duration-300 group-hover:scale-110"
      />
      <span className="text-left">
        © 2026 · Developed by <span className="font-semibold text-cream group-hover:underline">{DEVELOPER.name}</span>
      </span>
    </button>
  );
}
