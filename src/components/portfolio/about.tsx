
import { GraduationCap } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

import profileAsset from "@/assets/bobby-profile.png.asset.json";
import { about, profile } from "@/content/portfolio";
import { Frame, SectionLabel } from "./primitives";

// Four short, meaningful focus areas
const focusAreas = [
  { title: "Backend Engineering", angle: -155 },
  { title: "API Development", angle: -25 },
  { title: "Cloud Computing", angle: 155 },
  { title: "Problem Solving", angle: 25 },
];

// Preserve your existing word-by-word animation
function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);

  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = about.statement.split(" ");

  return (
    <h2
      ref={ref}
      className="text-section font-medium leading-[1.05]"
    >
      {words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          word={word}
          progress={scrollYProgress}
          range={[
            index / words.length,
            (index + 1) / words.length,
          ]}
        />
      ))}
    </h2>
  );
}

// Circular version of your existing portrait
function Portrait() {
  return (
    <div
      className="relative z-10 size-[230px] overflow-hidden
                 rounded-full border-[3px] border-white/15
                 bg-card shadow-[0_0_70px_rgba(240,90,36,0.12)]
                 sm:size-[270px]"
    >
      <img
        src={profileAsset.url}
        alt={`${profile.name}, ${profile.role}`}
        width={1254}
        height={1254}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center"
      />
    </div>
  );
}

// A floating card whose position responds to scrolling
function FloatingCard({
  title,
  angle,
  progress,
  reducedMotion,
}: {
  title: string;
  angle: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const x = useTransform(progress, (value) => {
    const rotation = reducedMotion ? 0 : value * 55;
    const radians = ((angle + rotation) * Math.PI) / 180;

    return Math.cos(radians) * 325;
  });

  const y = useTransform(progress, (value) => {
    const rotation = reducedMotion ? 0 : value * 55;
    const radians = ((angle + rotation) * Math.PI) / 180;

    return Math.sin(radians) * 210;
  });

  return (
    <motion.div
      style={{ x, y }}
      className="absolute left-1/2 top-1/2 z-20
                 -ml-[98px] -mt-[34px]
                 flex h-[68px] w-[196px]
                 items-center justify-center
                 rounded-xl border border-white/15
                 bg-[#151515] px-4 text-center
                 shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
      whileHover={
        reducedMotion
          ? undefined
          : { scale: 1.05, borderColor: "#f05a24" }
      }
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 25,
      }}
    >
      <h3 className="text-lg font-semibold leading-tight text-white">
        {title}
      </h3>
    </motion.div>
  );
}

// Main scroll-driven circular layout
function FocusOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <>
      {/* Desktop: circular portrait with orbiting cards */}
      <div
        ref={ref}
        className="relative mx-auto hidden h-[650px]
                   w-full max-w-[950px] items-center
                   justify-center lg:flex"
      >
        {/* Orbit guide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute
                     left-1/2 top-1/2
                     h-[420px] w-[650px]
                     -translate-x-1/2 -translate-y-1/2
                     rounded-[50%] border border-dashed
                     border-white/10"
        />

        {/* Secondary decorative ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute
                     left-1/2 top-1/2
                     size-[315px]
                     -translate-x-1/2 -translate-y-1/2
                     rounded-full border border-white/5"
        />

        <Portrait />

        {focusAreas.map((area) => (
          <FloatingCard
            key={area.title}
            title={area.title}
            angle={area.angle}
            progress={scrollYProgress}
            reducedMotion={Boolean(reducedMotion)}
          />
        ))}
      </div>

      {/* Tablet and mobile: responsive fixed arrangement */}
      <div className="flex flex-col items-center gap-9 py-12 lg:hidden">
        <Portrait />

        <div className="grid w-full max-w-md grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8">
          {focusAreas.map((area, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            return (
              <motion.div
                key={area.title}
                initial={reducedMotion ? false : { opacity: 0, y: 35, scale: 0.84 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 170, damping: 19, delay: index * 0.14 }}
                className="min-w-0"
              >
                <motion.div
                  className="flex min-h-[82px] items-center justify-center rounded-3xl
                             border border-white/20 bg-[#151515] px-3 py-4 text-center
                             shadow-[0_12px_28px_rgba(0,0,0,0.28)] sm:min-h-[94px]"
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          x: [0, direction * 7, 0, -direction * 5, 0],
                          y: [0, -12, 0, 8, 0],
                          rotate: [0, direction * 2, 0, -direction * 2, 0],
                          borderColor: [
                            "rgba(255,255,255,0.2)",
                            "rgba(240,90,36,0.65)",
                            "rgba(255,255,255,0.2)",
                            "rgba(255,255,255,0.35)",
                            "rgba(255,255,255,0.2)",
                          ],
                        }
                  }
                  transition={{
                    duration: 4.6,
                    ease: "easeInOut",
                    repeat: Infinity,
                    delay: index * 0.45,
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                >
                  <h3 className="text-[clamp(0.875rem,3.6vw,1.125rem)] font-semibold leading-tight text-white">
                    {area.title}
                  </h3>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function About() {
  const { education } = about;

  return (
    <section id="about" aria-label="About and education">
      <Frame className="py-20 sm:py-28">
        {/* Existing animated section heading */}
        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-baseline lg:gap-10">
          <SectionLabel index="05">About Me</SectionLabel>
          <Statement />
        </div>

        {/* New circular portrait with four animated cards */}
        <FocusOrbit />

        {/* Existing education card — preserved */}
        <div
          data-reveal=""
          className="mt-10 grid gap-6 rounded-2xl border
                     border-border bg-card p-6
                     sm:mt-16
                     sm:grid-cols-[auto_minmax(0,1fr)_auto]
                     sm:items-center sm:gap-8 sm:p-8"
        >
          <span
            className="grid size-14 place-items-center
                       rounded-xl bg-brand text-background"
          >
            <GraduationCap
              className="size-7"
              strokeWidth={1.75}
            />
          </span>

          <div className="min-w-0">
            <p
              className="text-sm font-semibold uppercase
                         tracking-[0.16em] text-muted-foreground"
            >
              Education
            </p>

            <h3 className="mt-2 text-2xl font-medium leading-tight sm:text-3xl">
              {education.degree}
            </h3>

            <p className="mt-2 text-lg font-medium text-muted-foreground">
              {education.school}
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-lg font-semibold">
              {education.score}
            </p>

            <p className="mt-1 text-base font-medium text-muted-foreground">
              {education.period}
            </p>
          </div>
        </div>
      </Frame>
    </section>
  );
}
