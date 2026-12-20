"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { siteProfile } from "@/data/portfolio";
import { ChalkCoffeeSvg, ChalkSproutSvg, SignatureSvg } from "./ArtworkSvgs";
import { LessonDemoModal } from "./LessonDemoModal";

export function HeroBook() {
  const [wordIdx, setWordIdx] = useState(0);
  const [modalDemo, setModalDemo] = useState<{
    url: string;
    title: string;
    externalUrl?: string;
  } | null>(null);

  const current = siteProfile.heroCycleWords[wordIdx];

  const handleCycleWord = () => {
    setWordIdx((prev) => (prev + 1) % siteProfile.heroCycleWords.length);
  };

  return (
    <section id="hero" className="relative mx-auto max-w-[1000px] pt-2 pb-12 sm:pb-16">
      {/* 外侧暗桌白色粉笔小贴纸（仅桌面宽屏显示） */}
      <div
        aria-hidden="true"
        className="jz-float-slow pointer-events-none absolute -left-14 top-28 hidden -rotate-6 opacity-80 lg:block"
      >
        <ChalkCoffeeSvg className="h-[64px] w-[64px]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-14 hidden rotate-12 opacity-75 lg:block"
      >
        <ChalkSproutSvg className="h-[62px] w-[62px]" />
      </div>

      {/* 完整封闭的红皮硬壳手账首页 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[32px] bg-[#e35342] p-[8px] shadow-[0_26px_60px_-14px_rgba(0,0,0,0.8)] sm:rounded-[48px] sm:p-[11px]"
      >
        {/* 红色丝带书签 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 bottom-12 hidden h-5 w-10 -rotate-12 bg-[#d64535] shadow-md sm:block"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 24% 50%)" }}
        />

        {/* 内页：温暖米白方格纸 */}
        <div className="jz-paper-grid relative overflow-hidden rounded-[24px] border border-[#fffbf5]/80 px-6 pt-7 pb-8 text-[#171717] sm:rounded-[38px] sm:px-10 sm:pt-9 sm:pb-10">
          {/* 顶部极简中文标头 */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#e35342]/30 pb-3">
            <span className="text-[12px] font-semibold tracking-wide text-[#e35342]">
              {siteProfile.handle}
            </span>
            <span className="text-[12px] font-medium text-[#75706a]">
              {siteProfile.role}
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* 左侧：身份定位 + 醒目核心 CTA */}
            <div className="lg:col-span-6">
              <div className="mb-1.5">
                <SignatureSvg className="h-10 w-auto sm:h-11" />
              </div>

              <div className="text-[18px] font-semibold text-[#e35342] sm:text-[20px]">
                {siteProfile.name} · {siteProfile.role}
              </div>

              <h1 className="font-display mt-3.5 text-[30px] font-bold leading-[1.26] tracking-tight text-[#171717] sm:text-[38px]">
                {siteProfile.taglinePrefix}
                <br />
                <button
                  type="button"
                  onClick={handleCycleWord}
                  title="点击切换关键词"
                  className="mt-1 inline-flex cursor-pointer items-baseline border-b-[2.5px] border-dashed border-[#e35342] pb-0.5 text-[#e35342] transition-opacity hover:opacity-85"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current.word}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="font-hand text-[38px] leading-none sm:text-[46px]"
                    >
                      {current.word}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </h1>

              <div className="mt-2.5 min-h-[22px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.note}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="text-[13.5px] text-[#4f4b46]"
                  >
                    {current.note}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-3 text-[13.5px] leading-[1.65] text-[#555555]">
                {siteProfile.introBio}
              </p>

              {/* 简洁实习状态（已移除 GMT+8:00） */}
              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e35342]/30 bg-[#fffbf5] px-3.5 py-1.5 text-[12px] font-medium text-[#3f3d3a]">
                <span className="h-2 w-2 rounded-full bg-[#e35342]" />
                <span>{siteProfile.locationMeta}</span>
              </div>

              {/* 醒目主次行动按钮 */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e35342] px-7 py-3.5 text-[15px] font-bold text-[#fffbf5] shadow-[0_12px_26px_-8px_rgba(227,83,66,0.68)] transition-all hover:-translate-y-0.5 hover:bg-[#c93e2f]"
                >
                  查看核心项目
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#demos"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 bg-[#fffbf5] px-5 py-3.5 text-[14px] font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#f5ece3]"
                >
                  体验在线 Demo
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* 右侧：真人彩色形象照 + 4 个项目直达入口 */}
            <div className="space-y-4 lg:col-span-6">
              {/* 个人形象卡片（保持真实自然全彩照片） */}
              <div className="flex items-center gap-4 rounded-[20px] border border-[#e3d8ca] bg-[#fffbf5] p-3.5 shadow-[0_10px_24px_-12px_rgba(23,23,23,0.18)]">
                <div className="h-[104px] w-[92px] shrink-0 overflow-hidden rounded-[14px] border border-[#171717]/10 bg-[#ebe5dc] sm:h-[112px] sm:w-[98px]">
                  <img
                    src="/assets/portrait-jiahui.jpg"
                    alt="邵佳慧"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[18px] font-bold text-[#171717]">邵佳慧</span>
                    <span className="rounded-full bg-[#e35342]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[#e35342]">
                      大三在读
                    </span>
                  </div>
                  <div className="mt-1 text-[12.5px] text-[#555555]">
                    山东农业大学 · 农学本科
                  </div>
                  <div className="mt-1 text-[12px] text-[#75706a]">
                    CET-6 · 辩论队三辩 · 200+ 份真实交付
                  </div>
                  <a
                    href="#about"
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#e35342] hover:underline"
                  >
                    了解背景与协作方式 ↓
                  </a>
                </div>
              </div>

              {/* 4 个项目直达入口 */}
              <div className="rounded-[20px] border border-[#e3d8ca] bg-[#fffbf5] p-3.5 shadow-[0_10px_24px_-12px_rgba(23,23,23,0.15)]">
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="text-[12px] font-bold text-[#171717]">核心项目直达入口</span>
                  <span className="text-[11px] text-[#75706a]">点击进入详情或试玩</span>
                </div>

                <div className="space-y-2">
                  {siteProfile.heroQuickEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="group flex items-center justify-between gap-2.5 rounded-[12px] border border-[#ece3d7] bg-[#f9f6f1] px-3 py-2.5 transition-all hover:border-[#e35342]/55 hover:bg-[#ffffff]"
                    >
                      <Link href={entry.href} className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: entry.accent }}
                          />
                          <span className="truncate text-[13px] font-bold text-[#171717] group-hover:text-[#e35342]">
                            {entry.title}
                          </span>
                          <span className="rounded bg-[#171717]/6 px-1.5 py-0.5 text-[10px] font-medium text-[#66615b]">
                            {entry.tag}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate pl-3.5 text-[11.5px] text-[#66615b]">
                          {entry.desc}
                        </div>
                      </Link>

                      {entry.modalUrl ? (
                        <button
                          type="button"
                          onClick={() =>
                            setModalDemo({
                              url: entry.modalUrl!,
                              title: entry.modalTitle ?? entry.title,
                              externalUrl: entry.externalUrl ?? entry.modalUrl,
                            })
                          }
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#171717] px-2.5 py-1 text-[11px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
                        >
                          <Play className="h-2.5 w-2.5 fill-current" />
                          {entry.actionLabel ?? "试玩"}
                        </button>
                      ) : entry.externalUrl ? (
                        <a
                          href={entry.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#171717] px-2.5 py-1 text-[11px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
                        >
                          {entry.actionLabel ?? "试玩"}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link
                          href={entry.href}
                          className="inline-flex shrink-0 items-center rounded-full border border-[#d9cdc0] px-2.5 py-1 text-[11px] font-medium text-[#555555] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
                        >
                          详情 →
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <LessonDemoModal
        open={Boolean(modalDemo)}
        onClose={() => setModalDemo(null)}
        url={modalDemo?.url ?? "/demos/p6-agent-eval-demo.html"}
        title={modalDemo?.title}
        externalUrl={modalDemo?.externalUrl}
      />
    </section>
  );
}
