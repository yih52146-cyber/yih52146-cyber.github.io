"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import {
  capabilityFilters,
  projects,
  type CapabilityKey,
} from "@/data/portfolio";

export function WorkArchiveClient() {
  const [active, setActive] = useState<CapabilityKey>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.capabilities.includes(active));

  return (
    <div>
      {/* 通用岗位能力视角筛选器 */}
      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {capabilityFilters.map((filter) => {
          const isActive = active === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActive(filter.key)}
              title={filter.desc}
              className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-all ${
                isActive
                  ? "border-[#e35342] bg-[#e35342] font-semibold text-[#fffbf5] shadow-md"
                  : "border-[#f5ece3]/20 bg-[#1e1e1e] text-[#d6cec4] hover:border-[#e35342]/60 hover:text-[#f5ece3]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* 项目卷宗卡片列表 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, i) => (
          <motion.article
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#e3dcd2] bg-[#f5ece3] text-[#171717]"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div>
              {/* 顶部色带标签 */}
              <div className="flex items-center justify-between border-b border-dashed border-[#d5c8b8] bg-[#ebe0d3] px-5 py-3 font-mono-tech text-[10.5px]">
                <span className="font-bold text-[#e35342]">{project.idCode} · {project.shortName}</span>
                <span className="text-[#66615b]">{project.period}</span>
              </div>

              <div className="p-6">
                <span className="font-mono-tech inline-block rounded-full border border-[#e35342]/30 bg-[#fffbf5] px-2.5 py-0.5 text-[10px] text-[#e35342]">
                  {project.natureBadge}
                </span>

                <h2 className="mt-3 text-[21px] font-bold leading-snug text-[#171717]">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-[13.5px] font-medium text-[#e35342]">
                  {project.oneLiner}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#45423e]">
                  {project.summary}
                </p>

                {/* 核心 2×2 指标预览 */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {project.metrics.slice(0, 4).map((m) => (
                    <div
                      key={m.label}
                      className="rounded-[11px] border border-[#e6dfd5] bg-[#fffbf5] px-3 py-2.5"
                    >
                      <div className="font-mono-tech text-[10px] text-[#75706a]">
                        {m.label}
                      </div>
                      <div className="font-mono-tech mt-0.5 text-[14px] font-bold text-[#171717]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-dashed border-[#d5c8b8] bg-[#f9f8f6] px-6 py-4">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-4 py-2 text-[12.5px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
              >
                打开完整卷宗
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech ml-auto inline-flex items-center gap-1 text-[11px] text-[#e35342] hover:underline"
                >
                  在线体验
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
