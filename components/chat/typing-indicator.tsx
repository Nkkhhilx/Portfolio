import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, Database, Eye, PenLine, Search } from "lucide-react";

export type AiSystemState =
  | "reading-query"
  | "analyzing-profile"
  | "searching-memory"
  | "generating-response"
  | "interpreting-query";

const systemStateContent = {
  "reading-query": {
    label: "Reading query",
    Icon: Eye,
  },
  "interpreting-query": {
    label: "Interpreting query",
    Icon: Search,
  },
  "analyzing-profile": {
    label: "Analyzing profile",
    Icon: BrainCircuit,
  },
  "searching-memory": {
    label: "Searching memory",
    Icon: Database,
  },
  "generating-response": {
    label: "Generating response",
    Icon: PenLine,
  },
};

type TypingIndicatorProps = {
  state: AiSystemState;
};

export function TypingIndicator({ state }: TypingIndicatorProps) {
  const { Icon, label } = systemStateContent[state];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22 }}
      className="flex justify-start"
    >
      <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:gap-3 sm:px-4 sm:py-3">
        <span className="grid size-6 place-items-center rounded-lg border border-sky-200/[0.12] bg-sky-200/[0.06] text-sky-100 sm:size-7">
          <Icon className="size-3 sm:size-3.5" />
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            initial={{ opacity: 0, y: 5, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -5, filter: "blur(3px)" }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="min-w-24 text-[11px] font-medium text-zinc-500 sm:min-w-32 sm:text-xs"
          >
            {label}
          </motion.span>
        </AnimatePresence>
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
      </div>
    </motion.div>
  );
}
