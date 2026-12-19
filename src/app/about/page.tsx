import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignatureSvg } from "@/components/ArtworkSvgs";
import { FooterSection } from "@/components/FooterSection";
import { aboutData, siteProfile } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[980px] px-4 pt-4 sm:px-6 md:px-8">
      {/* 暗桌上微倾朱红底板 + 顶部锯齿撕边米白方格活页 */}
      <div className="relative mb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-2 bottom-2 top-8 -rotate-[1.2deg] rounded-[22px] bg-[#e35342]"
          style={{ boxShadow: "var(--shadow-card)" }}
        />

        <section className="relative z-10 overflow-hidden rounded-b-[24px] shadow-[0_24px_55px_-16px_rgba(0,0,0,0.85)]">
          {/* 顶部锯齿撕边 */}
          <svg
            viewBox="0 0 1000 30"
            preserveAspectRatio="none"
            className="block h-[22px] w-full text-[#f5ece3]"
            aria-hidden="true"
          >
            <path
              d="M0 30V10L24 18L44 4L68 16L96 8L122 20L148 5L176 17L202 6L230 19L258 7L284 18L312 4L340 16L368 9L398 21L424 6L452 18L482 5L510 19L538 8L566 17L594 4L622 19L652 7L678 16L706 5L734 18L762 9L790 20L818 6L846 17L874 5L902 18L930 7L958 19L982 8L1000 16V30H0Z"
              fill="currentColor"
            />
          </svg>

          <div className="jz-paper-grid px-6 pt-8 pb-12 text-[#171717] sm:px-11 sm:pt-10 sm:pb-14">
            <div className="font-mono-tech inline-flex items-center gap-2 rounded-[6px] border border-[#171717]/20 bg-[#fffbf5] px-3 py-1 text-[11px] tracking-widest text-[#171717]">
              <span>{aboutData.monoTag}</span>
            </div>

            <h1 className="font-display mt-6 max-w-3xl text-[30px] font-bold leading-[1.24] tracking-tight text-[#e35342] sm:text-[42px]">
              {aboutData.headline}
            </h1>

            {/* 红色胶带快速档案便签 + 真人照片拍立得 */}
            <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="relative md:col-span-7">
                <div
                  aria-hidden="true"
                  className="mx-auto -mb-3 h-6 w-24 -rotate-2 rounded-[2px] bg-[#e35342]/90 shadow-sm"
                />
                <div
                  className="-rotate-[0.8deg] rounded-[14px] border border-[#e3d4bf] bg-[#fff8ea] p-6 sm:p-7"
                  style={{ boxShadow: "0 10px 22px -8px rgba(23,23,23,0.2)" }}
                >
                  <div className="mb-4 flex items-baseline justify-between border-b border-dashed border-[#e35342]/35 pb-2.5">
                    <h2 className="font-display text-[22px] font-bold text-[#e35342]">
                      {aboutData.quickProfileTitle}
                    </h2>
                    <span className="font-mono-tech text-[10px] tracking-wider text-[#75706a]">
                      QUICK PROFILE
                    </span>
                  </div>

                  <dl className="space-y-2.5 text-[14px]">
                    {aboutData.quickProfile.map((row) => (
                      <div key={row.label} className="flex items-baseline gap-3">
                        <dt className="font-mono-tech w-11 shrink-0 rounded bg-[#e35342]/12 px-1.5 py-0.5 text-center text-[11px] font-semibold text-[#e35342]">
                          {row.label}
                        </dt>
                        <dd className="font-medium text-[#2d2a27]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* 真人照片拍立得（默认黑白胶片感，悬停恢复自然原色） */}
              <div className="flex justify-center md:col-span-5">
                <div
                  className="group w-full max-w-[262px] rotate-[2deg] rounded-[14px] bg-[#fffbf5] p-3 pb-5 transition-transform hover:rotate-0"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="aspect-[4/4.6] overflow-hidden rounded-[8px] border border-[#171717]/10 bg-[#ebe5dc]">
                    <img
                      src="/assets/portrait-jiahui.jpg"
                      alt="邵佳慧"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <SignatureSvg className="h-8 w-auto" />
                    <span className="font-mono-tech text-[10px] text-[#75706a]">
                      {siteProfile.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 底部微倾双色专业索引卡：项目推进方法论 × 工具栈与协作方式 */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div
                className="-rotate-[0.6deg] rounded-[20px] border border-[#d9cdc0] bg-[#fffbf5] p-6 sm:p-7"
                style={{ boxShadow: "0 10px 24px -10px rgba(23,23,23,0.22)" }}
              >
                <div className="font-mono-tech mb-1.5 text-[10px] tracking-widest text-[#e35342] uppercase">
                  WORKFLOW &amp; METHODOLOGY
                </div>
                <h2 className="font-display text-[24px] font-bold text-[#171717]">
                  {aboutData.methodologyCard.title}
                </h2>
                <ol className="mt-4 space-y-3">
                  {aboutData.methodologyCard.steps.map((step) => (
                    <li key={step.num} className="flex items-start gap-2.5 text-[13.5px]">
                      <span className="font-mono-tech mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[10px] font-semibold text-[#f5ece3]">
                        {step.num}
                      </span>
                      <div>
                        <span className="font-bold text-[#171717]">{step.head}：</span>
                        <span className="leading-[1.6] text-[#4f4b46]">{step.desc}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                className="rotate-[0.8deg] rounded-[20px] bg-[#e35342] p-6 text-[#fffbf5] sm:p-7"
                style={{ boxShadow: "0 12px 26px -10px rgba(227,83,66,0.5)" }}
              >
                <div className="font-mono-tech mb-1.5 text-[10px] tracking-widest opacity-85">
                  TOOLKIT &amp; COLLABORATION
                </div>
                <h2 className="font-display text-[24px] font-bold">
                  {aboutData.toolkitCard.title}
                </h2>
                <ul className="mt-4 space-y-3 text-[13.5px] leading-[1.65] text-[#fffbf5]/95">
                  {aboutData.toolkitCard.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fffbf5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 关键节点时间线 */}
            <div className="mt-14 border-t border-dashed border-[#e35342]/35 pt-9">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-[24px] font-bold text-[#171717]">
                  <span className="text-[#e35342]">—</span> 关键节点时间线
                </h2>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#e35342] hover:underline"
                >
                  去翻阅项目卷宗
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="space-y-4">
                {aboutData.timeline.map((row) => (
                  <div
                    key={row.period}
                    className="grid grid-cols-1 gap-1.5 rounded-[14px] border border-[#e6dfd5] bg-[#fffbf5] p-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="font-mono-tech text-[11.5px] font-semibold text-[#e35342] sm:col-span-3">
                      {row.period}
                    </div>
                    <div className="sm:col-span-9">
                      <div className="text-[15px] font-bold text-[#171717]">
                        {row.title}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#555555]">
                        {row.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
