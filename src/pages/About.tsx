import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { useReveal } from "@/lib/hooks";
import { DESK_PRINCIPLES, SITE } from "@/data/site";
import { ArrowLink, Eyebrow, PageHero, SectionHeading } from "@/components/Shared";

export function AboutPage({ onPlan }: { onPlan: (dest?: string) => void }) {
  const wrap = useReveal<HTMLElement>();

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Travel planned like"
        italic="people matter."
        description="A Kathmandu travel desk handling Nepal ground arrangements, outbound holidays, flights, and visa documentation guidance."
        image="./images/kathmandu-valley.webp"
        objectPosition="50% 50%"
      />

      <section ref={wrap} className="bg-paper py-16 sm:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="reveal overflow-hidden rounded-lg bg-pine-deep">
            <img
              src="./images/kathmandu.webp"
              alt="Boudhanath Stupa prayer flags in Kathmandu"
              className="aspect-[4/4.3] w-full object-cover"
              style={{ objectPosition: "50% 35%" }}
            />
          </div>

          <div className="reveal">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="font-display-tight mt-4 text-4xl text-pine sm:text-5xl">
              Practical help from <em className="italic text-clay">Kathmandu.</em>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-pine/82">
              {SITE.legal} operates from near the British Embassy / Ambassador Hotel area in
              Kathmandu. We are an accredited general member of the Nepal Association of Tour &amp;
              Travel Agents (NATTA Code <strong>{SITE.nattaCode}</strong>).
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Whether you need a single domestic flight, a clear visit-visa document checklist, a
              family weekend in Chitwan, or a week in Bali, we start from what your group actually
              needs instead of reading from a brochure script.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-line bg-sand px-5 py-3.5 text-sm text-pine">
              <ShieldCheck className="h-5 w-5 shrink-0 text-clay" />
              <span>
                <strong>NATTA Accredited Member</strong> · Code {SITE.nattaCode} (General, Active)
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onPlan()}
                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white hover:bg-[#c8512f]"
              >
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </button>
              <ArrowLink to="/services">Explore services</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="How We Operate"
            title="Six straightforward"
            italic="commitments."
          />
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {DESK_PRINCIPLES.map((item) => (
              <div key={item.n} className="bg-paper-soft p-7">
                <span className="font-mono text-xs text-clay">{item.n}</span>
                <h3 className="font-display mt-4 text-2xl leading-tight text-pine">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
