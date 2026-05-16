import { Send } from "lucide-react";

type ChatInputProps = {
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function ChatInput({
  value,
  disabled = false,
  onChange,
  onSubmit,
}: ChatInputProps) {
  return (
    <div className="sticky bottom-0 border-t border-white/[0.065] bg-[#0b0c11]/92 px-3 py-3 backdrop-blur-xl sm:px-6 sm:py-4 lg:px-7 lg:py-5">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="mx-auto flex max-w-4xl items-end gap-2.5 rounded-2xl border border-white/[0.095] bg-white/[0.045] p-2 shadow-[0_22px_80px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-200 focus-within:border-sky-200/[0.22] focus-within:bg-white/[0.055] focus-within:shadow-[0_24px_90px_rgba(0,0,0,0.42),0_0_0_1px_rgba(125,211,252,0.06),inset_0_1px_0_rgba(255,255,255,0.07)]"
      >
        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <textarea
          id="chat-message"
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
          placeholder="Ask about projects, skills, experience, or collaboration..."
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-[15px] leading-5 text-zinc-100 outline-none placeholder:text-zinc-600 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={disabled || value.trim().length === 0}
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-950 shadow-[0_0_28px_rgba(255,255,255,0.14)] transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_34px_rgba(255,255,255,0.12)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-500 disabled:shadow-none sm:size-12"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
}
