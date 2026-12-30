import { ArrowUpRight, Check, Info, MessageCircle } from "lucide-react";
import { useReveal } from "@/lib/hooks";
import { SAMPLE_JOURNEYS, whatsappUrl } from "@/data/site";
import { Accordion } from "@/components/Accordion";
import { JourneyCard } from "@/components/JourneyCard";
import { ArrowLink, BackLink, Eyebrow, HeroFilmGrade, SaveButton, SectionHeading } from "@/components/Shared";

export function JourneyDetailPage({
  slug,
  saved,
  onToggleSave,
  onPlan,
}: {
  slug: string;
  saved: string[];
  onToggleSave: (slug: string) => void;
  onPlan: (dest?: string) => void;
}) {
  const wrap = useReveal<HTMLElement>();
  const journey = SAMPLE_JOURNEYS.find((j) => j.slug === slug);

  if (!journey) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-paper px-6 pt-28 text-center">
        <Eyebrow>Route not found</Eyebrow>
        <h1 className="font-display-tight mt-5 text-5xl text-pine">Let&apos;s get you back on track.</h1>
        <p className="mt-3 text-muted">That sample route does not exist or may have moved.</p>
        <div className="mt-7">
          <ArrowLink to="/packages">Browse sample journeys</ArrowLink>
        </div>
      </section>
    );
  }

  const related = SAMPLE_JOURNEYS.filter((j) => j.slug !== journey.slug && j.region === journey.region).slice(0, 3);
  const fallbackRelated = related.length ? related : SAMPLE_JOURNEYS.filter((j) => j.slug !== journey.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate flex min-h-[500px] items-end overflow-hidden bg-[#0b1110] pt-36 text-white">
        <img
          src={journey.image}
          alt={journey.alt}
          className="hero-photo-grade hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: journey.objectPosition }}
        />
        <HeroFilmGrade softTop={false} strongBottom />

        <div className="shell relative">
          <div className="mb-8">
            <BackLink to="/packages" light>
              All sample journeys
            </BackLink>
          </div>
          <div className="flex flex-col items-start justify-between gap-6 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                <span className="h-px w-6 bg-white/65" aria-hidden="true" />
                <span>Sample route · {journey.destination}</span>
              </div>
              <h1
                className="font-display-tight text-[clamp(2.55rem,5.6vw,4.6rem)] leading-[0.94] text-white"
                style={{ textShadow: "0 2px 26px rgba(0,0,0,0.22)" }}
              >
                {journey.title}
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/85">{journey.summary}</p>
            </div>
            <SaveButton
              saved={saved.includes(journey.slug)}
              onToggle={() => onToggleSave(journey.slug)}
              title={journey.title}
              className="h-12 w-12 shrink-0"
            />
          </div>

          <div className="grid grid-cols-2 divide-x divide-white/15 border-t border-white/18 bg-black/40 glass lg:grid-cols-4">
            {[
              ["Suggested length", journey.suggestedLength],
              ["Region", journey.region],
              ["Style", journey.style],
              ["Pricing", "Tailored quote"],
            ].map(([label, val]) => (
              <div key={label} className="px-5 py-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                  {label}
                </span>
                <strong className="mt-1 block font-display text-lg font-normal text-white sm:text-xl">
                  {val}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={wrap} className="bg-paper py-16 sm:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <div className="reveal">
              <Eyebrow>Overview</Eyebrow>
              <h2 className="font-display-tight mt-4 text-4xl text-pine sm:text-5xl">
                A starting point, <em className="italic text-clay">not a rigid script.</em>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-pine/82">{journey.description}</p>
              <p className="mt-3 text-sm text-muted">
                <strong className="text-pine">Well suited for:</strong> {journey.bestFor}
              </p>
            </div>

            <div className="reveal mt-10 rounded-lg border border-line bg-sand p-6 sm:p-8">
              <h3 className="font-display text-2xl text-pine">Highlights</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {journey.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-pine/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal mt-12">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Eyebrow>Possible Flow</Eyebrow>
                  <h3 className="font-display mt-3 text-3xl text-pine">Sample itinerary</h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Adjustable to your dates
                </span>
              </div>
              <Accordion
                items={journey.itinerary.map((stop, i) => ({
                  key: `${journey.slug}-stop-${i}`,
                  prefix: stop.days,
                  title: stop.title,
                  body: stop.detail,
                }))}
              />
              <div className="mt-5 flex items-start gap-3 rounded-lg bg-sand/70 p-4 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                <p>
                  Illustrative flow only — not a fixed or confirmed departure. Flight timings, hotel
                  availability, weather, and your preferences shape the final itinerary.
                </p>
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg bg-pine p-7 text-paper">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                Make it yours
              </span>
              <h3 className="font-display mt-3 text-3xl leading-tight text-paper">
                Tailor {journey.destination}.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                Share your dates, travellers, and comfort level. We will respond with practical
                options and clear inclusions.
              </p>
              <button
                type="button"
                onClick={() => onPlan(journey.destination)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-coral py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#c8512f]"
              >
                Build a brief for this route <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={whatsappUrl(
                  `Hello Wander Travels & Tours, I am interested in tailoring the "${journey.title}" sample route.`
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm font-medium text-paper transition-colors hover:border-paper"
              >
                <MessageCircle className="h-4 w-4 text-[#6fd08c]" /> Quick WhatsApp question
              </a>
              <p className="mt-4 text-center text-xs text-paper/55">No payment required to enquire.</p>
            </div>

            <div className="rounded-lg border border-line bg-paper-soft p-6">
              <h3 className="font-display text-xl text-pine">What we can arrange</h3>
              <ul className="mt-4 space-y-2.5">
                {journey.canArrange.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line pt-3 text-[11px] text-muted">
                Exact inclusions vary by final quote and are confirmed prior to payment.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Keep Exploring"
            title="You might also"
            italic="consider."
            action={<ArrowLink to="/packages">All sample routes</ArrowLink>}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item, i) => (
              <JourneyCard
                key={item.slug}
                journey={item}
                saved={saved.includes(item.slug)}
                onToggleSave={onToggleSave}
                delayMs={i * 55}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
