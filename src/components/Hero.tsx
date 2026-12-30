import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { DESTINATIONS, HERO_SLIDES, MOODS } from "@/data/site";
import { HeroFilmGrade, Link } from "./Shared";

const SLIDE_DURATION_MS = 7500;

/**
 * Magazine-cover full-bleed hero:
 * - Upper 58%+ is pure, unobstructed Nepal photography with gentle pointer parallax
 * - Bottom baseline splits monumental editorial title (left) vs. concise intro + ivory CTA (right)
 * - Interactive named chapter bar with animated progress hairline (zero template clutter)
 */
export function Hero({ onPlan }: { onPlan: (dest?: string) => void }) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const goTo = (next: number) => {
    setIndex((current) => {
      if (current === next) return current;
      setPrevIndex(current);
      return next;
    });
  };

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [index, reduced]);

  // Drop the outgoing slide's GPU filter layer after the 1.1s cross-fade finishes
  useEffect(() => {
    if (prevIndex === null) return;
    const t = window.setTimeout(() => setPrevIndex(null), 1200);
    return () => window.clearTimeout(t);
  }, [prevIndex]);

  const slide = HERO_SLIDES[index];
  const step = (delta: number) =>
    goTo((index + delta + HERO_SLIDES.length) % HERO_SLIDES.length);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * -14, y: ny * -10 });
  };

  return (
    <section
      className="relative isolate flex h-[100svh] min-h-[600px] max-h-[1000px] flex-col justify-end overflow-hidden bg-[#0b1110] text-white"
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onMouseMove={handleMouseMove}
      aria-label="Featured destinations"
    >
      {/* Full-bleed crisp photography with gentle desktop pointer parallax */}
      <div
        className="absolute -inset-4 -z-20 transition-transform duration-700 ease-out"
        style={{
          transform: reduced ? undefined : `translate3d(${offset.x}px, ${offset.y}px, 0) scale(1.03)`,
        }}
      >
        {HERO_SLIDES.map((s, i) => {
          const isActive = i === index;
          const isLeaving = i === prevIndex;
          return (
            <img
              key={s.id}
              src={s.image}
              alt={isActive ? s.alt : ""}
              aria-hidden={!isActive}
              loading={i === 0 ? "eager" : "lazy"}
              decoding={i === 0 ? "sync" : "async"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1100ms]",
                (isActive || isLeaving) && "hero-photo-grade",
                isActive ? "hero-zoom opacity-100" : "opacity-0"
              )}
              style={{ objectPosition: s.objectPosition }}
            />
          );
        })}
      </div>

      <HeroFilmGrade />

      {/* Magazine-cover bottom-aligned split composition */}
      <div className="shell relative pb-6 sm:pb-8">
        <div
          key={slide.id}
          className="hero-title-rise grid items-end gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12"
          aria-live="polite"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
              <span className="hairline-draw h-px w-7 bg-white/70" aria-hidden="true" />
              <span className="stamp-settle">{slide.eyebrow}</span>
            </div>

            <h1
              className="font-display-tight text-[clamp(3.35rem,9.2vw,7.8rem)] leading-[0.88] tracking-[-0.04em] text-white"
              style={{ textShadow: "0 4px 40px rgba(0,0,0,0.22)" }}
            >
              <span className="mask-rise-line">
                <span className="mask-rise-inner" style={{ animationDelay: "60ms" }}>
                  {slide.title}
                </span>
              </span>
              <span className="mask-rise-line">
                <em className="mask-rise-inner italic text-[#f6efe2]" style={{ animationDelay: "180ms" }}>
                  {slide.italic}
                </em>
              </span>
            </h1>
          </div>

          <div className="flex flex-col items-start lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/88 sm:text-[1.02rem]">
              {slide.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 lg:justify-end">
              <Link
                to={slide.ctaTo}
                className="border-b border-white/60 pb-1 text-sm font-medium text-white transition-colors hover:border-white"
              >
                {slide.ctaLabel}
              </Link>
              <button
                type="button"
                onClick={() => onPlan(slide.country === "Nepal" ? undefined : slide.location)}
                className="group inline-flex items-center gap-2 rounded-full bg-paper-soft px-6 py-3 text-sm font-semibold text-pine shadow-[0_10px_28px_rgba(0,0,0,0.24)] transition-all duration-300 hover:bg-white active:scale-[0.98]"
              >
                <span>Start planning</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Editorial chapter selector bar */}
        <div className="mt-8 border-t border-white/20 pt-4 sm:mt-10 sm:pt-5">
          {/* Desktop: clickable named chapters with live progress hairline */}
          <div className="hidden grid-cols-4 gap-6 md:grid" role="tablist" aria-label="Featured chapters">
            {HERO_SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(i)}
                  className="group text-left"
                >
                  <div className="relative mb-2.5 h-[2px] w-full overflow-hidden bg-white/20">
                    {active && (
                      <span
                        key={`${s.id}-${index}`}
                        className="chapter-fill absolute inset-0 bg-white"
                      />
                    )}
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={cn(
                        "font-mono text-[10px] tracking-[0.14em] transition-colors",
                        active ? "text-white" : "text-white/45 group-hover:text-white/75"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium tracking-wide transition-colors",
                        active ? "text-white" : "text-white/55 group-hover:text-white/90"
                      )}
                    >
                      {s.location}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile: sleek active chapter name + progress bar + arrows */}
          <div className="flex items-center justify-between gap-4 md:hidden">
            <div className="flex-1">
              <div className="relative mb-2 h-[2px] w-full overflow-hidden bg-white/22">
                <span
                  key={`${slide.id}-m-${index}`}
                  className="chapter-fill absolute inset-0 bg-white"
                />
              </div>
              <div className="flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="text-white/45">/</span>
                <span>{slide.location}</span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous hero slide"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/20 text-white glass"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next hero slide"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/20 text-white glass"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Journey finder placed cleanly BELOW the hero so the first impression stays serene. */
export function QuickJourneyBar({ onNavigate }: { onNavigate: (to: string) => void }) {
  const [dest, setDest] = useState("Anywhere");
  const [mood, setMood] = useState("Any feeling");
  const [travellers, setTravellers] = useState(2);

  const handleDiscover = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (dest !== "Anywhere") params.set("destination", dest);
    if (mood !== "Any feeling") params.set("mood", mood);
    if (travellers) params.set("travellers", String(travellers));
    const query = params.toString();
    onNavigate(query ? `/packages?${query}` : "/packages");
  };

  return (
    <section
      id="journey-finder"
      className="scroll-mt-20 bg-paper py-10 sm:py-12"
      aria-label="Quick journey finder"
    >
      <div className="shell">
        <form
          onSubmit={handleDiscover}
          className="grid overflow-hidden rounded-lg border border-line bg-paper-soft text-pine shadow-[0_14px_40px_rgba(13,36,30,0.06)] sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.75fr_auto]"
        >
          <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:col-span-2 lg:col-span-1 lg:border-r lg:border-b-0">
            <Sparkles className="h-4 w-4 shrink-0 text-clay" />
            <div className="text-sm font-semibold leading-tight">
              Not sure where to start?
              <span className="mt-0.5 block text-xs font-normal text-muted">
                Filter sample routes by place &amp; feeling.
              </span>
            </div>
          </div>

          <label className="flex flex-col justify-center border-b border-line px-5 py-3.5 sm:border-r lg:border-b-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Destination
            </span>
            <select
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              className="mt-0.5 bg-transparent text-sm font-semibold text-pine outline-none"
            >
              <option>Anywhere</option>
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col justify-center border-b border-line px-5 py-3.5 lg:border-r lg:border-b-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Feeling
            </span>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="mt-0.5 bg-transparent text-sm font-semibold text-pine outline-none"
            >
              <option>Any feeling</option>
              {MOODS.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col justify-center border-b border-line px-5 py-3.5 sm:border-r sm:border-b-0 lg:border-r">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              Travellers
            </span>
            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTravellers((n) => Math.max(1, n - 1))}
                aria-label="Remove traveller"
                className="grid h-6 w-6 place-items-center rounded-full border border-pine/25 text-pine transition-colors hover:border-clay hover:text-clay"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[1.5ch] text-center text-sm font-semibold">{travellers}</span>
              <button
                type="button"
                onClick={() => setTravellers((n) => Math.min(25, n + 1))}
                aria-label="Add traveller"
                className="grid h-6 w-6 place-items-center rounded-full border border-pine/25 text-pine transition-colors hover:border-clay hover:text-clay"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[54px] items-center justify-center gap-2 bg-coral px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#c8512f]"
          >
            <span>Find journeys</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
