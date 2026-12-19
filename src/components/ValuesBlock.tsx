"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { coreTenets, directoryOverview } from "@/data/portfolio";

export function ValuesBlock() {
  return (
    <section id="values" className="relative mx-auto max-w-[1000px] pb-20 sm:pb-24">
      {/* 手账下半折页：与 Hero 衔接成翻开的精装笔记本 */}
      <div className="rounded-b-[36px] bg-[#e35342] p-[8px] pt-0 shadow-[0_28px_55px_-16px_rgba(0,0,0,0.85)] sm:rounded-b-[54px] sm:p-[11px] sm:pt-0">
        <div className="jz-paper-grid relative overflow-hidden rounded-b-[28px] border border-t-0 border-[#fffbf5]/80 px-6 pt-8 pb-10 text-[#171717] sm:rounded-b-[44px] sm:px-11 sm:pt-10 sm:pb-12">
          {/* 模拟书本中缝折痕阴影 */}
          <div
            aria-hidden="true"
            className="jz-book-crease pointer-events-none absolute inset-x-0 top-0 h-10"
          />

          {/* 上半部分：3 条 AI 产品信条 */}
          <div className="relative z-10">
            <div className="font-mono-tech mb-2 text-[11px] tracking-[0.16em] text-[#e35342] uppercase">
              3 things I strongly believe in
            </div>
            <h2 className="font-display text-[26px] font-bold tracking-tight text-[#171717] sm:text-[32px]">
              我在做 AI 产品时最在意的 3 件事
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {coreTenets.map((tenet, idx) => (
                <motion.article
                  key={tenet.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  className="rounded-[16px] border border-[#171717]/10 bg-[#fffbf5]/95 p-5 transition-transform hover:-translate-y-1"
                  style={{ boxShadow: "0 4px 12px -4px rgba(23,23,23,0.1)" }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold text-[#fffbf5]"
                      style={{ backgroundColor: tenet.accent }}
                    >
                      {tenet.index}
                    </span>
                    <span className="font-editorial text-[12px] italic text-[#75706a]">
                      {tenet.english}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#171717]">
                    {tenet.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[#3f3d3a]">
                    {tenet.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* 虚线分割 */}
          <div className="my-8 border-t border-dashed border-[#e35342]/30" />

          {/* 下半部分：博主推荐的 3 栏全站能力地图 */}
          <div className="relative z-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[16px] font-bold text-[#171717]">
                <span className="text-[#e35342]">—</span> 全站导航地图（30 秒快速定位）
              </h3>
              <span className="font-mono-tech text-[11px] text-[#75706a]">
                通用 AI PM 视角 · 点击直达
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {directoryOverview.map((card) => (
                <a
                  key={card.index}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-[16px] border border-[#e3dcd2] bg-[#f9f8f6] p-5 transition-all hover:-translate-y-1 hover:border-[#e35342]/55 hover:bg-[#fffbf5]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono-tech text-[11px] font-semibold"
                        style={{ color: card.accent }}
                      >
                        {card.index} / {card.dimension}
                      </span>
                      <ArrowDownRight className="h-4 w-4 text-[#75706a] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#e35342]" />
                    </div>
                    <h4 className="mt-2 text-[19px] font-bold text-[#171717]">
                      {card.title}
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#3f3d3a]">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: card.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="font-mono-tech mt-4 border-t border-dashed border-[#d9cdc0] pt-2.5 text-[10px] tracking-wider text-[#75706a]">
                    {card.previewTag}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
