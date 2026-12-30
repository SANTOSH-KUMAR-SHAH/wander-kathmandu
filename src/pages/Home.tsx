import { ArrowUpRight, Briefcase, Check, Compass as CompassIcon, FileText, Headphones, MapPin, MessageCircle, Plane } from "lucide-react";
import { useReveal } from "@/lib/hooks";
import { BOOKING_STEPS, DESK_PRINCIPLES, DESTINATIONS, FAQS, SAMPLE_JOURNEYS, SERVICES, SITE, whatsappUrl } from "@/data/site";
import { Hero, QuickJourneyBar } from "@/components/Hero";
import { Compass } from "@/components/Compass";
import { JourneyCard } from "@/components/JourneyCard";
import { Accordion } from "@/components/Accordion";
import { ArrowLink, Eyebrow, Link, SectionHeading, TrustRibbon } from "@/components/Shared";
import { CausticsText } from "@/components/CausticsText";
import type { Destination } from "@/data/site";

const SERVICE_ICONS = {
  plane: Plane,
  document: FileText,
  compass: CompassIcon,
  map: MapPin,
  briefcase: Briefcase,
  headphones: Headphones,
};

export function HomePage({
  saved,
  onToggleSave,
  onSelectDestination,
  onPlan,
  onNavigate,
}: {
  saved: string[];
  onToggleSave: (slug: string) => void;
  onSelectDestination: (d: Destination) => void;
  onPlan: (dest?: string) => void;
  onNavigate: (to: string) => void;
}) {
  const deskRef = useReveal<HTMLElement>();
  const destRef = useReveal<HTMLElement>();
  const sampleRef = useReveal<HTMLElement>();
  const servicesRef = useReveal<HTMLElement>();
  const processRef = useReveal<HTMLElement>();
  const faqRef = useReveal<HTMLElement>();

  const featuredJourneys = SAMPLE_JOURNEYS.filter((j) => j.featured);
  const editorialDestinations = [
    DESTINATIONS.find((d) => d.slug === "himalayan-treks")!,
    DESTINATIONS.find((d) => d.slug === "kathmandu-valley")!,
    DESTINATIONS.find((d) => d.slug === "chitwan")!,
    DESTINATIONS.find((d) => d.slug === "bali")!,
  ];

  return (
    <>
      <Hero onPlan={onPlan} />
      <TrustRibbon />
      <QuickJourneyBar onNavigate={onNavigate} />

      {/* 00 — The Kathmandu Travel Desk Manifesto */}
      <section ref={deskRef} className="bg-sand py-20 sm:py-28">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="reveal">
            <Eyebrow>00 · The Wander Desk</Eyebrow>
            <h2 className="font-display-tight mt-5 text-[clamp(2.15rem,4.4vw,3.5rem)] text-pine">
              <span className="dispatch-word dispatch-connect">A</span>{" "}
              <span className="dispatch-word dispatch-anchor">Kathmandu</span>{" "}
              <span className="dispatch-word dispatch-anchor">travel</span>{" "}
              <span className="dispatch-word dispatch-anchor">desk</span>{" "}
              <span className="dispatch-word dispatch-connect">built</span>{" "}
              <span className="dispatch-word dispatch-connect">around</span>{" "}
              <em className="italic text-clay">
                <span className="dispatch-word dispatch-anchor">clarity,</span>{" "}
                <span className="dispatch-word dispatch-connect">not</span>{" "}
                <span className="dispatch-word dispatch-settle">guesswork.</span>
              </em>
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-pine/82">
              Flights, visit visa checklists, Nepal ground arrangements, and overseas holidays live
              under one roof near the British Embassy. You speak with a real desk that explains
              layover trade-offs, seasonal timing, and inclusions before payment.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onPlan()}
                className="inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-clay"
              >
                Plan with our desk <ArrowUpRight className="h-4 w-4" />
              </button>
              <ArrowLink to="/about">About Wander</ArrowLink>
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
            {[
              { k: "NATTA", v: `Accredited member ${SITE.nattaCode}` },
              { k: "2-Way", v: "Nepal ground + outbound holidays" },
              { k: "1 Desk", v: "Flights, visas, stays & transfers" },
              { k: "In Writing", v: "Inclusions confirmed before paying" },
            ].map((item) => (
              <div key={item.k} className="bg-paper-soft p-6 sm:p-7">
                <div className="font-display text-2xl text-clay sm:text-3xl">{item.k}</div>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 — Interactive Mood Compass (Ref 02 signature UX) */}
      <Compass onSelectDestination={onSelectDestination} onPlan={onPlan} />

      {/* 02 — Asymmetric Editorial Destinations Showcase (Ref 01 signature composition) */}
      <section ref={destRef} className="bg-sand py-20 sm:py-28">
        <div className="shell">
          <div className="reveal">
            <SectionHeading
              eyebrow="02 · Nepal & Beyond"
              title="Places we know,"
              italic="paced properly."
              text="Tap any destination to inspect its practical dossier — best windows, getting there, visa notes, and sample routes."
              action={<ArrowLink to="/destinations">Explore all 8 destinations</ArrowLink>}
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
            {editorialDestinations.map((item, i) => {
              const spanClass =
                i === 0
                  ? "lg:col-span-7"
                  : i === 1
                    ? "lg:col-span-5 lg:pt-16"
                    : i === 2
                      ? "lg:col-span-5"
                      : "lg:col-span-7 lg:pt-10";
              const ratioClass =
                i === 0
                  ? "aspect-[16/11]"
                  : i === 1
                    ? "aspect-[4/4.2]"
                    : i === 2
                      ? "aspect-[4/4.2]"
                      : "aspect-[16/9]";
              return (
                <article
                  key={item.id}
                  className={`reveal ${spanClass}`}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDestination(item)}
                    className="group block w-full text-left"
                  >
                    <div className={`zoom-frame relative overflow-hidden rounded-lg bg-pine-deep ${ratioClass}`}>
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: item.objectPosition }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/45 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-paper-soft/94 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-pine">
                        {item.tag}
                      </span>
                      <span className="absolute right-4 bottom-4 grid h-11 w-11 place-items-center rounded-full bg-coral text-white transition-transform duration-300 group-hover:scale-105 group-hover:rotate-45">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-4">
                      <span className="font-mono text-xs text-clay">0{i + 1}</span>
                      <div>
                        <h3 className="font-display text-3xl leading-tight text-pine transition-colors group-hover:text-clay">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{item.headline}</p>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — Sample Journeys Preview */}
      <section ref={sampleRef} className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <div className="reveal">
            <SectionHeading
              eyebrow="03 · Sample Journeys"
              title="Starting points,"
              italic="not fixed scripts."
              text="Bookmark ideas as you browse. Duration, stays, transport, and inclusions are tailored around your group in a personal quote."
              action={<ArrowLink to="/packages">View all sample routes</ArrowLink>}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredJourneys.map((journey, i) => (
              <JourneyCard
                key={journey.slug}
                journey={journey}
                saved={saved.includes(journey.slug)}
                onToggleSave={onToggleSave}
                delayMs={i * 65}
              />
            ))}
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-line pt-6 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-clay" /> No fixed departure calendars</span>
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-clay" /> Clear inclusions before payment</span>
            <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-clay" /> No fee to start an enquiry</span>
          </div>
        </div>
      </section>

      {/* 04 — Deep Pine Why Wander Band (Ref 01/02 dark contrast) */}
      <section className="grain relative overflow-hidden bg-pine py-20 text-paper sm:py-28">
        <div className="shell relative z-10 grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div className="flex flex-col justify-between">
            <div>
              <Eyebrow light>04 · Why Travel With Wander</Eyebrow>
              <CausticsText
                line1="Less chasing."
                line2Italic="More clarity."
                wrapperClassName="mt-5"
                className="text-[clamp(2.2rem,4.5vw,3.6rem)] text-paper"
              />
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-paper/75">
                Coordinating flights, visas, hotels, and local transport yourself takes time and
                guesswork. Our job is to simplify the logistics without pushing options that do not
                suit you.
              </p>
              <div className="mt-8">
                <ArrowLink to="/about" light>
                  How we work
                </ArrowLink>
              </div>
            </div>
            <div className="mt-10 hidden overflow-hidden rounded-lg border border-white/15 lg:block">
              <img
                src="./images/kathmandu-valley.webp"
                alt="Kathmandu Valley stretching toward surrounding hills at dusk"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover opacity-90"
              />
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2">
            {DESK_PRINCIPLES.map((item) => (
              <div key={item.n} className="bg-pine p-6 transition-colors duration-300 hover:bg-pine-mid sm:p-7">
                <span className="font-mono text-xs text-amber">{item.n}</span>
                <h3 className="font-display mt-4 text-xl leading-snug text-paper">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/72">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Everything Under One Roof (Services) */}
      <section ref={servicesRef} className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <div className="reveal">
            <SectionHeading
              eyebrow="05 · Travel Services"
              title="One ticket, one visa,"
              italic="or the whole trip."
              text="You do not need to book a full holiday package to ask our desk for practical help."
              action={<ArrowLink to="/services">See all 6 services</ArrowLink>}
            />
          </div>

          <div className="reveal grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.slice(0, 4).map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <Link
                  key={service.slug}
                  to={`/services?service=${service.slug}`}
                  className="group flex flex-col bg-paper-soft p-7 transition-colors duration-300 hover:bg-sage"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-pine/20 text-pine transition-colors group-hover:border-pine group-hover:bg-pine group-hover:text-paper">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-clay">{service.number}</span>
                  </div>
                  <h3 className="font-display mt-10 text-2xl leading-tight text-pine">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold text-clay">
                    Details <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 — Booking Process */}
      <section ref={processRef} className="bg-sand py-20 sm:py-24">
        <div className="shell">
          <div className="reveal">
            <SectionHeading
              eyebrow="06 · How Booking Works"
              title="Four calm steps."
              italic="Zero surprises."
            />
          </div>
          <div className="reveal grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((s) => (
              <div key={s.n} className="bg-paper-soft p-7">
                <span className="font-display text-4xl leading-none text-sand-deep">{s.n}</span>
                <h3 className="font-display mt-5 text-2xl leading-tight text-pine">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — FAQs Preview */}
      <section ref={faqRef} className="bg-paper py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div className="reveal">
            <Eyebrow>07 · Straight Answers</Eyebrow>
            <h2 className="font-display-tight mt-5 text-[clamp(2.15rem,4vw,3.4rem)] text-pine">
              Questions people ask <em className="italic text-clay">first.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Clear answers about sample routes, advance timing, visas, and changes — no fine-print
              fog.
            </p>
            <div className="mt-7 flex flex-col items-start gap-4">
              <ArrowLink to="/faqs">See all FAQs</ArrowLink>
              <a
                href={whatsappUrl("Hello Wander Travels & Tours, I have a question about booking.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-whatsapp hover:underline"
              >
                <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="reveal">
            <Accordion
              items={FAQS.slice(0, 5).map((f, i) => ({
                key: `home-faq-${i}`,
                title: f.q,
                body: f.a,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="grain relative isolate overflow-hidden bg-clay py-20 text-white sm:py-24">
        <div className="shell relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Eyebrow light>Next Step</Eyebrow>
            <h2 className="font-display-tight mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] text-white">
              Got a rough date or just an idea?
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-white/90">
              Take a minute to shape a clean trip brief — or call our Kathmandu desk directly at{" "}
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="underline underline-offset-4">
                {SITE.phone}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onPlan()}
              className="inline-flex items-center gap-2 rounded-full bg-pine-deep px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-paper hover:text-pine"
            >
              Build my trip brief <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Visit / Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
