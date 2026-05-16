import { motion } from "framer-motion";
import { BrainCircuit, Database, Fingerprint, Scan, Sparkles, Target } from "lucide-react";

import { cn } from "@/lib/utils";

type AnalysisPhase = {
  label: string;
  icon: React.ReactNode;
};

const phases: AnalysisPhase[] = [
  {
    label: "INITIALIZING PROFILE SCAN...",
    icon: <Scan className="size-3.5" />,
  },
  {
    label: "ANALYZING BEHAVIORAL PATTERNS...",
    icon: <BrainCircuit className="size-3.5" />,
  },
  {
    label: "MAPPING TECHNICAL FOCUS...",
    icon: <Target className="size-3.5" />,
  },
  {
    label: "RECONSTRUCTING DEVELOPER IDENTITY...",
    icon: <Fingerprint className="size-3.5" />,
  },
  {
    label: "DETECTING COGNITIVE TRAITS...",
    icon: <Sparkles className="size-3.5" />,
  },
  {
    label: "GENERATING FINAL ANALYSIS...",
    icon: <Database className="size-3.5" />,
  },
];

type AnalysisIndicatorProps = {
  phaseIndex: number;
  isActive: boolean;
  isComplete: boolean;
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function AnalysisIndicator({
  phaseIndex,
  isActive,
  isComplete,
}: AnalysisIndicatorProps) {
  const phase = phases[phaseIndex];

  return (
    <motion.div
      variants={itemVariants}
      className="flex items-center gap-3"
    >
      <span
        className={cn(
          "grid size-7 place-items-center rounded-lg transition-colors duration-300",
          isActive && "bg-sky-200/[0.08] text-sky-200",
          isComplete && "bg-emerald-300/[0.08] text-emerald-300/80",
          !isActive && !isComplete && "bg-white/[0.04] text-zinc-600",
        )}
      >
        {phase.icon}
      </span>

      <span
        className={cn(
          "font-mono text-[11px] tracking-[0.18em] transition-colors duration-300",
          isActive && "text-zinc-200",
          isComplete && "text-zinc-400",
          !isActive && !isComplete && "text-zinc-600",
        )}
      >
        {phase.label}
      </span>

      {isActive && (
        <span className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: dot * 0.14,
                ease: "easeInOut",
              }}
              className="size-1.5 rounded-full bg-sky-200"
            />
          ))}
        </span>
      )}

      {isComplete && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="size-1.5 rounded-full bg-emerald-300/80"
        />
      )}
    </motion.div>
  );
}
