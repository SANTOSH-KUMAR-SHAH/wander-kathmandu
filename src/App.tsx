import { useCallback, useEffect, useRef, useState } from "react";
import { useHashRoute, usePastHero } from "@/lib/hooks";
import { SAMPLE_JOURNEYS, type Destination } from "@/data/site";
import { Nav } from "@/components/Nav";
import { Footer, MobileActionBar } from "@/components/Footer";
import { DestinationDrawer } from "@/components/DestinationDrawer";
import { TripBuilder } from "@/components/TripBuilder";
import { ArrowLink, Eyebrow, ScrollProgress } from "@/components/Shared";
import { HomePage } from "@/pages/Home";
import { DestinationsPage } from "@/pages/Destinations";
import { PackagesPage } from "@/pages/Packages";
import { JourneyDetailPage } from "@/pages/JourneyDetail";
import { ServicesPage } from "@/pages/Services";
import { NotesPage } from "@/pages/Notes";
import { AboutPage } from "@/pages/About";
import { FaqsPage } from "@/pages/Faqs";
import { ContactPage } from "@/pages/Contact";

const SAVED_KEY = "wander-nepal-saved-journeys";

function readSaved(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function App() {
  const { location, navigate } = useHashRoute();
  const pastHero = usePastHero();
  const [saved, setSaved] = useState<string[]>(readSaved);
  const [activeDest, setActiveDest] = useState<Destination | null>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderSeed, setBuilderSeed] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const firstLoad = useRef(true);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      /* ignore storage quota failures */
    }
  }, [saved]);

  useEffect(() => {
    const journeySlug = location.path.startsWith("/journeys/")
      ? decodeURIComponent(location.path.slice("/journeys/".length))
      : "";
    const journey = SAMPLE_JOURNEYS.find((j) => j.slug === journeySlug);
    const titles: Record<string, string> = {
      "/": "Wander Travels & Tours — Kathmandu, Nepal",
      "/destinations": "Destinations — Wander Travels & Tours",
      "/packages": "Sample Packages — Wander Travels & Tours",
      "/services": "Travel Services — Wander Travels & Tours",
      "/notes": "Travel Notes — Wander Travels & Tours",
      "/about": "About Us — Wander Travels & Tours",
      "/faqs": "FAQs — Wander Travels & Tours",
      "/contact": "Contact — Wander Travels & Tours",
    };
    document.title = journey
      ? `${journey.title} — Wander Travels & Tours`
      : (titles[location.path] ?? "Wander Travels & Tours");

    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [location.path, location.key]);

  const toggleSave = useCallback((slug: string) => {
    setSaved((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const openBuilder = useCallback((seed?: string) => {
    setBuilderSeed(seed ?? null);
    setBuilderOpen(true);
  }, []);

  let content;
  if (location.path === "/") {
    content = (
      <HomePage
        saved={saved}
        onToggleSave={toggleSave}
        onSelectDestination={setActiveDest}
        onPlan={openBuilder}
        onNavigate={navigate}
      />
    );
  } else if (location.path === "/destinations") {
    content = <DestinationsPage onSelectDestination={setActiveDest} onPlan={openBuilder} />;
  } else if (location.path === "/packages") {
    content = (
      <PackagesPage
        key={location.key}
        query={location.query}
        saved={saved}
        onToggleSave={toggleSave}
        onPlan={openBuilder}
      />
    );
  } else if (location.path.startsWith("/journeys/")) {
    content = (
      <JourneyDetailPage
        slug={decodeURIComponent(location.path.slice("/journeys/".length))}
        saved={saved}
        onToggleSave={toggleSave}
        onPlan={openBuilder}
      />
    );
  } else if (location.path === "/services") {
    content = <ServicesPage query={location.query} onPlan={openBuilder} />;
  } else if (location.path === "/notes") {
    content = <NotesPage onPlan={openBuilder} />;
  } else if (location.path === "/about") {
    content = <AboutPage onPlan={openBuilder} />;
  } else if (location.path === "/faqs") {
    content = <FaqsPage onPlan={() => openBuilder()} />;
  } else if (location.path === "/contact") {
    content = <ContactPage onPlan={() => openBuilder()} />;
  } else {
    content = (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-paper px-6 pt-32 text-center">
        <Eyebrow>404 · Page not found</Eyebrow>
        <h1 className="font-display-tight mt-5 text-5xl text-pine">
          Let&apos;s find the <em className="italic text-clay">right route.</em>
        </h1>
        <p className="mt-3 text-sm text-muted">That page is unavailable.</p>
        <div className="mt-7">
          <ArrowLink to="/">Return home</ArrowLink>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-pine antialiased">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav route={location.path} savedCount={saved.length} onPlan={() => openBuilder()} />

      <main id="main-content" ref={mainRef} tabIndex={-1} key={location.key}>
        {content}
      </main>

      <Footer onPlan={() => openBuilder()} />
      <MobileActionBar
        onPlan={() => openBuilder()}
        visible={location.path !== "/" || pastHero}
      />

      <DestinationDrawer
        destination={activeDest}
        onClose={() => setActiveDest(null)}
        onSelect={setActiveDest}
        onPlan={(name) => openBuilder(name)}
      />

      <TripBuilder
        open={builderOpen}
        seedDestination={builderSeed}
        onClose={() => setBuilderOpen(false)}
      />
    </div>
  );
}
