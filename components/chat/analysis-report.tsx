import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

type AnalysisData = {
  header: {
    title: string;
    subject: string;
    status: string;
  };
  clusters: AnalysisCluster[];
};

type AnalysisCluster = {
  id: string;
  sections: AnalysisSection[];
};

type AnalysisSection =
  | {
      type: "list";
      header: string;
      items: string[];
    }
  | {
      type: "archetype";
      header: string;
      title: string;
      quote: string;
    }
  | {
      type: "text";
      header: string;
      content: string;
    };

const analysisData: AnalysisData = {
  header: {
    title: "AI PERSONALITY DOSSIER",
    subject: "NIKHIL DHIMAN",
    status: "ACTIVE EVOLUTION",
  },
  clusters: [
    {
      id: "identity",
      sections: [
        {
          type: "list",
          header: "COGNITIVE PROFILE",
          items: [
            "Systems-Oriented Strategic Thinker",
            "High Adaptability Learning Pattern",
            "Iterative Problem-Solving Behavior",
            "Strong Curiosity-Driven Exploration Tendencies",
          ],
        },
        {
          type: "archetype",
          header: "BUILDER ARCHETYPE",
          title: "Adaptive Systems Builder",
          quote:
            "Prefers rapid experimentation and refinement cycles, optimizing through iteration rather than static planning. Demonstrates strong attraction toward leverage-driven technology and intelligent system architecture.",
        },
      ],
    },
    {
      id: "focus",
      sections: [
        {
          type: "list",
          header: "CURRENT OBSESSIONS",
          items: [
            "AI-assisted development workflows",
            "Intelligent interface systems",
            "Scalable digital leverage",
            "Product-oriented engineering",
            "Human + AI interaction design",
          ],
        },
        {
          type: "text",
          header: "MISSION STATUS",
          content:
            "Currently transitioning toward AI-native engineering, interactive system architecture and high-leverage digital product development.",
        },
      ],
    },
    {
      id: "analysis",
      sections: [
        {
          type: "list",
          header: "RISK FACTORS",
          items: [
            "Perfectionist refinement tendencies detected",
            "High probability of over-optimizing visual systems",
            "Attention fragmentation during exploration phases",
            "Increasing obsession with interface precision",
          ],
        },
        {
          type: "list",
          header: "BEHAVIORAL SIGNALS",
          items: [
            "Learns aggressively through experimentation",
            "Strong attraction toward emerging technologies",
            "Responds well to high-autonomy environments",
            "Consistent drive toward scalable skill acquisition",
          ],
        },
      ],
    },
    {
      id: "conclusion",
      sections: [
        {
          type: "text",
          header: "SYSTEM CONCLUSION",
          content:
            "Subject demonstrates unusually strong alignment with future-facing digital systems and AI-integrated product development pathways.",
        },
      ],
    },
  ],
};

type AnalysisReportProps = {
  onBack: () => void;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const clusterVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const Divider = () => (
  <motion.div
    variants={childVariants}
    className="h-px w-full bg-gradient-to-r from-white/[0.08] to-transparent"
  />
);

const ListSection = ({
  header,
  items,
}: {
  header: string;
  items: string[];
}) => (
  <motion.div variants={childVariants} className="flex flex-col gap-3">
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
      {header}
    </p>
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-sky-200/60" />
          <span className="text-[15px] leading-6 text-zinc-300">{item}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const ArchetypeSection = ({
  header,
  title,
  quote,
}: {
  header: string;
  title: string;
  quote: string;
}) => (
  <motion.div variants={childVariants} className="flex flex-col gap-3">
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
      {header}
    </p>
    <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-4">
      <p className="text-[15px] font-semibold text-zinc-200">{title}</p>
      <p className="mt-2 font-mono text-[13px] leading-6 text-zinc-400 italic">
        {quote}
      </p>
    </div>
  </motion.div>
);

const TextSection = ({
  header,
  content,
}: {
  header: string;
  content: string;
}) => (
  <motion.div variants={childVariants} className="flex flex-col gap-3">
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
      {header}
    </p>
    <p className="text-[15px] leading-7 text-zinc-300">{content}</p>
  </motion.div>
);

export function AnalysisReport({ onBack }: AnalysisReportProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex max-h-[85vh] flex-col gap-6 overflow-y-auto pr-2"
    >
      {/* Header */}
      <motion.div variants={childVariants} className="flex flex-col gap-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
          {analysisData.header.title}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-semibold text-zinc-200">
            {analysisData.header.subject}
          </span>
          <span className="size-1 rounded-full bg-sky-200/60" />
          <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-500">
            {analysisData.header.status}
          </span>
        </div>
      </motion.div>

      <Divider />

      {/* Clusters */}
      {analysisData.clusters.map((cluster) => (
        <motion.div
          key={cluster.id}
          variants={clusterVariants}
          className="grid gap-6 md:grid-cols-2"
        >
          {cluster.sections.map((section, index) => {
            switch (section.type) {
              case "list":
                return (
                  <ListSection
                    key={index}
                    header={section.header}
                    items={section.items}
                  />
                );
              case "archetype":
                return (
                  <ArchetypeSection
                    key={index}
                    header={section.header}
                    title={section.title}
                    quote={section.quote}
                  />
                );
              case "text":
                return (
                  <TextSection
                    key={index}
                    header={section.header}
                    content={section.content}
                  />
                );
            }
          })}
        </motion.div>
      ))}

      <Divider />

      {/* Footer */}
      <motion.div variants={childVariants} className="flex justify-center pt-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-5 py-2.5 text-sm font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to Chat
        </button>
      </motion.div>
    </motion.div>
  );
}
