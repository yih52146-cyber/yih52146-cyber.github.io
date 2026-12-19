"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Mail } from "lucide-react";
import { siteProfile } from "@/data/portfolio";

export function TopNav() {
  const pathname = usePathname();
  const [connectOpen, setConnectOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isAbout = pathname?.startsWith("/about");
  const isWork = pathname?.startsWith("/work");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header className="relative z-50 w-full px-4 pt-6 pb-3 md:pt-8 md:pb-4">
      <nav
        aria-label="主导航"
        className="mx-auto flex max-w-[1120px] items-center justify-center gap-7 sm:gap-10"
      >
        <Link
          href="/"
          onClick={() => setConnectOpen(false)}
          aria-label="返回首页"
          className="group relative flex h-8 w-8 items-center justify-center text-[#f5ece3] transition-transform hover:scale-110"
        >
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="11.5" cy="12" r="1.8" fill="currentColor" />
            <circle cx="20.5" cy="12" r="1.8" fill="currentColor" />
            <path
              d="M9.5 18.5C12.2 22.8 19.8 22.8 22.5 18.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </Link>

        <Link
          href="/about"
          onClick={() => setConnectOpen(false)}
          className="font-hand relative text-[21px] leading-none text-[#f5ece3] transition-colors hover:text-[#e35342]"
        >
          about
          {isAbout && (
            <svg viewBox="0 0 70 10" className="absolute -bottom-2 left-0 h-2.5 w-full" fill="none">
              <path d="M2 6C20 2 46 2 68 7" stroke="#e35342" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          )}
        </Link>

        <Link
          href="/work"
          onClick={() => setConnectOpen(false)}
          className="font-hand relative text-[21px] leading-none text-[#f5ece3] transition-colors hover:text-[#e35342]"
        >
          Work
          {isWork && (
            <svg viewBox="0 0 70 10" className="absolute -bottom-2 left-0 h-2.5 w-full" fill="none">
              <path d="M2 7C22 2 48 2 68 6" stroke="#e35342" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          )}
        </Link>

        {/* Connect 互动展开触发器 */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setConnectOpen((prev) => !prev)}
            aria-expanded={connectOpen}
            className="font-hand relative cursor-pointer text-[21px] leading-none text-[#f5ece3] transition-colors hover:text-[#e35342]"
          >
            Connect
            <AnimatePresence>
              {connectOpen && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2"
                >
                  <svg viewBox="0 0 96 42" className="h-full w-full" fill="none">
                    <ellipse cx="48" cy="21" rx="43" ry="17" stroke="#f5ece3" strokeWidth="1.8" />
                    <path d="M35 2L32 -3M48 1V-5M61 2L64 -3" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {connectOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setConnectOpen(false)} aria-hidden="true" />
                <motion.div
                  initial={{ opacity: 0, y: -8, rotate: -1, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="absolute right-0 top-10 z-50 w-[292px] rounded-[16px] border border-[#171717]/15 bg-[#f5ece3] p-4 text-[#171717]"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="font-mono-tech mb-2.5 flex items-center justify-between text-[10px] tracking-wider text-[#e35342] uppercase">
                    <span>CONTACT &amp; DEMOS</span>
                    <span>6M+ INTERN</span>
                  </div>

                  <div className="space-y-2 text-[13px]">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#171717]/12 bg-[#fffbf5] px-3 py-2 text-left transition-colors hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2 font-mono-tech text-[12px]">
                        <Mail className="h-3.5 w-3.5 text-[#e35342]" />
                        {siteProfile.email}
                      </span>
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#171717]/45" />
                      )}
                    </button>

                    <a
                      href={siteProfile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-[10px] border border-[#171717]/12 bg-[#fffbf5] px-3 py-2 transition-colors hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <Github className="h-3.5 w-3.5" />
                        GitHub · yih52146-cyber
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#171717]/45" />
                    </a>

                    <div className="border-t border-dashed border-[#d9cdc0] pt-2">
                      <div className="font-mono-tech mb-1.5 text-[10px] text-[#75706a]">
                        3 个可点击在线 Demo
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        <a
                          href={siteProfile.evalLabUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-[9px] bg-[#171717] px-3 py-2 font-mono-tech text-[11px] text-[#f5ece3] transition-colors hover:bg-[#e35342]"
                        >
                          <span>P6 零 Key 在线评测看板</span>
                          <span>↗</span>
                        </a>
                        <a
                          href={siteProfile.examSprintUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-[9px] border border-[#171717]/15 bg-[#fffbf5] px-3 py-2 font-mono-tech text-[11px] text-[#171717] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
                        >
                          <span>P2 考前速成工作台（12 题）</span>
                          <span>↗</span>
                        </a>
                        <a
                          href={siteProfile.lessonDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-[9px] border border-[#e35342]/35 bg-[#fff6f4] px-3 py-2 font-mono-tech text-[11px] text-[#e35342] transition-colors hover:bg-[#e35342] hover:text-[#fffbf5]"
                        >
                          <span>P1 互动网页教案（已脱敏）</span>
                          <span>↗</span>
                        </a>
                      </div>
                    </div>
                  </div>
                  {copied && (
                    <p className="mt-2 text-center font-mono-tech text-[11px] text-[#5c7a52]">
                      已复制邮箱至剪贴板
                    </p>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}
