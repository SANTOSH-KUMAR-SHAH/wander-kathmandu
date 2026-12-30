import { useEffect } from "react";
import { ArrowUpRight, Briefcase, Check, Compass, FileText, Headphones, MapPin, Plane } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/hooks";
import { BOOKING_STEPS, SERVICES } from "@/data/site";
import { Eyebrow, PageHero, SectionHeading } from "@/components/Shared";

const ICONS = {
  plane: Plane,
  document: FileText,
  compass: Compass,
  map: MapPin,
  briefcase: Briefcase,
  headphones: Headphones,
};

export function ServicesPage({
  query,
  onPlan,
}: {
  query: URLSearchParams;
  onPlan: (dest?: string) => void;
}) {
  const highlighted = query.get("service");
  const wrap = useReveal<HTMLElement>();

  useEffect(() => {
    if (!highlighted) return;
    const t = window.setTimeout(() => {
      document.getElementById(`service-${highlighted}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);
    return () => window.clearTimeout(t);
  }, [highlighted]);

  return (
    <>
      <PageHero
        eyebrow="Travel Services"
        title="One ticket, one visa,"
        italic="or the whole plan."
        description="Practical help without unnecessary runaround. Reach out for a single flight or let our Kathmandu desk coordinate every piece."
        image="./images/lumbini.webp"
        objectPosition="50% 48%"
      />

      <section ref={wrap} className="bg-paper py-16 sm:py-24">
        <div className="shell">
          <div className="border-t border-line">
            {SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              const isSelected = highlighted === service.slug;
              return (
                <article
                  key={service.slug}
                  id={`service-${service.slug}`}
                  className={cn(
                    "reveal grid scroll-mt-28 gap-6 border-b border-line py-10 transition-colors lg:grid-cols-[3rem_4rem_1fr_auto] lg:items-start lg:gap-8 lg:px-5",
                    isSelected && "bg-sage/60"
                  )}
                >
                  <span className="font-mono text-xs text-clay lg:pt-2">{service.number}</span>
                  <span className="hidden h-14 w-14 place-items-center rounded-full border border-pine/20 text-pine lg:grid">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
                    <div>
                      <h2 className="font-display text-3xl text-pine sm:text-4xl">{service.title}</h2>
                      <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        {service.kicker}
                      </p>
                    </div>
                    <div>
                      <p className="text-base font-medium text-pine">{service.summary}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {service.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs font-medium text-pine/85">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlan(service.title)}
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-pine/25 px-5 py-2.5 text-xs font-semibold text-pine transition-colors hover:border-clay hover:bg-clay hover:text-white"
                  >
                    Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-pine py-20 text-paper">
        <div className="shell relative z-10 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow light>Before You Message</Eyebrow>
            <h2 className="font-display-tight mt-4 text-4xl text-paper sm:text-5xl">
              Send these four things for a <em className="italic text-peach">useful first reply.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75">
              Giving us rough context early avoids back-and-forth guessing.
            </p>
            <button
              type="button"
              onClick={() => onPlan()}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white hover:bg-[#c8512f]"
            >
              Use the guided brief <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2">
            {[
              ["01", "Travel window", "A month or rough dates — especially around festivals."],
              ["02", "Group count", "Adults, children (with ages), or elders travelling together."],
              ["03", "Passport nationality", "Essential for accurate visit visa checklist guidance."],
              ["04", "Non-negotiables", "Direct flight, hotel area, trek pace, or dietary needs."],
            ].map(([n, t, b]) => (
              <div key={n} className="bg-pine p-6">
                <span className="font-mono text-xs text-amber">{n}</span>
                <h3 className="font-display mt-3 text-2xl text-paper">{t}</h3>
                <p className="mt-2 text-sm text-paper/72">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Process" title="How booking" italic="works." />
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((s) => (
              <div key={s.n} className="bg-paper-soft p-7">
                <span className="font-display text-4xl text-sand-deep">{s.n}</span>
                <h3 className="font-display mt-4 text-2xl text-pine">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
