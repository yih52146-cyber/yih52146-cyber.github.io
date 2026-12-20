"use client";

import { ArrowUp, Check, Copy, ExternalLink, Github, Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { siteProfile } from "@/data/portfolio";
import { SignatureSvg } from "./ArtworkSvgs";

type CopyKey = "phone" | "wechat" | "email" | null;

export function FooterSection() {
  const [copiedKey, setCopiedKey] = useState<CopyKey>(null);

  const handleCopy = async (text: string, key: Exclude<CopyKey, null>) => {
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
    <footer id="connect" className="relative mx-auto max-w-[1000px] pt-4 pb-16">
      <div
        className="rounded-[24px] border border-[#e3dcd2] bg-[#f5ece3] p-6 text-[#171717] sm:p-8"
        style={{ boxShadow: "var(--shadow-book-stack)" }}
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <SignatureSvg className="h-9 w-auto" />
            <h2 className="font-display mt-2 text-[24px] font-bold text-[#171717] sm:text-[26px]">
              欢迎交流 AI 产品实习机会
            </h2>
            <p className="mt-1 text-[13.5px] text-[#555555]">
              {siteProfile.locationMeta}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:min-w-[310px]">
            <button
              type="button"
              onClick={() => handleCopy(siteProfile.phone, "phone")}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-[12px] border border-[#e3d8ca] bg-[#fffbf5] px-4 py-2.5 text-[13px] transition-colors hover:border-[#e35342]"
            >
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#e35342]" />
                <span className="text-[11.5px] text-[#75706a]">手机</span>
                <span className="font-mono-tech font-medium text-[#171717]">
                  {siteProfile.phone}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#75706a]">
                {copiedKey === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    复制
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(siteProfile.wechat, "wechat")}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-[12px] border border-[#e3d8ca] bg-[#fffbf5] px-4 py-2.5 text-[13px] transition-colors hover:border-[#e35342]"
            >
              <span className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-[#5c7a52]" />
                <span className="text-[11.5px] text-[#75706a]">微信</span>
                <span className="font-mono-tech font-medium text-[#171717]">
                  {siteProfile.wechat}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#75706a]">
                {copiedKey === "wechat" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    复制
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy(siteProfile.email, "email")}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-[12px] border border-[#e3d8ca] bg-[#fffbf5] px-4 py-2.5 text-[13px] transition-colors hover:border-[#e35342]"
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#e35342]" />
                <span className="text-[11.5px] text-[#75706a]">邮箱</span>
                <span className="font-mono-tech font-medium text-[#171717]">
                  {siteProfile.email}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#75706a]">
                {copiedKey === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5c7a52]" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    复制
                  </>
                )}
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href={siteProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[12px] bg-[#171717] px-4 py-2.5 text-[12.5px] font-medium text-[#f5ece3] transition-colors hover:bg-[#e35342]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub 主页
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex cursor-pointer items-center gap-1 rounded-[12px] border border-[#171717]/20 bg-[#fffbf5] px-3.5 py-2.5 text-[12.5px] font-medium text-[#171717] transition-colors hover:border-[#e35342] hover:text-[#e35342]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                顶部
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-[12px] text-[#8f8880]">
        © 2026 {siteProfile.name} · 个人实习作品集
      </div>
    </footer>
  );
}
