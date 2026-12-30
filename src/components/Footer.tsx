import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { useKathmanduClock } from "@/lib/hooks";
import { SITE, whatsappUrl } from "@/data/site";
import { ArrowLink, Link } from "./Shared";

export function Footer({ onPlan }: { onPlan: () => void }) {
  const { time, dayLabel, isOpen } = useKathmanduClock();

  return (
    <footer className="relative overflow-hidden bg-pine-deep pt-20 text-paper">
      <div className="shell relative z-10 grid gap-14 pb-16 lg:grid-cols-[1.15fr_1.45fr]">
        <div>
          <img src={SITE.logoWhite} alt="Wander Travels & Tours" className="h-14 w-auto object-contain" />
          <h2 className="font-display-tight mt-7 max-w-md text-[clamp(2.1rem,4vw,3.3rem)] text-paper">
            Ready when your dates <em className="italic text-peach">take shape.</em>
          </h2>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onPlan}
              className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c8512f]"
            >
              Build a trip brief <ArrowUpRight className="h-4 w-4" />
            </button>
            <ArrowLink to="/contact" light>
              Contact page
            </ArrowLink>
          </div>
          <div className="mt-8 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/65">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isOpen ? "status-pulse bg-[#6fd08c]" : "bg-coral"
              )}
              aria-hidden="true"
            />
            <span>
              {isOpen ? "Office open" : "Office closed"} · {dayLabel} {time} NPT · NATTA {SITE.nattaCode}
            </span>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="eyebrow-mono mb-5 text-paper/50">Explore</h3>
            <ul className="space-y-3 text-sm text-paper/80">
              <li><Link to="/destinations" className="link-sweep hover:text-amber">Destinations</Link></li>
              <li><Link to="/packages" className="link-sweep hover:text-amber">Sample packages</Link></li>
              <li><Link to="/services" className="link-sweep hover:text-amber">Travel services</Link></li>
              <li><Link to="/notes" className="link-sweep hover:text-amber">Travel notes</Link></li>
              <li><Link to="/about" className="link-sweep hover:text-amber">About us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow-mono mb-5 text-paper/50">Guidance</h3>
            <ul className="space-y-3 text-sm text-paper/80">
              <li><Link to="/faqs" className="link-sweep hover:text-amber">FAQs</Link></li>
              <li><Link to="/contact" className="link-sweep hover:text-amber">Contact desk</Link></li>
              <li>
                <a
                  href={whatsappUrl("Hello Wander Travels & Tours, I have a question about a trip.")}
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep hover:text-amber"
                >
                  WhatsApp desk
                </a>
              </li>
              <li>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep hover:text-amber"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow-mono mb-5 text-paper/50">Kathmandu desk</h3>
            <div className="space-y-2.5 text-sm leading-relaxed text-paper/80">
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="block hover:text-amber">
                {SITE.phone}
              </a>
              <a href={`tel:${SITE.phoneSecondary.replace(/\s+/g, "")}`} className="block hover:text-amber">
                {SITE.phoneSecondary}
              </a>
              <a href={`mailto:${SITE.email}`} className="block break-all hover:text-amber">
                {SITE.email}
              </a>
              <p className="pt-1 text-xs leading-relaxed text-paper/60">{SITE.address}</p>
              <p className="font-mono text-[11px] text-paper/55">{SITE.hours}</p>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-amber hover:underline"
              >
                Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="shell relative z-10 flex flex-col items-start justify-between gap-3 border-t border-white/12 py-6 pb-24 text-xs text-paper/55 sm:flex-row sm:items-center md:pb-6">
        <p>© {new Date().getFullYear()} {SITE.legal} · NATTA Member {SITE.nattaCode}</p>
        <p>Frontend demonstration prototype — enquiry forms prepare messages locally (no backend).</p>
      </div>

      <div
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[22vw] leading-[0.72] tracking-[-0.055em] text-white/[0.035]"
        aria-hidden="true"
      >
        WANDER
      </div>
    </footer>
  );
}

/** Persistent mobile action bar — slides in after scrolling past the home hero. */
export function MobileActionBar({
  onPlan,
  visible,
}: {
  onPlan: () => void;
  visible: boolean;
}) {
  return (
    <div
      className={cn(
        "glass fixed inset-x-0 bottom-0 z-[110] border-t border-line bg-paper/94 px-4 py-2.5 transition-all duration-350 md:hidden",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      )}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPlan}
          className="flex-1 rounded-full bg-coral py-3 text-sm font-semibold text-white active:scale-[0.99]"
        >
          Plan my trip
        </button>
        <a
          href={whatsappUrl("Hello Wander Travels & Tours, I would like help planning a trip.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Message on WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1d6f4e] text-white"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
          aria-label="Call Kathmandu desk"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pine text-paper"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
