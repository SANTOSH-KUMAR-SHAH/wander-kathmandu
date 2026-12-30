import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Info, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/lib/hooks";
import { DESTINATIONS, type Destination } from "@/data/site";
import { Link } from "./Shared";

export function DestinationDrawer({
  destination,
  onClose,
  onSelect,
  onPlan,
}: {
  destination: Destination | null;
  onClose: () => void;
  onSelect: (d: Destination) => void;
  onPlan: (destName: string) => void;
}) {
  const [tab, setTab] = useState<"experience" | "practical">("experience");
  useScrollLock(Boolean(destination));

  useEffect(() => {
    setTab("experience");
  }, [destination?.id]);

  useEffect(() => {
    if (!destination) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [destination, onClose]);

  if (!destination) return null;

  const related = DESTINATIONS.filter(
    (d) => d.id !== destination.id && d.moods.some((m) => destination.moods.includes(m))
  ).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-[150] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${destination.name} destination dossier`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close destination details"
        className="absolute inset-0 bg-pine-deep/65 backdrop-blur-sm"
      />

      <aside className="slide-in-right relative flex h-full w-full max-w-[620px] flex-col overflow-y-auto bg-paper text-pine shadow-2xl">
        <div className="relative shrink-0">
          <img
            src={destination.image}
            alt={destination.alt}
            className="aspect-[16/10] w-full object-cover"
            style={{ objectPosition: destination.objectPosition }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(0deg, rgba(13,36,30,0.92) 0%, rgba(13,36,30,0.22) 60%, transparent 100%)",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-pine-deep/75 text-paper transition-colors hover:bg-coral"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="stamp-settle block font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
              {destination.country.startsWith(destination.region)
                ? destination.country
                : `${destination.region} · ${destination.country}`}
            </span>
            <h2 className="font-display-tight mt-2 text-4xl text-paper sm:text-5xl">
              {destination.name}
            </h2>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex gap-1 rounded-full bg-sand p-1" role="tablist" aria-label="Dossier view">
            {(
              [
                ["experience", "The experience"],
                ["practical", "Practical notes"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  "flex-1 rounded-full py-2.5 text-sm font-semibold transition-colors",
                  tab === key ? "bg-pine text-paper" : "text-pine/70 hover:text-pine"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "experience" ? (
            <div className="fade-up mt-7">
              <p className="text-[1rem] leading-relaxed text-pine/85">{destination.blurb}</p>
              <h3 className="eyebrow-mono mt-8 text-clay">What we help arrange</h3>
              <ul className="mt-4 space-y-3">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-pine/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-start gap-3 rounded-lg bg-sand p-4 text-xs leading-relaxed text-pine/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                <p>{destination.caveat}</p>
              </div>
            </div>
          ) : (
            <div className="fade-up mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
              {[
                ["Typical trip length", destination.typicalLength],
                ["Generally favourable window", destination.bestWindow],
                ["Getting there", destination.gettingThere],
                ["Visa & entry note", destination.visaNote],
                ["Best suited moods", destination.moods.join(" · ")],
              ].map(([label, val]) => (
                <div key={label} className="bg-paper-soft p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-pine">{val}</div>
                </div>
              ))}
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-9 border-t border-line pt-7">
              <h3 className="eyebrow-mono text-muted">Travellers also compare</h3>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {related.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSelect(r)}
                    className="zoom-frame group relative overflow-hidden rounded-md bg-pine-deep text-left"
                  >
                    <img
                      src={r.image}
                      alt={r.alt}
                      className="aspect-[4/3] w-full object-cover opacity-85"
                      style={{ objectPosition: r.objectPosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/90 via-pine-deep/15 to-transparent" />
                    <span className="font-display absolute inset-x-0 bottom-0 p-2.5 text-sm leading-tight text-paper">
                      {r.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="sticky bottom-0 -mx-6 mt-8 border-t border-line bg-paper/95 px-6 py-4 glass sm:-mx-8 sm:px-8">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPlan(destination.name);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c8512f]"
              >
                Plan {destination.name} <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                to={`/journeys/${destination.sampleJourneySlug}`}
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-pine/25 px-5 py-3 text-sm font-semibold text-pine transition-colors hover:border-pine hover:bg-sand"
              >
                Sample route
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
