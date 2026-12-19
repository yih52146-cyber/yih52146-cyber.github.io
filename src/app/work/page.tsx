import { ChineseSealSvg } from "@/components/ArtworkSvgs";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";
import { ExtensionsGallery } from "@/components/ExtensionsGallery";
import { FooterSection } from "@/components/FooterSection";

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 pt-4 sm:px-6 md:px-8">
      <header className="mb-10 flex flex-col items-center text-center">
        <ChineseSealSvg char="实" sub="WORK" className="h-20 w-14 drop-shadow-lg" />
        <h1 className="font-display mt-4 text-[36px] font-bold leading-tight tracking-tight text-[#f5ece3] sm:text-[48px]">
          做过的项目与沉淀的方法
        </h1>
        <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-[#b8b0a6]">
          按岗位需要切换下方视角筛选（通用 AI PM、Agent 评测、商业策略或产品原型）；所有项目均按「Why → How → Scope → Eval」统一结构呈现。
        </p>
      </header>

      <WorkArchiveClient />

      <div className="mt-20">
        <ExtensionsGallery />
      </div>

      <FooterSection />
    </main>
  );
}
