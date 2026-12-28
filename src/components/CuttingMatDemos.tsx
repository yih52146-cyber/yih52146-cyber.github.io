"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import { cuttingMatDemos, type DemoItem } from "@/data/portfolio";
import { LessonDemoModal } from "./LessonDemoModal";

const accentColorMap = {
  red: "#e35342",
  cobalt: "#2754a9",
  mustard: "#d99b08",
  charcoal: "#171717",
};

function DemoCard({
  demo,
  featured,
  onOpenModal,
}: {
  demo: DemoItem;
  featured?: boolean;
  onOpenModal: (demo: DemoItem) => void;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`group flex flex-col overflow-hidden rounded-[18px] border-[3px] border-[#f5ece3] bg-[#fffbf5] text-[#171717] transition-shadow hover:shadow-[0_22px_45px_-12px_rgba(0,0,0,0.75)] ${
        featured ? "md:flex-row" : ""
      }`}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* 真实可运行界面截图 / 视频播放器 */}
      <div
        className={`relative w-full overflow-hidden bg-[#141821] ${
          featured
            ? "aspect-[16/10] border-b border-[#e5dfd5] md:aspect-auto md:w-[58%] md:border-r md:border-b-0"
            : "aspect-[16/10] border-b border-[#e5dfd5]"
        }`}
      >
        {demo.mediaType === "video" && demo.videoPath ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={demo.videoPosterPath}
            src={demo.videoPath}
            className="h-full w-full bg-black object-cover"
          />
        ) : (
          demo.mediaPath && (
            <img
              src={demo.mediaPath}
              alt={`${demo.name} — ${demo.oneLiner}`}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )
        )}
        <span
          className="pointer-events-none absolute top-2.5 right-2.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold text-[#fffbf5] shadow-md"
          style={{ backgroundColor: accentColorMap[demo.accent] }}
        >
          {demo.tag}
        </span>
      </div>

      {/* 下方/右侧文字区 */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="text-[11px] font-semibold text-[#75706a]">
            {demo.code}
          </div>
          <h3
            className={`mt-1.5 font-bold leading-snug text-[#171717] ${
              featured ? "text-[22px] sm:text-[24px]" : "text-[18px]"
            }`}
          >
            {demo.name}
          </h3>
          <div className="mt-1 text-[13.5px] font-medium text-[#e35342]">
            {demo.oneLiner}
          </div>
          <p className="mt-2.5 text-[13px] leading-[1.65] text-[#555555]">
            {demo.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-dashed border-[#d9cdc0] pt-3.5">
          {demo.caseHref && (
            <Link
              href={demo.caseHref}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#e35342] hover:underline"
            >
              查看复盘详情
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}

          {demo.embeddedDemoUrl ? (
            <button
              type="button"
              onClick={() => onOpenModal(demo)}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-[12px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
            >
              <Play className="h-3 w-3 fill-current" />
              {demo.externalLabel ?? "站内体验"}
            </button>
          ) : (
            demo.externalUrl && (
              <a
                href={demo.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-[12px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
              >
                {demo.externalLabel ?? "打开试玩"}
                <ExternalLink className="h-3 w-3" />
              </a>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function CuttingMatDemos() {
  const [modalDemo, setModalDemo] = useState<{
    url: string;
    title?: string;
    externalUrl?: string;
  } | null>(null);

  const featuredDemo = cuttingMatDemos.find((d) => d.id === "demo-eval-lab") ?? cuttingMatDemos[0];
  const videoDemo = cuttingMatDemos.find((d) => d.mediaType === "video");
  const secondaryDemos = cuttingMatDemos.filter(
    (d) => d.id !== featuredDemo.id && d.id !== videoDemo?.id
  );

  const handleOpenModal = (demo: DemoItem) => {
    if (!demo.embeddedDemoUrl) return;
    setModalDemo({
      url: demo.embeddedDemoUrl,
      title: demo.embeddedDemoTitle ?? `${demo.name} — 在线预览`,
      externalUrl: demo.externalUrl ?? demo.embeddedDemoUrl,
    });
  };

  return (
    <section id="demos" className="relative mx-auto max-w-[1000px] pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="mb-9 flex flex-col items-center text-center">
        <span className="text-[12px] font-semibold tracking-wider text-[#e35342]">
          在线体验
        </span>
        <h2 className="font-display mt-1.5 text-[30px] font-bold tracking-tight text-[#f5ece3] sm:text-[38px]">
          4 个真实可体验的 AI 作品与 Demo
        </h2>
        <p className="mt-2 max-w-xl text-[14px] text-[#b8b0a6]">
          只保留真正可以打开点击体验或在线播放的项目成果，支持站内弹窗与视频直播。
        </p>
      </div>

      {/* 深炭切割垫托板 */}
      <div
        className="jz-cutting-mat-dark relative overflow-hidden rounded-[22px] p-5 sm:p-7"
        style={{ boxShadow: "0 26px 56px -18px rgba(0,0,0,0.85)" }}
      >
        <div className="space-y-6">
          <DemoCard
            demo={featuredDemo}
            featured
            onOpenModal={handleOpenModal}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryDemos.map((demo) => (
              <DemoCard
                key={demo.id}
                demo={demo}
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>

          {videoDemo && (
            <DemoCard
              demo={videoDemo}
              featured
              onOpenModal={handleOpenModal}
            />
          )}
        </div>

        <div className="mt-6 border-t border-[#f5ece3]/15 pt-3.5 text-center text-[11.5px] text-[#f5ece3]/60">
          说明：电商售后客服 Agent 为离线仿真沙箱回放（非线上生产流量），高中英语互动教案已做校名脱敏处理，迎新短片为个人 AIGC 多模态管线作品。
        </div>
      </div>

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
