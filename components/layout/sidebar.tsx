"use client";

import Link from "next/link";
import { BrainCircuit, CodeXml, Download, ExternalLink, Mail, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { profile, socials } from "@/data/portfolio";
import { StatusIndicator } from "@/components/ui/status-indicator";

const socialIcons = {
  GitHub: CodeXml,
  LinkedIn: ExternalLink,
  Email: Mail,
};

type SidebarProps = {
  onRunAnalysis: () => void;
};

export function Sidebar({ onRunAnalysis }: SidebarProps) {
  return (
    <aside className="relative z-10 flex min-h-[44svh] flex-col overflow-y-auto lg:overflow-hidden border-b border-white/[0.07] bg-[#07080b]/95 px-5 py-6 sm:px-8 sm:py-8 lg:min-h-svh lg:w-[34%] lg:max-w-[470px] lg:border-b-0 lg:border-r lg:border-white/[0.08] lg:px-11 lg:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(74,222,128,0.12),transparent_24%),radial-gradient(circle_at_88%_74%,rgba(125,211,252,0.075),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 flex h-full flex-col"
      >
        <div className="flex items-center justify-between gap-5">
          <Link href="/" className="group flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.065] text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_34px_rgba(0,0,0,0.28)] transition duration-200 group-hover:-translate-y-0.5 group-hover:border-white/18 group-hover:bg-white/[0.1]">
              {profile.mark}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold tracking-normal text-white">
                {profile.name}
              </span>
              <span className="mt-0.5 block truncate text-xs text-zinc-500">
                {profile.title}
              </span>
            </span>
          </Link>
          <StatusIndicator label="Available" className="hidden sm:inline-flex" />
        </div>

        <div className="mt-10 max-w-[390px] sm:mt-16 lg:mt-auto lg:pb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <Sparkles className="size-3.5 text-sky-200" />
            Interactive portfolio
          </div>
          <h1 className="text-3xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            Portfolio, shaped like a conversation.
          </h1>
          <p className="mt-4 max-w-[340px] text-[14px] leading-6 text-zinc-400 sm:text-[15px] sm:leading-7">
            {profile.intro}
          </p>
        </div>

        <div className="relative mt-8 grid gap-4 lg:mt-auto">
          <StatusIndicator label={profile.status} className="sm:hidden" />

          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <MapPin className="size-4 text-zinc-600" />
            {profile.location}
          </div>

          <nav aria-label="Social links" className="flex flex-wrap gap-2.5">
            {socials.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons];

              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.035] px-3.5 text-sm font-medium text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
                >
                  <Icon className="size-4" />
                  {social.label}
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              download
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.035] px-3.5 text-sm font-medium text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.07] hover:text-white"
            >
              <Download className="size-4" />
              Resume
            </a>
          </nav>

          <button
            onClick={onRunAnalysis}
            className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-sky-200/[0.12] bg-sky-200/[0.04] px-3.5 text-sm font-medium text-sky-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-sky-200/[0.2] hover:bg-sky-200/[0.08] hover:text-sky-200"
          >
            <BrainCircuit className="size-4" />
            Run Personality Scan
          </button>
        </div>
      </motion.div>
    </aside>
  );
}
