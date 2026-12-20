import { ChineseSealSvg } from "@/components/ArtworkSvgs";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";
import { FooterSection } from "@/components/FooterSection";

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 pt-4 sm:px-6 md:px-8">
      <header className="mb-10 flex flex-col items-center text-center">
        <ChineseSealSvg char="实" sub="WORK" className="h-20 w-14 drop-shadow-lg" />
        <h1 className="font-display mt-4 text-[34px] font-bold leading-tight tracking-tight text-[#f5ece3] sm:text-[44px]">
          全部项目与复盘
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#b8b0a6]">
          可按关注方向筛选 4 个完整项目；每个项目都记录了背景问题、关键取舍、实际结果与评测复盘。
        </p>
      </header>

      <WorkArchiveClient />

      <div className="mt-14">
        <FooterSection />
      </div>
    </main>
  );
}
