import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Clock, X } from "lucide-react";
import { useReveal, useScrollLock } from "@/lib/hooks";
import { TRAVEL_NOTES, type TravelNote } from "@/data/site";
import { Eyebrow, PageHero } from "@/components/Shared";

export function NotesPage({ onPlan }: { onPlan: (dest?: string) => void }) {
  const [active, setActive] = useState<TravelNote | null>(null);
  const wrap = useReveal<HTMLElement>();
  useScrollLock(Boolean(active));

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const [lead, ...rest] = TRAVEL_NOTES;

  return (
    <>
      <PageHero
        eyebrow="Travel Notes"
        title="Practical guidance"
        italic="before you pack."
        description="Straightforward notes addressing the questions travellers ask most — briefs, flights, visa preparation, and seasonal timing."
        image="./images/vietnam.webp"
        objectPosition="50% 50%"
      />

      <section ref={wrap} className="bg-paper py-16 sm:py-24">
        <div className="shell">
          {/* Lead note */}
          <button
            type="button"
            onClick={() => setActive(lead)}
            className="reveal zoom-frame group grid w-full overflow-hidden rounded-lg border border-line bg-paper-soft text-left lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-pine-deep lg:aspect-auto">
              <img
                src={lead.image}
                alt=""
                className="h-full w-full object-cover"
                style={{ objectPosition: lead.objectPosition }}
              />
              <span className="absolute top-4 left-4 rounded-full bg-coral px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white">
                Note {lead.number}
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-clay">{lead.category}</span>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Clock className="h-3.5 w-3.5" /> {lead.readTime}
                </span>
              </div>
              <h2 className="font-display-tight mt-4 text-3xl text-pine transition-colors group-hover:text-clay sm:text-4xl">
                {lead.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{lead.standfirst}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-clay">
                Read note <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </div>
          </button>

          {/* Remaining notes */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {rest.map((note, i) => (
              <button
                key={note.slug}
                type="button"
                onClick={() => setActive(note)}
                className="reveal zoom-frame group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper-soft text-left"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-pine-deep">
                  <img
                    src={note.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: note.objectPosition }}
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-pine-deep/80 px-3 py-1 font-mono text-[11px] text-paper glass">
                    {note.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-clay">{note.category}</span>
                    <span className="text-muted">{note.readTime}</span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl leading-snug text-pine transition-colors group-hover:text-clay">
                    {note.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{note.standfirst}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-clay">
                    Read note <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reading Sheet Modal */}
      {active && (
        <div
          className="fixed inset-0 z-[160] flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close article"
            className="absolute inset-0 bg-pine-deep/70 backdrop-blur-sm"
          />
          <article className="fade-up relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-paper text-pine shadow-2xl sm:rounded-2xl">
            <div className="relative shrink-0">
              <img
                src={active.image}
                alt=""
                className="aspect-[16/8] w-full object-cover"
                style={{ objectPosition: active.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/90 via-pine-deep/25 to-transparent" />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-pine-deep/75 text-paper hover:bg-coral"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                  {active.category} · {active.readTime}
                </span>
                <h2 className="font-display mt-2 text-2xl leading-tight text-paper sm:text-3xl">
                  {active.title}
                </h2>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <p className="font-display text-xl leading-snug text-pine/90">{active.standfirst}</p>
              <div className="mt-7 space-y-6">
                {active.sections.map((sec, i) => (
                  <section key={sec.heading}>
                    <Eyebrow className="mb-2">{`0${i + 1} · ${sec.heading}`}</Eyebrow>
                    <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">{sec.body}</p>
                    {sec.bullets && (
                      <ul className="mt-3 space-y-1.5 rounded-lg bg-sand p-4">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-pine/85 sm:text-sm">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
              <div className="mt-7 rounded-lg border-l-2 border-clay bg-sand p-4 text-xs leading-relaxed text-muted">
                Airline, weather, and visa rules change frequently and vary by nationality. Official
                embassies and suppliers hold final authority.
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <span className="text-sm text-muted">Want to apply this to your trip?</span>
                <button
                  type="button"
                  onClick={() => {
                    setActive(null);
                    onPlan();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c8512f]"
                >
                  Start a brief <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
