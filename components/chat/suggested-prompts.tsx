"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { suggestedPrompts } from "@/data/portfolio";

type SuggestedPromptsProps = {
  disabled?: boolean;
  onSelectPrompt: (prompt: string) => void;
};

export function SuggestedPrompts({
  disabled = false,
  onSelectPrompt,
}: SuggestedPromptsProps) {
  return (
    <motion.section
      animate={{ opacity: disabled ? [0.7, 1, 0.7] : 1 }}
      transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
      className="border-t border-white/[0.065] bg-white/[0.012] px-3 py-3.5 sm:px-6 sm:py-4 lg:px-7"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600 sm:text-[11px]">
          Suggested prompts
        </h2>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {suggestedPrompts.map((prompt, index) => (
          <motion.button
            key={prompt}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 * index }}
            type="button"
            disabled={disabled}
            onClick={() => onSelectPrompt(prompt)}
            className="group flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.032] px-3.5 py-3 text-left text-[13px] font-medium leading-5 text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-sky-200/[0.16] hover:bg-white/[0.06] hover:text-white hover:shadow-[0_14px_40px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.06)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none sm:min-h-16 sm:px-4 sm:py-3.5 sm:text-sm"
          >
            <span>{prompt}</span>
            <ArrowUpRight className="size-3.5 shrink-0 text-zinc-600 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-200 sm:size-4" />
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}
