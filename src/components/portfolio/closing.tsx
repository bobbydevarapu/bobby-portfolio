import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileUser,
  Cloud,
  Terminal,
  CodeXml,
  Network,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { achievements, certifications, profile } from "@/content/portfolio";
import {
  CapsuleButton,
  Frame,
  Logo,
  Magnetic,
  SectionHeading,
  SectionLabel,
  delay,
} from "./primitives";
import { scrollToId } from "./smooth-scroll";

const CERTIFICATE_ICONS = { cloud: Cloud, terminal: Terminal, java: CodeXml, network: Network };

export function Certifications() {
  return (
    <section id="certifications" aria-label="Certifications">
      <Frame className="py-20 sm:py-28">
        <SectionHeading index="06" label="Certifications" title="Credentials I've earned." />

        <ul className="mt-14 sm:mt-20">
          {certifications.map((item, index) => {
            const Icon = CERTIFICATE_ICONS[item.icon];
            return (
              <li
                key={item.name}
                data-reveal=""
                style={delay(index * 80)}
                className="cert-row group relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-1 border-t border-border py-6 last:border-b sm:grid-cols-[52px_minmax(0,1fr)_auto] sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-xl border border-border text-muted-foreground transition-colors duration-300 group-hover:text-brand"
                >
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="text-2xl font-medium leading-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:text-[2rem]">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      {item.name}
                      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-brand" />
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="col-start-2 text-base font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:col-start-3">
                  {item.issuer}
                </p>
              </li>
            );
          })}
        </ul>
      </Frame>
    </section>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return <span ref={ref}>{shown}</span>;
}

export function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements">
      <Frame className="py-20 sm:py-28">
        <SectionHeading index="07" label="Achievements" title="Numbers from the practice." />

        <dl className="mt-14 grid border-l border-t border-border sm:mt-20 sm:grid-cols-2">
          {achievements.map((item, index) => (
            <div
              key={item.label}
              data-reveal=""
              style={delay(index * 80)}
              className="flex flex-col-reverse gap-4 border-b border-r border-border p-6 sm:p-10"
            >
              <dt className="text-lg font-medium text-muted-foreground">{item.label}</dt>
              <dd className="text-[clamp(4rem,10vw,7rem)] font-normal leading-none tabular-nums">
                <Counter value={item.value} />
                {item.suffix ? <span className="text-brand">{item.suffix}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </Frame>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-label="Contact">
      <Frame className="py-20 sm:py-28">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="08">Contact</SectionLabel>
          <p
            data-reveal=""
            className="flex items-center gap-3 rounded-full border border-border px-5 py-2 text-base font-medium text-muted-foreground"
          >
            <span className="size-2.5 rounded-full bg-success" />
            {profile.availability}
          </p>
        </div>

        <h2 className="text-hero mt-12 font-normal uppercase leading-[0.95]">
          <span data-reveal="mask" className="block overflow-hidden">
            <span className="block">Let&rsquo;s build</span>
          </span>
          <span data-reveal="mask" style={delay(100)} className="block overflow-hidden">
            <span className="block">something</span>
          </span>
          <span data-reveal="mask" style={delay(200)} className="block overflow-hidden">
            <span className="block">meaningful.</span>
          </span>
        </h2>

        <div
          data-reveal=""
          style={delay(300)}
          className="mt-12 flex min-w-0 flex-col items-stretch gap-4 border-y border-border py-6 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
        >
          <a
            href={`mailto:${profile.email}`}
            className="link-underline min-w-0 max-w-full self-start break-all text-[clamp(1rem,4.5vw,2.25rem)] font-medium sm:justify-self-start sm:break-normal"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-border px-5 py-2.5 text-base font-semibold transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div data-reveal="" style={delay(380)} className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4 max-sm:[&>span>a]:gap-2 max-sm:[&>span>a]:pl-4 max-sm:[&>span>a]:text-base max-sm:[&>span>a>span:last-child]:size-10">
          <CapsuleButton
            href={profile.linkedin}
            label="LinkedIn"
            external
            icon={<FaLinkedinIn className="size-[18px]" />}
          />
          <CapsuleButton
            href={profile.github}
            label="GitHub"
            external
            icon={<FaGithub className="size-5" />}
          />
          <CapsuleButton
            href={profile.resume}
            label="Resume"
            external
            icon={<FileUser className="size-5" strokeWidth={1.5} />}
          />
        </div>
      </Frame>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <Frame className="flex flex-wrap items-center justify-between gap-6 pb-24 pt-8 xl:pb-8">
        <div className="flex items-center gap-2.5">
          <Logo className="size-7 text-foreground" />
          <span className="text-xl font-bold tracking-wide">{profile.name}</span>
        </div>
        <p className="text-base font-medium text-muted-foreground">
          © {new Date().getFullYear()} · {profile.role}
        </p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollToId("home")}
            className="group inline-flex items-center gap-3 rounded-full border border-border py-1.5 pl-5 pr-1.5 text-base font-semibold transition-colors duration-300 hover:border-inactive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full bg-foreground text-background transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </Magnetic>
      </Frame>
    </footer>
  );
}
