"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type LoaderProps = {
  children: React.ReactNode;
};

export function Loader({ children }: LoaderProps) {
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 16;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      setProgress(Math.min((current / steps) * 100, 100));

      if (current >= steps) {
        clearInterval(timer);
        setIsExiting(true);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {isExiting ? (
        children
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507]"
        >
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-3xl font-mono font-medium tracking-[0.08em] uppercase text-white/90 sm:text-4xl"
          >
            Nikhil Dhiman
          </motion.h1>

          <div className="mt-8 h-px w-48 overflow-hidden bg-white/[0.06]">
            <motion.div
              className="h-full bg-sky-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
            className="mt-4 text-xs tracking-wide text-zinc-500"
          >
            Loading portfolio...
          </motion.p>
        </motion.div>
      )}
    </>
  );
}
