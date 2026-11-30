"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/site";

const letters = profile.name.split("");

/** Name reveal shown on first paint; fades out to reveal the page. */
export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => {
      setVisible(false);
      document.documentElement.style.overflow = "";
    }, 1700);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
        >
          <div className="overflow-hidden" aria-hidden="true">
            <motion.h1
              className="font-display flex text-4xl font-bold tracking-tight sm:text-6xl"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
            >
              {letters.map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className={letter === " " ? "inline-block w-3" : "inline-block text-gradient"}
                  variants={{
                    hidden: { y: "110%", opacity: 0, rotateX: -80 },
                    show: {
                      y: "0%",
                      opacity: 1,
                      rotateX: 0,
                      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>
          </div>
          <motion.div
            className="shimmer-line mt-6 h-0.5 w-40 origin-left rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.2 }}
          />
          <motion.p
            className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {profile.title}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
