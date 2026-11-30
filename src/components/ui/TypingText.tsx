"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Types out each phrase, holds, deletes, then moves to the next one.
 * SSR renders the first phrase in full so the headline is never empty.
 * With reduced motion enabled it swaps phrases every 2.5s without typing.
 */
export function TypingText({
  phrases,
  typeSpeed = 70,
  deleteSpeed = 40,
  hold = 1800,
}: {
  phrases: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  hold?: number;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // All state changes happen inside timer callbacks, never synchronously in the effect body.
    if (reduce) {
      const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2500);
      return () => clearInterval(id);
    }

    const current = phrases[index];
    const atFullText = !deleting && text === current;
    const delay = atFullText ? hold : deleting ? deleteSpeed : typeSpeed;

    const id = setTimeout(() => {
      if (atFullText) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText((prev) => (deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, phrases, reduce, typeSpeed, deleteSpeed, hold]);

  const shown = reduce ? phrases[index] : text;

  return (
    <span aria-hidden="true" className="text-gradient font-semibold">
      {shown}
      <span aria-hidden="true" className="caret ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-accent-2 align-middle" />
    </span>
  );
}
