/**
 * P3 SHEIN 创新挑战赛原创数据可视化 SVG 图表
 * 直观呈现：① 样本外综合得分跃升（0.0220 → 0.2840 → 0.3802）
 *          ② 非全托管精准放行 vs 全托管拦截单位 ROI（3.641 vs 0.966 = 3.77×）
 */
export function P3StrategyChartSvg() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* 左图：消融综合得分跃升 */}
      <div className="rounded-[16px] border border-[#e3dcd2] bg-[#ffffff] p-5">
        <div className="font-mono-tech mb-1 text-[10px] tracking-wider text-[#e35342] uppercase">
          ABLATION SCORE · 4,321 样本外验证集
        </div>
        <h3 className="text-[15px] font-bold text-[#171717]">
          冷启动排序 + 审款综合得分演进
        </h3>

        <svg viewBox="0 0 360 190" className="mt-4 w-full" fill="none" aria-label="P3 综合得分对比图">
          {/* 参考网格线 */}
          <line x1="42" y1="30" x2="342" y2="30" stroke="#ebe5dc" strokeDasharray="3 3" />
          <line x1="42" y1="70" x2="342" y2="70" stroke="#ebe5dc" strokeDasharray="3 3" />
          <line x1="42" y1="110" x2="342" y2="110" stroke="#ebe5dc" strokeDasharray="3 3" />
          <line x1="42" y1="150" x2="342" y2="150" stroke="#171717" strokeWidth="1.2" />

          {/* Y 轴刻度 */}
          <text x="36" y="34" textAnchor="end" fontSize="10" fill="#8a8279" fontFamily="monospace">0.40</text>
          <text x="36" y="74" textAnchor="end" fontSize="10" fill="#8a8279" fontFamily="monospace">0.27</text>
          <text x="36" y="114" textAnchor="end" fontSize="10" fill="#8a8279" fontFamily="monospace">0.13</text>
          <text x="36" y="153" textAnchor="end" fontSize="10" fill="#8a8279" fontFamily="monospace">0.00</text>

          {/* 柱 1: 官方基准 0.0220 */}
          <rect x="64" y="143" width="44" height="7" rx="3" fill="#c9c0b5" />
          <text x="86" y="137" textAnchor="middle" fontSize="10" fontWeight="600" fill="#75706a" fontFamily="monospace">0.0220</text>
          <text x="86" y="168" textAnchor="middle" fontSize="10" fill="#555555">官方基准</text>

          {/* 柱 2: 业务地板 0.0620 */}
          <rect x="134" y="131" width="44" height="19" rx="3" fill="#9c9388" />
          <text x="156" y="125" textAnchor="middle" fontSize="10" fontWeight="600" fill="#555555" fontFamily="monospace">0.0620</text>
          <text x="156" y="168" textAnchor="middle" fontSize="10" fill="#555555">业务地板</text>

          {/* 柱 3: 官方样本内基线 0.2840 */}
          <rect x="204" y="65" width="44" height="85" rx="4" fill="#171717" />
          <text x="226" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="#171717" fontFamily="monospace">0.2840</text>
          <text x="226" y="168" textAnchor="middle" fontSize="10" fill="#555555">官方基线</text>

          {/* 柱 4: 最终样本外 0.3802 */}
          <rect x="274" y="36" width="44" height="114" rx="4" fill="#e35342" />
          <text x="296" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e35342" fontFamily="monospace">0.3802</text>
          <text x="296" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e35342">本方案 v5</text>

          {/* 跃升箭头标注（避开 0.3802 数字） */}
          <path d="M226 43 Q253 18 273 36" stroke="#e35342" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
          <text x="250" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e35342" fontFamily="monospace">+0.0962</text>
        </svg>

        <p className="mt-2 font-mono-tech text-[10.5px] text-[#75706a]">
          整体平均决策损失由 1.3953 降至 1.2106（-13.24%）· 严格 LOBO 时间隔离防穿越
        </p>
      </div>

      {/* 右图：分合作模式业务池 ROI（3.77×）与特征归因 */}
      <div className="rounded-[16px] border border-[#e3dcd2] bg-[#ffffff] p-5">
        <div className="font-mono-tech mb-1 text-[10px] tracking-wider text-[#2754a9] uppercase">
          POOL ROI &amp; ATTRIBUTION · 业务归因
        </div>
        <h3 className="text-[15px] font-bold text-[#171717]">
          单件平均净省代价：3.77× 杠杆差
        </h3>

        <div className="mt-5 space-y-4">
          {/* 非全托管 */}
          <div>
            <div className="mb-1.5 flex items-baseline justify-between text-[12px]">
              <span className="font-semibold text-[#171717]">
                非全托管池 · 精准放行挽救爆品（53/117）
              </span>
              <span className="font-mono-tech font-bold text-[#e35342]">3.641 / 件</span>
            </div>
            <div className="h-6 w-full overflow-hidden rounded-full bg-[#f2ede6]">
              <div className="flex h-full w-[94%] items-center justify-end rounded-full bg-[#e35342] pr-3 font-mono-tech text-[10px] font-bold text-[#fffbf5]">
                3.77× ROI
              </div>
            </div>
          </div>

          {/* 全托管 */}
          <div>
            <div className="mb-1.5 flex items-baseline justify-between text-[12px]">
              <span className="font-medium text-[#555555]">
                全托管池 · 拦截低质品（224/385）
              </span>
              <span className="font-mono-tech font-bold text-[#171717]">0.966 / 件</span>
            </div>
            <div className="h-6 w-full overflow-hidden rounded-full bg-[#f2ede6]">
              <div className="h-full w-[25%] rounded-full bg-[#171717]" />
            </div>
          </div>
        </div>

        {/* 特征权重分布条 */}
        <div className="mt-6 border-t border-dashed border-[#e3dcd2] pt-4">
          <div className="mb-2 flex items-center justify-between text-[12px]">
            <span className="font-semibold text-[#171717]">冷启动特征权重拆分</span>
            <span className="font-mono-tech text-[10.5px] text-[#e35342]">
              商品与供需合占 93.56%
            </span>
          </div>
          <div className="flex h-5 w-full overflow-hidden rounded-full font-mono-tech text-[9px] text-[#fffbf5]">
            <div className="flex w-[38.76%] items-center justify-center bg-[#e35342]" title="属性文本 38.76%">
              38.8%
            </div>
            <div className="flex w-[37.28%] items-center justify-center bg-[#2754a9]" title="类目与供应商 37.28%">
              37.3%
            </div>
            <div className="flex w-[17.52%] items-center justify-center bg-[#edbe24] text-[#171717]" title="价格与供需 17.52%">
              17.5%
            </div>
            <div className="w-[6.44%] bg-[#171717]" title="店铺历史 6.43%" />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[10px] text-[#666666]">
            <span>● 属性文本 38.76%</span>
            <span>● 类目画像 37.28%</span>
            <span>● 价格供需 17.52%</span>
            <span>● 店铺历史 6.43%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
