"use client";

import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { AnalysisSequence } from "@/components/chat/analysis-sequence";
import { ChatPanel } from "@/components/chat/chat-panel";
import { Sidebar } from "@/components/layout/sidebar";

type AnalysisState = "idle" | "scanning" | "complete" | "report";

const PHASE_DURATION = 650;
const TOTAL_PHASES = 6;

export function PortfolioShell() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle");
  const [currentPhase, setCurrentPhase] = useState(0);
  const phaseTimeoutsRef = useRef<number[]>([]);

  const startAnalysis = () => {
    setAnalysisState("scanning");
    setCurrentPhase(0);

    phaseTimeoutsRef.current = [];

    for (let i = 0; i < TOTAL_PHASES; i++) {
      const timeoutId = window.setTimeout(() => {
        setCurrentPhase(i);
      }, i * PHASE_DURATION);

      phaseTimeoutsRef.current.push(timeoutId);
    }

    const completeTimeoutId = window.setTimeout(() => {
      setAnalysisState("complete");
    }, TOTAL_PHASES * PHASE_DURATION + 200);

    phaseTimeoutsRef.current.push(completeTimeoutId);
  };

  const viewReport = () => {
    setAnalysisState("report");
  };

  const exitAnalysis = () => {
    phaseTimeoutsRef.current.forEach((timeoutId) => {
      window.clearTimeout(timeoutId);
    });
    phaseTimeoutsRef.current = [];

    setAnalysisState("idle");
    setCurrentPhase(0);
  };

  useEffect(() => {
    return () => {
      phaseTimeoutsRef.current.forEach((timeoutId) => {
        window.clearTimeout(timeoutId);
      });
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="relative flex min-h-svh flex-col overflow-hidden bg-[#050507] text-zinc-100 lg:h-svh lg:flex-row"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_42%_-10%,rgba(148,163,184,0.1),transparent_34%),linear-gradient(115deg,rgba(255,255,255,0.035),transparent_26%,transparent_70%,rgba(125,211,252,0.04))]" />
      
      <Sidebar onRunAnalysis={startAnalysis} />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:min-h-0">
        <ChatPanel isAnalysisMode={analysisState !== "idle"} />
      </div>

      <AnimatePresence>
        {analysisState !== "idle" && (
          <AnalysisSequence
            state={analysisState}
            currentPhase={currentPhase}
            onExit={exitAnalysis}
            onViewReport={viewReport}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
