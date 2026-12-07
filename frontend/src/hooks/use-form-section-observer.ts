"use client";

import { useEffect, useState } from "react";

export function useFormSectionObserver(
  sectionIds: string[],
  idPrefix?: string,
) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(idPrefix ? `${idPrefix}${id}` : id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.2, 0.4, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds, idPrefix]);

  function scrollToSection(domId: string) {
    document.getElementById(domId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return { activeId, scrollToSection };
}