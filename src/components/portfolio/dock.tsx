import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import {
  Award,
  CodeXml,
  BadgeCheck,
  House,
  Layers,
  ListChecks,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { sections, type SectionId } from "@/content/portfolio";
import { scrollToId } from "./smooth-scroll";

const ICONS: Record<SectionId, LucideIcon> = {
  home: House,
  works: ListChecks,
  experience: Layers,
  skills: CodeXml,
  about: User,
  certifications: BadgeCheck,
  achievements: Award,
  contact: Mail,
};

/** Floating section navigation: a vertical capsule on wide screens, a bottom bar below that. */
export function Dock() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = sections.find((section) => section.id === entry.target.id);
          if (match) setActive(match.id);
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const section of sections) {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  const activeIndex = sections.findIndex((section) => section.id === active);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-50 max-w-[calc(100vw-16px)] -translate-x-1/2 xl:bottom-auto xl:left-auto xl:right-12 xl:top-1/2 xl:max-w-none xl:translate-x-0 xl:-translate-y-1/2"
    >
      <ul
        style={{ "--i": activeIndex } as CSSProperties}
        className="relative flex items-center gap-(--g) rounded-full border border-border bg-dock/85 p-1.5 backdrop-blur-md [--g:0px] [--s:34px] sm:[--g:4px] sm:[--s:42px] xl:flex-col xl:p-2 xl:[--g:8px] xl:[--s:50px]"
      >
        <li
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1.5 size-(--s) translate-x-[calc((var(--s)_+_var(--g))_*_var(--i))] rounded-full bg-foreground transition-transform duration-500 ease-out-expo xl:left-2 xl:top-2 xl:translate-x-0 xl:translate-y-[calc((var(--s)_+_var(--g))_*_var(--i))]"
        />
        {sections.map((section) => {
          const Icon = ICONS[section.id];
          const isActive = section.id === active;
          return (
            <li key={section.id} className="group relative">
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(section.id);
                  scrollToId(section.id);
                }}
                className={cn(
                  "relative grid size-(--s) place-items-center rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  isActive ? "text-background" : "text-foreground hover:bg-foreground/10",
                )}
              >
                <Icon className="size-[17px] xl:size-5" strokeWidth={1.75} />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-dock px-3 py-1 text-sm font-semibold tracking-wide text-foreground opacity-0 transition duration-200 group-focus-within:opacity-100 group-hover:opacity-100 xl:bottom-auto xl:left-auto xl:right-full xl:top-1/2 xl:mb-0 xl:mr-4 xl:-translate-y-1/2 xl:translate-x-1 xl:group-hover:translate-x-0"
              >
                {section.label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
