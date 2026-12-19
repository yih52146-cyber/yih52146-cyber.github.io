"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { siteProfile } from "@/data/portfolio";
import {
  ChalkCoffeeSvg,
  ChalkSproutSvg,
  HeroWorkbenchSketchSvg,
  SignatureSvg,
} from "./ArtworkSvgs";

export function HeroBook() {
  const [wordIdx, setWordIdx] = useState(0);
  const current = siteProfile.heroCycleWords[wordIdx];

  const handleCycleWord = () => {
    setWordIdx((prev) => (prev + 1) % siteProfile.heroCycleWords.length);
  };

  return (
    <section id="hero" className="relative mx-auto max-w-[1000px] pt-3 pb-0">
      {/* 外侧暗桌白色粉笔涂鸦贴纸（仅桌面宽屏显示） */}
      <div
        aria-hidden="true"
        className="jz-float-slow pointer-events-none absolute -left-16 top-28 hidden -rotate-6 opacity-85 lg:block"
      >
        <ChalkCoffeeSvg className="h-[72px] w-[72px]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 top-16 hidden rotate-12 opacity-80 lg:block"
      >
        <ChalkSproutSvg className="h-[70px] w-[70px]" />
      </div>

      {/* 精装红皮硬壳外框 */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-t-[36px] bg-[#e35342] p-[8px] pb-0 shadow-[0_26px_60px_-14px_rgba(0,0,0,0.8)] sm:rounded-t-[54px] sm:p-[11px] sm:pb-0"
      >
        {/* 红色丝带书签 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 bottom-8 hidden h-5 w-10 -rotate-12 bg-[#d64535] shadow-md sm:block"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 24% 50%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 bottom-12 hidden h-5 w-10 rotate-12 bg-[#c93e2f] shadow-md sm:block"
          style={{ clipPath: "polygon(0 0, 100% 0, 76% 50%, 100% 100%, 0 100%)" }}
        />

        {/* 内页：温暖米白方格纸 */}
        <div className="jz-paper-grid relative overflow-hidden rounded-t-[28px] border border-b-0 border-[#fffbf5]/80 px-6 pt-8 pb-10 text-[#171717] sm:rounded-t-[44px] sm:px-11 sm:pt-12 sm:pb-12">
          <div className="mb-6 flex items-center justify-between border-b border-dashed border-[#e35342]/30 pb-3 sm:mb-8">
            <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#e35342] uppercase">
              {siteProfile.handle}
            </span>
            <span className="font-mono-tech text-[11px] text-[#75706a]">
              NO. 2026 / GENERAL AI PM
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* 左侧核心排版（清爽克制：无冗余按钮与提示气泡） */}
            <div className="lg:col-span-6">
              <div className="mb-2">
                <SignatureSvg className="h-11 w-auto sm:h-12" />
              </div>

              <div className="font-editorial text-[19px] font-light tracking-tight text-[#e35342] sm:text-[22px]">
                {siteProfile.name} · {siteProfile.role}
              </div>

              <h1 className="font-display mt-4 text-[30px] font-bold leading-[1.28] tracking-tight text-[#e35342] sm:text-[40px] lg:text-[42px]">
                {siteProfile.taglinePrefix}
                <br />
                <button
                  type="button"
                  onClick={handleCycleWord}
                  title="点击切换关键词"
                  className="mt-1 inline-flex cursor-pointer items-baseline border-b-[2.5px] border-dashed border-[#e35342] pb-0.5 text-[#171717] transition-colors hover:text-[#e35342]"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current.word}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="font-hand text-[40px] leading-none sm:text-[48px]"
                    >
                      {current.word}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </h1>

              {/* 随切换词动态更新的克制副注 */}
              <div className="mt-3 min-h-[24px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.note}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-[14px] text-[#3f3d3a]"
                  >
                    ↳ {current.note}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* 坐标与实习状态戳 */}
              <div className="font-mono-tech mt-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-[#e35342]/25 bg-[#fffbf5]/90 px-3.5 py-1.5 text-[11px] text-[#e35342]">
                <span className="h-2 w-2 rounded-full bg-[#e35342]" />
                <span>{siteProfile.locationMeta}</span>
              </div>

              <div className="mt-6">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-[13px] font-medium text-[#f5ece3] transition-transform hover:-translate-y-0.5 hover:bg-[#e35342]"
                >
                  翻阅核心项目
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* 右侧原创朱红线稿插画 */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <HeroWorkbenchSketchSvg className="w-full max-w-[430px]" />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-[#75706a]">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase">
              SCROLL TO OPEN NOTEBOOK
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3 w-3 text-[#e35342]" />
            </motion.span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
