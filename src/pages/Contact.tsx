import { useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { mailtoUrl, SITE, whatsappUrl } from "@/data/site";
import { Eyebrow, PageHero } from "@/components/Shared";

export function ContactPage({ onPlan }: { onPlan: () => void }) {
  const [form, setForm] = useState({ name: "", contact: "", subject: "", message: "" });
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const briefText = useMemo(
    () =>
      [
        "Hello Wander Travels & Tours,",
        "",
        `Name: ${form.name.trim()}`,
        `Contact: ${form.contact.trim()}`,
        `Destination / Service: ${form.subject.trim() || "General enquiry"}`,
        form.message.trim() ? `Details: ${form.message.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    [form]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPrepared(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start with"
        italic="a clear note."
        description="Call during Kathmandu desk hours, message on WhatsApp, or prepare an enquiry right here. No account or payment required."
        image="./images/bali.webp"
        objectPosition="50% 50%"
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="space-y-4">
            <Eyebrow>Kathmandu Desk</Eyebrow>
            <h2 className="font-display-tight text-4xl text-pine">
              Reach a real <em className="italic text-clay">person.</em>
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {SITE.hours}. Outside desk hours, you can still prepare a WhatsApp or email note and
              we will pick it up next working day.
            </p>

            <div className="space-y-3 pt-4">
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="flex items-start gap-4 rounded-lg border border-line bg-paper-soft p-5 transition-colors hover:border-clay"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Call our desk
                  </span>
                  <div className="mt-1 font-display text-xl text-pine">
                    {SITE.phone} / {SITE.phoneSecondary}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-4 rounded-lg border border-line bg-paper-soft p-5 transition-colors hover:border-clay"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Email
                  </span>
                  <div className="mt-1 break-all font-display text-xl text-pine">{SITE.email}</div>
                </div>
              </a>

              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-lg border border-line bg-paper-soft p-5 transition-colors hover:border-clay"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Office location
                  </span>
                  <div className="mt-1 text-sm font-medium text-pine">{SITE.address}</div>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-clay">
                    Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-paper-soft p-6 sm:p-9">
            {prepared ? (
              <div className="fade-up space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage text-pine">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-3xl text-pine">Enquiry drafted locally.</h3>
                <p className="text-sm leading-relaxed text-muted">
                  Frontend demonstration notice: nothing has been sent to a backend server. Use
                  WhatsApp, email, or copy below to share this message directly.
                </p>
                <pre className="whitespace-pre-wrap rounded-lg border border-line bg-paper p-4 font-mono text-xs leading-relaxed text-pine">
                  {briefText}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl(briefText)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" /> Send on WhatsApp
                  </a>
                  <a
                    href={mailtoUrl(`Enquiry — ${form.subject || "Wander Travel"}`, briefText)}
                    className="inline-flex items-center gap-2 rounded-full border border-pine/25 px-5 py-3 text-sm font-semibold text-pine"
                  >
                    <Mail className="h-4 w-4" /> Open email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-pine"
                  >
                    <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy text"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="px-3 py-3 text-sm font-medium text-clay hover:underline"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-line pb-4">
                  <h3 className="font-display text-3xl text-pine">Prepare a quick enquiry</h3>
                  <p className="mt-1 text-xs text-muted">
                    Prefer guided questions?{" "}
                    <button
                      type="button"
                      onClick={onPlan}
                      className="font-semibold text-clay underline underline-offset-4"
                    >
                      Open the 5-step Trip Brief Builder
                    </button>
                    .
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Your name *
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3.5 py-3 text-sm outline-none focus:border-clay"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Phone or email *
                    </span>
                    <input
                      required
                      value={form.contact}
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder="+977 98… or email"
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3.5 py-3 text-sm outline-none focus:border-clay"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Destination or service
                  </span>
                  <input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Bali in October, Visit visa checklist, Pokhara weekend…"
                    className="mt-1.5 w-full rounded-md border border-line bg-paper px-3.5 py-3 text-sm outline-none focus:border-clay"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Rough dates, group size &amp; questions
                  </span>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what would help make this trip work smoothly…"
                    className="mt-1.5 w-full resize-y rounded-md border border-line bg-paper px-3.5 py-3 text-sm outline-none focus:border-clay"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#c8512f]"
                >
                  Review my enquiry <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center text-xs text-muted">
                  Demo note: prepares a message on your device only. Nothing is sent until you share
                  via WhatsApp or email.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
