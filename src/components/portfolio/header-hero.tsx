import { ArrowUpRight } from "lucide-react";

import profileAsset from "@/assets/bobby-profile.png.asset.json";
import { profile } from "@/content/portfolio";
import { CapsuleButton, Frame, Logo, SectionLabel, delay } from "./primitives";
import { scrollToId } from "./smooth-scroll";

export function Header() {
  return (
    <header>
      <Frame className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 sm:grid-cols-[1fr_auto_1fr] sm:py-8">
        <a
          href="#home"
          aria-label="Back to top"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("home");
          }}
          data-reveal=""
          className="group relative flex min-w-0 items-center justify-self-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Logo className="size-9 shrink-0 text-foreground" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-dock px-2.5 py-1 text-sm font-semibold leading-none text-foreground opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          >
            {profile.shortName}
          </span>
        </a>

        <p
          data-reveal=""
          style={delay(80)}
          className="flex items-center gap-3 rounded-full border border-border px-5 py-2.5 text-base font-medium text-muted-foreground sm:px-7 sm:py-3.5 sm:text-lg"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          {profile.availability}
        </p>

        <p
          data-reveal=""
          style={delay(160)}
          className="hidden justify-self-end text-right text-lg font-semibold leading-[1.6] sm:block"
        >
          {profile.locationLine1}
          <br />
          {profile.locationLine2}
        </p>
      </Frame>
    </header>
  );
}

const latticeRows = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 17 }, (_, column) => ({
    x: column * 48,
    y: 68 + row * 34 + Math.sin(column * 0.5 + row * 0.42) * 38,
  })),
);

function HeroNetwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full lg:w-3/4"
    >
      <svg
        viewBox="0 0 768 400"
        preserveAspectRatio="xMidYMid slice"
        className="hero-network h-full w-full"
        fill="none"
      >
        <g className="network-drift">
          {latticeRows.map((points, row) => {
            const path = points
              .map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`)
              .join(" ");
            return (
              <g key={row}>
                <path d={path} className="network-lines" strokeWidth="0.7" />
                <path
                  d={path}
                  className="network-signal"
                  strokeWidth="1"
                  style={{ animationDelay: `${row * -1.7}s` }}
                />
                {points.map((point, column) => {
                  const next = latticeRows[row + 1]?.[column];
                  return (
                    <g key={column}>
                      {next ? (
                        <line
                          x1={point.x}
                          y1={point.y}
                          x2={next.x}
                          y2={next.y}
                          className="network-lines"
                          strokeWidth="0.5"
                        />
                      ) : null}
                      {(column + row) % 5 === 0 ? (
                        <circle cx={point.x} cy={point.y} r="1.7" className="network-node" />
                      ) : null}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

function HeroPortrait() {
  return (
    <a
      href={`mailto:${profile.email}?subject=Let%27s%20work%20together`}
      aria-label="Hire Bobby — send an email"
      data-reveal=""
      style={delay(360)}
      className="group relative order-first mx-auto block w-full max-w-[290px] rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:order-none lg:mx-0 lg:max-w-[320px] lg:justify-self-end"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card">
        <img
          src={profileAsset.url}
          alt={`${profile.name}, ${profile.role}`}
          width="1254"
          height="1254"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-background/0 transition-colors duration-300 group-hover:bg-background/70 group-focus-visible:bg-background/70"
        >
          <span className="flex translate-y-3 items-center gap-2 rounded-full bg-brand px-5 py-3 text-base font-bold uppercase tracking-[0.14em] text-background opacity-0 transition duration-300 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
            Hire Me
            <ArrowUpRight className="size-5" strokeWidth={2} />
          </span>
        </span>
        <span aria-hidden="true" className="absolute left-4 top-4 size-2 bg-brand" />
        <span aria-hidden="true" className="absolute bottom-4 right-4 size-2 bg-brand" />
      </div>
    </a>
  );
}

export function Hero() {
  return (
    <section id="home" aria-label="Introduction">
      <Frame className="relative isolate overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-24">
        <HeroNetwork />
        <div className="relative z-10">
          <SectionLabel index="01">Introduction</SectionLabel>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div>
              <h1 className="uppercase">
                <span data-reveal="mask" style={delay(120)} className="block overflow-hidden">
                  <span className="block text-[clamp(1.5rem,3.6vw,2.5rem)] font-medium leading-tight tracking-wide text-muted-foreground">
                    I&rsquo;m {profile.name},
                  </span>
                </span>
                <span data-reveal="mask" style={delay(220)} className="mt-3 block overflow-hidden">
                  <span className="text-hero block font-normal leading-[0.95]">Software</span>
                </span>
                <span data-reveal="mask" style={delay(320)} className="block overflow-hidden">
                  <span className="text-hero block font-normal leading-[0.95]">Engineer</span>
                </span>
              </h1>

              <p
                data-reveal=""
                style={delay(480)}
                className="mt-8 max-w-[520px] text-lg font-medium leading-relaxed text-muted-foreground sm:text-xl"
              >
                {profile.summary}
              </p>

              <div
                data-reveal=""
                style={delay(600)}
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
              >
                <CapsuleButton href="#works" label="Explore My Work" />
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline text-lg font-semibold tracking-wide"
                >
                  Resume
                </a>
              </div>
            </div>

            <HeroPortrait />
          </div>
        </div>
      </Frame>
    </section>
  );
}
