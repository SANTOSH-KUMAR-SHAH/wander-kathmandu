import { ArrowUpRight, Clock } from "lucide-react";
import type { SampleJourney } from "@/data/site";
import { Link, SaveButton } from "./Shared";

export function JourneyCard({
  journey,
  saved,
  onToggleSave,
  delayMs = 0,
}: {
  journey: SampleJourney;
  saved: boolean;
  onToggleSave: (slug: string) => void;
  delayMs?: number;
}) {
  return (
    <article
      className="reveal flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper-soft transition-colors duration-300 hover:border-pine/30"
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="zoom-frame relative aspect-[16/11] overflow-hidden bg-sand">
        <Link to={`/journeys/${journey.slug}`} ariaLabel={`Explore ${journey.title}`} className="block h-full">
          <img
            src={journey.image}
            alt={journey.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: journey.objectPosition }}
          />
        </Link>
        <span className="absolute top-3.5 left-3.5 rounded-full bg-paper-soft/94 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-pine">
          Sample route
        </span>
        <SaveButton
          saved={saved}
          onToggle={() => onToggleSave(journey.slug)}
          title={journey.title}
          className="absolute top-3.5 right-3.5"
        />
        <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-pine-deep/80 px-3 py-1 font-mono text-[11px] text-paper glass">
          <Clock className="h-3.5 w-3.5 text-amber" />
          {journey.suggestedLength}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="text-clay">{journey.destination}</span>
          <span className="text-muted">{journey.style}</span>
        </div>
        <h3 className="font-display mt-2.5 text-[1.55rem] leading-[1.12] text-pine">
          <Link to={`/journeys/${journey.slug}`} className="transition-colors hover:text-clay">
            {journey.title}
          </Link>
        </h3>
        <p className="mt-2.5 mb-5 text-sm leading-relaxed text-muted">{journey.summary}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <span className="text-xs font-semibold text-pine/80">Tailored quote · No fixed dates</span>
          <Link
            to={`/journeys/${journey.slug}`}
            ariaLabel={`View details for ${journey.title}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-pine/20 text-pine transition-all duration-250 hover:rotate-45 hover:border-clay hover:bg-clay hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
