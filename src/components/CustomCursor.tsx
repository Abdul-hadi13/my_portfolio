"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useSyncExternalStore, useState } from "react";

const STORAGE_KEY = "custom-cursor";
const EVENT = "custom-cursor-change";
const FINE_POINTER = "(pointer: fine) and (hover: hover)";

function readPreference(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function subscribePreference(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function subscribeFinePointer(onChange: () => void) {
  const mql = window.matchMedia(FINE_POINTER);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

const isFinePointer = () => window.matchMedia(FINE_POINTER).matches;

/** Desktop-only (fine pointer + hover) cursor. Scales up over interactive elements. */
export function CustomCursor() {
  const preference = useSyncExternalStore(subscribePreference, readPreference, () => true);
  const finePointer = useSyncExternalStore(subscribeFinePointer, isFinePointer, () => false);
  const enabled = finePointer && preference;
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 800, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 800, damping: 40, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.5 });

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("custom-cursor-on");
      return;
    }
    root.classList.add("custom-cursor-on");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, [data-cursor], input, textarea, select")));
    };
    const onLeaveWindow = () => setHovering(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      root.classList.remove("custom-cursor-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] hidden md:block">
      <motion.div
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-accent-2"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="absolute left-0 top-0 rounded-full border border-accent"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          backgroundColor: hovering ? "rgba(34, 211, 238, 0.12)" : "rgba(167, 139, 250, 0)",
          borderColor: hovering ? "rgba(34, 211, 238, 0.8)" : "rgba(167, 139, 250, 0.8)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </div>
  );
}

/** Navbar toggle for the custom cursor. Renders only on fine-pointer devices. */
export function CursorToggle() {
  const finePointer = useSyncExternalStore(subscribeFinePointer, isFinePointer, () => false);
  const on = useSyncExternalStore(subscribePreference, readPreference, () => true);

  if (!finePointer) return null;

  function toggle() {
    try {
      localStorage.setItem(STORAGE_KEY, on ? "off" : "on");
    } catch {
      /* storage unavailable: preference lasts for this page only */
    }
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className="hidden rounded-full px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:text-fg xl:inline-flex"
    >
      Cursor: {on ? "on" : "off"}
    </button>
  );
}
