import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/lib/hooks";
import {
  BUILDER_MONTHS,
  BUILDER_PARTIES,
  BUILDER_STYLES,
  COMFORT_TIERS,
  DESTINATIONS,
  mailtoUrl,
  SITE,
  whatsappUrl,
} from "@/data/site";

type BriefState = {
  destination: string;
  month: string;
  nights: number;
  party: string;
  travellers: number;
  styles: string[];
  comfort: string;
  name: string;
  contact: string;
  notes: string;
};

const EMPTY_BRIEF: BriefState = {
  destination: "",
  month: "",
  nights: 5,
  party: "",
  travellers: 2,
  styles: [],
  comfort: "balanced",
  name: "",
  contact: "",
  notes: "",
};

const STEPS = [
  { key: "where", title: "Where are you thinking?", hint: "Pick one destination or choose still deciding." },
  { key: "when", title: "When & roughly how long?", hint: "A month is plenty to begin; exact dates are welcome." },
  { key: "who", title: "Who is travelling?", hint: "Helps match rooms, pace, and transport." },
  { key: "what", title: "What matters most?", hint: "Select up to three priorities." },
  { key: "contact", title: "Review & prepare your brief", hint: "No account or payment needed." },
] as const;

export function TripBuilder({
  open,
  seedDestination,
  onClose,
}: {
  open: boolean;
  seedDestination: string | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [brief, setBrief] = useState<BriefState>(EMPTY_BRIEF);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useScrollLock(open);

  useEffect(() => {
    if (open) {
      setStep(seedDestination ? 1 : 0);
      setReady(false);
      setCopied(false);
      setBrief({ ...EMPTY_BRIEF, destination: seedDestination || "" });
    }
  }, [open, seedDestination]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const canAdvance = useMemo(() => {
    if (step === 0) return Boolean(brief.destination);
    if (step === 1) return Boolean(brief.month);
    if (step === 2) return Boolean(brief.party);
    if (step === 3) return brief.styles.length > 0;
    return brief.name.trim().length >= 2 && brief.contact.trim().length >= 5;
  }, [step, brief]);

  const formattedMessage = useMemo(() => {
    const comfortLabel = COMFORT_TIERS.find((t) => t.key === brief.comfort)?.label ?? "Balanced";
    return [
      "Hello Wander Travels & Tours — here is my trip brief:",
      "",
      `Destination / idea: ${brief.destination || "Open to suggestions"}`,
      `Travel window: ${brief.month || "Flexible"} (~${brief.nights} nights)`,
      `Travellers: ${brief.travellers} (${brief.party || "Not specified"})`,
      `Priorities: ${brief.styles.join(", ") || "Open"}`,
      `Comfort level: ${comfortLabel}`,
      `Name: ${brief.name.trim()}`,
      `Contact: ${brief.contact.trim()}`,
      brief.notes.trim() ? `Notes: ${brief.notes.trim()}` : "",
      "",
      "Please share workable options and clear inclusion notes.",
    ]
      .filter(Boolean)
      .join("\n");
  }, [brief]);

  if (!open) return null;

  const toggleStyle = (style: string) => {
    setBrief((prev) => ({
      ...prev,
      styles: prev.styles.includes(style)
        ? prev.styles.filter((s) => s !== style)
        : [...prev.styles, style].slice(-3),
    }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[180] flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Guided trip brief builder"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close trip brief builder"
        className="absolute inset-0 bg-pine-deep/75 backdrop-blur-sm"
      />

      <div className="fade-up relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-pine-deep text-paper shadow-2xl sm:rounded-2xl">
        {/* Header rail */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <img src={SITE.logoWhite} alt="Wander" className="h-7 w-auto object-contain" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
              Trip brief · Step {step + 1} / {STEPS.length}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {STEPS.map((s, i) => (
                <span
                  key={s.key}
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-300",
                    i < step ? "w-5 bg-coral" : i === step ? "w-8 bg-amber" : "w-5 bg-white/20"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-paper/80 transition-colors hover:border-paper hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
          {ready ? (
            <div className="fade-up space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber/20 text-amber">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display-tight text-3xl text-paper sm:text-4xl">
                Your trip brief is ready.
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-paper/75">
                Frontend demonstration notice: nothing has been sent to a server. Choose WhatsApp,
                email, or copy below to share this exact message with the Wander desk.
              </p>
              <pre className="whitespace-pre-wrap rounded-lg border border-white/15 bg-black/25 p-4 font-mono text-xs leading-relaxed text-paper/90">
                {formattedMessage}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl(formattedMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f8a5b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19724b]"
                >
                  <MessageCircle className="h-4 w-4" /> Open WhatsApp
                </a>
                <a
                  href={mailtoUrl(`Trip brief — ${brief.destination || "Enquiry"}`, formattedMessage)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper"
                >
                  <Mail className="h-4 w-4" /> Open email
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-paper/85 transition-colors hover:border-amber hover:text-amber"
                >
                  <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy brief"}
                </button>
              </div>
            </div>
          ) : (
            <div key={step} className="fade-up">
              <h3 className="font-display-tight text-3xl text-paper sm:text-4xl">
                {STEPS[step].title}
              </h3>
              <p className="mt-2 text-sm text-paper/68">{STEPS[step].hint}</p>

              <div className="mt-7">
                {step === 0 && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {DESTINATIONS.map((d) => {
                      const active = brief.destination === d.name;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setBrief((b) => ({ ...b, destination: d.name }))}
                          className={cn(
                            "group relative aspect-[16/11] overflow-hidden rounded-lg border text-left transition-all",
                            active
                              ? "border-amber ring-2 ring-amber/40"
                              : "border-white/15 hover:border-white/45"
                          )}
                        >
                          <img
                            src={d.image}
                            alt={d.alt}
                            className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                            style={{ objectPosition: d.objectPosition }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/95 via-pine-deep/30 to-transparent" />
                          <span className="font-display absolute inset-x-0 bottom-0 p-3 text-base leading-tight text-paper">
                            {d.name}
                          </span>
                          {active && (
                            <span className="absolute top-2.5 right-2.5 grid h-6 w-6 place-items-center rounded-full bg-amber text-pine-deep">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setBrief((b) => ({ ...b, destination: "Still deciding" }))}
                      className={cn(
                        "flex aspect-[16/11] flex-col items-center justify-center rounded-lg border p-3 text-center transition-all",
                        brief.destination === "Still deciding"
                          ? "border-amber bg-amber/15 text-paper"
                          : "border-white/20 bg-white/5 text-paper/80 hover:border-white/45"
                      )}
                    >
                      <span className="font-display text-lg">Still deciding</span>
                      <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60">
                        Suggest ideas
                      </span>
                    </button>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-7">
                    <div className="flex flex-wrap gap-2">
                      {BUILDER_MONTHS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setBrief((b) => ({ ...b, month: m }))}
                          className={cn(
                            "rounded-full border px-4 py-2 text-sm transition-colors",
                            brief.month === m
                              ? "border-amber bg-amber font-semibold text-pine-deep"
                              : "border-white/20 text-paper/80 hover:border-white/50"
                          )}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-white/12 pt-6">
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
                          Rough duration
                        </span>
                        <span className="font-display text-2xl text-amber">
                          {brief.nights} {brief.nights === 1 ? "night" : "nights"}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={21}
                        value={brief.nights}
                        onChange={(e) => setBrief((b) => ({ ...b, nights: Number(e.target.value) }))}
                        className="wander-range mt-4 w-full"
                        aria-label="Approximate nights"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {BUILDER_PARTIES.map((p) => {
                        const active = brief.party === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setBrief((b) => ({ ...b, party: p }))}
                            className={cn(
                              "flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-sm transition-colors",
                              active
                                ? "border-amber bg-amber/15 text-paper"
                                : "border-white/20 text-paper/80 hover:border-white/45"
                            )}
                          >
                            <span>{p}</span>
                            {active && <Check className="h-4 w-4 text-amber" />}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between border-t border-white/12 pt-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
                        Total travellers
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setBrief((b) => ({ ...b, travellers: Math.max(1, b.travellers - 1) }))}
                          aria-label="Decrease travellers"
                          className="grid h-9 w-9 place-items-center rounded-full border border-white/25 hover:border-amber hover:text-amber"
                        >
                          −
                        </button>
                        <span className="min-w-[2ch] text-center font-display text-2xl text-amber">
                          {brief.travellers}
                        </span>
                        <button
                          type="button"
                          onClick={() => setBrief((b) => ({ ...b, travellers: Math.min(40, b.travellers + 1) }))}
                          aria-label="Increase travellers"
                          className="grid h-9 w-9 place-items-center rounded-full border border-white/25 hover:border-amber hover:text-amber"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <div className="flex flex-wrap gap-2.5">
                      {BUILDER_STYLES.map((style) => {
                        const active = brief.styles.includes(style);
                        return (
                          <button
                            key={style}
                            type="button"
                            onClick={() => toggleStyle(style)}
                            className={cn(
                              "rounded-full border px-4 py-2.5 text-sm transition-colors",
                              active
                                ? "border-amber bg-amber font-semibold text-pine-deep"
                                : "border-white/20 text-paper/80 hover:border-white/50"
                            )}
                          >
                            {style}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/55">
                      {brief.styles.length} / 3 selected
                    </p>
                    <div className="mt-7 border-t border-white/12 pt-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/65">
                        Preferred comfort level
                      </span>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {COMFORT_TIERS.map((tier) => (
                          <button
                            key={tier.key}
                            type="button"
                            onClick={() => setBrief((b) => ({ ...b, comfort: tier.key }))}
                            className={cn(
                              "rounded-lg border p-3.5 text-left transition-colors",
                              brief.comfort === tier.key
                                ? "border-amber bg-amber/15"
                                : "border-white/18 hover:border-white/45"
                            )}
                          >
                            <div className="text-sm font-semibold text-paper">{tier.label}</div>
                            <div className="mt-0.5 text-xs text-paper/65">{tier.hint}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block rounded-lg border border-white/20 px-4 py-3 focus-within:border-amber">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/60">
                          Your name *
                        </span>
                        <input
                          value={brief.name}
                          onChange={(e) => setBrief((b) => ({ ...b, name: e.target.value }))}
                          placeholder="Full name"
                          className="mt-1.5 w-full bg-transparent text-sm text-paper outline-none placeholder:text-paper/35"
                        />
                      </label>
                      <label className="block rounded-lg border border-white/20 px-4 py-3 focus-within:border-amber">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/60">
                          Phone or email *
                        </span>
                        <input
                          value={brief.contact}
                          onChange={(e) => setBrief((b) => ({ ...b, contact: e.target.value }))}
                          placeholder="+977 98… or email"
                          className="mt-1.5 w-full bg-transparent text-sm text-paper outline-none placeholder:text-paper/35"
                        />
                      </label>
                    </div>
                    <label className="block rounded-lg border border-white/20 px-4 py-3 focus-within:border-amber">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/60">
                        Notes (optional)
                      </span>
                      <textarea
                        rows={3}
                        value={brief.notes}
                        onChange={(e) => setBrief((b) => ({ ...b, notes: e.target.value }))}
                        placeholder="Visa questions, passport nationality, dietary needs, or direct flight preference…"
                        className="mt-1.5 w-full resize-none bg-transparent text-sm text-paper outline-none placeholder:text-paper/35"
                      />
                    </label>
                    <p className="text-xs leading-relaxed text-paper/60">
                      Demo notice: this prepares a local summary only. Nothing is submitted to a
                      server until you choose WhatsApp or email on the next screen.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="flex items-center justify-between border-t border-white/12 bg-black/20 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => {
              if (ready) {
                setReady(false);
              } else if (step === 0) {
                onClose();
              } else {
                setStep((s) => s - 1);
              }
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-paper/75 transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            {ready ? "Edit brief" : step === 0 ? "Cancel" : "Back"}
          </button>

          {ready ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-pine hover:bg-amber"
            >
              Done
            </button>
          ) : step === STEPS.length - 1 ? (
            <button
              type="button"
              disabled={!canAdvance}
              onClick={() => setReady(true)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
                canAdvance
                  ? "bg-amber text-pine-deep hover:bg-paper"
                  : "cursor-not-allowed bg-white/12 text-paper/40"
              )}
            >
              Review my brief <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!canAdvance}
              onClick={() => setStep((s) => s + 1)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
                canAdvance
                  ? "bg-paper text-pine hover:bg-amber"
                  : "cursor-not-allowed bg-white/12 text-paper/40"
              )}
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
