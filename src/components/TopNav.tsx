"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Mail, MessageCircle, Phone } from "lucide-react";
import { siteProfile } from "@/data/portfolio";

type CopyKey = "phone" | "wechat" | "email" | null;

export function TopNav() {
  const pathname = usePathname();
  const [connectOpen, setConnectOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<CopyKey>(null);

  const isHome = pathname === "/";
  const isWork = pathname?.startsWith("/work");

  const handleCopy = async (text: string, key: Exclude<CopyKey, null>) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <header className="relative z-50 w-full px-4 pt-6 pb-3 md:pt-8 md:pb-4">
      <nav
        aria-label="主导航"
        className="mx-auto flex max-w-[1000px] items-center justify-center gap-8 sm:gap-12"
      >
        <Link
          href="/"
          onClick={() => setConnectOpen(false)}
          className="group relative flex items-center gap-2 text-[15px] font-semibold text-[#f5ece3] transition-colors hover:text-[#e35342]"
        >
          <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
            <circle cx="11.5" cy="12" r="1.9" fill="currentColor" />
            <circle cx="20.5" cy="12" r="1.9" fill="currentColor" />
            <path
              d="M9.5 18.5C12.2 22.8 19.8 22.8 22.5 18.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <span>首页</span>
          {isHome && (
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] rounded-full bg-[#e35342]"
            />
          )}
        </Link>

        <Link
          href="/work"
          onClick={() => setConnectOpen(false)}
          className="relative text-[15px] font-semibold text-[#f5ece3] transition-colors hover:text-[#e35342]"
        >
          全部项目
          {isWork && (
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] rounded-full bg-[#e35342]"
            />
          )}
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setConnectOpen((prev) => !prev)}
            aria-expanded={connectOpen}
            className={`relative cursor-pointer rounded-full border px-4 py-1 text-[14px] font-semibold transition-colors ${
              connectOpen
                ? "border-[#e35342] bg-[#e35342] text-[#fffbf5]"
                : "border-[#f5ece3]/35 bg-[#1e1e1e] text-[#f5ece3] hover:border-[#e35342] hover:text-[#e35342]"
            }`}
          >
            联系我
          </button>

          <AnimatePresence>
            {connectOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setConnectOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="absolute right-0 top-11 z-50 w-[290px] rounded-[16px] border border-[#171717]/15 bg-[#f5ece3] p-4 text-[#171717]"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-[#e35342]">
                    <span>联系方式</span>
                    <span className="text-[#75706a]">可实习 6 个月+</span>
                  </div>

                  <div className="space-y-2 text-[13px]">
                    <button
                      type="button"
                      onClick={() => handleCopy(siteProfile.phone, "phone")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#171717]/12 bg-[#fffbf5] px-3 py-2 text-left transition-colors hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#e35342]" />
                        <span className="text-[11px] text-[#75706a]">手机</span>
                        <span className="font-mono-tech text-[12px] font-medium">
                          {siteProfile.phone}
                        </span>
                      </span>
                      {copiedKey === "phone" ? (
                        <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#171717]/45" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(siteProfile.wechat, "wechat")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#171717]/12 bg-[#fffbf5] px-3 py-2 text-left transition-colors hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5 text-[#5c7a52]" />
                        <span className="text-[11px] text-[#75706a]">微信</span>
                        <span className="font-mono-tech text-[12px] font-medium">
                          {siteProfile.wechat}
                        </span>
                      </span>
                      {copiedKey === "wechat" ? (
                        <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#171717]/45" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(siteProfile.email, "email")}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#171717]/12 bg-[#fffbf5] px-3 py-2 text-left transition-colors hover:border-[#e35342]"
                    >
                      <span className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[#e35342]" />
                        <span className="text-[11px] text-[#75706a]">邮箱</span>
                        <span className="font-mono-tech text-[12px] font-medium">
                          {siteProfile.email}
                        </span>
                      </span>
                      {copiedKey === "email" ? (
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
                        GitHub 主页
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#171717]/45" />
                    </a>
                  </div>

                  {copiedKey && (
                    <p className="mt-2 text-center text-[11px] font-medium text-[#5c7a52]">
                      已复制到剪贴板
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
