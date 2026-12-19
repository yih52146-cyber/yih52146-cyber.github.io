import { SectionProgressRail } from "@/components/SectionProgressRail";
import { HeroBook } from "@/components/HeroBook";
import { ValuesBlock } from "@/components/ValuesBlock";
import { WorkArtifacts } from "@/components/WorkArtifacts";
import { CuttingMatDemos } from "@/components/CuttingMatDemos";
import { ExtensionsGallery } from "@/components/ExtensionsGallery";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <main className="relative mx-auto max-w-[1160px] px-4 pt-2 sm:px-6 md:px-10">
      <SectionProgressRail />
      <HeroBook />
      <ValuesBlock />
      <WorkArtifacts />
      <CuttingMatDemos />
      <ExtensionsGallery />
      <FooterSection />
    </main>
  );
}
