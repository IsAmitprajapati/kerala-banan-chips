"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode, type SVGProps } from "react";
import { brand } from "@/lib/site";
import { useLenis } from "../SmoothScroll";
import { DEVELOPER, OPEN_EVENT } from "./developer";

const stroke: SVGProps<SVGSVGElement> = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};
const GlobeIcon = () => (
  <svg {...stroke}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const MailIcon = () => (
  <svg {...stroke}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
const PhoneIcon = () => (
  <svg {...stroke}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const ArrowIcon = () => (
  <svg {...stroke} className="ml-auto opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);
const XIcon = () => (
  <svg {...stroke}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const InfoIcon = () => (
  <svg {...stroke} width={14} height={14} className="mt-0.5 shrink-0">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="#25D366" aria-hidden>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.42Z" />
  </svg>
);

const LINKS: { label: string; value: string; href: string; external?: boolean; icon: ReactNode }[] = [
  { label: "Website", value: "amitprajapati.co.in", href: DEVELOPER.website, external: true, icon: <GlobeIcon /> },
  { label: "LinkedIn", value: "in/itsamitprajapati", href: DEVELOPER.linkedin, external: true, icon: <LinkedInIcon className="text-[#0A66C2]" /> },
  { label: "Email", value: DEVELOPER.email, href: `mailto:${DEVELOPER.email}`, icon: <MailIcon /> },
];

/** sessionStorage key: the popup opens by itself once per browser session */
const SEEN_KEY = "developer-intro:seen";
/** Delay before the auto-open, so the loader finishes first */
const AUTO_OPEN_MS = 2600;

/** Opens automatically once per session, and whenever the "Developed by" credit is clicked (see openDeveloperIntro) */
export default function DeveloperIntro() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(SEEN_KEY)) {
        timer = setTimeout(() => {
          sessionStorage.setItem(SEEN_KEY, "1");
          setOpen(true);
        }, AUTO_OPEN_MS);
      }
    } catch {
      // sessionStorage unavailable (e.g. privacy mode): skip the auto-open
    }

    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] grid place-items-center overflow-y-auto bg-deep/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="developer-intro-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3 }}
            style={{ fontFamily: "var(--nf-nunito), system-ui, sans-serif" }}
            className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] bg-cream text-forest shadow-2xl"
          >
            {/* cover */}
            <div className="relative h-28 bg-gradient-to-br from-mango via-turmeric to-chilli">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.25)_1px,transparent_0)] [background-size:16px_16px]" />
              <span className="absolute left-4 top-4 rounded-full bg-forest/85 px-3 py-1 text-xs font-semibold text-cream">Demo project</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-cream/80 text-forest transition hover:bg-cream"
              >
                <XIcon />
              </button>
            </div>

            <div className="px-6 pb-6">
              <div className="relative z-10 -mt-12 flex flex-col items-center text-center">
                <Image
                  src={DEVELOPER.photo}
                  alt={DEVELOPER.name}
                  width={96}
                  height={96}
                  className="size-24 rounded-full border-4 border-cream bg-white object-cover object-top shadow-lg"
                />
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-forest/60">Designed &amp; developed by</p>
                <h2 id="developer-intro-title" className="text-3xl font-extrabold tracking-tight">
                  {DEVELOPER.name.toUpperCase()}
                </h2>
                <p className="mt-1 text-sm text-forest/75">Thanks for stopping by. I&apos;m open to new projects and opportunities, so let&apos;s connect.</p>
              </div>

              <div className="mt-5 divide-y divide-forest/10 overflow-hidden rounded-2xl border border-forest/10 bg-white/60">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 px-4 py-3 transition hover:bg-mango/15"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest/5">{l.icon}</span>
                    <span className="flex min-w-0 flex-col">
                      <small className="text-[11px] text-forest/55">{l.label}</small>
                      <span className="truncate text-sm font-medium">{l.value}</span>
                    </span>
                    <ArrowIcon />
                  </a>
                ))}
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest/5">
                    <PhoneIcon />
                  </span>
                  <span className="flex flex-col">
                    <small className="text-[11px] text-forest/55">Phone &amp; WhatsApp</small>
                    <span className="whitespace-nowrap text-sm font-medium">{DEVELOPER.phoneLabel}</span>
                  </span>
                  <span className="ml-auto flex gap-2">
                    <a href={`tel:+91${DEVELOPER.phone}`} aria-label="Call" title="Call" className="grid size-9 place-items-center rounded-full border border-forest/15 transition hover:bg-mango/25">
                      <PhoneIcon />
                    </a>
                    <a
                      href={`https://wa.me/${DEVELOPER.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      title="Chat on WhatsApp"
                      className="grid size-9 place-items-center rounded-full border border-forest/15 transition hover:bg-mango/25"
                    >
                      <WhatsAppIcon />
                    </a>
                  </span>
                </div>
              </div>

              <p className="mt-4 flex gap-2 text-xs text-forest/60">
                <InfoIcon />
                This {brand.name} site is a demo showcase project. The brand, prices and reviews are placeholders.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={() => setOpen(false)} className="rounded-full border-2 border-forest/15 py-2.5 text-sm font-bold transition hover:bg-forest/5">
                  Continue
                </button>
                <a
                  href={DEVELOPER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-forest py-2.5 text-sm font-bold text-cream transition hover:bg-chilli"
                >
                  <LinkedInIcon /> Connect
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
