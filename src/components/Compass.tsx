import { useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/hooks";
import { DESTINATIONS, MOODS, type Destination, type Mood } from "@/data/site";
import { SectionHeading } from "./Shared";

export function Compass({
  onSelectDestination,
  onPlan,
}: {
  onSelectDestination: (dest: Destination) => void;
  onPlan: (dest?: string) => void;
}) {
  const [selected, setSelected] = useState<Mood[]>(["Culture"]);
  const wrap = useReveal<HTMLElement>();

  const matches = useMemo(
    () =>
      selected.length === 0
        ? DESTINATIONS
        : DESTINATIONS.filter((d) => selected.every((m) => d.moods.includes(m))),
    [selected]
  );

  const toggleMood = (mood: Mood) => {
    setSelected((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  return (
    <section id="compass" ref={wrap} className="bg-paper py-20 sm:py-28">
      <div className="shell">
        <div className="reveal">
          <SectionHeading
            eyebrow="01 · Travel Compass"
            title="Start with the feeling,"
            italic="not the map."
            text="Pick one or more moods to narrow Nepal and outbound destinations in real time. Tap any match to open its planning dossier."
          />
        </div>

        {/* Multi-select mood pills */}
        <div className="reveal flex flex-wrap gap-2.5" role="group" aria-label="Filter destinations by mood">
          {MOODS.map((m) => {
            const active = selected.includes(m.key);
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => toggleMood(m.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-250",
                  active
                    ? "border-pine bg-pine text-paper"
                    : "border-pine/20 bg-paper-soft text-pine/80 hover:border-clay hover:text-clay"
                )}
              >
                <span>{m.label}</span>
                {active && <X className="h-3.5 w-3.5 text-amber" />}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-4 text-xs font-mono uppercase tracking-[0.14em] text-muted" aria-live="polite">
          <span key={`${matches.length}-${selected.join("-")}`} className="ledger-tick">
            {matches.length} {matches.length === 1 ? "destination" : "destinations"} matching
            {selected.length > 0 ? ` · ${selected.join(" + ")}` : ""}
          </span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => setSelected([])}
              className="text-clay underline-offset-4 hover:underline"
            >
              Show all
            </button>
          )}
        </div>

        {matches.length === 0 ? (
          <div className="reveal mt-8 rounded-lg border border-dashed border-pine/25 bg-paper-soft px-6 py-14 text-center">
            <h3 className="font-display text-2xl text-pine">
              That exact mix is usually a two-stop trip.
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Many of the best itineraries pair two regions — like Kathmandu culture with Chitwan
              wildlife, or city energy with a beach finish. Tell us what you are weighing.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSelected(selected.slice(0, 1))}
                className="rounded-full border border-pine/25 px-5 py-2.5 text-sm font-semibold text-pine hover:border-pine"
              >
                Loosen filter
              </button>
              <button
                type="button"
                onClick={() => onPlan("Still deciding")}
                className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c8512f]"
              >
                Ask our desk <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.slice(0, 6).map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onSelectDestination(d)}
                className={cn(
                  "zoom-frame reveal group relative overflow-hidden rounded-lg bg-pine-deep text-left",
                  i === 0 && matches.length >= 3 && "sm:col-span-2 lg:col-span-2"
                )}
                style={{ transitionDelay: `${Math.min(i, 5) * 55}ms` }}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    i === 0 && matches.length >= 3 ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[4/3]"
                  )}
                >
                  <img
                    src={d.image}
                    alt={d.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90"
                    style={{ objectPosition: d.objectPosition }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(0deg, rgba(10,28,23,0.90) 0%, rgba(10,28,23,0.28) 52%, transparent 100%)",
                    }}
                  />
                </div>
                <span className="absolute top-4 left-4 rounded-full bg-paper-soft/92 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-pine">
                  {d.region}
                </span>
                <span className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-paper-soft/90 text-pine transition-all duration-300 group-hover:rotate-45 group-hover:bg-coral group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-amber">
                    {d.country}
                  </span>
                  <h3 className="font-display mt-1.5 text-2xl leading-tight text-paper sm:text-3xl">
                    {d.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 max-w-lg text-sm text-paper/80">{d.headline}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
