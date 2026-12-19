"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "开篇" },
  { id: "values", label: "信条" },
  { id: "work", label: "核心项目" },
  { id: "demos", label: "Demo 墙" },
  { id: "extensions", label: "延伸实践" },
  { id: "connect", label: "联系" },
];

export function SectionProgressRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="章节进度"
      className="fixed left-[62px] top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3.5 xl:flex"
    >
      <div className="relative flex flex-col gap-3.5 py-2">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[5px] top-2 w-px bg-[#f5ece3]/15"
        />
        {sections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="group relative flex items-center gap-2.5"
            >
              <span
                className={`relative z-10 block h-[11px] w-[11px] rounded-full border transition-all ${
                  isActive
                    ? "scale-110 border-[#e35342] bg-[#e35342] shadow-[0_0_12px_rgba(227,83,66,0.7)]"
                    : "border-[#f5ece3]/35 bg-[#171717] group-hover:border-[#e35342]"
                }`}
              />
              <span
                className={`font-mono-tech text-[10px] tracking-wider transition-all ${
                  isActive
                    ? "translate-x-0 text-[#f5ece3]/90 opacity-100"
                    : "-translate-x-1 text-[#f5ece3]/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {sec.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
