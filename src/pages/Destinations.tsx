import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/hooks";
import { ALSO_PLANNING, DESTINATIONS, MOODS, type Destination, type Mood } from "@/data/site";
import { PageHero } from "@/components/Shared";

export function DestinationsPage({
  onSelectDestination,
  onPlan,
}: {
  onSelectDestination: (d: Destination) => void;
  onPlan: (dest?: string) => void;
}) {
  const [region, setRegion] = useState<"All" | "Nepal" | "Outbound">("All");
  const [mood, setMood] = useState<Mood | "All">("All");
  const [search, setSearch] = useState("");
  const wrap = useReveal<HTMLElement>();

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const matchRegion = region === "All" || d.region === region;
      const matchMood = mood === "All" || d.moods.includes(mood);
      const matchSearch =
        !q ||
        `${d.name} ${d.country} ${d.headline} ${d.moods.join(" ")}`.toLowerCase().includes(q);
      return matchRegion && matchMood && matchSearch;
    });
  }, [region, mood, search]);

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Nepal ground &"
        italic="outbound favourites."
        description="Every destination opens a practical planning dossier covering typical trip length, favourable windows, getting there, and visa notes."
        image="./images/pokhara.webp"
        objectPosition="50% 55%"
      />

      <section ref={wrap} className="bg-paper py-14 sm:py-20">
        <div className="shell">
          <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
              {(["All", "Nepal", "Outbound"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={region === r}
                  onClick={() => setRegion(r)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    region === r
                      ? "border-pine bg-pine text-paper"
                      : "border-line bg-paper-soft text-pine/80 hover:border-pine"
                  )}
                >
                  {r === "All" ? "All regions" : r}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value as Mood | "All")}
                aria-label="Filter by mood"
                className="rounded-full border border-line bg-paper-soft px-4 py-2 text-sm font-medium text-pine outline-none focus:border-clay"
              >
                <option value="All">All moods</option>
                {MOODS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>

              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search destination…"
                  className="w-48 rounded-full border border-line bg-paper-soft py-2 pl-9 pr-8 text-sm outline-none focus:border-clay sm:w-56"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 text-muted hover:text-pine"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>
            </div>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-muted" aria-live="polite">
            {list.length} {list.length === 1 ? "destination" : "destinations"} shown
          </p>

          {list.length === 0 ? (
            <div className="mt-8 rounded-lg border border-dashed border-pine/25 bg-paper-soft p-12 text-center">
              <h2 className="font-display text-3xl text-pine">No matching destination here.</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                We also assist with custom outbound and domestic routes. Clear filters or ask our desk.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegion("All");
                  setMood("All");
                  setSearch("");
                }}
                className="mt-6 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-paper"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {list.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onSelectDestination(d)}
                  className="zoom-frame reveal group relative overflow-hidden rounded-lg bg-pine-deep text-left"
                  style={{ transitionDelay: `${(i % 4) * 55}ms` }}
                >
                  <div className={cn("relative overflow-hidden", d.wideImage ? "aspect-[16/9]" : "aspect-[16/10]")}>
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
                          "linear-gradient(0deg, rgba(10,28,23,0.92) 0%, rgba(10,28,23,0.28) 56%, transparent 100%)",
                      }}
                    />
                  </div>
                  <span className="absolute top-4 left-4 rounded-full bg-paper-soft/94 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-pine">
                    {d.region} · {d.tag}
                  </span>
                  <span className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-paper-soft/90 text-pine transition-all group-hover:rotate-45 group-hover:bg-coral group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-amber">
                      {d.country}
                    </span>
                    <h2 className="font-display mt-1.5 text-3xl text-paper">{d.name}</h2>
                    <p className="mt-1.5 max-w-md text-sm text-paper/82">{d.headline}</p>
                    <p className="mt-3 font-mono text-[11px] text-paper/65">{d.typicalLength}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Additional outbound destinations verified on wandertravelnepal.com */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-lg border border-line bg-sand p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-clay">
                Also arranged from Kathmandu
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {ALSO_PLANNING.map((place) => (
                  <button
                    key={place}
                    type="button"
                    onClick={() => onPlan(place)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-pine/20 bg-paper-soft px-4 py-1.5 text-sm font-medium text-pine hover:border-clay hover:text-clay"
                  >
                    {place} <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onPlan("Somewhere else")}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-pine px-5 py-3 text-sm font-semibold text-paper hover:bg-clay"
            >
              Ask about another place <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
