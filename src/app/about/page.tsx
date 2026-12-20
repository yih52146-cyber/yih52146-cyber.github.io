import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AboutCompactSection } from "@/components/AboutCompactSection";
import { FooterSection } from "@/components/FooterSection";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 pt-3 sm:px-6 md:px-8">
      <div className="mb-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#f5ece3]/80 transition-colors hover:text-[#e35342]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回首页
        </Link>
      </div>
      <AboutCompactSection />
      <FooterSection />
    </main>
  );
}
