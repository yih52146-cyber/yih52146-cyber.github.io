"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutData, sideQuests } from "@/data/portfolio";

export function AboutCompactSection() {
  return (
    <section id="about" className="relative mx-auto max-w-[1000px] pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="text-[12px] font-semibold tracking-wider text-[#e35342]">
          关于我
        </span>
        <h2 className="font-display mt-1.5 text-[30px] font-bold tracking-tight text-[#f5ece3] sm:text-[38px]">
          背景、工作方式与延伸实践
        </h2>
        <p className="mt-2 max-w-xl text-[14px] text-[#b8b0a6]">
          把个人基本信息、常用工具与协作边界，以及其他真实做过的实践精简整理在这一页。
        </p>
      </div>

      {/* 温暖米白档案卡（彻底取消螺旋笔记本） */}
      <div
        className="jz-paper-grid-soft overflow-hidden rounded-[24px] border border-[#e3dcd2] bg-[#f9f8f6] p-6 text-[#171717] sm:p-9"
        style={{ boxShadow: "var(--shadow-book-stack)" }}
      >
        {/* 1. 基本信息 + 核心技能与工具栈 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="rounded-[18px] border border-[#e6dfd5] bg-[#fffbf5] p-5 md:col-span-5">
            <h3 className="mb-3.5 border-b border-dashed border-[#e35342]/35 pb-2 text-[17px] font-bold text-[#171717]">
              基本情况
            </h3>
            <dl className="space-y-3 text-[13.5px]">
              {aboutData.quickProfile.map((row) => (
                <div key={row.label} className="flex items-baseline gap-3">
                  <dt className="w-11 shrink-0 rounded bg-[#e35342]/12 px-1.5 py-0.5 text-center text-[11px] font-semibold text-[#e35342]">
                    {row.label}
                  </dt>
                  <dd className="font-medium leading-relaxed text-[#2d2a27]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-[18px] border border-[#e6dfd5] bg-[#fffbf5] p-5 md:col-span-7">
            <div>
              <h3 className="mb-4 border-b border-dashed border-[#e35342]/35 pb-2 text-[17px] font-bold text-[#171717]">
                {aboutData.toolkitCard.title}
              </h3>

              <div className="space-y-3.5">
                {aboutData.toolkitCard.groups.map((group) => (
                  <div key={group.category}>
                    <div className="mb-1.5 flex items-center gap-2 text-[12px] font-bold text-[#171717]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: group.accent }}
                      />
                      <span>{group.category}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pl-4">
                      {group.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#e3d8ca] bg-[#f9f6f1] px-2.5 py-1 text-[11.5px] font-medium text-[#2d2a27]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[12px] border border-dashed border-[#e35342]/35 bg-[#fff6f4] px-3.5 py-2.5 text-[12px] leading-[1.6] text-[#4f4b46]">
              {aboutData.toolkitCard.workflowNote}
            </div>
          </div>
        </div>

        {/* 2. 我推进 AI 项目的 4 个步骤 */}
        <div className="mt-8 border-t border-dashed border-[#d9cdc0] pt-7">
          <h3 className="mb-4 text-[17px] font-bold text-[#171717]">
            {aboutData.methodologyCard.title}
          </h3>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutData.methodologyCard.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-[14px] border border-[#e6dfd5] bg-[#fffbf5] p-4"
              >
                <div className="font-mono-tech inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-[10.5px] font-semibold text-[#f5ece3]">
                  {step.num}
                </div>
                <div className="mt-2.5 text-[14px] font-bold text-[#171717]">
                  {step.head}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#555555]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. 其他真实实践（精简 3 栏） */}
        <div className="mt-8 border-t border-dashed border-[#d9cdc0] pt-7">
          <h3 className="mb-4 text-[17px] font-bold text-[#171717]">
            其他真实实践
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {sideQuests.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[16px] border border-[#e6dfd5] bg-[#fffbf5] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="inline-flex items-center gap-1.5 font-semibold"
                      style={{ color: item.accent }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.accent }}
                      />
                      {item.category}
                    </span>
                    <span className="text-[#75706a]">{item.year}</span>
                  </div>

                  <h4 className="mt-2 text-[15.5px] font-bold leading-snug text-[#171717]">
                    {item.title}
                  </h4>

                  {item.mediaPath && (
                    <div className="mt-3 overflow-hidden rounded-[10px] border border-[#171717]/10 bg-[#141414]">
                      <img
                        src={item.mediaPath}
                        alt={item.title}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#3f3d3a]">
                    {item.oneLiner}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-[1.6] text-[#66615b]">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#dfd4c7] pt-2.5">
                  <span className="text-[11px] font-medium text-[#555555]">
                    {item.metricsLine}
                  </span>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#e35342] hover:underline"
                    >
                      {item.hrefLabel ?? "详情"}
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
