import { useCallback, useEffect, useRef, useState } from "react";

export type RouteLocation = {
  path: string;
  query: URLSearchParams;
  key: string;
};

function parseHash(): RouteLocation {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const usable = raw.startsWith("/") ? raw : "/";
  const [path, search = ""] = usable.split("?");
  return { path: path.replace(/\/+$/, "") || "/", query: new URLSearchParams(search), key: usable };
}

/** Hash-based SPA router that works seamlessly offline and on any static host. */
export function useHashRoute() {
  const [location, setLocation] = useState<RouteLocation>(parseHash);

  useEffect(() => {
    const onHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (raw && !raw.startsWith("/")) return;
      setLocation(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith("/") ? to : `/${to}`;
    window.location.hash = normalized;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return { location, navigate };
}

/**
 * Live Kathmandu clock (NPT = UTC+5:45).
 * Correctly checks Sunday–Friday (Saturday closed) 10:00–18:00 NPT.
 */
export function useKathmanduClock() {
  const [state, setState] = useState({ time: "", dayLabel: "", isOpen: false });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
      const npt = new Date(utcMs + 345 * 60_000);
      const day = npt.getDay(); // 0 = Sun, 6 = Sat
      const mins = npt.getHours() * 60 + npt.getMinutes();
      const isOpen = day !== 6 && mins >= 600 && mins < 1080;
      const time = npt.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const dayLabel = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day];
      setState((prev) =>
        prev.time === time && prev.dayLabel === dayLabel && prev.isOpen === isOpen
          ? prev
          : { time, dayLabel, isOpen }
      );
    };
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}

/** Scroll-triggered reveal observer that also observes dynamically filtered nodes. */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const observeInside = (node: Element) => {
      const check = (el: Element) => {
        if (el.classList.contains("is-in")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          el.classList.add("is-in");
        } else {
          io.observe(el);
        }
      };
      if (node.classList.contains("reveal")) check(node);
      node.querySelectorAll(".reveal:not(.is-in)").forEach(check);
    };

    observeInside(root);

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) observeInside(n);
        })
      );
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return ref;
}

/** Locks background body scrolling while overlays/drawers are open. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active]);
}

/** Boolean scroll threshold hook — only triggers React state when crossing the boundary once. */
function useScrollThreshold(getThreshold: () => number) {
  const [crossed, setCrossed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const next = window.scrollY > getThreshold();
      setCrossed((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [getThreshold]);

  return crossed;
}

const getNavThreshold = () => 48;
const getHeroThreshold = () => Math.max(360, window.innerHeight * 0.6);

/** True once the page has scrolled past the initial header offset (re-renders only on threshold cross). */
export function useScrolled() {
  return useScrollThreshold(getNavThreshold);
}

/** True once the page has scrolled past the home hero (re-renders only on threshold cross). */
export function usePastHero() {
  return useScrollThreshold(getHeroThreshold);
}

/** Prefers-reduced-motion media query hook. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
