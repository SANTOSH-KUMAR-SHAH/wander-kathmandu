import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { key: string; prefix?: string; title: string; body: string }[];
  defaultOpen?: number;
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `accordion-panel-${item.key}`;
        return (
          <div key={item.key} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group grid w-full grid-cols-[2.25rem_1fr_2.25rem] items-center gap-3 py-5 text-left sm:gap-4"
            >
              <span className="font-mono text-xs text-clay">
                {item.prefix ?? String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "font-display text-lg leading-snug transition-colors sm:text-[1.35rem]",
                  isOpen ? "text-clay" : "text-pine group-hover:text-clay"
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border transition-all duration-300",
                  isOpen
                    ? "rotate-180 border-clay bg-clay text-white"
                    : "border-line text-pine/70 group-hover:border-pine"
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div id={panelId} className="accordion-body" data-open={isOpen}>
              <div>
                <p className="pb-6 pl-12 pr-4 text-sm leading-relaxed text-muted sm:pl-[3.25rem] sm:text-[0.95rem]">
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
