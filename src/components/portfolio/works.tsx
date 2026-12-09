import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, X, ChartNoAxesCombined, Clapperboard } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects, type Project } from "@/content/portfolio";
import { CapsuleButton, EASE, Frame, SectionHeading } from "./primitives";
import { setScrollLocked } from "./smooth-scroll";

function MatrixVisual() {
  const size = 9;
  const cells = Array.from({ length: size * size }, (_, index) => {
    const row = Math.floor(index / size);
    const col = index % size;
    if (row === col) return { key: index, flagged: false, level: 1 };
    const pair = Math.min(row, col) * 7 + Math.max(row, col) * 13;
    const flagged = pair % 17 === 0;
    return { key: index, flagged, level: flagged ? 1 : 0.12 + ((pair * 37) % 50) / 100 };
  });
  return (
    <div className="grid w-[min(62%,340px)] grid-cols-9 gap-1.5 sm:gap-2">
      {cells.map((cell) => (
        <span
          key={cell.key}
          style={{ opacity: cell.level }}
          className={`aspect-square rounded-[3px] ${cell.flagged ? "bg-brand" : "bg-foreground"}`}
        />
      ))}
    </div>
  );
}

function FlagsVisual() {
  const rows = [
    { width: "72%", on: true },
    { width: "54%", on: false },
    { width: "64%", on: true },
  ];
  return (
    <div className="w-[min(80%,460px)] space-y-6 rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
      {rows.map((row, index) => (
        <div key={index} className="flex items-center justify-between gap-6">
          <span className="h-2 rounded-full bg-muted-foreground/60" style={{ width: row.width }} />
          <span
            className={`flex h-8 w-14 shrink-0 items-center rounded-full p-1 ${row.on ? "justify-end bg-brand" : "justify-start bg-inactive"}`}
          >
            <span className="size-6 rounded-full bg-foreground" />
          </span>
        </div>
      ))}
      <div className="h-1.5 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/4 rounded-full bg-brand" />
      </div>
    </div>
  );
}

function PipelineVisual() {
  const steps = ["S3", "Textract", "Lambda", "DynamoDB", "SES"];
  return (
    <div className="flex max-w-[92%] flex-wrap items-center justify-center gap-y-3">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          {index > 0 ? <span className="h-px w-3 bg-muted-foreground/60 sm:w-8" /> : null}
          <span
            className={`rounded-xl border px-3 py-3 text-base font-semibold sm:px-6 sm:py-6 sm:text-2xl ${index === 2 ? "border-brand text-brand" : "border-muted-foreground/50 text-foreground"}`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectVisual({ id }: { id: Project["id"] }) {
  if (id === "integrity") return <MatrixVisual />;
  if (id === "flags") return <FlagsVisual />;
  if (id === "expense") return <PipelineVisual />;
  const Icon = id === "stocks" ? ChartNoAxesCombined : Clapperboard;
  return (
    <div className="grid size-36 place-items-center rounded-3xl border border-border bg-background/60 text-brand sm:size-48">
      <Icon className="size-20 sm:size-28" strokeWidth={1} />
    </div>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (project: Project) => void;
}) {
  const reduced = useReducedMotion();
  const target = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, reduced ? 1 : target]);
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="sticky" style={{ top: `calc(clamp(72px, 10vh, 110px) + ${index * 26}px)` }}>
      <motion.article
        data-cursor="view"
        onClick={() => onOpen(project)}
        style={{ scale, transformOrigin: "50% 0%" }}
        className={`group relative flex h-[clamp(420px,70vh,600px)] cursor-pointer flex-col overflow-hidden rounded-[26px] border border-border ${index % 2 === 1 ? "visual-warm" : "visual-cool"}`}
      >
        <div className="grid min-h-0 flex-1 place-items-center px-4 pb-4 pt-8 transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]">
          <ProjectVisual id={project.id} />
        </div>

        <div className="flex flex-col gap-4 border-t border-border bg-background/70 px-5 py-5 backdrop-blur-md sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-8 sm:py-6">
          <div className="min-w-0">
            <p className="break-words text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-sm sm:tracking-[0.16em]">
              {number} / {project.category}
              <span className="hidden sm:inline"> · {project.stack.join(", ")}</span>
            </p>
            <h3 className="mt-1.5 text-2xl font-medium leading-tight sm:text-4xl">
              {project.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-start sm:gap-2">
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`GitHub: ${project.title}`}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 text-base font-semibold transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-brand sm:flex-none"
            >
              <FaGithub className="size-5" />
              GitHub
            </a>
            <button
              type="button"
              aria-label={`View details: ${project.title}`}
              onClick={(event) => {
                event.stopPropagation();
                onOpen(project);
              }}
              className="grid size-12 shrink-0 place-items-center rounded-2xl border border-muted-foreground/50 text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-14"
            >
              <ArrowUpRight className="size-6 transition-transform duration-300 ease-out-expo group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    setScrollLocked(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm"
      data-lenis-prevent=""
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-border bg-card p-6 sm:p-10"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close project details"
          onClick={onClose}
          className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <X className="size-5" />
        </button>

        <p className="pr-14 text-sm font-semibold uppercase tracking-[0.16em] text-brand">
          {project.category}
        </p>
        <h3
          id="project-dialog-title"
          className="mt-3 pr-14 text-3xl font-medium leading-tight sm:text-5xl"
        >
          {project.title}
        </h3>
        {project.period ? (
          <p className="mt-3 text-base font-medium text-muted-foreground">{project.period}</p>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border bg-background px-3 py-1 text-base font-semibold"
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-lg font-medium leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-6 space-y-3 border-t border-border pt-6">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-3 text-lg font-medium leading-snug">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <CapsuleButton href={project.repository} label="View on GitHub" external />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Works() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section id="works" aria-label="Selected works">
      <Frame className="py-20 sm:py-28">
        <SectionHeading index="02" label="Selected Works" title="Projects built end to end." />

        <div ref={stackRef} className="mt-14 sm:mt-20">
          {projects.map((project, index) => (
            <div key={project.id} className="contents">
              <ProjectCard
                project={project}
                index={index}
                total={projects.length}
                progress={scrollYProgress}
                onOpen={setOpen}
              />
              {index < projects.length - 1 ? <div aria-hidden="true" className="h-[22vh]" /> : null}
            </div>
          ))}
        </div>
      </Frame>

      <AnimatePresence>
        {open ? <ProjectDialog project={open} onClose={close} /> : null}
      </AnimatePresence>
    </section>
  );
}
