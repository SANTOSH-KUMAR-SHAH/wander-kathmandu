import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check, Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { SITE } from "@/data/site";

export function Link({
  to,
  className,
  children,
  onClick,
  ariaLabel,
  ariaCurrent,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  ariaCurrent?: "page" | undefined;
}) {
  const normalized = to.startsWith("/") ? to : `/${to}`;
  return (
    <a
      href={`#${normalized}`}
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
    >
      {children}
    </a>
  );
}

/** Zero-re-render scroll progress bar driven directly via rAF DOM transform. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[220] h-[2px] bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-coral"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "eyebrow-mono flex items-center gap-3 font-medium",
        light ? "text-paper/80" : "text-clay",
        className
      )}
    >
      <span className={cn("hairline-draw h-px w-7 shrink-0", light ? "bg-coral" : "bg-clay")} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  italic,
  text,
  light = false,
  action,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  text?: string;
  light?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end lg:gap-16">
      <div className="max-w-3xl">
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <h2
          className={cn(
            "font-display-tight mt-5 text-[clamp(2.2rem,4.6vw,3.85rem)]",
            light ? "text-paper" : "text-pine"
          )}
        >
          {title}
          {italic && (
            <>
              {" "}
              <em className={cn("italic italic-lift", light ? "text-peach" : "text-clay")}>{italic}</em>
            </>
          )}
        </h2>
      </div>
      {(text || action) && (
        <div className="max-w-sm shrink-0">
          {text && (
            <p className={cn("text-[0.95rem] leading-relaxed", light ? "text-paper/72" : "text-muted")}>
              {text}
            </p>
          )}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  );
}

export function ArrowLink({
  to,
  children,
  light = false,
  className,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-3 text-sm font-semibold transition-colors",
        light ? "text-paper hover:text-peach" : "text-pine hover:text-clay",
        className
      )}
    >
      <span
        className={cn(
          "border-b pb-0.5 transition-colors",
          light ? "border-paper/45 group-hover:border-peach" : "border-pine/35 group-hover:border-clay"
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "grid h-8 w-8 place-items-center rounded-full border transition-all duration-300",
          light
            ? "border-paper/30 group-hover:border-coral group-hover:bg-coral group-hover:text-white"
            : "border-pine/20 group-hover:border-clay group-hover:bg-clay group-hover:text-white"
        )}
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </Link>
  );
}

export function BackLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium transition-colors",
        light ? "text-paper/80 hover:text-paper" : "text-pine/75 hover:text-clay"
      )}
    >
      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
      <span>{children}</span>
    </Link>
  );
}

export function SaveButton({
  saved,
  onToggle,
  title,
  darkBackdrop = true,
  className,
}: {
  saved: boolean;
  onToggle: () => void;
  title: string;
  darkBackdrop?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-label={saved ? `Remove ${title} from saved journeys` : `Save ${title}`}
      aria-pressed={saved}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border transition-all duration-250",
        saved
          ? "border-coral bg-coral text-white"
          : darkBackdrop
            ? "border-white/40 bg-pine-deep/45 text-white glass hover:border-coral hover:bg-coral"
            : "border-line bg-paper-soft text-pine hover:border-clay hover:text-clay",
        className
      )}
    >
      <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function TrustRibbon() {
  const items = [
    `NATTA Accredited · ${SITE.nattaCode}`,
    "Kathmandu Travel Desk",
    "Nepal & Outbound Holidays",
    "Air Ticketing",
    "Visit Visa Guidance",
    "Corporate Travel",
    "Clear Inclusions Before Payment",
    "Human On-Trip Support",
  ];
  return (
    <div className="overflow-hidden border-y border-pine/10 bg-pine py-3.5 text-paper" aria-label="Service highlights">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="eyebrow-mono flex items-center gap-8 px-4 text-paper/85 whitespace-nowrap"
              >
                {item}
                <span className="h-1.5 w-1.5 rotate-45 bg-amber" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Shared editorial film color-grading layers:
 * Keeps natural sky/snow/foliage vibrancy consistent across the home hero and inner page banners
 * without heavy murky color washes.
 */
export function HeroFilmGrade({
  softTop = true,
  strongBottom = true,
}: {
  softTop?: boolean;
  strongBottom?: boolean;
}) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 -z-10 mix-blend-multiply"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,38,54,0.24) 0%, transparent 44%, rgba(12,18,22,0.28) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(ellipse 78% 60% at 62% 36%, rgba(255,212,150,0.42) 0%, rgba(244,178,118,0.16) 46%, transparent 80%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 92% 86% at 50% 44%, transparent 54%, rgba(6,8,10,0.46) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            softTop
              ? "linear-gradient(180deg, rgba(8,10,12,0.42) 0%, rgba(8,10,12,0.10) 14%, transparent 26%)"
              : "",
            strongBottom
              ? "linear-gradient(0deg, rgba(8,10,12,0.84) 0%, rgba(8,10,12,0.52) 24%, rgba(8,10,12,0.16) 46%, transparent 66%)"
              : "linear-gradient(0deg, rgba(8,10,12,0.78) 0%, rgba(8,10,12,0.42) 32%, transparent 68%)",
          ]
            .filter(Boolean)
            .join(", "),
        }}
      />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  italic,
  description,
  image,
  objectPosition = "50% 50%",
  chips,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  description: string;
  image: string;
  objectPosition?: string;
  chips?: string[];
}) {
  return (
    <section className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-[#0b1110] pt-36 pb-12 text-white sm:min-h-[430px] sm:pt-40 sm:pb-14">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="hero-photo-grade hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition }}
      />
      <HeroFilmGrade softTop={false} strongBottom={false} />

      <div className="shell relative">
        <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-white/35">/</span>
          <span className="text-white">{eyebrow}</span>
        </div>

        <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <h1
            className="font-display-tight text-[clamp(2.65rem,5.8vw,4.7rem)] leading-[0.94] tracking-[-0.035em] text-white"
            style={{ textShadow: "0 2px 26px rgba(0,0,0,0.2)" }}
          >
            {title}
            {italic && (
              <>
                {" "}
                <em className="italic italic-lift text-[#f6efe2]">{italic}</em>
              </>
            )}
          </h1>

          <div className="lg:pb-1.5 lg:text-right">
            <p className="max-w-md text-[0.95rem] leading-relaxed text-white/86 sm:text-[1rem] lg:ml-auto">
              {description}
            </p>
            {chips && chips.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-white/82 lg:justify-end">
                {chips.map((chip) => (
                  <span key={chip} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#f6efe2]" />
                    {chip}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

