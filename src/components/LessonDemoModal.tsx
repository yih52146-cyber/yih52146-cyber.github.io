"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";

interface LessonDemoModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  title?: string;
  externalUrl?: string;
}

/**
 * 站内仿真浏览器预览弹窗：零跳出体验真实互动 Demo（P1 教案 / P6 售后 Agent 攻防剧场）
 */
export function LessonDemoModal({
  open,
  onClose,
  url,
  title = "P1 真实交付示例 · 3:1 CSS Grid 互动网页教案（已脱敏）",
  externalUrl,
}: LessonDemoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d0d0d]/82 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-[1180px] flex-col overflow-hidden rounded-[20px] border border-[#f5ece3]/25 bg-[#1e1e1e] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)]"
          >
            {/* 仿真浏览器顶栏 */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5ece3]/12 bg-[#171717] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#e35342]" />
                  <span className="h-3 w-3 rounded-full bg-[#edbe24]" />
                  <span className="h-3 w-3 rounded-full bg-[#5c7a52]" />
                </div>
                <span className="font-mono-tech text-[11px] text-[#f5ece3]/85 sm:text-[12px]">
                  {title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={externalUrl ?? url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[#f5ece3]/20 bg-[#252422] px-3 py-1.5 text-[11px] text-[#f5ece3] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
                >
                  新窗口全屏打开
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭预览"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#f5ece3]/15 bg-[#252422] text-[#f5ece3] transition-colors hover:border-[#e35342] hover:bg-[#e35342]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 嵌入真实互动 Demo */}
            <iframe
              src={url}
              title={title}
              className="h-full w-full flex-1 bg-[#0c1017]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
