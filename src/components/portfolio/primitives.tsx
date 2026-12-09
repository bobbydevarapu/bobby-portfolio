import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { scrollToId } from "./smooth-scroll";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Stagger delay for [data-reveal] elements. */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

export function Frame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("frame-w border-x border-border px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/** Full-width architectural line with square markers where it crosses the frame. */
export function Divider() {
  return (
    <div aria-hidden="true" data-reveal="line" className="relative h-px">
      <div className="h-px w-full origin-left bg-border" />
      <div className="frame-w pointer-events-none absolute inset-x-0 top-0 h-0">
        <span className="absolute -left-[3px] -top-[3px] size-[7px] bg-inactive" />
        <span className="absolute -right-[3px] -top-[3px] size-[7px] bg-inactive" />
      </div>
    </div>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p
      data-reveal=""
      className="flex items-center gap-3 text-[15px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
    >
      <span className="size-2 rounded-full bg-brand" />
      <span>
        {index} / {children}
      </span>
    </p>
  );
}

export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-baseline lg:gap-10">
      <SectionLabel index={index}>{label}</SectionLabel>
      <h2 className="text-section font-medium leading-[1.02]">
        <span data-reveal="mask" className="block overflow-hidden">
          <span className="block">{title}</span>
        </span>
      </h2>
    </div>
  );
}

export function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.span
      className={cn("inline-block", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * 0.22);
        y.set((event.clientY - (rect.top + rect.height / 2)) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export function CapsuleButton({
  href,
  label,
  external = false,
  icon,
}: {
  href: string;
  label: string;
  external?: boolean;
  icon?: ReactNode;
}) {
  const isAnchor = href.startsWith("#");
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isAnchor) return;
    event.preventDefault();
    scrollToId(href.slice(1));
  };

  return (
    <Magnetic>
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        className="group inline-flex items-center gap-5 rounded-full border border-border bg-dock py-1.5 pl-6 pr-1.5 text-lg font-semibold tracking-wide text-foreground transition-colors duration-300 hover:border-inactive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <span>{label}</span>
        <span className="grid size-11 place-items-center rounded-full bg-foreground text-background transition-transform duration-300 ease-out-expo group-hover:scale-105">
          <span className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">
            {icon ?? <ArrowUpRight className="size-5" strokeWidth={2} />}
          </span>
        </span>
      </a>
    </Magnetic>
  );
}

export function Logo({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <rect x="1" y="1" width="38" height="38" rx="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 11h6c7 0 7 9 1 9 7 0 7 9-1 9H8V11Zm0 9h6M24 11h2c9 0 9 18 0 18h-2V11Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
