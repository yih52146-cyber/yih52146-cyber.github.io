"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import { cuttingMatDemos } from "@/data/portfolio";
import { LessonDemoModal } from "./LessonDemoModal";

// 致敬 jackiezhang.co.za 切割垫彩蛋：1–18 刻意跳过 10
const matRulerNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18];

const accentColorMap = {
  red: "#e35342",
  cobalt: "#2754a9",
  mustard: "#edbe24",
  charcoal: "#171717",
};

export function CuttingMatDemos() {
  const [modalDemo, setModalDemo] = useState<{
    url: string;
    title?: string;
    externalUrl?: string;
  } | null>(null);

  return (
    <section id="demos" className="relative mx-auto max-w-[1060px] pt-16 pb-6 sm:pt-20">
      <div className="mb-10 flex flex-col items-center text-center">
        <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#e35342] uppercase">
          02 / PLAYABLE DEMOS &amp; WORKBENCH
        </span>
        <h2 className="font-display mt-2 text-[32px] font-bold tracking-tight text-[#f5ece3] sm:text-[42px]">
          自研 AI Demo 切割垫工作台
        </h2>
        <p className="mt-2 max-w-xl text-[14px] text-[#b8b0a6]">
          不堆砌概念图，直接展示真实可点击的在线 Demo、评测看板与交付界面。P1 互动教案支持站内弹窗直接浏览全文。
        </p>
      </div>

      {/* 暗炭黑倾斜切割垫 + 底部露出微倾朱红衬板 */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-8 right-10 h-16 rotate-[0.9deg] rounded-[18px] bg-[#e35342]"
          style={{ boxShadow: "var(--shadow-card)" }}
        />

        <div
          className="jz-cutting-mat-dark relative overflow-hidden rounded-[22px] p-5 sm:p-8 md:-rotate-[0.6deg] md:pl-14"
          style={{ boxShadow: "0 28px 60px -18px rgba(0,0,0,0.85)" }}
        >
          {/* 左侧标尺刻度（1–18 跳过 10） */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-3 top-6 hidden flex-col items-center justify-between font-mono-tech text-[10px] text-[#f5ece3]/55 md:flex"
          >
            {matRulerNumbers.map((num) => (
              <span key={num}>{num}</span>
            ))}
          </div>

          <span aria-hidden="true" className="pointer-events-none absolute right-5 top-4 font-mono-tech text-[12px] text-[#f5ece3]/45">
            +
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-5 font-mono-tech text-[12px] text-[#f5ece3]/45">
            +
          </span>

          {/* 2×2 卡片网格 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
            {cuttingMatDemos.map((demo) => (
              <motion.article
                key={demo.id}
                whileHover={{ rotate: 0, y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className={`group flex flex-col overflow-hidden rounded-[18px] border-[3px] border-[#f5ece3] bg-[#fffbf5] text-[#171717] transition-shadow hover:shadow-[0_22px_45px_-12px_rgba(0,0,0,0.75)] ${demo.tiltClass}`}
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* 顶部 16:10 真实截图或结构化流程卡 */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e5dfd5] bg-[#f2ede6]">
                  {demo.mediaType === "image" && demo.mediaPath ? (
                    <img
                      src={demo.mediaPath}
                      alt={`${demo.name} — ${demo.oneLiner}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="jz-paper-grid flex h-full w-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#e35342]">
                          SYSTEM ARCHITECTURE · P5
                        </span>
                        <span className="rounded bg-[#171717] px-2 py-0.5 font-mono-tech text-[10px] text-[#f5ece3]">
                          PERSONAL OS
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {demo.systemCardLines?.map((line) => (
                          <div
                            key={line.label}
                            className="flex items-start gap-2.5 rounded-[10px] border border-[#171717]/10 bg-[#fffbf5]/95 px-3 py-2 text-[12px]"
                          >
                            <span className="font-mono-tech shrink-0 rounded bg-[#e35342]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[#e35342]">
                              {line.label}
                            </span>
                            <span className="leading-snug text-[#171717]">{line.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 右下角轻量标签 */}
                  <span
                    className="font-mono-tech absolute bottom-2.5 right-2.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-[#fffbf5] shadow-md"
                    style={{ backgroundColor: accentColorMap[demo.accent] }}
                  >
                    {demo.tag}
                  </span>
                </div>

                {/* 下方文字区 */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-wider text-[#75706a]">
                      {demo.code}
                    </div>
                    <h3 className="mt-1 text-[18px] font-bold leading-snug text-[#171717]">
                      {demo.name}
                      <span className="mx-2 font-light text-[#171717]/30">|</span>
                      <span className="font-medium text-[#3f3d3a]">{demo.oneLiner}</span>
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#555555]">
                      {demo.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-dashed border-[#d9cdc0] pt-3.5">
                    {demo.caseHref && (
                      <Link
                        href={demo.caseHref}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#e35342] hover:underline"
                      >
                        查看 Demo 拆解
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}

                    {demo.embeddedDemoUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          setModalDemo({
                            url: demo.embeddedDemoUrl!,
                            title: demo.embeddedDemoTitle ?? `${demo.name} — 实时互动预览`,
                            externalUrl: demo.externalUrl ?? demo.embeddedDemoUrl,
                          })
                        }
                        className="font-mono-tech ml-auto inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#171717] px-3 py-1 text-[11px] text-[#f5ece3] transition-colors hover:bg-[#e35342]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        {demo.externalLabel ?? "直接体验"}
                      </button>
                    ) : (
                      demo.externalUrl && (
                        <a
                          href={demo.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-tech ml-auto inline-flex items-center gap-1 text-[11px] text-[#171717]/75 hover:text-[#e35342]"
                        >
                          {demo.externalLabel ?? "在线体验"}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-[#f5ece3]/15 pt-4">
            <span className="font-mono-tech text-[10px] tracking-widest text-[#f5ece3]/45">
              MAT 01–18 (NO.10 OMITTED)
            </span>
            <span className="font-hand text-[20px] text-[#f5ece3]/85">
              Everything you ship, verify it with care.
            </span>
          </div>
        </div>
      </div>

      {/* 站内嵌入真实互动 Demo 预览弹窗 */}
      <LessonDemoModal
        open={Boolean(modalDemo)}
        onClose={() => setModalDemo(null)}
        url={modalDemo?.url ?? "/demos/p1-lesson-demo.html"}
        title={modalDemo?.title}
        externalUrl={modalDemo?.externalUrl}
      />
    </section>
  );
}
