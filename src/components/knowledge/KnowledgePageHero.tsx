"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ParticleTypographyTitleLazy } from "@/components/ui/ParticleTypographyTitleLazy";
import { cn } from "@/lib/utils";

interface KnowledgePageHeroProps {
  label: string;
  title: string;
  description: string;
  className?: string;
}

export function KnowledgePageHero({
  label,
  title,
  description,
  className,
}: KnowledgePageHeroProps) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className={cn("knowledge-hero pt-10 pb-6 sm:pt-12 sm:pb-8", className)}>
      <div className="editorial-container">
        <div
          ref={trackRef}
          className="relative min-h-[260px] overflow-hidden rounded-3xl border border-[var(--color-border)] sm:min-h-[300px]"
        >
          <div className="knowledge-hero-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="knowledge-hero-grid pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />

          <motion.div
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#7b5cff]/20 blur-3xl"
            animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.5, 0.75, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-[#f1e500]/15 blur-3xl"
            animate={reduce ? undefined : { scale: [1, 1.06, 1], opacity: [0.4, 0.65, 0.4] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          <motion.div
            className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
          >
            <p className="page-header-label page-header-label--violet mb-5 w-fit">
              <span
                className="page-header-dot--violet h-1.5 w-1.5 shrink-0 rounded-full"
                aria-hidden
              />
              {label}
            </p>

            <ParticleTypographyTitleLazy
              title={title}
              titleClassName="aw-page-title max-w-2xl text-balance"
            />

            <p className="aw-body mt-5 max-w-xl text-balance">{description}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
