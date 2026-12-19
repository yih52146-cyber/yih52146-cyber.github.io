"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { sideQuests } from "@/data/portfolio";
import { ChalkFlowerSvg } from "./ArtworkSvgs";

export function ExtensionsGallery() {
  const polaroidWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: polaroidWrapRef,
    offset: ["start end", "center center"],
  });

  // 滚动时从切割垫下方滑入朱红虚线框
  const polaroidY = useTransform(scrollYProgress, [0, 1], [-52, 0]);
  const polaroidRotate = useTransform(scrollYProgress, [0, 1], [-4, 1.8]);

  return (
    <section id="extensions" className="relative mx-auto max-w-[1000px] pt-2 pb-16 sm:pb-24">
      {/* 1. 滑入虚线框的「About me」真人照片拍立得（默认黑白胶片感，悬停恢复原色） */}
      <div
        ref={polaroidWrapRef}
        className="relative z-20 flex flex-col items-center pb-16 pt-2 sm:pb-20"
      >
        <Link
          href="/about"
          className="group relative flex h-[226px] w-[186px] items-center justify-center rounded-[18px] border-2 border-dashed border-[#e35342]/75 p-2"
          aria-label="点击进入 About 页面"
        >
          <span className="font-mono-tech absolute -bottom-7 whitespace-nowrap text-[11px] tracking-widest text-[#e35342] opacity-90 transition-opacity group-hover:opacity-100">
            ABOUT ME · 个人档案 →
          </span>

          <motion.div
            style={{ y: polaroidY, rotate: polaroidRotate }}
            whileHover={{ scale: 1.04, rotate: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className="w-full rounded-[12px] bg-[#fffbf5] p-2.5 pb-4 text-[#171717] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)]"
          >
            <div className="aspect-[4/4.2] w-full overflow-hidden rounded-[8px] border border-[#171717]/10 bg-[#ebe5dc]">
              <img
                src="/assets/portrait-jiahui.jpg"
                alt="邵佳慧"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="font-hand text-[20px] leading-none text-[#e35342]">
                Jiahui :)
              </span>
              <span className="font-mono-tech text-[9px] text-[#75706a]">
                AI PM
              </span>
            </div>
          </motion.div>
        </Link>
      </div>

      {/* 2. 螺旋线圈笔记本（个人延伸） */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 top-10 hidden rotate-12 opacity-75 lg:block"
        >
          <ChalkFlowerSvg className="h-20 w-20" />
        </div>

        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] text-[#f5ece3]/55">
            <span>|</span>
            <span>|</span>
            <span className="inline-block h-3 w-4 rounded-[2px] border border-[#e35342] bg-[#e35342]/20" />
            <span>|</span>
            <span>|</span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#e35342] uppercase">
            03 / SIDE QUESTS &amp; EXTENSIONS
          </span>
          <h2 className="font-display mt-2 text-[30px] font-bold tracking-tight text-[#f5ece3] sm:text-[38px]">
            螺旋笔记本里的延伸实践
          </h2>
          <p className="mt-2 max-w-xl text-[14px] text-[#b8b0a6]">
            多模态止损复盘、真实私域商业闭环、生活场景轻量原型与校园组织底色。
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-[22px] border border-[#d9cdc0] bg-[#f5ece3] text-[#171717]"
          style={{ boxShadow: "var(--shadow-book-stack)" }}
        >
          <div
            aria-hidden="true"
            className="flex items-center justify-around border-b border-dashed border-[#c7baab] bg-[#ebe0d3] px-4 py-3"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="block h-5 w-2 rounded-full border-2 border-[#3a3633] bg-gradient-to-b from-[#9c958d] to-[#3a3633]" />
                <span className="block h-2.5 w-2.5 rounded-full bg-[#171717]/75" />
              </div>
            ))}
          </div>

          <div className="jz-paper-grid-soft grid grid-cols-1 divide-y divide-dashed divide-[#d5c8b8] md:grid-cols-2 md:divide-x md:divide-y-0">
            {sideQuests.map((item, idx) => (
              <article
                key={item.id}
                className={`flex flex-col justify-between p-6 sm:p-7 ${
                  idx >= 2 ? "md:border-t md:border-dashed md:border-[#d5c8b8]" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-wider uppercase"
                      style={{ color: item.accent }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.accent }}
                      />
                      {item.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#75706a]">
                      {item.roleTag} · {item.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[19px] font-bold leading-snug text-[#171717]">
                    {item.title}
                  </h3>

                  {item.mediaPath && (
                    <div className="mt-4 overflow-hidden rounded-[12px] border border-[#171717]/12 bg-[#141414]">
                      <img
                        src={item.mediaPath}
                        alt={item.title}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-3 text-[13.5px] font-medium leading-[1.6] text-[#171717]">
                    {item.oneLiner}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.65] text-[#555555]">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#dfd4c7] pt-3">
                  <span className="font-mono-tech text-[10.5px] text-[#75706a]">
                    {item.metricsLine}
                  </span>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#e35342] hover:underline"
                    >
                      {item.hrefLabel ?? "查看详情"}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
