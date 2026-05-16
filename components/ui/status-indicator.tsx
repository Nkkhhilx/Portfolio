import { cn } from "@/lib/utils";

type StatusIndicatorProps = {
  label: string;
  className?: string;
};

export function StatusIndicator({ label, className }: StatusIndicatorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-100 shadow-[0_0_32px_rgba(16,185,129,0.1)] ring-1 ring-white/[0.03]",
        className,
      )}
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-40" />
        <span className="relative inline-flex size-2.5 rounded-full bg-emerald-300" />
      </span>
      {label}
    </div>
  );
}
