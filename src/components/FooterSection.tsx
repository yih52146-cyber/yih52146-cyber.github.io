"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Mail, Phone, Play } from "lucide-react";
import { useState } from "react";
import { siteProfile } from "@/data/portfolio";
import { ChalkSmilingCrtSvg, SignatureSvg } from "./ArtworkSvgs";
import { LessonDemoModal } from "./LessonDemoModal";

type QuickTabKey = "demos" | "metrics" | "contact";

const quickTabs: { key: QuickTabKey; num: string; label: string; sub: string }[] = [
  { key: "demos", num: "01", label: "在线体验 3 个真实 Demo", sub: "零 Key 看板 / 12 题工作台 / 互动教案" },
  { key: "metrics", num: "02", label: "4 大项目核心量化成绩单", sub: "评测闭环 / ROI 杠杆 / 真实交付" },
  { key: "contact", num: "03", label: "到岗周期与快速联系方式", sub: "周内到岗 · 实习 6 个月+" },
];

const scoreRows = [
  { code: "P6", name: "跨境售后 Agent 评测", value: "合规 83.3%→100% · 假工单拦截 100%" },
  { code: "P3", name: "SHEIN 冷启动竞赛", value: "综合分 0.284→0.380 · ROI 3.77×" },
  { code: "P1", name: "英语讲义 Agent 工作流", value: "备课 2h→15min (-87.5%) · 200+ 份" },
  { code: "P2", name: "考前速成工作台 & Skill", value: "28min/828页 · 跨 3 门课零改复用" },
];

export function FooterSection() {
  const [activeTab, setActiveTab] = useState<QuickTabKey>("demos");
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const [lessonOpen, setLessonOpen] = useState(false);

  const handleCopy = async (text: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="connect" className="relative mx-auto max-w-[1000px] pt-6 pb-16">
      {/* 保留高审美暖米白圆角卡 + 右侧朱红边框展示区，升级为对 HR 极实用的「Quick Access · 30 秒速查台」 */}
      <div className="relative mx-auto max-w-[840px]">
        <div
          className="relative z-10 rounded-[28px] border border-[#e3dcd2] bg-[#f5ece3] p-6 text-[#171717] sm:p-9"
          style={{ boxShadow: "var(--shadow-book-stack)" }}
        >
          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-12">
            {/* 左侧 3 个实用切换入口 */}
            <div className="flex flex-col justify-between md:col-span-6">
              <div>
                <div className="flex items-baseline justify-between border-b border-[#e35342]/40 pb-2">
                  <h2 className="font-display text-[30px] font-bold leading-none text-[#e35342] sm:text-[34px]">
                    Quick Access
                  </h2>
                  <span className="font-mono-tech text-[10px] tracking-wider text-[#75706a]">
                    面试官 30 秒速查
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {quickTabs.map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-[14px] border px-4 py-3 text-left transition-all ${
                          isActive
                            ? "border-[#e35342] bg-[#fffbf5] shadow-sm"
                            : "border-transparent bg-transparent hover:border-[#d9cdc0] hover:bg-[#fffbf5]/60"
                        }`}
                      >
                        <span
                          className={`font-mono-tech flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                            isActive
                              ? "bg-[#e35342] text-[#fffbf5]"
                              : "border border-[#e35342]/50 bg-[#fffbf5] text-[#e35342]"
                          }`}
                        >
                          {tab.num}
                        </span>
                        <div className="min-w-0">
                          <div className={`text-[14.5px] font-bold ${isActive ? "text-[#171717]" : "text-[#45423e]"}`}>
                            {tab.label}
                          </div>
                          <div className="font-mono-tech mt-0.5 truncate text-[10.5px] text-[#75706a]">
                            {tab.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="font-hand inline-flex items-center gap-2 rounded-[10px] border-2 border-[#e35342] bg-[#fffbf5] px-5 py-2 text-[22px] leading-none text-[#e35342] transition-all hover:-translate-y-0.5 hover:bg-[#e35342] hover:text-[#fffbf5]"
                >
                  <Mail className="h-4 w-4" />
                  let&apos;s chat!
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(siteProfile.email, "email")}
                  className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#171717]/15 bg-[#fffbf5] px-3.5 py-2.5 text-[11px] text-[#3f3d3a] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                      已复制邮箱
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {siteProfile.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 右侧朱红边框动态展示面板 */}
            <div className="flex min-h-[250px] flex-col justify-center rounded-[22px] border-[3px] border-[#e35342] bg-[#fffbf5] p-5 md:col-span-6">
              <AnimatePresence mode="wait">
                {activeTab === "demos" && (
                  <motion.div
                    key="demos"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5"
                  >
                    <div className="font-mono-tech mb-1 text-[10px] tracking-wider text-[#e35342] uppercase">
                      LIVE INTERACTIVE DEMOS
                    </div>

                    <a
                      href={siteProfile.evalLabUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-[12px] border border-[#e6dfd5] bg-[#f9f8f6] p-3.5 transition-colors hover:border-[#e35342]"
                    >
                      <div>
                        <div className="text-[13.5px] font-bold text-[#171717]">P6 · 零 Key 在线评测看板</div>
                        <div className="mt-0.5 text-[11.5px] text-[#66615b]">9 轮实验 / 三模型帕累托 / 11 例仲裁</div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e35342]" />
                    </a>

                    <a
                      href={siteProfile.examSprintUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-[12px] border border-[#e6dfd5] bg-[#f9f8f6] p-3.5 transition-colors hover:border-[#e35342]"
                    >
                      <div>
                        <div className="text-[13.5px] font-bold text-[#171717]">P2 · 考前速成工作台（12 题）</div>
                        <div className="mt-0.5 text-[11.5px] text-[#66615b]">主动回忆遮罩 / 薄弱置顶 / 跨学科示例</div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e35342]" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setLessonOpen(true)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[12px] border border-[#e35342]/45 bg-[#fff6f4] p-3.5 text-left transition-colors hover:bg-[#e35342] hover:text-[#fffbf5] group"
                    >
                      <div>
                        <div className="text-[13.5px] font-bold text-[#e35342] group-hover:text-[#fffbf5]">
                          P1 · 真实互动网页教案（站内预览）
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[#66615b] group-hover:text-[#fffbf5]/90">
                          3:1 Grid 下划联动 · 已做校名脱敏
                        </div>
                      </div>
                      <Play className="h-4 w-4 shrink-0 fill-current text-[#e35342] group-hover:text-[#fffbf5]" />
                    </button>
                  </motion.div>
                )}

                {activeTab === "metrics" && (
                  <motion.div
                    key="metrics"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5"
                  >
                    <div className="font-mono-tech mb-1 text-[10px] tracking-wider text-[#e35342] uppercase">
                      KEY METRICS SUMMARY
                    </div>
                    {scoreRows.map((row) => (
                      <div
                        key={row.code}
                        className="rounded-[11px] border border-[#e6dfd5] bg-[#f9f8f6] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="font-bold text-[#171717]">
                            <span className="mr-1.5 font-mono-tech text-[#e35342]">{row.code}</span>
                            {row.name}
                          </span>
                        </div>
                        <div className="font-mono-tech mt-0.5 text-[11.5px] font-semibold text-[#3f3d3a]">
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "contact" && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <div className="font-mono-tech text-[10px] tracking-wider text-[#e35342] uppercase">
                      AVAILABILITY &amp; DIRECT CONTACT
                    </div>
                    <div className="rounded-[12px] border border-[#e6dfd5] bg-[#f9f8f6] p-3.5">
                      <div className="text-[14px] font-bold text-[#171717]">
                        周内可到岗 · 可连续实习 6 个月+
                      </div>
                      <div className="mt-1 text-[12px] text-[#66615b]">
                        {siteProfile.school}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(siteProfile.phone, "phone")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[11px] border border-[#e6dfd5] bg-[#f9f8f6] px-3.5 py-2.5 text-left text-[12.5px] hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2 font-mono-tech font-medium text-[#171717]">
                        <Phone className="h-3.5 w-3.5 text-[#e35342]" />
                        {siteProfile.phone}
                      </span>
                      <span className="font-mono-tech text-[10.5px] text-[#75706a]">
                        {copiedKey === "phone" ? "已复制 ✓" : "点击复制"}
                      </span>
                    </button>

                    <a
                      href={siteProfile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-[11px] border border-[#e6dfd5] bg-[#f9f8f6] px-3.5 py-2.5 text-[12.5px] font-medium text-[#171717] hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="h-3.5 w-3.5" />
                        github.com/yih52146-cyber
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#e35342]" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* 底部：极简粉笔微笑 CRT + 克制高级英文跑马灯（点击平滑回顶部） + 朱红签名 */}
      <div className="mt-16 flex flex-col items-center">
        <ChalkSmilingCrtSvg className="h-24 w-24 opacity-90" />

        <button
          type="button"
          onClick={scrollToTop}
          title="点击回到顶部"
          className="mt-5 w-full max-w-[700px] cursor-pointer overflow-hidden rounded-full border border-[#e35342]/30 bg-[#1c1b1a]/90 py-2 text-[#f5ece3]/75 transition-colors hover:border-[#e35342] hover:text-[#f5ece3]"
        >
          <div className="jz-marquee-track font-mono-tech text-[11px] tracking-[0.18em]">
            <span className="px-4">{siteProfile.marqueeClean}</span>
            <span className="px-4">{siteProfile.marqueeClean}</span>
            <span className="px-4">{siteProfile.marqueeClean}</span>
            <span className="px-4">{siteProfile.marqueeClean}</span>
          </div>
        </button>

        <div className="mt-8">
          <SignatureSvg className="h-11 w-auto" />
        </div>

        <p className="font-mono-tech mt-3 text-center text-[10.5px] text-[#857e76]">
          {siteProfile.name} · {siteProfile.school} · 所有离线仿真与竞赛口径均已如实标注
        </p>
      </div>

      <LessonDemoModal
        open={lessonOpen}
        onClose={() => setLessonOpen(false)}
        url={siteProfile.lessonDemoUrl}
      />
    </footer>
  );
}
