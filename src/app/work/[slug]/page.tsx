import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { projects } from "@/data/portfolio";
import { P3StrategyChartSvg } from "@/components/P3StrategyChartSvg";
import { FooterSection } from "@/components/FooterSection";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = projects[idx];
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <main className="mx-auto max-w-[1040px] px-4 pt-2 pb-10 sm:px-6 md:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/work"
          className="font-mono-tech inline-flex items-center gap-1.5 text-[12px] text-[#f5ece3]/80 transition-colors hover:text-[#e35342]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回全部案件卷宗
        </Link>
        <span className="font-mono-tech text-[11px] text-[#a39b92]">
          CASE FILE {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* 暗桌中央展开的米白方格纸案件卷宗（融合参考站实体纸本 + 博主编辑部文档质感） */}
      <div
        className="overflow-hidden rounded-[24px] border border-[#e3dcd2] bg-[#f9f8f6] text-[#171717]"
        style={{ boxShadow: "var(--shadow-doc-stack)" }}
      >
        {/* 顶部朱红档案装订条 */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#e35342] px-6 py-3 font-mono-tech text-[11px] tracking-wider text-[#fffbf5] md:px-10">
          <span>
            {project.idCode} · {project.natureBadge}
          </span>
          <span>{project.period}</span>
        </div>

        <div className="jz-paper-grid-soft p-6 md:p-11">
          {/* 1. 卷宗头部与核心指标 */}
          <header className="mb-12 border-b border-dashed border-[#d9cdc0] pb-9">
            <div className="font-mono-tech mb-3 flex flex-wrap items-center gap-2 text-[11px] text-[#75706a]">
              <span className="font-semibold text-[#e35342]">{project.role}</span>
              <span>|</span>
              <span>{project.code}</span>
            </div>

            <h1 className="font-display text-[30px] font-bold leading-tight tracking-tight text-[#171717] md:text-[42px]">
              {project.title}
              <span className="mx-2.5 font-light text-[#171717]/25">|</span>
              <span className="font-normal text-[#e35342]">{project.oneLiner}</span>
            </h1>

            <p className="mt-4 max-w-3xl text-[15px] leading-[1.72] text-[#45423e]">
              {project.summary}
            </p>

            {/* 诚实口径提示条 */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-[10px] border border-[#d9cdc0] bg-[#fffbf5] px-3.5 py-2 font-mono-tech text-[11px] text-[#66615b]">
              <span className="h-2 w-2 rounded-full bg-[#e35342]" />
              <span>口径说明：{project.honestNote}</span>
            </div>

            {/* 4 指标白底卡 */}
            <div className="mt-7 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[14px] border border-[#e6dfd5] bg-[#ffffff] p-4"
                >
                  <div className="font-mono-tech text-[10.5px] text-[#75706a]">
                    {m.label}
                  </div>
                  <div className="mt-1 text-[20px] font-bold tracking-tight text-[#171717] sm:text-[22px]">
                    {m.value}
                  </div>
                  {m.hint && (
                    <div className="mt-0.5 text-[11px] text-[#e35342]">{m.hint}</div>
                  )}
                </div>
              ))}
            </div>

            {/* 在线 Demo / GitHub 快捷入口 */}
            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
                  >
                    {project.demoLabel ?? "打开在线 Demo"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 bg-[#ffffff] px-4 py-2.5 text-[12px] text-[#171717] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub 仓库
                  </a>
                )}
              </div>
            )}
          </header>

          {/* 2. 真实视觉成果 / 数据图表 / 实时内嵌 Demo / 视频直播 */}
          {(project.videoPath || project.mediaPath || project.embeddedDemoUrl || project.usesCustomChart === "p3-shein") && (
            <section className="mb-14">
              <div className="font-mono-tech mb-3 text-[11px] tracking-wider text-[#75706a] uppercase">
                PRODUCT ARTIFACT &amp; EVIDENCE · 实证预览
              </div>

              {project.usesCustomChart === "p3-shein" ? (
                <P3StrategyChartSvg />
              ) : project.videoPath ? (
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-[16px] border border-[#d9cdc0] bg-[#141312] shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5ece3]/12 bg-[#171717] px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex items-center gap-1" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#e35342]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#edbe24]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#5c7a52]" />
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#f5ece3]/85">
                          {project.title} · 网页直播版（720p · 42s · 有声）
                        </span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#f5d565]">
                        8fps 拍三 · 12% 喷砂质感
                      </span>
                    </div>
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={project.videoPosterPath}
                      src={project.videoPath}
                      className="aspect-video w-full bg-black"
                    />
                  </div>

                  {project.secondaryMediaPath && (
                    <figure className="overflow-hidden rounded-[16px] border border-[#e3dcd2] bg-[#ffffff]">
                      <img
                        src={project.secondaryMediaPath}
                        alt={project.secondaryMediaCaption ?? project.title}
                        className="w-full object-cover object-top"
                      />
                      {project.secondaryMediaCaption && (
                        <figcaption className="border-t border-[#ece6dd] px-4 py-2.5 text-[12px] text-[#66615b]">
                          {project.secondaryMediaCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              ) : project.embeddedDemoUrl ? (
                <div className="space-y-4">
                  {/* 实时可滚轮交互的真实教案 iframe 视窗 */}
                  <div className="overflow-hidden rounded-[16px] border border-[#d9cdc0] bg-[#1e1e1e] shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5ece3]/12 bg-[#171717] px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex items-center gap-1" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#e35342]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#edbe24]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#5c7a52]" />
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#f5ece3]/85">
                          {project.embeddedDemoTitle ??
                            "实时互动 Demo 预览（可直接点击与滚轮交互）"}
                        </span>
                      </div>
                      <a
                        href={project.demoUrl ?? project.embeddedDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[#f8a095] hover:text-[#fffbf5]"
                      >
                        新窗口全屏打开
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <iframe
                      src={project.embeddedDemoUrl}
                      title={`${project.title} — ${project.embeddedDemoTitle ?? "实时互动 Demo 预览"}`}
                      className={`w-full ${
                        project.idCode === "P6"
                          ? "h-[640px] bg-[#0c1017]"
                          : "h-[520px] bg-white"
                      }`}
                    />
                  </div>

                  {project.secondaryMediaPath && (
                    <figure className="overflow-hidden rounded-[16px] border border-[#e3dcd2] bg-[#ffffff]">
                      <img
                        src={project.secondaryMediaPath}
                        alt={project.secondaryMediaCaption ?? project.title}
                        className="w-full max-w-[760px] object-cover object-top"
                      />
                      {project.secondaryMediaCaption && (
                        <figcaption className="border-t border-[#ece6dd] px-4 py-2.5 text-[12px] text-[#66615b]">
                          {project.secondaryMediaCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    project.secondaryMediaPath ? "md:grid-cols-2" : ""
                  }`}
                >
                  {project.mediaPath && (
                    <figure className="overflow-hidden rounded-[16px] border border-[#e3dcd2] bg-[#ffffff]">
                      <img
                        src={project.mediaPath}
                        alt={project.mediaCaption ?? project.title}
                        className="w-full object-cover object-top"
                      />
                      {project.mediaCaption && (
                        <figcaption className="border-t border-[#ece6dd] px-4 py-2.5 text-[12px] text-[#66615b]">
                          {project.mediaCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                  {project.secondaryMediaPath && (
                    <figure className="overflow-hidden rounded-[16px] border border-[#e3dcd2] bg-[#ffffff]">
                      <img
                        src={project.secondaryMediaPath}
                        alt={project.secondaryMediaCaption ?? project.title}
                        className="w-full object-cover object-top"
                      />
                      {project.secondaryMediaCaption && (
                        <figcaption className="border-t border-[#ece6dd] px-4 py-2.5 text-[12px] text-[#66615b]">
                          {project.secondaryMediaCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              )}
            </section>
          )}

          {/* 3. — Why（左 40% 背景 + 右 60% 升级前 vs 升级后双对比卡） */}
          <section className="mb-14">
            <h2 className="mb-5 text-[24px] font-bold tracking-tight text-[#171717] md:text-[26px]">
              <span className="text-[#e35342]">—</span> Why · 背景与核心痛点
            </h2>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
              <div className="flex flex-col justify-center rounded-[16px] border border-[#e6dfd5] bg-[#ffffff] p-6 lg:col-span-2">
                <div className="font-mono-tech mb-2 text-[10.5px] text-[#75706a]">
                  PROBLEM DEFINITION
                </div>
                <p className="text-[14.5px] leading-[1.7] text-[#33312e]">
                  {project.why.background}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
                <div className="rounded-[16px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                  <span className="font-mono-tech inline-block rounded-full bg-[#f1ede7] px-3 py-1 text-[11px] text-[#66615b]">
                    升级前 · {project.why.beforeTag}
                  </span>
                  <p className="mt-4 text-[13.5px] leading-[1.7] text-[#555555]">
                    {project.why.before}
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#e35342]/40 bg-[#fffaf8] p-5">
                  <span className="font-mono-tech inline-block rounded-full bg-[#e35342]/12 px-3 py-1 text-[11px] font-semibold text-[#e35342]">
                    升级后 · {project.why.afterTag}
                  </span>
                  <p className="mt-4 text-[13.5px] leading-[1.7] text-[#171717]">
                    {project.why.after}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. — How（5 栏端到端全链路流程图，核心决策步朱红圆形徽章突出） */}
          <section className="mb-14">
            <h2 className="mb-5 text-[24px] font-bold tracking-tight text-[#171717] md:text-[26px]">
              <span className="text-[#e35342]">—</span> How · 端到端业务与技术链路
            </h2>

            <div className="grid grid-cols-1 gap-3 lg:flex lg:items-stretch lg:gap-2">
              {project.how.map((col, cIdx) => (
                <div
                  key={col.step}
                  className="flex flex-1 flex-col lg:flex-row lg:items-stretch lg:gap-2"
                >
                  <div
                    className={`flex flex-1 flex-col rounded-[16px] border p-4 ${
                      col.isCoreDecision
                        ? "border-[#e35342]/50 bg-[#fff6f4]"
                        : "border-[#e6dfd5] bg-[#f3efe9]"
                    }`}
                  >
                    <div className="mb-3.5 flex items-center gap-2">
                      <span
                        className={`font-mono-tech inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-bold ${
                          col.isCoreDecision
                            ? "bg-[#e35342] text-[#fffbf5]"
                            : "bg-[#171717] text-[#fffbf5]"
                        }`}
                      >
                        {col.step}
                      </span>
                      <h3 className="text-[13.5px] font-bold leading-snug text-[#171717]">
                        {col.title}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col gap-2">
                      {col.cards.map((cardText, cardIdx) => (
                        <div key={cardText} className="flex flex-col items-center">
                          <div className="w-full rounded-[10px] border border-[#e6dfd5] bg-[#ffffff] p-3 text-[12.5px] leading-[1.55] text-[#33312e]">
                            {cardText}
                          </div>
                          {cardIdx < col.cards.length - 1 && (
                            <ArrowDown className="my-1 h-3 w-3 text-[#8f8880]" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {cIdx < project.how.length - 1 && (
                    <div className="flex items-center justify-center py-0.5 text-[#8f8880] lg:py-0">
                      <ArrowRight className="hidden h-4 w-4 shrink-0 lg:block" />
                      <ArrowDown className="h-3.5 w-3.5 shrink-0 lg:hidden" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 5. — Scope（单栏大卡纵向堆叠 + 底部朱红落地案例高亮） */}
          <section className="mb-14">
            <h2 className="mb-5 text-[24px] font-bold tracking-tight text-[#171717] md:text-[26px]">
              <span className="text-[#e35342]">—</span> Scope · 核心模块与关键取舍
            </h2>

            <div className="space-y-4">
              {project.scope.map((item) => (
                <article
                  key={item.index}
                  className="rounded-[16px] border border-[#e6dfd5] bg-[#ffffff] p-5 md:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[11px] font-semibold text-[#fffbf5]">
                      {item.index}
                    </span>
                    <h3 className="text-[18px] font-bold text-[#171717]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[14.5px] font-semibold text-[#171717]">
                    {item.methodology}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#555555]">
                    {item.description}
                  </p>

                  <div className="mt-4 rounded-[11px] border border-[#e35342]/20 bg-[#fff4f2] px-4 py-3 text-[13.5px] font-medium text-[#c24234]">
                    {item.highlight}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 6. — Eval & Reflection（三层评估抽象 + 人工边界 + 功劳客观拆分） */}
          <section>
            <h2 className="mb-5 text-[24px] font-bold tracking-tight text-[#171717] md:text-[26px]">
              <span className="text-[#e35342]">—</span> Eval &amp; Reflection · 评估闭环与深度反思
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-[15px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                <div className="font-mono-tech mb-2 text-[11px] font-semibold text-[#e35342]">
                  01 / 指标评估
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#4a4641]">
                  {project.evaluation.metricsEval}
                </p>
              </div>
              <div className="rounded-[15px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                <div className="font-mono-tech mb-2 text-[11px] font-semibold text-[#e35342]">
                  02 / BADCASE 归因
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#4a4641]">
                  {project.evaluation.badcaseAttribution}
                </p>
              </div>
              <div className="rounded-[15px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                <div className="font-mono-tech mb-2 text-[11px] font-semibold text-[#e35342]">
                  03 / 回归验证
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#4a4641]">
                  {project.evaluation.regressionVerify}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[14px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                <div className="mb-1.5 text-[13px] font-bold text-[#171717]">
                  人工兜底与异常处理边界
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#4a4641]">
                  {project.evaluation.humanBoundary}
                </p>
              </div>
              <div className="rounded-[14px] border border-[#e6dfd5] bg-[#ffffff] p-5">
                <div className="mb-1.5 text-[13px] font-bold text-[#171717]">
                  功劳客观拆分与当前局限
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#4a4641]">
                  {project.evaluation.objectiveCredit}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 上/下一份案件卷宗切换 */}
      <nav className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href={`/work/${prevProject.slug}`}
          className="group rounded-[16px] border border-[#f5ece3]/15 bg-[#1e1e1e] p-5 transition-colors hover:border-[#e35342]"
        >
          <span className="font-mono-tech text-[10px] tracking-wider text-[#9c948b]">
            ← 上一份卷宗
          </span>
          <div className="mt-1.5 text-[16px] font-bold text-[#f5ece3] group-hover:text-[#e35342]">
            {prevProject.idCode} · {prevProject.title}
          </div>
        </Link>
        <Link
          href={`/work/${nextProject.slug}`}
          className="group rounded-[16px] border border-[#f5ece3]/15 bg-[#1e1e1e] p-5 text-right transition-colors hover:border-[#e35342]"
        >
          <span className="font-mono-tech text-[10px] tracking-wider text-[#9c948b]">
            下一份卷宗 →
          </span>
          <div className="mt-1.5 text-[16px] font-bold text-[#f5ece3] group-hover:text-[#e35342]">
            {nextProject.idCode} · {nextProject.title}
          </div>
        </Link>
      </nav>

      <FooterSection />
    </main>
  );
}
