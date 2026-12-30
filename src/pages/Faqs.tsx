import { MessageCircle } from "lucide-react";
import { FAQS, whatsappUrl } from "@/data/site";
import { Accordion } from "@/components/Accordion";
import { Eyebrow, PageHero } from "@/components/Shared";

export function FaqsPage({ onPlan }: { onPlan: () => void }) {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Clear answers"
        italic="before you book."
        description="How enquiries work, when to reach out, what is included in sample routes, and how changes are handled."
        image="./images/himalayan-trail.webp"
        objectPosition="50% 60%"
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="font-display-tight mt-4 text-4xl text-pine sm:text-5xl">
              Something <em className="italic text-clay">specific?</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Every passport, season, and group size behaves a little differently. Ask the desk for
              exact requirements for your trip.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPlan}
                className="rounded-full bg-pine px-5 py-3 text-sm font-semibold text-paper hover:bg-clay"
              >
                Build a brief
              </button>
              <a
                href={whatsappUrl("Hello Wander Travels & Tours, I have a question.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-soft px-5 py-3 text-sm font-semibold text-pine hover:border-whatsapp hover:text-whatsapp"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" /> WhatsApp
              </a>
            </div>
          </div>

          <Accordion
            items={FAQS.map((f, i) => ({
              key: `faq-page-${i}`,
              title: f.q,
              body: f.a,
            }))}
          />
        </div>
      </section>
    </>
  );
}
