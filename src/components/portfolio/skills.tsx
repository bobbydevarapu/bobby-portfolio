import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType, PointerEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  Braces,
  Cloud,
  Code,
  Cpu,
  Database,
  Network,
  Server,
  Table,
  Terminal,
  Wrench,
} from "lucide-react";
import { FaAws, FaGitAlt, FaGithub, FaJava, FaLinux } from "react-icons/fa";
import {
  SiCplusplus,
  SiFastapi,
  SiGnubash,
  SiIntellijidea,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPython,
  SiRedis,
  SiSpringboot,
} from "react-icons/si";

import { cn } from "@/lib/utils";
import { skillCategories, type SkillCategory } from "@/content/portfolio";
import { Frame, SectionHeading } from "./primitives";

type IconType = ComponentType<{ className?: string }>;

const CATEGORY_ICONS: Record<SkillCategory["id"], IconType> = {
  programming: Braces,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
  cs: Cpu,
};

const SKILL_ICONS: Record<string, IconType> = {
  Java: FaJava,
  "C++": SiCplusplus,
  Python: SiPython,
  JavaScript: SiJavascript,
  "Spring Boot": SiSpringboot,
  "REST APIs": Network,
  FastAPI: SiFastapi,
  Redis: SiRedis,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  DynamoDB: FaAws,
  "AWS EC2": FaAws,
  S3: FaAws,
  Lambda: FaAws,
  IAM: FaAws,
  CloudWatch: FaAws,
  Linux: FaLinux,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Bash: SiGnubash,
  "IntelliJ IDEA": SiIntellijidea,
  "VS Code": Code,
  DSA: Binary,
  OOP: Braces,
  DBMS: Table,
  "Operating Systems": Terminal,
  "Computer Networks": Network,
};

export function Skills() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startLeft: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ prev: false, next: true });

  const step = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-card]");
    return (card?.offsetWidth ?? 300) + 20;
  }, []);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      prev: track.scrollLeft > 4,
      next: track.scrollLeft < track.scrollWidth - track.clientWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const move = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    drag.current = {
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    const delta = event.clientX - state.startX;
    if (!state.moved && Math.abs(delta) > 4) {
      state.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (state.moved) event.currentTarget.scrollLeft = state.startLeft - delta;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    const track = event.currentTarget;
    const width = step();
    track.scrollTo({ left: Math.round(track.scrollLeft / width) * width, behavior: "smooth" });
    window.setTimeout(() => setDragging(false), 450);
  };

  const arrowClass =
    "grid size-12 place-items-center rounded-full border border-border text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:text-inactive";

  return (
    <section id="skills" aria-label="Technical skills">
      <Frame className="py-20 sm:py-28">
        <SectionHeading
          index="04"
          label="Technical Skills"
          title="The technologies behind my work."
        />

        <div
          data-reveal=""
          role="group"
          aria-label="Skill categories"
          className="mt-14 rounded-[26px] border border-border bg-card py-6 sm:mt-20 sm:py-8"
        >
          <div className="flex items-center justify-between gap-4 px-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {skillCategories.length} categories
              <span className="hidden min-[420px]:inline"> — drag or use the arrows</span>
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Previous skills"
                disabled={!edges.prev}
                onClick={() => move(-1)}
                className={arrowClass}
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next skills"
                disabled={!edges.next}
                onClick={() => move(1)}
                className={arrowClass}
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={updateEdges}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={cn(
              "no-scrollbar mt-6 flex gap-5 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8",
              dragging ? "select-none" : "snap-x snap-mandatory",
            )}
          >
            {skillCategories.map((category, index) => {
              const CategoryIcon = CATEGORY_ICONS[category.id];
              return (
                <article
                  key={category.id}
                  data-card=""
                  className="group w-[min(78vw,300px)] shrink-0 snap-start rounded-2xl border border-border bg-background p-6 transition-transform duration-300 ease-out-expo hover:scale-[1.02]"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-dock text-brand transition-transform duration-300 ease-out-expo group-hover:-translate-y-1 group-hover:rotate-6">
                      <CategoryIcon className="size-6" />
                    </span>
                    <span className="text-sm font-semibold text-inactive">
                      [{String(index + 1).padStart(2, "0")}]
                    </span>
                  </div>
                  <h3 className="mt-8 text-3xl font-medium leading-none">{category.title}</h3>
                  <ul className="mt-6 space-y-3 border-t border-border pt-6">
                    {category.skills.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill];
                      return (
                        <li key={skill} className="flex items-center gap-3 text-lg font-medium">
                          {SkillIcon ? (
                            <SkillIcon className="size-5 shrink-0 text-muted-foreground" />
                          ) : null}
                          {skill}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </Frame>
    </section>
  );
}
