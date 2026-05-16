import { motion } from "framer-motion";
import {
  Briefcase,
  Check,
  Code,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { Fragment, useState } from "react";

import type { ResponseData, ResponseItem, ResponseSection } from "@/lib/chat-responses";
import { getAccentColor } from "@/lib/chat-responses";
import { cn } from "@/lib/utils";

type ResponsePanelProps = {
  data: ResponseData;
};

/* ── Shared Variants ── */

const panelVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const headerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, delay: 0 },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const statusVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, delay: 0.3 },
  },
};

const dividerVariants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.4, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const conclusionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 1.0, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

/* ── Shared Utilities ── */

const renderInline = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-zinc-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
};

const itemIconMap: Record<string, React.ReactNode> = {
  Email: <Mail className="size-3.5" />,
  Phone: <Phone className="size-3.5" />,
  Location: <MapPin className="size-3.5" />,
  Project: <Briefcase className="size-3.5" />,
  Skill: <Code className="size-3.5" />,
  Degree: <GraduationCap className="size-3.5" />,
  Certificate: <Shield className="size-3.5" />,
  Attribute: <Users className="size-3.5" />,
};

const formatTime = () => {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).toUpperCase();
};

const formatCopyText = (data: ResponseData): string => {
  const lines: string[] = [];
  lines.push(`${data.displayTitle[0]} ${data.displayTitle[1]}`);
  if (data.statusLine) lines.push(data.statusLine);
  lines.push("");

  data.sections.forEach((section) => {
    if (section.items) {
      section.items.forEach((item) => {
        const label = item.label ? `${item.label}: ` : "";
        const meta = item.meta ? ` (${item.meta})` : "";
        lines.push(`${label}${item.primary}${meta}`);
        if (item.secondary) lines.push(`  ${item.secondary}`);
      });
    }
    if (section.content) {
      lines.push(section.content);
    }
    lines.push("");
  });

  return lines.join("\n").trim();
};

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-500 transition-all duration-200 hover:border-white/[0.12] hover:bg-white/[0.06] hover:text-zinc-300"
      aria-label="Copy response"
    >
      {copied ? (
        <>
          <Check className="size-3 text-emerald-400" />
          <span className="text-emerald-400">COPIED</span>
        </>
      ) : (
        <>
          <Copy className="size-3" />
          COPY
        </>
      )}
    </button>
  );
};

const ResponseHeader = ({ accent, copyText, time }: { accent: string; copyText: string; time: string }) => (
  <motion.div
    variants={headerVariants}
    className="flex items-center justify-between gap-3"
  >
    <div className="flex items-center gap-2">
      <span className="grid size-6 place-items-center rounded-lg border border-white/[0.1] bg-white/[0.06] text-[10px] font-semibold text-white sm:size-7 sm:text-[11px]">
        ND
      </span>
      <span className="text-[11px] font-semibold tracking-wide text-zinc-300 sm:text-[12px]">
        NIKHIL DHIMAN
      </span>
    </div>
    <div className="flex items-center gap-2 sm:gap-3">
      <span className="hidden text-[10px] text-zinc-600 sm:inline sm:text-[11px]">{time}</span>
      <CopyButton text={copyText} />
    </div>
  </motion.div>
);

const BreathingAccent = ({ accent }: { accent: string }) => (
  <motion.div
    animate={{ opacity: [0.3, 0.7, 0.3] }}
    transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
    className={cn(
      "absolute left-0 top-0 h-full w-0.5 rounded-full",
      accent.replace("text-", "bg-"),
    )}
  />
);

/* ── 1. Editorial Composition (about) ── */

const editorialTitleVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const editorialStatusVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, delay: 0.35 },
  },
};

const editorialDividerVariants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.5, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const editorialContentVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const EditorialComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const textSections = data.sections.filter((s) => s.content && !s.items);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-[3px] border-white/[0.06] pl-4 sm:pl-6"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-5 sm:gap-7">
        <ResponseHeader accent={accent} copyText={copyText} time={formatTime()} />

        <motion.div variants={editorialTitleVariants} className="flex flex-col">
          <h3 className="text-[28px] font-bold tracking-tight leading-[1.08] text-white sm:text-[34px] lg:text-[42px]">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-[28px] font-bold tracking-tight leading-[1.08] sm:text-[34px] lg:text-[42px]", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={editorialStatusVariants}
            className="text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-[10px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={editorialDividerVariants}
          className={cn("h-px w-full origin-left bg-gradient-to-r to-transparent", accent.replace("text-", "from-"))}
        />

        <div className="flex flex-col gap-5 sm:gap-6">
          {textSections.map((section, si) => (
            <motion.p
              key={si}
              variants={si === 0 ? editorialContentVariants : {
                hidden: { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 0.8 + (si * 0.15), ease: [0.25, 0.1, 0.25, 1] as const },
                },
              }}
              className="text-[15px] leading-[1.7] text-zinc-300 sm:text-[16px] sm:leading-[1.75]"
            >
              {renderInline(section.content)}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ── 2. Modular Composition (skills) ── */

const modularTagVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, delay: 0.5 + (i * 0.035), ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const ModularComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const itemSections = data.sections.filter((s) => s.items);
  const textSections = data.sections.filter((s) => s.content && !s.items);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-4 sm:gap-5">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={titleVariants} className="flex flex-col">
          <h3 className={cn("text-xl font-bold tracking-tight text-white sm:text-2xl", accent)}>
            {data.displayTitle[0]} <span className="text-white">{data.displayTitle[1]}</span>
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={statusVariants}
            className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="flex flex-col gap-4 sm:gap-5">
          {itemSections.map((section, si) => (
            <div key={si} className="flex flex-col gap-2.5 sm:gap-3">
              {section.label && (
                <motion.p
                  variants={contentVariants}
                  className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]"
                >
                  {section.label}
                </motion.p>
              )}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {section.items?.map((item, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={modularTagVariants}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border bg-white/[0.025] px-2.5 py-1 text-[12px] font-medium text-zinc-300 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[13px]",
                      accent.replace("text-", "border-"),
                    )}
                  >
                    {itemIconMap[item.label || ""] && (
                      <span className={cn("opacity-60", accent)}>{itemIconMap[item.label || ""]}</span>
                    )}
                    {item.primary}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}

          {textSections.map((section, si) => (
            <motion.p
              key={`text-${si}`}
              variants={{
                hidden: { opacity: 0, y: 6 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, delay: 0.7 + (si * 0.1), ease: [0.25, 0.1, 0.25, 1] as const },
                },
              }}
              className="text-[12px] leading-5 text-zinc-500 sm:text-[13px] sm:leading-6"
            >
              {renderInline(section.content)}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ── 3. Showcase Composition (projects) ── */

const showcaseCardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: 0.5 + (i * 0.1), ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const ShowcaseComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const itemSections = data.sections.filter((s) => s.items);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-4 sm:gap-5">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={titleVariants} className="flex flex-col">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={statusVariants}
            className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="flex flex-col gap-3 sm:gap-4">
          {itemSections.map((section, si) =>
            section.items?.map((item, i) => (
              <motion.div
                key={`${si}-${i}`}
                custom={i}
                variants={showcaseCardVariants}
                className="group rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-200 hover:border-white/[0.1] hover:bg-white/[0.035] sm:p-5"
              >
                <div className="flex items-start justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <span className={cn("grid size-7 place-items-center rounded-lg bg-white/[0.04] sm:size-8", accent)}>
                      <Briefcase className="size-3.5 sm:size-4" />
                    </span>
                    <p className="text-[14px] font-semibold text-zinc-200 sm:text-[15px]">
                      {renderInline(item.primary)}
                    </p>
                  </div>
                  {item.meta && (
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.15em] text-zinc-600 sm:text-[10px]">
                      {item.meta}
                    </span>
                  )}
                </div>
                {item.secondary && (
                  <p className="mt-2.5 text-[12px] leading-5 text-zinc-500 sm:mt-3 sm:text-[13px] sm:leading-6">
                    {renderInline(item.secondary)}
                  </p>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ── 4. Metadata Composition (contact) ── */

const metadataRowVariants = {
  hidden: { opacity: 0, x: -4 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, delay: 0.5 + (i * 0.07), ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const MetadataComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const itemSections = data.sections.filter((s) => s.items);
  const textSections = data.sections.filter((s) => s.content && !s.items);
  const allItems = itemSections.flatMap((s) => s.items || []);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-3.5 sm:gap-4">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={titleVariants} className="flex flex-col">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-xl font-bold tracking-tight sm:text-2xl", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={statusVariants}
            className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="flex flex-col">
          {allItems.map((item, i) => {
            const Icon = item.label ? itemIconMap[item.label] : null;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={metadataRowVariants}
                className={cn(
                  "flex items-start gap-2.5 py-2.5 sm:gap-3 sm:py-3",
                  i < allItems.length - 1 && "border-b border-white/[0.04]",
                )}
              >
                {Icon && (
                  <span className={cn("mt-0.5 grid size-6 place-items-center rounded-lg bg-white/[0.04] sm:size-7", accent)}>
                    {Icon}
                  </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                  {item.label && (
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 sm:w-20 sm:text-[10px]">
                      {item.label}
                    </span>
                  )}
                  <span className="text-[13px] font-medium text-zinc-200 break-words sm:text-[14px]">
                    {renderInline(item.primary)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {textSections.map((section, si) => (
          <motion.p
            key={`text-${si}`}
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.4, delay: 0.7 + (si * 0.1), ease: [0.25, 0.1, 0.25, 1] as const },
              },
            }}
            className="text-[12px] leading-5 text-zinc-500 sm:text-[13px] sm:leading-6"
          >
            {renderInline(section.content)}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
};

/* ── 5. Dossier Composition (education, certifications) ── */

const dossierEntryVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: 0.5 + (i * 0.055), ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const DossierComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const itemSections = data.sections.filter((s) => s.items);
  const allItems = itemSections.flatMap((s) => s.items || []);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-4 sm:gap-5">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={titleVariants} className="flex flex-col">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={statusVariants}
            className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="flex flex-col">
          {allItems.map((item, i) => {
            const Icon = item.label ? itemIconMap[item.label] : null;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={dossierEntryVariants}
                className={cn(
                  "group relative flex items-start gap-3 py-3.5 pl-3 sm:gap-4 sm:py-4 sm:pl-4",
                  i < allItems.length - 1 && "border-b border-white/[0.04]",
                )}
              >
                <div className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-full sm:h-8",
                  accent.replace("text-", "bg-"),
                )} />

                <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold tracking-wider text-zinc-500 sm:text-[13px]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {Icon && (
                      <span className={cn("grid size-6 place-items-center rounded-lg bg-white/[0.04] sm:size-7", accent)}>
                        {Icon}
                      </span>
                    )}
                    {item.label && (
                      <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]">
                        {item.label}
                      </span>
                    )}
                    {item.meta && (
                      <span className="shrink-0 font-mono text-[10px] text-zinc-600 sm:text-[11px]">
                        {item.meta}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] font-medium text-zinc-200 break-words sm:text-[15px]">
                    {renderInline(item.primary)}
                  </p>
                  {item.secondary && (
                    <p className="text-[12px] leading-5 text-zinc-500 break-words sm:text-[13px] sm:leading-5">
                      {item.secondary}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

/* ── 6. Mission Composition (goals) ── */

const missionTitleVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const missionStatusVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const missionContentVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const MissionComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const textSections = data.sections.filter((s) => s.content && !s.items);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-5 sm:gap-6">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={missionTitleVariants} className="flex flex-col items-center text-center">
          <h3 className="text-[26px] font-bold tracking-tight leading-[1.1] text-white sm:text-[30px] lg:text-[36px]">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-[26px] font-bold tracking-tight leading-[1.1] sm:text-[30px] lg:text-[36px]", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.div variants={missionStatusVariants} className="flex justify-center">
            <span className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[10px]",
              accent.replace("text-", "border-"),
              "bg-white/[0.02] text-zinc-400",
            )}>
              <span className={cn("size-1.5 rounded-full", accent.replace("text-", "bg-"))} />
              {data.statusLine}
            </span>
          </motion.div>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="flex flex-col gap-4 sm:gap-5">
          {textSections.map((section, si) => (
            <motion.div
              key={si}
              variants={si === 0 ? missionContentVariants : {
                hidden: { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 0.7 + (si * 0.12), ease: [0.25, 0.1, 0.25, 1] as const },
                },
              }}
              className={cn(
                "rounded-xl border bg-white/[0.015] px-4 py-3.5 sm:px-5 sm:py-4",
                si === 0 && "border-l-2",
                accent.replace("text-", "border-"),
              )}
            >
              <p className="text-[14px] leading-6 text-zinc-300 sm:text-[15px] sm:leading-7">
                {renderInline(section.content)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ── 7. Attributes Composition (soft-skills) ── */

const attributePillVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, delay: 0.45 + (i * 0.028), ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

const AttributesComposition = ({ data }: ResponsePanelProps) => {
  const accent = getAccentColor(data.type);
  const copyText = formatCopyText(data);
  const time = formatTime();
  const itemSections = data.sections.filter((s) => s.items);
  const textSections = data.sections.filter((s) => s.content && !s.items);
  const allItems = itemSections.flatMap((s) => s.items || []);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.08] pl-4 sm:pl-5"
    >
      <BreathingAccent accent={accent} />

      <div className="flex flex-col gap-3.5 sm:gap-4">
        <ResponseHeader accent={accent} copyText={copyText} time={time} />

        <motion.div variants={titleVariants} className="flex flex-col">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {data.displayTitle[0]}
          </h3>
          <h3 className={cn("text-xl font-bold tracking-tight sm:text-2xl", accent)}>
            {data.displayTitle[1]}
          </h3>
        </motion.div>

        {data.statusLine && (
          <motion.p
            variants={statusVariants}
            className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]"
          >
            {data.statusLine}
          </motion.p>
        )}

        <motion.div
          variants={dividerVariants}
          className="h-px w-full origin-left bg-gradient-to-r from-white/[0.08] to-transparent"
        />

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          {allItems.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={attributePillVariants}
              className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2 text-[12px] font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:px-3 sm:py-2.5 sm:text-[13px]"
            >
              {item.primary}
            </motion.div>
          ))}
        </div>

        {textSections.map((section, si) => (
          <motion.p
            key={`text-${si}`}
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.4, delay: 0.6 + (si * 0.1), ease: [0.25, 0.1, 0.25, 1] as const },
              },
            }}
            className="text-[12px] leading-5 text-zinc-500 sm:text-[13px] sm:leading-6"
          >
            {renderInline(section.content)}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
};

/* ── 8. Fallback Composition ── */

const FallbackComposition = ({ data }: ResponsePanelProps) => {
  const textSections = data.sections.filter((s) => s.content && !s.items);

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full border-l-2 border-white/[0.06] pl-4 sm:pl-5"
    >
      <div className="flex flex-col gap-2.5 sm:gap-3">
        {textSections.map((section, si) => (
          <motion.p
            key={si}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { duration: 0.4, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
              },
            }}
            className="text-[13px] leading-6 text-zinc-400 sm:text-[14px]"
          >
            {renderInline(section.content)}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
};

/* ── Dispatcher ── */

export function ResponsePanel({ data }: ResponsePanelProps) {
  switch (data.composition) {
    case "editorial":
      return <EditorialComposition data={data} />;
    case "modular":
      return <ModularComposition data={data} />;
    case "showcase":
      return <ShowcaseComposition data={data} />;
    case "metadata":
      return <MetadataComposition data={data} />;
    case "dossier":
      return <DossierComposition data={data} />;
    case "mission":
      return <MissionComposition data={data} />;
    case "attributes":
      return <AttributesComposition data={data} />;
    default:
      return <FallbackComposition data={data} />;
  }
}
