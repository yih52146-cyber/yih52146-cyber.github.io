"use client";

/**
 * 原创 AI 绘图生成的双色复古木刻版画双侧边饰（Risograph / Linocut 工艺质感）
 * 6 枚手刻印章竖向无缝平铺：麦穗、钢笔方格本、复古浏览器光标、飞鸟花枝、古典天平、花卉菱纹。
 */
export function WoodblockRails() {
  return (
    <>
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-[48px] border-r border-[#e35342]/18 bg-[#141414] md:block"
        style={{
          backgroundImage: "url('/assets/woodblock-rail.png')",
          backgroundRepeat: "repeat-y",
          backgroundSize: "48px auto",
          backgroundPosition: "top center",
        }}
      />
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-40 hidden w-[48px] border-l border-[#e35342]/18 bg-[#141414] md:block"
        style={{
          backgroundImage: "url('/assets/woodblock-rail.png')",
          backgroundRepeat: "repeat-y",
          backgroundSize: "48px auto",
          backgroundPosition: "center -142px",
        }}
      />
    </>
  );
}
