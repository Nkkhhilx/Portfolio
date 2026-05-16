import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AnalysisIndicator } from "@/components/chat/analysis-indicator";
import { AnalysisReport } from "@/components/chat/analysis-report";

type AnalysisState = "idle" | "scanning" | "complete" | "report";

type AnalysisSequenceProps = {
  state: AnalysisState;
  currentPhase: number;
  onExit: () => void;
  onViewReport: () => void;
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const pulseVariants = {
  initial: { scale: 0.95, opacity: 0.8 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export function AnalysisSequence({
  state,
  currentPhase,
  onExit,
  onViewReport,
}: AnalysisSequenceProps) {
  const [showExitHint, setShowExitHint] = useState(false);
  const exitHintTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    exitHintTimeoutRef.current = window.setTimeout(() => {
      setShowExitHint(true);
    }, 800);

    return () => {
      if (exitHintTimeoutRef.current) {
        window.clearTimeout(exitHintTimeoutRef.current);
      }
    };
  }, []);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onExit();
    }
  };

  if (state === "report") {
    return (
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        onClick={handleOverlayClick}
      >
        <motion.div
          variants={containerVariants}
          className="relative w-full max-w-3xl rounded-2xl border border-white/[0.08] bg-[#0b0c11]/[0.92] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)]"
          onClick={(e) => e.stopPropagation()}
        >
          <AnalysisReport onBack={onExit} />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={handleOverlayClick}
    >
      <motion.div
        variants={containerVariants}
        className="relative w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#0b0c11]/[0.92] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <motion.div variants={childVariants} className="mb-8 flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-lg border border-white/[0.1] bg-white/[0.06] text-[11px] font-semibold text-white">
            ND
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-semibold tracking-wide text-zinc-300">
              AI ANALYSIS
            </span>
            <span className="size-1 rounded-full bg-sky-200/60" />
            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-500">
              {state === "scanning" ? "SCANNING" : "COMPLETE"}
            </span>
          </div>
        </motion.div>

        {/* Progress Line */}
        <motion.div
          variants={childVariants}
          className="mb-6 h-px w-full overflow-hidden bg-white/[0.06]"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-sky-200/60 to-emerald-300/60"
            initial={{ width: "0%" }}
            animate={{
              width: state === "complete" ? "100%" : `${((currentPhase + 1) / 6) * 100}%`,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </motion.div>

        {/* Phases */}
        {state === "scanning" && (
          <motion.div variants={childVariants} className="flex flex-col gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <AnalysisIndicator
                key={index}
                phaseIndex={index}
                isActive={index === currentPhase}
                isComplete={index < currentPhase}
              />
            ))}
          </motion.div>
        )}

        {/* Complete State */}
        {state === "complete" && (
          <motion.div
            variants={childVariants}
            className="flex flex-col items-center gap-5 py-4"
          >
            <motion.div
              variants={pulseVariants}
              initial="initial"
              animate="animate"
              className="grid size-14 place-items-center rounded-2xl border border-emerald-300/[0.12] bg-emerald-300/[0.06] text-emerald-300/80"
            >
              <Check className="size-6" />
            </motion.div>

            <div className="text-center">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                IDENTITY RECONSTRUCTED
              </h3>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                6 TRAITS DETECTED
              </p>
            </div>

            <button
              onClick={onViewReport}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-5 py-2.5 text-sm font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
            >
              <Sparkles className="size-4" />
              View Full Analysis
            </button>
          </motion.div>
        )}

        {/* Exit Hint */}
        {showExitHint && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-8 text-center text-[11px] text-zinc-600"
          >
            Click anywhere to exit
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}
