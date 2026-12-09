import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cloud, CodeXml, Cpu, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { experience, type Experience as ExperienceEntry } from "@/content/portfolio";
import { EASE, Frame, SectionHeading } from "./primitives";

const ICONS: Record<ExperienceEntry["id"], LucideIcon> = {
  maincrafts: CodeXml,
  smartbridge: Cpu,
  technicalhub: Cloud,
};

export function Experience() {
  const [activeId, setActiveId] = useState<ExperienceEntry["id"]>("maincrafts");

  return (
    <section id="experience" aria-label="Experience">
      <Frame className="py-20 sm:py-28">
        <SectionHeading index="03" label="Experience" title="Where I've been building." />

        <div
          data-reveal=""
          className="mt-14 rounded-[26px] border border-border bg-card px-5 py-4 sm:mt-20 sm:px-10 sm:py-8"
        >
          {experience.map((entry, index) => {
            const isActive = entry.id === activeId;
            const Icon = ICONS[entry.id];
            const number = String(index + 1).padStart(2, "0");
            return (
              <div key={entry.id} className="border-b border-border last:border-b-0">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`experience-${entry.id}`}
                    onClick={() => setActiveId(entry.id)}
                    className="group flex w-full items-center gap-3 py-5 text-left text-[clamp(1.65rem,8vw,5.5rem)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:gap-6 sm:py-7"
                  >
                    <span
                      className={cn(
                        "grid shrink-0 place-items-center overflow-hidden rounded-xl bg-brand text-background transition-all duration-500 ease-out-expo",
                        isActive
                          ? "size-11 opacity-100 sm:size-14"
                          : "-mr-4 size-0 opacity-0 sm:-mr-6",
                      )}
                    >
                      <Icon className="size-5 sm:size-7" strokeWidth={1.75} />
                    </span>
                    <span
                      className={cn(
                        "min-w-0 font-medium uppercase leading-none transition-colors duration-500",
                        isActive
                          ? "text-foreground"
                          : "text-inactive group-hover:text-muted-foreground",
                      )}
                    >
                      {entry.title}
                    </span>
                    <sup
                      className={cn(
                        "self-start pt-1 text-sm font-semibold transition-colors duration-500 sm:text-base",
                        isActive ? "text-brand" : "text-inactive",
                      )}
                    >
                      [{number}]
                    </sup>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isActive ? (
                    <motion.div
                      id={`experience-${entry.id}`}
                      role="region"
                      aria-label={`${entry.organization} details`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-10 sm:pb-10">
                        <div>
                          <p className="text-xl font-semibold">{entry.role}</p>
                          <p className="mt-1 text-base font-medium text-muted-foreground">
                            {entry.organization}
                          </p>
                          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand">
                            {entry.period}
                          </p>
                        </div>
                        <ul className="space-y-3">
                          {entry.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-lg font-medium leading-snug text-muted-foreground"
                            >
                              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Frame>
    </section>
  );
}
