import { useEffect, useState } from "react";
import { ArrowUpRight, Heart, Menu, MessageCircle, Phone, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useKathmanduClock, useScrollLock, useScrolled } from "@/lib/hooks";
import { SITE, whatsappUrl } from "@/data/site";
import { Link } from "./Shared";

const NAV_ITEMS = [
  { label: "Destinations", to: "/destinations" },
  { label: "Packages", to: "/packages" },
  { label: "Services", to: "/services" },
  { label: "Travel Notes", to: "/notes" },
  { label: "About", to: "/about" },
];

export function Nav({
  route,
  savedCount,
  onPlan,
}: {
  route: string;
  savedCount: number;
  onPlan: () => void;
}) {
  const scrolled = useScrolled();
  const { time, dayLabel, isOpen } = useKathmanduClock();
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollLock(menuOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isOverlay = route === "/" && !scrolled && !menuOpen;

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[120]">
        {/* Live Kathmandu desk status utility bar (hidden over home hero for a clean edge-to-edge first impression) */}
        <div
          className={cn(
            "hidden border-b transition-all duration-300 md:block",
            isOverlay || scrolled
              ? "h-0 overflow-hidden border-transparent opacity-0"
              : "h-9 border-white/10 bg-pine-deep text-paper opacity-100"
          )}
        >
          <div className="shell flex h-full items-center justify-between gap-4 text-[11px]">
            <div className="flex items-center gap-2.5 font-mono uppercase tracking-[0.12em]">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isOpen ? "status-pulse bg-[#6fd08c]" : "bg-coral"
                )}
                aria-hidden="true"
              />
              <span className="text-paper/85">
                {isOpen ? "Kathmandu desk open" : "Desk closed · WhatsApp read"}
              </span>
              {time && (
                <span className="text-paper/55">
                  · {dayLabel} {time} NPT
                </span>
              )}
            </div>
            <div className="flex items-center gap-5 font-mono text-[11px] text-paper/75">
              <span className="text-amber">NATTA {SITE.nattaCode}</span>
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="link-sweep transition-colors hover:text-paper"
              >
                {SITE.phone}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="link-sweep transition-colors hover:text-paper"
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <header
          className={cn(
            "transition-all duration-300",
            isOverlay
              ? "bg-gradient-to-b from-pine-deep/60 to-transparent py-4 text-paper"
              : "glass border-b border-line bg-paper/94 py-2.5 text-pine shadow-[0_1px_24px_rgba(13,36,30,0.06)]"
          )}
        >
          <div className="shell flex items-center justify-between gap-3 sm:gap-6">
            <Link
              to="/"
              ariaLabel="Wander Travels & Tours home"
              className="flex min-w-0 shrink-0 items-center gap-3"
            >
              <img
                src={isOverlay ? SITE.logoWhite : SITE.logo}
                alt="Wander Travels & Tours"
                width={84}
                height={58}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span
                className={cn(
                  "hidden border-l pl-3 text-[11px] font-medium leading-tight sm:block",
                  isOverlay ? "border-white/30 text-paper/80" : "border-pine/20 text-muted"
                )}
              >
                Kathmandu
                <br />
                Nepal
              </span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const active =
                  route === item.to || (item.to === "/packages" && route.startsWith("/journeys/"));
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    ariaCurrent={active ? "page" : undefined}
                    className={cn(
                      "link-sweep text-[0.9rem] font-medium transition-colors",
                      isOverlay
                        ? active
                          ? "text-amber"
                          : "text-paper/88 hover:text-paper"
                        : active
                          ? "text-clay"
                          : "text-pine/82 hover:text-pine"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              {savedCount > 0 && (
                <Link
                  to="/packages?saved=1"
                  ariaLabel={`View ${savedCount} saved journeys`}
                  className={cn(
                    "hidden items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors sm:inline-flex",
                    isOverlay
                      ? "border-white/30 text-paper hover:bg-white/10"
                      : "border-line text-pine hover:border-clay hover:text-clay"
                  )}
                >
                  <Heart className="h-3.5 w-3.5 text-coral" fill="currentColor" />
                  <span>{savedCount}</span>
                </Link>
              )}

              <Link
                to="/contact"
                className={cn(
                  "hidden text-xs font-semibold transition-colors xl:inline-block",
                  isOverlay ? "text-paper/85 hover:text-paper" : "text-pine/75 hover:text-clay"
                )}
              >
                Contact
              </Link>

              <button
                type="button"
                onClick={onPlan}
                className={cn(
                  "hidden items-center gap-2 rounded-full px-4 py-2 text-[0.82rem] font-semibold tracking-wide transition-all duration-250 active:scale-[0.98] sm:inline-flex sm:px-5",
                  isOverlay
                    ? "border border-white/40 bg-white/10 text-paper glass hover:border-white hover:bg-paper hover:text-pine"
                    : "bg-pine text-paper hover:bg-clay"
                )}
              >
                <span>Plan a trip</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden",
                  isOverlay ? "border-white/35 text-paper" : "border-line text-pine"
                )}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Full-screen mobile navigation sheet */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-[115] flex flex-col justify-between overflow-y-auto bg-pine-deep px-6 pt-28 pb-10 text-paper lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="divide-y divide-white/12">
            {[{ label: "Home", to: "/" }, ...NAV_ITEMS, { label: "FAQs", to: "/faqs" }, { label: "Contact", to: "/contact" }].map(
              (item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  ariaCurrent={route === item.to ? "page" : undefined}
                  className="group flex items-baseline justify-between py-4"
                >
                  <span className="font-display text-3xl leading-none text-paper transition-colors group-hover:text-peach">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-coral">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>
              )
            )}
          </nav>

          <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onPlan();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-coral py-3.5 text-sm font-semibold text-white"
            >
              Build my trip brief <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-xs font-semibold text-paper"
              >
                <Phone className="h-3.5 w-3.5 text-amber" /> Call desk
              </a>
              <a
                href={whatsappUrl("Hello Wander Travels & Tours, I would like help planning a trip.")}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-xs font-semibold text-paper"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#6fd08c]" /> WhatsApp
              </a>
            </div>
            <p className="text-center font-mono text-[11px] text-paper/60">
              {SITE.hours} · NATTA {SITE.nattaCode}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
