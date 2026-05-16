"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BrainCircuit, MessageSquareText } from "lucide-react";
import { motion } from "framer-motion";

import { ChatInput } from "@/components/chat/chat-input";
import { MessageList, type ChatMessage } from "@/components/chat/message-list";
import { SuggestedPrompts } from "@/components/chat/suggested-prompts";
import type { AiSystemState } from "@/components/chat/typing-indicator";
import { getPortfolioResponse } from "@/lib/chat-responses";

const createMessageId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const idleStates = ["STANDING BY", "AWAITING INPUT", "READY"] as const;

const systemStateSequence: Array<{
  state: AiSystemState;
  duration: number;
}> = [
  { state: "reading-query", duration: 380 },
  { state: "interpreting-query", duration: 320 },
  { state: "analyzing-profile", duration: 480 },
  { state: "searching-memory", duration: 560 },
  { state: "generating-response", duration: 440 },
];

const preResponseStates: Array<{
  label: string;
  duration: number;
}> = [
  { label: "ACCESSING PROFILE MEMORY", duration: 360 },
  { label: "ANALYZING RESPONSE CONTEXT", duration: 380 },
];

export function ChatPanel({ isAnalysisMode = false }: { isAnalysisMode?: boolean }) {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [systemState, setSystemState] = useState<AiSystemState | null>(null);
  const [preResponseState, setPreResponseState] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [idleIndex, setIdleIndex] = useState(0);
  const [gridOpacity, setGridOpacity] = useState(0.012);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const systemStateTimeoutsRef = useRef<number[]>([]);
  const hasMessages = messages.length > 0;

  const isResponding = systemState !== null || isProcessing || preResponseState !== null || isAnalysisMode;

  const messageCountLabel = useMemo(() => {
    if (messages.length === 0) {
      return "Ready";
    }

    return `${messages.length} ${messages.length === 1 ? "message" : "messages"}`;
  }, [messages.length]);

  const idleLabel = useMemo(() => {
    if (hasMessages || isResponding) return null;
    return idleStates[idleIndex % idleStates.length];
  }, [hasMessages, isResponding, idleIndex]);

  useEffect(() => {
    if (hasMessages || isResponding) return;

    const interval = window.setInterval(() => {
      setIdleIndex((prev) => (prev + 1) % idleStates.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [hasMessages, isResponding]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGridOpacity((prev) => (prev === 0.012 ? 0.02 : 0.012));
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, systemState]);

  useEffect(() => {
    return () => {
      systemStateTimeoutsRef.current.forEach((timeoutId) => {
        window.clearTimeout(timeoutId);
      });
    };
  }, []);

  const processResponse = (response: ReturnType<typeof getPortfolioResponse>) => {
    systemStateTimeoutsRef.current.forEach((timeoutId) => {
      window.clearTimeout(timeoutId);
    });
    systemStateTimeoutsRef.current = [];

    setIsProcessing(true);

    let elapsedTime = 0;

    systemStateSequence.forEach(({ state, duration }) => {
      const timeoutId = window.setTimeout(() => {
        setSystemState(state);
      }, elapsedTime);

      systemStateTimeoutsRef.current.push(timeoutId);
      elapsedTime += duration;
    });

    // Add pre-response states after system states
    preResponseStates.forEach(({ label, duration }) => {
      const timeoutId = window.setTimeout(() => {
        setSystemState(null);
        setPreResponseState(label);
      }, elapsedTime);

      systemStateTimeoutsRef.current.push(timeoutId);
      elapsedTime += duration;
    });

    const revealTimeoutId = window.setTimeout(() => {
      systemStateTimeoutsRef.current = [];
      setSystemState(null);
      setPreResponseState(null);
      setIsProcessing(false);

      const assistantMessageId = createMessageId();
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: assistantMessageId,
          role: "assistant",
          content: response,
        },
      ]);
    }, elapsedTime + 200);

    systemStateTimeoutsRef.current.push(revealTimeoutId);
  };

  const submitMessage = (message: string) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isResponding) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: trimmedMessage,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue("");
    processResponse(getPortfolioResponse(trimmedMessage));
  };

  return (
    <main className="relative z-10 flex min-h-0 flex-1 overflow-hidden bg-[#08090d] p-2.5 sm:p-4 lg:min-h-svh lg:p-5">
      <motion.div
        animate={{ opacity: gridOpacity }}
        transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <motion.div
        animate={{ scale: [1, 1.015, 1], opacity: [0.075, 0.095, 0.075] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-96 -translate-x-1/2 rounded-full bg-sky-300 blur-3xl"
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.075] bg-[#0b0c11]/[0.86] shadow-[0_30px_100px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-xl">
        <header className="flex items-center justify-between gap-4 border-b border-white/[0.065] bg-white/[0.018] px-4 py-3.5 sm:px-6 sm:py-4 lg:px-7">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-600">
              AI Portfolio
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
              Ask Nikhil
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1, 0.85] }}
              transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
              className="size-1.5 rounded-full bg-sky-200/60"
            />
            {messageCountLabel}
          </div>
        </header>

        {!hasMessages && !isResponding && idleLabel && (
          <div className="flex items-center justify-center border-b border-white/[0.04] bg-white/[0.008] px-4 py-1.5 sm:px-6 lg:px-7">
            <motion.p
              key={idleLabel}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600"
            >
              {idleLabel}
            </motion.p>
          </div>
        )}

        <section className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
          {hasMessages ? (
        <MessageList
          messages={messages}
          systemState={systemState}
          preResponseState={preResponseState}
        />
          ) : (
            <div className="flex min-h-full items-center justify-center py-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="grid max-w-[440px] place-items-center text-center"
              >
                <div className="relative grid size-14 place-items-center rounded-2xl border border-white/[0.085] bg-white/[0.045] shadow-[0_20px_70px_rgba(0,0,0,0.35),0_0_55px_rgba(125,211,252,0.09),inset_0_1px_0_rgba(255,255,255,0.06)] sm:size-16">
                  <motion.div
                    animate={{ scale: [0.92, 1.06, 0.92], opacity: [0.06, 0.14, 0.06] }}
                    transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl bg-sky-200"
                  />
                  <MessageSquareText className="size-5 text-sky-100 sm:size-6" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:mt-6 sm:text-3xl">
                  Start with a question.
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-zinc-500 sm:mt-3.5 sm:text-sm">
                  Ask about projects, skills, AI products, or collaboration fit.
                  Responses are generated from a local portfolio knowledge base.
                </p>
              </motion.div>
            </div>
          )}
          <div ref={scrollAnchorRef} />
        </section>

        {!hasMessages && (
          <SuggestedPrompts
            disabled={isResponding}
            onSelectPrompt={submitMessage}
          />
        )}
        <ChatInput
          value={inputValue}
          disabled={isResponding}
          onChange={setInputValue}
          onSubmit={() => submitMessage(inputValue)}
        />
        <p className="pb-3 text-center text-[11px] text-zinc-700">
          &copy; {new Date().getFullYear()} Nikhil Dhiman
        </p>
      </div>
    </main>
  );
}
