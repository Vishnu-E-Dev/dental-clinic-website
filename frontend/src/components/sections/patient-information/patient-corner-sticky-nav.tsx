"use client";

import { useEffect, useRef, useState } from "react";
import { patientCornerNavItems } from "@/data/patient-information";
import { cn } from "@/lib/utils";

/** Header total (~7.25rem lg) + sticky sub-nav (~3rem) */
const SCROLL_OFFSET_PX = 164;

type PatientCornerNavId = (typeof patientCornerNavItems)[number]["id"];

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const top =
    target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET_PX;
  window.scrollTo({ top, behavior: "smooth" });
}

export function PatientCornerStickyNav() {
  const [activeId, setActiveId] = useState<PatientCornerNavId>(
    patientCornerNavItems[0].id,
  );
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headings = patientCornerNavItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const first = visible[0]?.target;
        if (
          first?.id &&
          patientCornerNavItems.some((item) => item.id === first.id)
        ) {
          setActiveId(first.id as PatientCornerNavId);
        }
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0.1, 0.25, 0.45] },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const active = scroller.querySelector<HTMLElement>(
      `[data-nav-id="${activeId}"]`,
    );
    if (!active) return;
    const left =
      active.offsetLeft - scroller.clientWidth / 2 + active.clientWidth / 2;
    scroller.scrollTo({ left, behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="sticky top-[var(--header-total-h)] z-30 border-b border-sky-200/70 bg-white supports-[backdrop-filter]:bg-white">
      <nav aria-label="Patient Corner sections" className="container-page">
        <div
          ref={scrollerRef}
          className="flex gap-1.5 overflow-x-auto py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-2 sm:py-3 [&::-webkit-scrollbar]:hidden"
        >
          {patientCornerNavItems.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                data-nav-id={item.id}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  history.replaceState(null, "", item.href);
                  scrollToSection(item.id);
                  setActiveId(item.id);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-[0.78rem] font-semibold tracking-wide whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-300 sm:px-4 sm:text-[0.8rem]",
                  active
                    ? "border-navy bg-navy text-white shadow-[0_10px_22px_rgb(15_39_66/0.18)]"
                    : "border-sky-200/90 bg-white/90 text-slate-600 hover:-translate-y-0.5 hover:border-primary/35 hover:text-primary",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export { scrollToSection as scrollToPatientCornerSection };
