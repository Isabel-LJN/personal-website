"use client";

import { cn } from "@/lib/utils";

interface KnowledgeDocAsideProps {
  sections: { id: string; heading: string }[];
  onThisPageLabel: string;
  className?: string;
}

export function KnowledgeDocAside({
  sections,
  onThisPageLabel,
  className,
}: KnowledgeDocAsideProps) {
  if (sections.length === 0) return null;

  return (
    <aside className={cn("knowledge-doc-aside", className)} aria-label={onThisPageLabel}>
      <p className="knowledge-doc-aside-title">{onThisPageLabel}</p>
      <nav className="knowledge-doc-aside-nav">
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="knowledge-doc-aside-link">
                {section.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
