import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type Mode = "default" | "hover" | "view";

const SIZE: Record<Mode, number> = { default: 14, hover: 44, view: 88 };

/** White dot plus a soft orange glow that trails the pointer. Mouse-only, never blocks clicks. */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("default");

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const dotX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.3 });
  const glowX = useSpring(x, { stiffness: 70, damping: 22, mass: 0.8 });
  const glowY = useSpring(y, { stiffness: 70, damping: 22, mass: 0.8 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest("a, button, [role='button']");
      const view = target?.closest("[data-cursor='view']");
      setMode(interactive ? "hover" : view ? "view" : "default");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" style={{ opacity: visible ? 1 : 0 }} className="transition-opacity duration-300">
      <motion.div
        className="cursor-glow pointer-events-none fixed left-0 top-0 z-0 -ml-[280px] -mt-[280px] size-[560px] rounded-full"
        style={{ x: glowX, y: glowY }}
      />
      <motion.div
        className={
          mode === "view"
            ? "pointer-events-none fixed left-0 top-0 z-[100]"
            : "pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
        }
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          className={
            mode === "view"
              ? "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border bg-dock text-foreground"
              : "absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
          }
          animate={{ width: SIZE[mode], height: SIZE[mode] }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          {mode === "view" ? (
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">View</span>
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  );
}
