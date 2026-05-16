import { AnimatePresence, motion } from "framer-motion";
import { UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  type AiSystemState,
  TypingIndicator,
} from "@/components/chat/typing-indicator";
import { ResponsePanel } from "@/components/chat/response-renderer";
import type { ResponseData } from "@/lib/chat-responses";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string | ResponseData;
};

type MessageListProps = {
  messages: ChatMessage[];
  systemState: AiSystemState | null;
  preResponseState: string | null;
};

const preResponseVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function MessageList({
  messages,
  systemState,
  preResponseState,
}: MessageListProps) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 sm:gap-6">
      <AnimatePresence initial={false}>
        {messages.map((message) => {
          const isUser = message.role === "user";

          return (
            <motion.article
              key={message.id}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className={cn("flex gap-3", isUser && "justify-end")}
            >
              {isUser && (
                <div className="mt-1 grid size-8 shrink-0 place-items-center rounded-xl border border-sky-200/[0.16] bg-sky-200/[0.1] text-sky-100">
                  <UserRound className="size-4" />
                </div>
              )}

              {isUser ? (
                <div className="min-w-0 max-w-[88%] rounded-2xl rounded-br-md border border-sky-200/[0.18] bg-sky-200/[0.1] px-4 py-3.5 text-[14px] leading-6 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:max-w-[72%] sm:px-5 sm:py-4 sm:text-[15px] sm:leading-7">
                  <p className="break-words">{message.content as string}</p>
                </div>
              ) : (
                <div className="min-w-0 flex-1">
                  <ResponsePanel
                    data={message.content as ResponseData}
                  />
                </div>
              )}

              {!isUser && <div className="w-8 shrink-0" />}
            </motion.article>
          );
        })}

        {systemState && (
          <TypingIndicator key="typing" state={systemState} />
        )}

        <AnimatePresence mode="wait">
          {preResponseState && (
            <motion.div
              key={preResponseState}
              variants={preResponseVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex items-center gap-2 px-5 py-2"
            >
              <span className="size-1.5 rounded-full bg-sky-200/60 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                {preResponseState}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </AnimatePresence>
    </div>
  );
}
