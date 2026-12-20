"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Scissors } from "lucide-react";
import { useState } from "react";
import { projects, type ProjectCase } from "@/data/portfolio";
import { ChineseSealSvg } from "./ArtworkSvgs";

/**
 * 复古米白 CRT 评测仪（对应 P6 电商售后 Agent 评测闭环）
 */
function CrtArtifact({ project }: { project: ProjectCase }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* 左侧实体物件：复古 CRT 显示器 */}
      <motion.div
        whileHover={{ y: -4, rotate: -0.6 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="lg:col-span-7"
      >
        <Link href={`/work/${project.slug}`} className="block group">
          <div
            className="rounded-[24px] border-2 border-[#d4c7b4] bg-[#ebe2d5] p-5 pb-4 sm:p-6 sm:pb-5"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {/* 深色凹陷屏幕外框 */}
            <div className="rounded-[18px] bg-[#1b1a19] p-3.5 shadow-inner sm:p-4">
              {/* 朱红 CRT 屏幕 */}
              <div className="jz-crt-scanlines relative overflow-hidden rounded-[12px] bg-[#e35342] p-5 text-[#fffbf5] shadow-[inset_0_0_24px_rgba(23,23,23,0.28)] sm:p-6">
                <div className="font-mono-tech flex items-center justify-between text-[10px] tracking-widest opacity-90">
                  <span>{project.idCode} · EVAL LAB</span>
                  <span>SANDBOX PASS</span>
                </div>

                <h3 className="mt-3 text-[22px] font-bold leading-tight sm:text-[26px]">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono-tech text-[12px] leading-relaxed text-[#fffbf5]/90">
                  {project.oneLiner}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#fffbf5]/35 pt-4">
                  <div>
                    <div className="font-mono-tech text-[10px] opacity-80">合规率</div>
                    <div className="font-mono-tech text-[15px] font-bold sm:text-[17px]">
                      83→100%
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] opacity-80">假工单拦截</div>
                    <div className="font-mono-tech text-[15px] font-bold sm:text-[17px]">
                      100%
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] opacity-80">省复核人力</div>
                    <div className="font-mono-tech text-[15px] font-bold sm:text-[17px]">
                      75.6%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 复古软盘口与指示灯底座 */}
            <div className="mt-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#e35342] shadow-[0_0_8px_rgba(227,83,66,0.8)]" />
                <span className="h-2.5 w-8 rounded-full bg-[#171717]" />
              </div>
              <div className="h-2.5 w-28 rounded-[2px] bg-[#171717]/85 sm:w-40" />
              <span className="font-mono-tech text-[10px] tracking-widest text-[#75706a]">
                κ=0.8696
              </span>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* 右侧手写心得与 Notable Work（1:1 呼应原站 /work 排版） */}
      <div className="lg:col-span-5">
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#e35342]/45 bg-[#e35342]/12 px-3 py-1 text-[11px] text-[#f8a095]">
          {project.natureBadge}
        </span>

        <p className="font-hand mt-4 text-[24px] leading-snug text-[#f5ece3] sm:text-[26px]">
          “{project.takeaway}”
        </p>

        <div className="mt-5">
          <div className="font-mono-tech mb-2 text-[10px] tracking-widest text-[#a69f97] uppercase">
            Notable Work
          </div>
          <ul className="space-y-1.5 font-hand text-[19px] text-[#e35342]">
            {project.notableWork.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e35342] px-4 py-2 text-[13px] font-medium text-[#fffbf5] transition-colors hover:bg-[#c24234]"
          >
            打开纸本卷宗
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#f5ece3]/25 px-3.5 py-2 text-[11px] text-[#f5ece3] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
            >
              体验攻防剧场 Demo
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * 跨境服装吊牌 + 挂绳 + 条形码（对应 P3 SHEIN 创新挑战赛）
 */
function HangTagArtifact({ project }: { project: ProjectCase }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* 左侧心得（交错排布） */}
      <div className="order-2 lg:order-1 lg:col-span-5 lg:text-right">
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#edbe24]/50 bg-[#edbe24]/12 px-3 py-1 text-[11px] text-[#f5d565]">
          {project.natureBadge}
        </span>

        <p className="font-hand mt-4 text-[24px] leading-snug text-[#f5ece3] sm:text-[26px]">
          “{project.takeaway}”
        </p>

        <div className="mt-5">
          <div className="font-mono-tech mb-2 text-[10px] tracking-widest text-[#a69f97] uppercase">
            Notable Work
          </div>
          <ul className="space-y-1.5 font-hand text-[19px] text-[#e35342]">
            {project.notableWork.map((item) => (
              <li key={item}>{item} ·</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:justify-end">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e35342] px-4 py-2 text-[13px] font-medium text-[#fffbf5] transition-colors hover:bg-[#c24234]"
          >
            查看策略与消融图表
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 右侧实体物件：双层服装吊牌 */}
      <motion.div
        whileHover={{ y: -5, rotate: 1.4 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="order-1 flex justify-center lg:order-2 lg:col-span-7"
      >
        <Link href={`/work/${project.slug}`} className="relative block w-full max-w-[430px] pt-8">
          {/* 挂绳 SVG */}
          <svg
            viewBox="0 0 120 56"
            className="pointer-events-none absolute -top-2 left-1/2 h-14 w-28 -translate-x-1/2"
            fill="none"
          >
            <path
              d="M54 54C30 34 38 6 62 6C82 6 88 28 66 54"
              stroke="#9e958a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* 底层微倾朱红副吊牌 */}
          <div
            aria-hidden="true"
            className="absolute inset-x-3 top-9 bottom-0 rotate-[4deg] rounded-[16px] bg-[#e35342]"
            style={{ boxShadow: "var(--shadow-card)" }}
          />

          {/* 顶层米白主吊牌 */}
          <div
            className="relative -rotate-[1.5deg] rounded-[16px] border border-[#171717]/10 bg-[#f5ece3] p-6 text-[#171717]"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {/* 金属孔眼 */}
            <div className="mx-auto mb-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#5a5550] bg-[#171717] shadow-inner" />

            <div className="flex items-center justify-between border-b border-dashed border-[#171717]/25 pb-3">
              <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#e35342]">
                {project.idCode} · STRATEGY TAG
              </span>
              <span className="font-mono-tech text-[11px] text-[#75706a]">
                {project.period}
              </span>
            </div>

            <h3 className="mt-4 text-[21px] font-bold leading-snug text-[#171717]">
              {project.title}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[10px] bg-[#fffbf5] p-3">
                <div className="font-mono-tech text-[10px] text-[#75706a]">样本外综合分</div>
                <div className="font-mono-tech mt-0.5 text-[16px] font-bold text-[#171717]">
                  0.284 → 0.380
                </div>
              </div>
              <div className="rounded-[10px] bg-[#fffbf5] p-3">
                <div className="font-mono-tech text-[10px] text-[#75706a]">非全托管 ROI</div>
                <div className="font-mono-tech mt-0.5 text-[16px] font-bold text-[#e35342]">
                  3.77× 杠杆
                </div>
              </div>
            </div>

            {/* 模拟洗涤标 → 换为策略门禁图标 */}
            <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#171717]/25 pt-3 text-[#3f3d3a]">
              <span className="font-mono-tech text-[10px]">
                LOBO · 3×COST · 6-GATE · -13.24%
              </span>
              <span className="rounded bg-[#171717] px-1.5 py-0.5 font-mono-tech text-[9px] text-[#f5ece3]">
                OFFLINE
              </span>
            </div>

            {/* 条形码 */}
            <div className="mt-3">
              <div className="jz-barcode h-9 w-full rounded-[2px] opacity-90" />
              <div className="mt-1 flex justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#3f3d3a]">
                <span>SH3IN-377X</span>
                <span>93.56% ATTR</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

/**
 * 可撕式复古教研票据（对应 P1 英语教学 Agent 工作流 —— 复刻原站 HEYGO 物理撕票彩蛋！）
 */
function TearTicketArtifact({ project }: { project: ProjectCase }) {
  const [torn, setTorn] = useState(false);

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      {/* 左侧可交互撕票实体物件 */}
      <div className="lg:col-span-7">
        <div className="relative flex flex-col sm:flex-row">
          {/* 主票面 */}
          <div
            className="relative flex-1 rounded-t-[16px] bg-[#1f1e1d] p-6 text-[#f5ece3] sm:rounded-l-[16px] sm:rounded-tr-none"
            style={{
              boxShadow: "var(--shadow-card)",
              border: "1px solid rgba(245,236,227,0.16)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] tracking-widest text-[#e35342]">
                {project.idCode} · LIVE BUSINESS TICKET
              </span>
              <span className="font-mono-tech rounded border border-[#f5ece3]/25 px-2 py-0.5 text-[10px] text-[#f5ece3]/80">
                2026
              </span>
            </div>

            <h3 className="font-display mt-3 text-[24px] font-bold leading-snug text-[#f5ece3] sm:text-[27px]">
              {project.title}
            </h3>

            <p className="mt-2 font-mono-tech text-[11px] text-[#f5ece3]/75">
              {project.oneLiner}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-dashed border-[#f5ece3]/20 pt-4 font-mono-tech">
              <div>
                <div className="text-[10px] text-[#f5ece3]/55">真实交付</div>
                <div className="text-[18px] font-bold text-[#e35342]">200+ 份</div>
              </div>
              <div>
                <div className="text-[10px] text-[#f5ece3]/55">备课提效</div>
                <div className="text-[18px] font-bold text-[#f5ece3]">-87.5%</div>
              </div>
              <div>
                <div className="text-[10px] text-[#f5ece3]/55">词频规则</div>
                <div className="text-[18px] font-bold text-[#f5ece3]">3,830</div>
              </div>
            </div>
          </div>

          {/* 锯齿撕票分隔线 */}
          <div
            aria-hidden="true"
            className="hidden w-3 shrink-0 bg-[#1f1e1d] sm:block"
            style={{
              backgroundImage:
                "radial-gradient(circle, #171717 5px, transparent 5.5px)",
              backgroundSize: "12px 18px",
              backgroundRepeat: "repeat-y",
              backgroundPosition: "center",
            }}
          />

          {/* 右侧可撕副券（点击触发物理撕裂倾折！） */}
          <motion.button
            type="button"
            onClick={() => setTorn((prev) => !prev)}
            animate={
              torn
                ? { rotate: 14, y: 18, x: 10 }
                : { rotate: 0, y: 0, x: 0 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="relative flex w-full cursor-pointer flex-col items-center justify-between rounded-b-[16px] border-t-2 border-dashed border-[#171717]/40 bg-[#f2e3cf] p-5 text-[#171717] transition-colors hover:bg-[#f5ece3] sm:w-[148px] sm:rounded-r-[16px] sm:rounded-bl-none sm:border-t-0"
            style={{
              transformOrigin: "left top",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="font-mono-tech text-[10px] tracking-widest text-[#e35342]">
              {torn ? "已撕开 ✓" : "点击撕副券"}
            </div>

            {torn ? (
              <div className="my-2 text-center">
                <div className="font-mono-tech text-[9px] text-[#75706a]">联动 E1 商业</div>
                <div className="font-display text-[20px] font-bold text-[#e35342]">
                  60→150
                </div>
                <div className="font-mono-tech text-[10px] font-semibold text-[#171717]">
                  元/h · 15/15
                </div>
              </div>
            ) : (
              <div className="my-2 flex flex-col items-center gap-1.5">
                <Scissors className="h-5 w-5 text-[#e35342]" />
                <div className="font-hand text-[16px] leading-tight text-[#171717]">
                  撕开看商业闭环
                </div>
              </div>
            )}

            <div className="jz-barcode h-5 w-full rounded-[2px] opacity-85" />
          </motion.button>
        </div>
        <p className="font-mono-tech mt-2.5 text-[10px] text-[#8f8880]">
          ↳ 彩蛋提示：点击右侧米白副券，体验物理撕票动作并解锁 E1 真实转化数据
        </p>
      </div>

      {/* 右侧心得与入口 */}
      <div className="lg:col-span-5">
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#5c7a52]/55 bg-[#5c7a52]/18 px-3 py-1 text-[11px] text-[#b4d6a8]">
          {project.natureBadge}
        </span>

        <p className="font-hand mt-4 text-[24px] leading-snug text-[#f5ece3] sm:text-[26px]">
          “{project.takeaway}”
        </p>

        <div className="mt-5">
          <div className="font-mono-tech mb-2 text-[10px] tracking-widest text-[#a69f97] uppercase">
            Notable Work
          </div>
          <ul className="space-y-1.5 font-hand text-[19px] text-[#e35342]">
            {project.notableWork.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e35342] px-4 py-2 text-[13px] font-medium text-[#fffbf5] transition-colors hover:bg-[#c24234]"
          >
            打开纸本卷宗
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function WorkArtifacts() {
  const p6 = projects.find((p) => p.idCode === "P6");
  const p3 = projects.find((p) => p.idCode === "P3");
  const p1 = projects.find((p) => p.idCode === "P1");

  return (
    <section id="work" className="relative mx-auto max-w-[1000px] py-14 sm:py-20">
      {/* 抬头印章（呼应 /work 风格） */}
      <div className="mb-14 flex flex-col items-center text-center">
        <ChineseSealSvg char="实" sub="AI" className="h-20 w-14 drop-shadow-lg" />
        <h2 className="font-display mt-4 text-[32px] font-bold tracking-tight text-[#f5ece3] sm:text-[42px]">
          3 件真实打磨的核心作品
        </h2>
        <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#b8b0a6]">
          每一件实体物件都对应一套通用 AI 产品经理硬通货能力：评测护栏、商业 ROI 策略、以及真实交付闭环。点击任意物件翻开完整「Why / How / Scope / Eval」纸本卷宗。
        </p>
      </div>

      <div className="space-y-20 sm:space-y-24">
        {p6 && <CrtArtifact project={p6} />}
        {p3 && <HangTagArtifact project={p3} />}
        {p1 && <TearTicketArtifact project={p1} />}
      </div>

      <div className="mt-14 text-center">
        <Link
          href="/work"
          className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#f5ece3]/25 bg-[#1e1e1e] px-5 py-2.5 text-[12px] text-[#f5ece3] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
        >
          查看全部 4 份深度卷宗与能力视角筛选
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
