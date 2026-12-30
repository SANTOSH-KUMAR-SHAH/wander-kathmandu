import { useMemo, useState } from "react";
import { ArrowUpRight, Heart, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/hooks";
import { MOODS, SAMPLE_JOURNEYS } from "@/data/site";
import { JourneyCard } from "@/components/JourneyCard";
import { PageHero } from "@/components/Shared";

export function PackagesPage({
  query,
  saved,
  onToggleSave,
  onPlan,
}: {
  query: URLSearchParams;
  saved: string[];
  onToggleSave: (slug: string) => void;
  onPlan: (dest?: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState(query.get("region") || "All");
  const [destination, setDestination] = useState(query.get("destination") || "Anywhere");
  const [mood, setMood] = useState(query.get("mood") || "Any feeling");
  const [duration, setDuration] = useState("Any length");
  const [savedOnly, setSavedOnly] = useState(query.get("saved") === "1");
  const [sort, setSort] = useState("Recommended");
  const travellers = query.get("travellers");
  const wrap = useReveal<HTMLElement>();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = SAMPLE_JOURNEYS.filter((j) => {
      const matchSearch =
        !q || `${j.title} ${j.destination} ${j.summary} ${j.style}`.toLowerCase().includes(q);
      const matchRegion = region === "All" || j.region === region;
      const matchDest = destination === "Anywhere" || j.destination === destination;
      const matchMood = mood === "Any feeling" || j.mood === mood;
      const matchDuration =
        duration === "Any length" ||
        (duration === "1–4 days" && j.minDays <= 4) ||
        (duration === "5–7 days" && j.maxDays >= 5 && j.minDays <= 7) ||
        (duration === "8+ days" && j.maxDays >= 8);
      const matchSaved = !savedOnly || saved.includes(j.slug);
      return matchSearch && matchRegion && matchDest && matchMood && matchDuration && matchSaved;
    });
    if (sort === "Shortest first") return [...list].sort((a, b) => a.minDays - b.minDays);
    if (sort === "Longest first") return [...list].sort((a, b) => b.maxDays - a.maxDays);
    if (sort === "A–Z") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [search, region, destination, mood, duration, savedOnly, saved, sort]);

  const hasFilters =
    Boolean(search) ||
    region !== "All" ||
    destination !== "Anywhere" ||
    mood !== "Any feeling" ||
    duration !== "Any length" ||
    savedOnly;

  const clearAll = () => {
    setSearch("");
    setRegion("All");
    setDestination("Anywhere");
    setMood("Any feeling");
    setDuration("Any length");
    setSavedOnly(false);
    setSort("Recommended");
  };

  return (
    <>
      <PageHero
        eyebrow="Sample Packages"
        title="Routes to start"
        italic="the conversation."
        description="These are illustrative outlines rather than fixed-departure products. Every duration, stay category, and activity list is tailored in your personal quote."
        image="./images/mountain-trek.webp"
        objectPosition="50% 35%"
        chips={["Customisable routes", "Clear inclusions before payment", "No fee to enquire"]}
      />

      <section ref={wrap} className="bg-paper py-14 sm:py-20">
        <div className="shell">
          {travellers && (
            <div className="mb-6 rounded-lg border border-line bg-sage/60 px-5 py-3 text-sm text-pine">
              Showing sample routes for a party of <strong>{travellers}</strong>. Group size and
              season shape live availability and quote options.
            </div>
          )}

          {/* Multi-filter bar */}
          <div className="grid overflow-hidden rounded-lg border border-line bg-paper-soft sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_1fr_0.9fr_0.85fr_auto]">
            <label className="flex items-center gap-2.5 border-b border-line px-4 py-3 sm:col-span-2 lg:col-span-1 lg:border-r lg:border-b-0">
              <Search className="h-4 w-4 shrink-0 text-clay" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destination or style…"
                aria-label="Search sample journeys"
                className="w-full bg-transparent text-sm outline-none"
              />
              {search && (
                <button type="button" onClick={() => setSearch("")} aria-label="Clear search">
                  <X className="h-4 w-4 text-muted" />
                </button>
              )}
            </label>

            <label className="flex flex-col justify-center border-b border-line px-4 py-2.5 sm:border-r lg:border-b-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Region</span>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="bg-transparent text-sm font-semibold outline-none">
                <option>All</option>
                <option>Nepal</option>
                <option>Outbound</option>
              </select>
            </label>

            <label className="flex flex-col justify-center border-b border-line px-4 py-2.5 lg:border-r lg:border-b-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Destination</span>
              <select value={destination} onChange={(e) => setDestination(e.target.value)} className="bg-transparent text-sm font-semibold outline-none">
                <option>Anywhere</option>
                {[...new Set(SAMPLE_JOURNEYS.map((j) => j.destination))].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col justify-center border-b border-line px-4 py-2.5 sm:border-r sm:border-b-0 lg:border-r">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Mood</span>
              <select value={mood} onChange={(e) => setMood(e.target.value)} className="bg-transparent text-sm font-semibold outline-none">
                <option>Any feeling</option>
                {MOODS.map((m) => (
                  <option key={m.key} value={m.key}>{m.label}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col justify-center border-b border-line px-4 py-2.5 sm:border-b-0 lg:border-r">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Length</span>
              <select value={duration} onChange={(e) => setDuration(e.target.value)} className="bg-transparent text-sm font-semibold outline-none">
                <option>Any length</option>
                <option>1–4 days</option>
                <option>5–7 days</option>
                <option>8+ days</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              aria-pressed={savedOnly}
              className={cn(
                "flex min-h-[52px] items-center justify-center gap-2 px-5 text-sm font-semibold transition-colors",
                savedOnly ? "bg-pine text-paper" : "text-pine hover:bg-sand"
              )}
            >
              <Heart className="h-4 w-4" fill={savedOnly ? "currentColor" : "none"} />
              <span>Saved ({saved.length})</span>
            </button>
          </div>

          <div className="mt-5 mb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
            <div className="flex items-center gap-3" aria-live="polite">
              <span key={`${filtered.length}-${region}-${mood}-${savedOnly}`} className="ledger-tick">
                <strong className="text-pine">{filtered.length}</strong> sample{" "}
                {filtered.length === 1 ? "journey" : "journeys"}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1 font-semibold text-clay hover:underline"
                >
                  Clear filters <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <label className="inline-flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort sample journeys"
                className="bg-transparent font-semibold text-pine outline-none"
              >
                <option>Recommended</option>
                <option>Shortest first</option>
                <option>Longest first</option>
                <option>A–Z</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-pine/25 bg-paper-soft px-6 py-16 text-center">
              <h2 className="font-display text-3xl text-pine">No exact match right now.</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                {savedOnly && saved.length === 0
                  ? "Tap the heart icon on any sample route to build a personal shortlist."
                  : "Clear a filter or share your idea directly so our desk can suggest a tailored route."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="rounded-full border border-pine/25 px-5 py-2.5 text-sm font-semibold text-pine"
                >
                  Clear filters
                </button>
                <button
                  type="button"
                  onClick={() => onPlan("Custom route")}
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Build a custom brief <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((journey, i) => (
                <JourneyCard
                  key={journey.slug}
                  journey={journey}
                  saved={saved.includes(journey.slug)}
                  onToggleSave={onToggleSave}
                  delayMs={(i % 3) * 55}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
