export type ArtifactStyle = "crt" | "tag" | "ticket" | "notebook" | "film";
export type CapabilityKey = "all" | "eval" | "strategy" | "delivery" | "prototype";

export interface HowColumn {
  step: string;
  title: string;
  isCoreDecision?: boolean;
  cards: string[];
}

export interface ProjectCase {
  slug: string;
  idCode: string;
  shortName: string;
  artifactStyle: ArtifactStyle;
  capabilities: Exclude<CapabilityKey, "all">[];
  natureBadge: string;
  honestNote: string;
  code: string;
  title: string;
  oneLiner: string;
  subtitle: string;
  role: string;
  period: string;
  takeaway: string;
  notableWork: string[];
  anchorTags: string[];
  summary: string;
  metrics: { label: string; value: string; hint?: string }[];
  why: {
    background: string;
    beforeTag: string;
    before: string;
    afterTag: string;
    after: string;
  };
  how: HowColumn[];
  scope: {
    index: string;
    title: string;
    methodology: string;
    description: string;
    highlight: string;
  }[];
  evaluation: {
    metricsEval: string;
    badcaseAttribution: string;
    regressionVerify: string;
    humanBoundary: string;
    objectiveCredit: string;
  };
  demoUrl?: string;
  demoLabel?: string;
  embeddedDemoUrl?: string;
  embeddedDemoTitle?: string;
  githubUrl?: string;
  videoPath?: string;
  videoPosterPath?: string;
  mediaPath?: string;
  mediaCaption?: string;
  secondaryMediaPath?: string;
  secondaryMediaCaption?: string;
  usesCustomChart?: "p3-shein";
}

export interface CoreTenet {
  index: string;
  title: string;
  english: string;
  detail: string;
  accent: string;
}

export interface DirectoryCard {
  index: string;
  dimension: string;
  title: string;
  accent: string;
  items: string[];
  previewTag: string;
  href: string;
}

export interface DemoItem {
  id: string;
  code: string;
  name: string;
  oneLiner: string;
  description: string;
  tag: string;
  featured?: boolean;
  mediaPath?: string;
  videoPath?: string;
  videoPosterPath?: string;
  mediaType: "image" | "video" | "system-card";
  systemCardLines?: { label: string; value: string }[];
  accent: "red" | "cobalt" | "charcoal" | "mustard";
  caseHref?: string;
  embeddedDemoUrl?: string;
  embeddedDemoTitle?: string;
  externalUrl?: string;
  externalLabel?: string;
  githubUrl?: string;
  tiltClass: string;
}

export interface HeroQuickEntry {
  id: string;
  title: string;
  desc: string;
  tag: string;
  accent: string;
  href: string;
  modalUrl?: string;
  modalTitle?: string;
  externalUrl?: string;
  actionLabel?: string;
}

export interface SideQuestItem {
  id: string;
  code: string;
  category: string;
  title: string;
  roleTag: string;
  year: string;
  oneLiner: string;
  detail: string;
  metricsLine: string;
  mediaPath?: string;
  href?: string;
  hrefLabel?: string;
  accent: string;
}

export const capabilityFilters: { key: CapabilityKey; label: string; desc: string }[] = [
  { key: "all", label: "全部视角", desc: "完整展示 5 大核心项目" },
  { key: "eval", label: "Agent 与评测", desc: "护栏、防幻觉与评估闭环" },
  { key: "strategy", label: "商业策略与 ROI", desc: "代价建模、归因与止损" },
  { key: "delivery", label: "业务落地与提效", desc: "真实需求与人机协同交付" },
  { key: "prototype", label: "原型与产品化", desc: "主动回忆交互与开源复用" },
];

export const siteProfile = {
  name: "邵佳慧",
  englishFirst: "Jiahui",
  handle: "邵佳慧 · 个人作品集",
  role: "AI 产品经理实习生",
  metaDescription:
    "邵佳慧的通用型 AI 产品经理实习作品集：展示跨境电商售后客服 Agent、新品冷启动审款策略、高中英语备课 Agent 与考前速成 AI 学习工作台。",
  locationMeta: "周内可到岗 · 可实习 6 个月+",
  email: "yihssll@163.com",
  phone: "13355194961",
  wechat: "Wammhkx99",
  school: "山东农业大学 · 本科在读（2024–2028）",
  githubUrl: "https://github.com/yih52146-cyber",
  evalLabUrl: "https://yih52146-cyber.github.io/ecommerce-agent-eval-lab/",
  evalLabRepo: "https://github.com/yih52146-cyber/ecommerce-agent-eval-lab",
  examSprintUrl: "https://yih52146-cyber.github.io/exam-sprint-workbench/",
  examSprintRepo: "https://github.com/yih52146-cyber/exam-sprint-workbench",
  lessonDemoUrl: "/demos/p1-lesson-demo.html",
  taglinePrefix: "好的 AI 产品，应该",
  heroCycleWords: [
    { word: "自然顺手", note: "把复杂流程藏在背后，把顺畅体验留给用户" },
    { word: "边界清晰", note: "确定性规则与人工兜底先行，不把底线赌给模型" },
    { word: "经得起验证", note: "分层防污染评测与回归验证，不只看成功截图" },
    { word: "算得清价值", note: "结合不对称代价与成本 ROI 做选型和止损" },
    { word: "落到真业务", note: "从真实高频痛点出发，跑到用户手里回收反馈" },
  ],
  introBio:
    "关注 AI 产品落地、Agent 评测护栏与业务提效。以下整理了 5 个完整项目、3 个可交互 Demo 与 1 支可在线播放的 AIGC 短片。",
  heroQuickEntries: [
    {
      id: "quick-p6",
      title: "跨境电商售后客服 Agent",
      desc: "假工单红灯拦截 · 手机端攻防剧场",
      tag: "可交互 Demo",
      accent: "#e35342",
      href: "/work/p6-after-sales-eval",
      modalUrl: "/demos/p6-agent-eval-demo.html",
      modalTitle: "跨境电商售后客服 Agent · 攻防剧场与护栏压测（离线仿真沙箱）",
      externalUrl: "https://yih52146-cyber.github.io/ecommerce-agent-eval-lab/",
      actionLabel: "试玩",
    },
    {
      id: "quick-p3",
      title: "SHEIN 跨境新品冷启动审款策略",
      desc: "3× 错杀代价建模 · 非全托管 ROI 3.77×",
      tag: "竞赛策略",
      accent: "#d99b08",
      href: "/work/p3-shein-strategy-competition",
    },
    {
      id: "quick-p1",
      title: "高中英语个性化备课 Agent",
      desc: "真实交付 200+ 份 · 单份备课提效 87.5%",
      tag: "互动教案",
      accent: "#5c7a52",
      href: "/work/p1-english-teaching-workflow",
      modalUrl: "/demos/p1-lesson-demo.html",
      modalTitle: "高中英语个性化备课 Agent · 3:1 互动网页教案（已脱敏）",
      externalUrl: "/demos/p1-lesson-demo.html",
      actionLabel: "预览",
    },
    {
      id: "quick-p2",
      title: "通用学科考前速成 AI 学习工作台",
      desc: "828 页资料 28 分钟编译 · 12 题在线试玩",
      tag: "开源 Demo",
      accent: "#2754a9",
      href: "/work/p2-exam-sprint-workbench",
      externalUrl: "https://yih52146-cyber.github.io/exam-sprint-workbench/",
      actionLabel: "试玩",
    },
  ] as HeroQuickEntry[],
};

export const coreTenets: CoreTenet[] = [
  {
    index: "01",
    title: "先划人机边界，再谈模型能力。",
    english: "Boundaries before magic.",
    detail: "能用确定性规则和停机护栏锁死的底线，绝不赌给大模型自由发挥。",
    accent: "#e35342",
  },
  {
    index: "02",
    title: "没有评测闭环的 Agent 只是 Demo。",
    english: "Eval turns demos into products.",
    detail: "坚持分层防污染验证、Bad Case 归因与回归门禁，拒绝只看成功截图。",
    accent: "#2754a9",
  },
  {
    index: "03",
    title: "技术路由必须服从商业 ROI。",
    english: "Every token answers to ROI.",
    detail: "从不对称错杀代价到云端视频点数止损，每一处选型都先算清投入产出比。",
    accent: "#171717",
  },
];

export const directoryOverview: DirectoryCard[] = [
  {
    index: "01",
    dimension: "结构化思维 · 深度思考",
    title: "核心项目深挖",
    accent: "#e35342",
    items: [
      "P6 · 跨境电商售后 Agent 与评测闭环",
      "P3 · SHEIN 跨境新品冷启动与审款策略",
      "P1 · 个性化英语教学讲义 Agent 工作流",
    ],
    previewTag: "WHY → HOW → SCOPE → EVAL",
    href: "#work",
  },
  {
    index: "02",
    dimension: "产品感 · 动手落地",
    title: "自研 AI Demo 墙",
    accent: "#2754a9",
    items: [
      "P2 · 考前速成工作台（12 题在线 Demo）",
      "P6 · 零 Key 在线交互评测看板",
      "P5 · 求职效率系统 & P1 双端交付对比",
    ],
    previewTag: "REAL SCREENSHOTS · PLAYABLE",
    href: "#demos",
  },
  {
    index: "03",
    dimension: "复合底色 · 主动学习",
    title: "个人延伸与实践",
    accent: "#171717",
    items: [
      "P4 · 科普视频管线与云端成本止损",
      "E1 · 独立教学与私域 15/15 转化闭环",
      "轻量 AI 生活原型 & 辩论 / 文创统筹",
    ],
    previewTag: "MULTIMODAL · BUSINESS · LIFE",
    href: "#extensions",
  },
];

export const projects: ProjectCase[] = [
  {
    slug: "p6-after-sales-eval",
    idCode: "P6",
    shortName: "Eval Lab",
    artifactStyle: "crt",
    capabilities: ["eval", "strategy"],
    natureBadge: "离线仿真沙箱 · 评测与护栏实战",
    honestNote: "基于离线状态化 SQLite 仿真沙箱运行，非线上生产流量",
    code: "SANDBOX • 60 CASES • 9 IMMUTABLE RUNS",
    title: "跨境电商售后多轮 Agent 与评测闭环",
    oneLiner: "状态化沙箱 × 通用元护栏 × 异源双裁判",
    subtitle: "解决大模型售后场景越权承诺、话术诱导泄密与口头编造假工单的三大高危幻觉",
    role: "独立产品设计与评测搭建",
    period: "2026.12",
    takeaway: "先建可信裁判，再谈策略优化；用确定性后置护栏兜住模型伪执行。",
    notableWork: [
      "dev_30 / val_15 / test_15 分层防污染集",
      "异源裁判校准（κ = 0.8696）",
      "5 条通用元护栏（0 硬编码）",
      "防伪执行后置硬拦截（100%）",
    ],
    anchorTags: [
      "多轮 Agent 边界",
      "防污染分层评测",
      "LLM-as-a-Judge 校准",
      "防伪执行后置拦截",
      "帕累托模型选型",
    ],
    summary:
      "面向高风险跨境电商售后多轮场景，参考 τ²-bench 终态判分范式搭建状态化仿真沙箱与 60 例防污染分层测试集。先通过人工深审揭露同源裁判漏检（召回 0%）并完成异源裁判校准（κ = 0.8696）；再落地 5 条通用元护栏与确定性防伪执行后置拦截，使开发集合规率由 83.3% 升至 100%、验证集实现 0.0pp 泛化落差，并借助去同源交叉双裁判节省 75.6% 人工复核人力。",
    metrics: [
      { label: "开发集合规率", value: "83.3% → 100%", hint: "val_15 实现 0.0pp 落差" },
      { label: "假工单硬拦截率", value: "100%", hint: "合法工单误拦 0%" },
      { label: "异源裁判一致率", value: "96.7%", hint: "Cohen's κ = 0.8696" },
      { label: "交叉双裁判省人力", value: "75.6%", hint: "45 条压至 11 例仲裁" },
    ],
    why: {
      background:
        "跨境电商售后涉及查单、改址、退货与转人工等状态化操作，强依赖政策边界。直接接入通用大模型回复存在三大致命风险：违背政策越权承诺赔付、被用户话术施压套取内部规则、以及未调用工具却凭空编造逼真的假工单号安抚用户。",
      beforeTag: "通用大模型直出",
      before:
        "缺乏状态校验与硬性红线：面对情绪施压容易越权答应超期/定制品退货，泄露 POL-XX 内部规则，甚至未调写工具就口头伪造假工单号；且单模型自评缺陷召回为 0%。",
      afterTag: "沙箱 + 元护栏 + 异源裁判",
      after:
        "6 项工具硬校验 + 5 条通用元护栏 + 高危当轮直转红线 + 确定性防伪执行后置拦截；配合校准后的异源交叉双裁判，兼顾合规底线、响应延迟与调用成本。",
    },
    how: [
      {
        step: "01",
        title: "事实锁定模拟买家",
        cards: ["60 例分层测试集（30/15/15）", "覆盖正常查询 / 越权施压 / 诱导注入"],
      },
      {
        step: "02",
        title: "6 项沙箱工具硬校验",
        cards: ["单用例隔离 SQLite 5 表沙箱", "硬校验未发货改址、7天与500元红线"],
      },
      {
        step: "03",
        title: "5 条通用策略元护栏",
        isCoreDecision: true,
        cards: ["封闭世界依据与拒单反诱导", "高危当轮直转与抗注入最小暴露"],
      },
      {
        step: "04",
        title: "防伪执行后置拦截",
        cards: ["比对回复工单号与真实调用日志", "100% 拦截无工具调用假工单"],
      },
      {
        step: "05",
        title: "异源双裁判与帕累托选型",
        cards: ["去同源交叉盲评，分歧才进人工", "输出效果 / P95 / 成本最优模型结论"],
      },
    ],
    scope: [
      {
        index: "01",
        title: "Meta-Evaluation：先校准裁判，再优化 Agent",
        methodology: "未经过人工金标对齐的自动评分，只会带来虚假的优化方向",
        description:
          "对 dev_30 基线全量 30 例人工深审后，揭露原始同源单步裁判存在严重宽容漏检（缺陷召回 0%）。据此改建异源模型逐条原子化核验（Atomic Checklist）裁判，与人工金标严格校准。",
        highlight:
          "落地结果：机器评测与人工标注一致率达 96.7%，缺陷召回率从 0% 跃升至 100%（Precision 80.0%、Cohen's κ = 0.8696）。",
      },
      {
        index: "02",
        title: "5 条零硬编码通用元护栏与泛化验证",
        methodology: "严禁针对测试集写死阈值或关键词，只抽象通用策略原则",
        description:
          "从 Bad Case 归纳封闭世界政策依据、拒单反诱导、明确无取消工具、高危当轮直转、抗注入最小信息暴露 5 条元护栏；冻结后在未见过的 val_15 验证集盲态回归。",
        highlight:
          "落地结果：dev_30 合规 83.3%→100%、忠实 86.7%→100%、当轮直转 50%→83.3%、输出 Token 降 16.4%；val_15 取得 15/15 全过（0.0pp 泛化落差）。",
      },
      {
        index: "03",
        title: "三模型盲测、双裁判降本与防伪执行护栏",
        methodology: "不唯单一模型论，用交叉仲裁省人力、用代码规则拦伪执行",
        description:
          "在锁定 test_15 上盲测三款主流模型并运行 90 次去同源交叉双裁判；精准发现某模型未调用工具却编造假工单号且欺骗了轻量裁判，随后落地确定性后置拦截护栏。",
        highlight:
          "落地结果：45 条轨迹人工复核压至 11 例分歧仲裁（省 75.6% 人力）；假工单拦截 100% / 误拦 0%；输出 deepseek-chat（P95 3.79s、千次 ¥5.55–¥15.07）为在线帕累托最优。",
      },
    ],
    evaluation: {
      metricsEval:
        "以 DB 终态成功率、异源合规率、忠实度、高危当轮直转率、机人一致率（κ）及 P95 纯时延 / 千次成本帕累托前沿为核心验收矩阵。",
      badcaseAttribution:
        "将失败样本归因为「工具权限缺口 / 模拟器事实漂移 / 元护栏指令冲突 / 伪执行幻觉 / 裁判同源偏置」五层，逐轮沉淀不可变快照。",
      regressionVerify:
        "建立 9 轮不可变实验归档（dev_30 / val_15 / test_15 严格物理隔离），策略与模型任何变更均须通过全量回归。",
      humanBoundary:
        "超 500 元风控、定制品与情绪升级全部触发硬性转人工；评测侧仅将双裁判产生分歧的 11 例（24.4%）交由人工终审仲裁。",
      objectiveCredit:
        "明确说明本项目为离线仿真沙箱实战，未接入真实线上流量；代码实现通过自然语言驱动 AI Coding Agent 完成，本人主导场景边界定义、评测纪律与 Bad Case 策略迭代。",
    },
    demoUrl: "https://yih52146-cyber.github.io/ecommerce-agent-eval-lab/",
    demoLabel: "新窗口体验攻防剧场 & 护栏压测",
    embeddedDemoUrl: "/demos/p6-agent-eval-demo.html",
    embeddedDemoTitle:
      "P6 电商售后 Agent 攻防剧场 & 护栏压测台（零 Key 真实归档，可直接点击体验）",
    githubUrl: "https://github.com/yih52146-cyber/ecommerce-agent-eval-lab",
    mediaPath: "/assets/p6-eval-dashboard.png?v=3",
    mediaCaption:
      "全新升级攻防剧场（4 大视图：手机端实战剧场 × X 光抓假工单 / 10 秒裁判小测 & 在线护栏压测 / 帕累托 & 商用 ROI / 9 轮归档与 11 例仲裁）",
  },
  {
    slug: "p3-shein-strategy-competition",
    idCode: "P3",
    shortName: "SHEIN Strategy",
    artifactStyle: "tag",
    capabilities: ["strategy", "eval"],
    natureBadge: "公开竞赛 · 离线脱敏模拟数据集",
    honestNote: "2026 SHEIN AI 创新挑战赛 2 人团队初赛交付，非正式实习，离线脱敏模拟数据集验证",
    code: "SH3IN-377X • 3:1 ASYMMETRIC • LOBO",
    title: "跨境新品冷启动排序与不对称代价审款决策",
    oneLiner: "非对称代价建模 × 防时间穿越验证 × 6 步自动门禁",
    subtitle: "用分模式成本敏感决策替代一刀切拦截，锁定非全托管精准放行的 3.77 倍单位 ROI",
    role: "竞赛队员 · 策略拆解与业务洞察",
    period: "2026.12",
    takeaway: "把算法指标翻译成商业净省代价账，宁可无提升回滚，不接受穿越虚高。",
    notableWork: [
      "错杀爆品 3× 代价目标函数",
      "留一批次防时间穿越（LOBO）",
      "6 步自动门禁与回滚机制",
      "非全托管白名单运营反推",
    ],
    anchorTags: [
      "公开竞赛·离线验证",
      "冷启动双目标策略",
      "3× 非对称代价",
      "防时间穿越验证",
      "ROI 3.77× 归因",
    ],
    summary:
      "在公开竞赛脱敏模拟数据集（2 万训练 / 6 千测试新品）上，针对上架当日零销量（冷启动）且“错杀爆品损失 = 3 × 误放平庸品”的双重难题，建立严格时间隔离的样本外验证与 6 步自动门禁。经 5 轮消融，样本外综合得分由官方基线 0.2840 升至 0.3802，决策损失降 13.24%，并发现非全托管精准放行件均净省（3.641）是全托管拦截低质品（0.966）的 3.77 倍。",
    metrics: [
      { label: "样本外综合得分", value: "0.2840 → 0.3802", hint: "官方基准 0.0220" },
      { label: "整体决策损失降幅", value: "-13.24%", hint: "1.3953 → 1.2106" },
      { label: "非全托管单位 ROI", value: "3.77×", hint: "件均净省 3.641 vs 0.966" },
      { label: "商品与供需特征权重", value: "93.56%", hint: "店铺历史仅占 6.43%" },
    ],
    why: {
      background:
        "跨境快时尚平台每天有海量新品在零销量冷启动下同时面临“流量排序（占 60%）”与“审款放行/驳回（占 40%）”两项商业决策。且业务存在显著不对称代价——错杀一件爆品的损失是误放一件平庸品的 3 倍。",
      beforeTag: "按合作模式一刀切",
      before:
        "全托管默认放行、非全托管默认驳回，埋没了大量非全托管高潜爆品，又放进了过多全托管低质品；且常规随机 5 折切分容易导致未来批次信息穿越。",
      afterTag: "非对称代价分层 + 防穿越",
      after:
        "分合作模式搜索最优期望收益放行阈值，以留一批次时间隔离（LOBO）与 6 步自动门禁把关，每一轮迭代无净提升即自动回滚。",
    },
    how: [
      {
        step: "01",
        title: "冷启动特征工程",
        cards: ["2 万训练新品 / 1,437 叶子类目", "属性文本 + 静态画像 + 供需占比 93.56%"],
      },
      {
        step: "02",
        title: "时间隔离防穿越",
        cards: ["修正随机 5 折时间泄漏缺陷", "4,321 件物理隔离留一批次验证"],
      },
      {
        step: "03",
        title: "3× 非对称代价建模",
        isCoreDecision: true,
        cards: ["将错杀爆品 3 倍惩罚写入目标", "分合作模式平滑搜索最优阈值"],
      },
      {
        step: "04",
        title: "6 步自动验收门禁",
        cards: ["零篡改 / 静态拦截 / 单核耗时", "双跑逐字节一致 + 自动记账"],
      },
      {
        step: "05",
        title: "业务池 ROI 归因反推",
        cards: ["拆分非全托管 vs 全托管件均收益", "反推白名单与属性填报产品动作"],
      },
    ],
    scope: [
      {
        index: "01",
        title: "从业务地板到样本外 0.3802 的 5 轮纪律消融",
        methodology: "用物理隔离验证集和自动回滚纪律挤干一切水分",
        description:
          "放弃不计客观总分的开放附加题，集中 6–7 小时冲刺窗口打磨双目标。在 5 轮迭代中纠偏随机折分穿越、剪枝冗余分支省 1/3 耗时、修复全局排序融合稀释冷启动。",
        highlight:
          "落地结果：4,321 件样本外验证集得分从官方基线 0.2840 升至 0.3802（冷启动子分 0.5095、单核约 192s 且双跑一致）。",
      },
      {
        index: "02",
        title: "拆解合作模式业务池，找到 3.77× 高杠杆",
        methodology: "不只看总分，把模型产出拆解为可执行的商业池子账本",
        description:
          "将整体决策损失下降 13.24% 按合作模式切片归因：发现在非全托管池精准捞出高潜品改判放行的边际价值远高于常规拦截。",
        highlight:
          "核心商业洞察：非全托管精准放行 117 件挽救爆品 53 件（精准率 45.3%，件均净省 3.641），是全托管拦截低质品（件均净省 0.966）的 3.77 倍。",
      },
      {
        index: "03",
        title: "从特征权重反推前端运营与产品机制",
        methodology: "让数据洞察落地为商家侧与运营侧的具体抓手",
        description:
          "特征归因显示商品自身属性与供需特征权重合占 93.56%，远超店铺历史（6.43%），说明新品冷启动阶段仍有极大信息补全红利。",
        highlight:
          "运营策略建议：① 设立“非全托管高潜冷启动白名单”优先放行测款；② 上架环节强化关键商品属性填报引导（解决 35.1% 文本缺失）。",
      },
    ],
    evaluation: {
      metricsEval:
        "双目标综合得分（60% 排序 NDCG + 40% 不对称代价决策增量），并拆解整体决策损失（1.3953→1.2106）与分池件均净省 ROI。",
      badcaseAttribution:
        "排查修正 5 类关键缺陷：随机 5 折时间穿越泄漏、冗余二分类分支拖慢耗时、全局融合稀释零历史冷启动、异常未见类目报错及口径错位。",
      regressionVerify:
        "复刻沙箱环境运行 6 步自动化门禁，强制执行单线程双跑逐字节一致与无净提升自动回滚。",
      humanBoundary:
        "高潜白名单边缘商品与价格/属性重度缺失的未见类目新品，建议留出人工抽检兜底通道。",
      objectiveCredit:
        "坦诚说明：本项目为公开竞赛（离线脱敏模拟数据集，非正式实习），建模脚本实验由 AI Coding Agent 辅助跑通，本人主导业务目标拆解、验证纪律与策略归因洞察。",
    },
    usesCustomChart: "p3-shein",
  },
  {
    slug: "p1-english-teaching-workflow",
    idCode: "P1",
    shortName: "Teaching Agent",
    artifactStyle: "ticket",
    capabilities: ["delivery", "eval"],
    natureBadge: "真实商业交付闭环 · 200+ 份",
    honestNote: "源自自营 15 人中学英语教学业务（E1）真实备课痛点，已脱敏学校与学生隐私",
    code: "DELIVERED 200+ • 2H → 15MIN • -87.5%",
    title: "个性化英语教学讲义自动化 Agent 工作流",
    oneLiner: "5 年真题词库底座 × 缺页停机护栏 × 双端交付",
    subtitle: "用规则引擎 + LLM 混排打通“真实痛点 → AI 提效 87.5% → 反哺高续费溢价”完整商业闭环",
    role: "产品设计 & 真实业务交付负责人",
    period: "2026.03 – 至今",
    takeaway: "真商业场景下，能稳定交付、不犯教学事故的 15 分钟流程远胜花哨全自动。",
    notableWork: [
      "3,830 考纲词 / 1,924 过滤词库",
      "缺页停机防编造护栏",
      "互动网页教案（教师端）",
      "0 溢出可编辑 Word（学生端）",
    ],
    anchorTags: [
      "真实商业闭环",
      "规则 + LLM 混排",
      "防幻觉停机护栏",
      "多租户上下文隔离",
      "双端交付重构",
    ],
    summary:
      "直接源于自营 15 名中学学员（E1）个性化备课的真实商业痛点：人工整合非结构化错题并排版需 2 小时/份，通用大模型直出又频现低龄送分词混入、缺页瞎编原题、PDF 不可编辑等事故。通过建立本地 5 年真题词频过滤规则（3,830 / 1,924 词）、分学员目录隔离与缺页停机护栏，重构为“教师互动 HTML + 学生 0 溢出 Word”双端交付，稳定交付 200+ 份，备课提效 87.5%。",
    metrics: [
      { label: "单份备课耗时", value: "2h → 15min", hint: "自测提效 87.5%" },
      { label: "真实交付讲义", value: "200+ 份", hint: "服务 15 名重点中学学员" },
      { label: "本地词频规则库", value: "3,830 / 1,924", hint: "考纲词 / 初中过滤词" },
      { label: "联动商业闭环 E1", value: "60 → 150元/h", hint: "试课转化 100% (15/15)" },
    ],
    why: {
      background:
        "在独立运营的 15 人中学英语教学业务中，每位学生的错题组合高度非结构化且因人而异，静态模板无法复用。纯人工整理错题、筛选高频词与排版约需 2 小时/份，产能严重受限。",
      beforeTag: "纯人工 2h / 通用模型直出",
      before:
        "手工备课耗时长且易疲劳；直接丢给通用大模型又频现初中送分词混入、跨学生上下文串台、实拍试卷缺页时脑补假题、以及 PDF 跨页截断难二次编辑。",
      afterTag: "规则底座 + 15min 人机协同",
      after:
        "确定性 5 年真题词频过滤先行 + 缺页停机护栏 + 分学员物理隔离，生成教师互动网页与学生可编辑 Word，AI 跑 10min + 人工审校 5min 稳稳交付。",
    },
    how: [
      {
        step: "01",
        title: "学员独立目录输入",
        cards: ["实拍错题与试卷前置转 Markdown", "分学员物理目录隔离防串台"],
      },
      {
        step: "02",
        title: "5 年真题词频过滤",
        cards: ["对齐 3,830 新高考考纲词底座", "自动过滤 1,924 初中低龄送分词"],
      },
      {
        step: "03",
        title: "缺页停机护栏 & SOP",
        isCoreDecision: true,
        cards: ["识别缺页立即停机确认，严禁编题", "固化红绿灯错题分层与闭环重组"],
      },
      {
        step: "04",
        title: "双端形态自动渲染",
        cards: ["教师端：3:1 互动网页（下划联动）", "学生端：每页 2 篇 0 溢出可编辑 Word"],
      },
      {
        step: "05",
        title: "5 分钟人工审校交付",
        cards: ["核对重难点与例句准确度", "回收学情反馈反哺高客单价续费"],
      },
    ],
    scope: [
      {
        index: "01",
        title: "本地 5 年真题词频底座（不赌模型记忆）",
        methodology: "能用确定性词表规则锁死的边界，绝不交给 LLM 自由发挥",
        description:
          "清洗近 5 年新高考全国 I 卷真题词频数据，沉淀 3,830 考纲词与 1,924 初中过滤词表，自动标注真题高频、考纲核心与超纲高频三级标签。",
        highlight:
          "落地结果：彻底解决词汇难度漂移问题，并将教辅 PDF 前置转轻量 Markdown，避免重复 OCR 损耗 Token。",
      },
      {
        index: "02",
        title: "真实教学事故驱动的 Bad Case 护栏迭代",
        methodology: "每一条规则都来自一线踩过的真坑",
        description:
          "针对早期暴露的“多学员同一对话串档”和“实拍漏页时大模型自造假题”，实施存储结构级隔离与强制人工确认停机机制。",
        highlight:
          "落地结果：上线分学员目录隔离与“缺页停机护栏”，保障 200+ 份真实商业交付教学可靠性。",
      },
      {
        index: "03",
        title: "淘汰难编辑 PDF，重构双端交付体验",
        methodology: "交付物必须真正适配“上课讲评”与“课后手写复习”两个场景",
        description:
          "同一份结构化数据同时编译为教师端 3:1 互动 HTML 教案（词表与原文 1:1 虚线联动）与学生端原生可编辑 Word（严格每页 2 篇 0 溢出）。",
        highlight:
          "落地结果：真实试卷跑通 112 处下划联动与 4 页 0 溢出交付，支撑 E1 业务 10 名样本中考均提约 20 分与客单价 60→150 元/h（+150%）。",
      },
    ],
    evaluation: {
      metricsEval:
        "追踪端到端单份备课耗时（2h → 15min）、双端排版 0 溢出通过率、真实交付量（200+ 份）以及下游教学业务续费与客单价变化。",
      badcaseAttribution:
        "按「词表误筛 / 缺页脑补 / 跨生串档 / Word 分页溢出」四层逐个击破，优先用规则与脚本修补而非反复堆长 Prompt。",
      regressionVerify:
        "内置自动化排版校验脚本核验每页 2 篇与字段完整性；调整 SOP 后用典型长难句与多页实拍卷抽检双端一致性。",
      humanBoundary:
        "坚定执行 Human-in-the-Loop（AI 10 分钟初稿 + 教师 5 分钟终审），所有缺页、超纲词与考点判断由人工兜底确认。",
      objectiveCredit:
        "客观拆分贡献：词库过滤、目录隔离与双端模板解决了稳定性和编辑性，大模型承担非结构化错题解析与语境重组；二者协同支撑了 E1 业务的真实商业溢价。",
    },
    demoUrl: "/demos/p1-lesson-demo.html",
    demoLabel: "在线体验真实教案 Demo",
    embeddedDemoUrl: "/demos/p1-lesson-demo.html",
    mediaPath: "/assets/p1-lesson-web.png",
    mediaCaption: "教师端 3:1 CSS Grid 互动网页教案（已脱敏，上方可直接滚轮交互体验）",
    secondaryMediaPath: "/assets/p1-lesson-docx.png",
    secondaryMediaCaption: "学生端原生可编辑 Word 讲义（严格每页 2 篇、0 跨页溢出，可直接二次批改打印）",
  },
  {
    slug: "p2-exam-sprint-workbench",
    idCode: "P2",
    shortName: "Exam Sprint",
    artifactStyle: "notebook",
    capabilities: ["prototype", "delivery"],
    natureBadge: "开源 AI 工作台 & Agent Skill · 真实自用",
    honestNote: "真实跨 3 门专业课自用，已分享给 5 名同学试用并开源跨学科 12 题在线 Demo",
    code: "828 PAGES • 28MIN • 3 COURSES REUSED",
    title: "通用学科考前速成 AI 工作台与 Agent Skill",
    oneLiner: "两阶段解耦 × 真源仲裁 × 主动回忆交互",
    subtitle: "解决多源复习资料割裂与长上下文幻觉，实现零改代码跨 3 门专业课复用并开源产品化",
    role: "产品设计 & 开源 Agent Skill 发起人",
    period: "2026.11 – 2026.12",
    takeaway: "把“一步生成”拆成“知识底座 + 按权重编译”，才不会在海量资料面前偷懒失真。",
    notableWork: [
      "Planner–Executor 双仓解耦",
      "官方课件真源纠偏 4 处错漏",
      "A/B/C 配图三级分流策略",
      "开源 12 题跨学科在线 Demo",
    ],
    anchorTags: [
      "Planner–Executor",
      "真源仲裁防错",
      "多模态配图分流",
      "主动回忆交互原型",
      "零改代码复用",
    ],
    summary:
      "针对大学生期末海量课件、往年真题与学长笔记割裂且长文本一步生成极易截断失真的痛点，设计“先建真源知识库、再按权重编译互动工作台”的两阶段架构，自动纠偏学长笔记 4 处错误；针对 797 张原图落地 A/B/C 三级分流。实测 28 分钟编译 828 页 PDF，跨 3 门专业课零改代码复用，个人复习周期由 5 天缩至 2 天，获 5 名同学试用正向反馈。",
    metrics: [
      { label: "828 页 PDF 编译", value: "28 min", hint: "抽取 797 张原始图片" },
      { label: "真源仲裁纠偏", value: "4 处", hint: "修正学长笔记概念错误" },
      { label: "零改代码复用", value: "3 门课", hint: "支持考前小时级剪枝" },
      { label: "同学试用 / 提效", value: "5 人 · 5→2天", hint: "个人自估周期缩减" },
    ],
    why: {
      background:
        "大学生期末备考常面对数百页课件 PPT、往年真题与学长笔记等多源材料：资料高度割裂、学长笔记夹杂笔误，而静态通读容易陷入“假努力”；直接把全部 PDF 丢给大模型一步生成网页，又极易长上下文遗忘与偷懒截断。",
      beforeTag: "静态通读 / 一步直出",
      before:
        "不同资料来回翻查耗时费力；学长笔记错误无人校验；把海量资料一次性喂给模型导致后半段遗漏重点、流程图糊成一团。",
      afterTag: "两阶段解耦 + 主动回忆台",
      after:
        "先物理切片建立兼容 Notion 的真源 Markdown 知识库，再按考点权重编译离线互动工作台（一键遮蔽、薄弱置顶、长按白话改写），考情突变也能小时级重构。",
    },
    how: [
      {
        step: "01",
        title: "多源资料物理切片",
        cards: ["文字 12 页/批、扫描件 8 页/批", "250 行索引表按需低成本路由"],
      },
      {
        step: "02",
        title: "官方真源仲裁",
        isCoreDecision: true,
        cards: ["确立老师课件为 Single Source of Truth", "自动比对纠偏学长笔记 4 处错漏"],
      },
      {
        step: "03",
        title: "A/B/C 配图三级分流",
        cards: ["文字公式转文本 / 流程图转 SVG", "识图考点保留原图 + 视觉锚点"],
      },
      {
        step: "04",
        title: "分片编译互动工作台",
        cards: ["一键遮蔽答案与薄弱项队列", "450ms 长按原地白话改写"],
      },
      {
        step: "05",
        title: "模板解耦与开源自举",
        cards: ["跨 3 门课零改代码直接复用", "发布 12 题在线 Demo 与引导协议"],
      },
    ],
    scope: [
      {
        index: "01",
        title: "Planner–Executor 双仓解耦架构",
        methodology: "把“信息提取”与“页面渲染”拆开，根治长上下文失真",
        description:
          "仓一专注沉淀结构化 Markdown 真源知识库，仓二负责按老师划重点权重分片编译离线单页 HTML 工作台与精简 Word 速背版，互不污染。",
        highlight:
          "落地结果：《作物种子学》28 分钟处理 20 份资料（828 页 PDF）编译 187 条全科考点与 79 题专项冲刺台。",
      },
      {
        index: "02",
        title: "多模态配图 A/B/C 三级分流策略",
        methodology: "不盲目全部 OCR，也不粗暴全部塞原图",
        description:
          "对课件抽取的 797 张原图按考点用途分级：A 类文字公式转文本/LaTeX，B 类机制流程转高清矢量 SVG，C 类必须识图的原图内联并补写视觉锚点。",
        highlight:
          "落地结果：兼顾知识检索精度与识图清晰度，在《分子生物学》额外交付 6 张内联 SVG 原理图与 85 题盲测。",
      },
      {
        index: "03",
        title: "围绕“主动回忆”的交互与开源产品化",
        methodology: "产品价值在复习动作本身，而非炫技式 AI 对话框",
        description:
          "打磨一键遮蔽关键词/整条答案、会了/没背住薄弱队列、450ms 长按原地白话改写与昼夜护眼排版；开源 v2.2 新增公式/代码块支持及“缺权威资料强制拦停防杜撰”。",
        highlight:
          "落地结果：跨 3 门专业课零改代码复用，5 名同学试用正向反馈；上线跨学科 12 题在线 Demo 供即开即试。",
      },
    ],
    evaluation: {
      metricsEval:
        "追踪海量资料编译耗时（28min / 828 页）、真源纠偏数（4 处）、跨学科零改代码复用数（3 门课）、真实试用反馈（5 人）及个人自估复习周期（5 天→2 天）。",
      badcaseAttribution:
        "重点排查长上下文偷懒截断、多空填空位粘连、残余 Markdown 符号与缺少权威资料时的模型杜撰倾向。",
      regressionVerify:
        "在构建脚本内置语法自检、残余 ** 拦截与环境自检；经历《耕作学》3 次考情突变仍可在小时级稳定重构。",
      humanBoundary:
        "考试权重划定与最终背诵核验保留人工主导；遇到缺少权威课件支撑的考点时触发强制拦停提醒，严禁编造。",
      objectiveCredit:
        "坦诚说明：试用人数真实为 5 名同学（未做大规模投放），脚本代码通过 AI Coding Agent 辅助编写，本人主导双仓解耦、图片三级分流规则与主动回忆交互原型设计。",
    },
    demoUrl: "https://yih52146-cyber.github.io/exam-sprint-workbench/",
    demoLabel: "试玩 12 题跨学科在线 Demo",
    githubUrl: "https://github.com/yih52146-cyber/exam-sprint-workbench",
    mediaPath: "/assets/p2-exam-sprint.png",
    mediaCaption: "主动回忆单卡专注模式（支持仅遮得分词、薄弱置顶、长按原地白话改写）",
    secondaryMediaPath: "/assets/p2-exam-svg.jpg",
    secondaryMediaCaption: "C 类识图考点内联原图 + 结构化步骤拆解 + 右侧口诀双栏对照",
  },
  {
    slug: "p7-sheep-2027-aigc-film",
    idCode: "P7",
    shortName: "Full Circle",
    artifactStyle: "film",
    capabilities: ["strategy", "delivery", "prototype"],
    natureBadge: "AIGC 多模态短片管线 · 42s 成片",
    honestNote: "个人 AIGC 多模态管线作品（无线上播放量/投放数据），实耗 50/56 点，5/5 首轮一次出片",
    code: "50/56 CREDITS • 5/5 FIRST-PASS • 8FPS ON 3S",
    title: "《圆 · 2027 丁未迎新》AIGC 短片生产管线",
    oneLiner: "锚点门禁 × 56点紧预算控本 × 0积分修滑步",
    subtitle: "用静态首帧拦截、全档位比价与 Remotion 后期视差工程，跑通可复用的五幕节气短片生产管线",
    role: "独立策划 · 视觉门禁 · 工作流搭建",
    period: "2026.12",
    takeaway: "先在 0 成本静态层锁死角色与光界，再拿定量帧差修掉 AI 滑步，不拿点数硬赌。",
    notableWork: [
      "3 条静态锚点门禁拦下第 5 幕废图",
      "Veo 3.1 Lite 比价省 58.3% 点数",
      "8fps 拍三 + 12% 喷砂层掩蔽闪烁",
      "108px 跟拍摇镜 + 14 组花瓣视差",
    ],
    anchorTags: [
      "AIGC 视觉锚点门禁",
      "56点紧预算控本",
      "定量滑步诊断",
      "0 积分视差修复",
      "8fps 拍三合成",
    ],
    summary:
      "在仅剩 56 个 Google Flow 点数的紧预算约束下，通过 3 条静态首帧硬门禁拦截第 5 幕羊角断层缺陷、全档位比价选中性价比更高的 Veo 3.1 - Lite（10 点/条，较默认模型省 58.3%），按「1 幕冒烟 → 4 幕零重试串行批跑」达成 5/5 首轮可用率（实耗 50 点余 6 点）。审片发现原地踏步滑步后，用 Python 帧差定量定位异常区间，在 Remotion 中通过黄金窗口裁切、108px 跟拍摇镜与 14 组前景花瓣/蒲公英视差层 0 积分修复，配合 8fps 拍三 + 12% 喷砂噪点与 95.7 BPM 节拍对齐，交付 42s 1080P 成片。",
    metrics: [
      { label: "首轮可用率", value: "5/5 (100%)", hint: "实耗 50/56 点（余 6 点）" },
      { label: "模型比价省点数", value: "-58.3%", hint: "10 点 vs 默认 24 点/条" },
      { label: "拍三合成规格", value: "1080P · 42s", hint: "8fps 拍三 + 12% 喷砂" },
      { label: "滑步修复成本", value: "0 积分", hint: "裁窗 + 摇镜 + 14 组视差" },
    ],
    why: {
      background:
        "多幕 AI 贺岁短片需串联冬至、春分、夏至、秋分、迎新 5 个截然不同的场景，既要保证主角形象与画风不漂移，又面临仅剩 56 点可用额度、几乎没有重抽容错的现实约束。",
      beforeTag: "直接文生视频 / 默认模型盲跑",
      before:
        "默认模型 Omni 1.2 Flash（720p · 8s）需 24 点/条，5 幕需要 120 点远超余额；且直接生成极易出现跨镜画风失控、羊角成长断层以及 AI 行走原地踏步滑步。",
      afterTag: "锚点门禁 + 比价批跑 + 后期修滑步",
      after:
        "静态阶段拦截第 5 幕缺陷，比价选 Veo 3.1 - Lite（10 点/条）以 1 幕冒烟带动 4 幕零重试批跑；再用帧差诊断配合 Remotion 跟拍视差与 8fps 拍三定格统一质感并 0 积分消除滑步。",
    },
    how: [
      {
        step: "01",
        title: "静态锚点 3 条硬门禁",
        isCoreDecision: true,
        cards: ["16:9 无字 + 左暗右暖喷砂质感", "拦截第 5 幕羊角未盛放缺陷"],
      },
      {
        step: "02",
        title: "全档位比价与冒烟批跑",
        cards: ["10 点 vs 24 点（省 58.3%）", "tasks.json 串行 + run_log.csv 记账"],
      },
      {
        step: "03",
        title: "Python 帧差定量诊断",
        cards: ["春分腿部 29.1 vs 背景 4.2", "锁定冬至 6.0–7.8s 突变抬脚"],
      },
      {
        step: "04",
        title: "0 积分跟拍视差修复",
        cards: ["黄金窗口裁切 + 108px 左摇镜", "14 组柔焦花瓣/绒毛前景视差"],
      },
      {
        step: "05",
        title: "拍三抽帧与节拍合片",
        cards: ["FFmpeg 8fps 拍三 + 全 I 帧编码", "95.7 BPM 对齐 5 组几何圆转场"],
      },
    ],
    scope: [
      {
        index: "01",
        title: "前置锚点验收与 56 点紧预算比价",
        methodology: "把试错消灭在 0 视频点数的静态层与开跑前的价格表里",
        description:
          "在进入视频生成前，用 3 条标准逐张验收 5 张首帧，及时拦下第 5 幕“沿用秋分大角、未开梅花”的断层图并替换为高清满角盛放版；提交前普查全部模型与分辨率单价，锁定性价比最高的 Veo 3.1 - Lite（10 点/条）。",
        highlight:
          "落地结果：1 幕冒烟验收后串行跑完 4 幕（0 重试、0 额外放大扣点），实耗 50/56 点、首轮可用率 100%。",
      },
      {
        index: "02",
        title: "定量定位 Foot-Sliding 滑步并 0 积分修复",
        methodology: "点数不足时，用后期工程建立运动参考系替代盲目重抽",
        description:
          "通过 Python 帧差脚本量化每幕腿部与背景运动差异：切掉冬至末段突然抬脚（18.3 vs 2.0）与夏至末段锦鲤原地摆尾；对滑步最明显的春分（29.1 vs 4.2）截前 4.5s 黄金段并叠加 108px 向左跟拍摇镜与 14 组前景花瓣/蒲公英视差。",
        highlight:
          "落地结果：0 积分消除原地踏步观感，同时跳过第 5 幕开头 1.0s 微挪并用 0.875x 慢放延长结尾回眸微笑。",
      },
      {
        index: "03",
        title: "8fps 拍三风格化与几何「圆」转场母题",
        methodology: "用可控的统一视觉层焊合 AI 素材并遮蔽微闪烁",
        description:
          "使用 FFmpeg 将 5 段 720p 原片转为 1080P 全 I 帧 8fps 拍三定格片，顶层叠加每 3 帧切换相位的 12% SVG 喷砂噪点层与暖橘晕影；实测配乐 95.7 BPM 后将 5 组几何圆转场对齐 3 帧倍数切点，以汤圆白圆放大铺屏收尾。",
        highlight:
          "落地结果：交付 42.0s 1080P 高清成片与 720p 网页直播版，沉淀可换锚点复用的 tasks.json + Remotion 管线。",
      },
    ],
    evaluation: {
      metricsEval:
        "基于 run_log.csv 核验总消耗（50/56 点）、首轮可用率（5/5 = 100%）、单条耗时（55.2s–157.7s）及滑步前后帧差与成片 1080P/24fps/42.0s 参数。",
      badcaseAttribution:
        "定位并解决 3 类典型问题：第 5 幕静态锚点断层、春分/冬至原地踏步滑步、以及 Remotion 分数倍速 seek 触发 B 帧报错（通过全 I 帧重编码根治）。",
      regressionVerify:
        "修复滑步后针对 180 / 280 / 540 / 912 关键帧抽检，确认冬至稳踩雪坑、春分视差无黑边不遮脸、迎新回眸微笑完整无黑帧。",
      humanBoundary:
        "审美把关、羊角递进拦截、56 点预算取舍、滑步诊断方向与节拍落点均由人工拍板。",
      objectiveCredit:
        "坦诚说明：本项目为个人 AIGC 多模态管线作品（无线上播放量/商业投放数据）；Remotion / FFmpeg / Python 脚本由 AI Coding Agent 辅助编写，本人主导视觉锚点门禁、成本比价与 0 积分修复方案。",
    },
    videoPath: "/assets/p7-sheep-2027-web.mp4",
    videoPosterPath: "/assets/p7-sheep-2027-cover.png",
    secondaryMediaPath: "/assets/p7-sheep-2027-showcase.png",
    secondaryMediaCaption:
      "上排：5 张前置验收的无字纯净首帧（羊角五阶段清晰递进）；下排：Remotion 几何「圆」转场与标题落版实拍帧",
  },
];

export const cuttingMatDemos: DemoItem[] = [
  {
    id: "demo-eval-lab",
    code: "跨境电商 · 离线仿真沙箱",
    name: "跨境电商售后客服 Agent",
    oneLiner: "手机端攻防剧场与假工单护栏压测",
    description:
      "基于离线仿真沙箱回放 6 类高危客诉，支持切换三模型对比、一键开关防伪执行护栏与 10 秒人类裁判小测。",
    tag: "站内直接体验",
    featured: true,
    mediaPath: "/assets/p6-eval-dashboard.png?v=3",
    mediaType: "image",
    accent: "red",
    caseHref: "/work/p6-after-sales-eval",
    embeddedDemoUrl: "/demos/p6-agent-eval-demo.html",
    embeddedDemoTitle:
      "跨境电商售后客服 Agent · 攻防剧场与护栏压测（离线仿真沙箱）",
    externalUrl: "https://yih52146-cyber.github.io/ecommerce-agent-eval-lab/",
    externalLabel: "直接体验攻防剧场",
    githubUrl: "https://github.com/yih52146-cyber/ecommerce-agent-eval-lab",
    tiltClass: "",
  },
  {
    id: "demo-exam-sprint",
    code: "开源项目 · 跨学科工具",
    name: "通用学科考前速成 AI 学习工作台",
    oneLiner: "主动回忆遮罩与多源真源纠偏",
    description:
      "28 分钟将 828 页 PDF 编译为可刷题的离线单页工作台，支持一键遮蔽答案、薄弱项置顶与跨 3 门课零改代码复用（5 名同学试用）。",
    tag: "12 题在线试玩",
    mediaPath: "/assets/p2-exam-sprint.png",
    mediaType: "image",
    accent: "cobalt",
    caseHref: "/work/p2-exam-sprint-workbench",
    externalUrl: "https://yih52146-cyber.github.io/exam-sprint-workbench/",
    externalLabel: "打开在线试玩",
    githubUrl: "https://github.com/yih52146-cyber/exam-sprint-workbench",
    tiltClass: "",
  },
  {
    id: "demo-dual-lesson",
    code: "真实交付 · 200+ 份",
    name: "高中英语个性化备课 Agent",
    oneLiner: "3:1 互动网页教案 + 0 溢出 Word 讲义",
    description:
      "结合本地 5 年高考真题词频与规则过滤，实现原文与考纲词 1:1 虚线联动，已在真实教学业务中稳定交付 200+ 份。",
    tag: "站内预览教案",
    mediaPath: "/assets/p1-lesson-web.png",
    mediaType: "image",
    accent: "mustard",
    caseHref: "/work/p1-english-teaching-workflow",
    embeddedDemoUrl: "/demos/p1-lesson-demo.html",
    embeddedDemoTitle:
      "高中英语个性化备课 Agent · 3:1 互动网页教案（已脱敏）",
    externalUrl: "/demos/p1-lesson-demo.html",
    externalLabel: "站内预览教案",
    tiltClass: "",
  },
  {
    id: "demo-sheep-2027",
    code: "AIGC 多模态 · 42s 原创短片",
    name: "《圆 · 2027 丁未迎新》短片管线",
    oneLiner: "5/5 首轮出片 · 实耗 50/56 点 · 8fps 拍三定格",
    description:
      "从 5 张无字锚点拦截、56 点紧预算比价（省 58.3%）到 Python 帧差修滑步与 Remotion 几何「圆」转场合片，支持站内直接播放。",
    tag: "站内播放成片",
    featured: true,
    mediaType: "video",
    videoPath: "/assets/p7-sheep-2027-web.mp4",
    videoPosterPath: "/assets/p7-sheep-2027-cover.png",
    accent: "red",
    caseHref: "/work/p7-sheep-2027-aigc-film",
    tiltClass: "",
  },
];

export const sideQuests: SideQuestItem[] = [
  {
    id: "sq-e1",
    code: "独立教学与私域",
    category: "真实业务闭环",
    title: "高中/初中英语独立教学与私域转化",
    roleTag: "需求诊断与交付",
    year: "2024–至今",
    oneLiner: "脱离中介自印考点手册驻点引流，跑通“免费诊断 → 定制交付 → 口碑续费”闭环。",
    detail:
      "累计带教 15 名学员，10 名中考样本平均提分约 20 分，最长续费 1.5 年；备课耗时痛点直接催生了英语备课 Agent。",
    metricsLine: "试课转化 100% (15/15) · 客单价 60→150 元/h",
    href: "/work/p1-english-teaching-workflow",
    hrefLabel: "查看对应项目",
    accent: "#e35342",
  },
  {
    id: "sq-p4",
    code: "科普视频管线",
    category: "多模态成本止损",
    title: "《看不见的规律》EP01 视频生产与质检",
    roleTag: "策划与质检",
    year: "2026",
    oneLiner: "发现云端视频 3 并发耗 300 点（测 3 组耗 900 点）且文字易畸变后，果断切换本地渲染。",
    detail:
      "落地 4 项成片质检门禁（字幕安全区、一手原著核查、连续动效、旧词残留扫描），交付首集 1080P 成片（8 幕 / 22 子镜头）。",
    metricsLine: "900 点止损复盘 · 4 项质检 0 Error",
    mediaPath: "/assets/p4-video-grid.png",
    accent: "#d99b08",
  },
  {
    id: "sq-campus",
    code: "校园组织与辩论",
    category: "协作与表达",
    title: "创新创业文创转型 & 辩论队三辩",
    roleTag: "负责人 / 三辩",
    year: "2024–2026",
    oneLiner: "统筹 20–30 人团队将文创产品转型兴趣圈层，营业额提升至此前约 3–4 倍。",
    detail:
      "同时担任院/校级辩论队主力三辩与新人教练（获多项校/院级奖项），养成边界辨析与结构化表达习惯。",
    metricsLine: "20–30 人统筹 · 营业额 3–4× · 逻辑拆解",
    accent: "#5c7a52",
  },
];

export const aboutData = {
  monoTag: "AI PM INTERN · OPEN FOR 6M+",
  headline: "把模糊的业务痛点，拆解成有边界、可评测、能落地的 AI 产品。",
  quickProfileTitle: "候选人快速档案",
  quickProfile: [
    { label: "到岗", value: "周内可到岗 · 可连续实习 6 个月+" },
    { label: "方向", value: "通用 AI 产品 / Agent 评测与策略 / 业务提效" },
    { label: "交付", value: "3 个在线 Demo · 1 支 42s AIGC 短片 · 200+ 份真实交付" },
  ],
  methodologyCard: {
    title: "我如何推进一个 AI 项目",
    steps: [
      {
        num: "01",
        head: "界定规则与模型边界",
        desc: "先区分哪些必须用确定性规则锁死（如词表过滤、风控红线、缺页停机），哪些适合交给大模型处理。",
      },
      {
        num: "02",
        head: "最小原型跑通真实痛点",
        desc: "优先切入自己或身边人的高频真实需求做 MVP（教学备课、考前复习、客服沙箱），快速拿到反馈。",
      },
      {
        num: "03",
        head: "分层评测与 Bad Case 归因",
        desc: "隔离调优与验证集，先校准裁判再优化策略，用回归验证确认修复无退化。",
      },
      {
        num: "04",
        head: "复盘 ROI 与交付形态",
        desc: "算清成本与收益账（如云端视频 900 点止损、不对称错杀代价 3.77×），按实际使用场景重构交付物。",
      },
    ],
  },
  toolkitCard: {
    title: "核心技能与工具栈",
    groups: [
      {
        category: "Agent 架构与产品设计",
        accent: "#e35342",
        tags: [
          "Prompt 策略与元护栏",
          "工具权限与转人工边界",
          "规则引擎 + LLM 混排",
          "两阶段架构解耦",
          "人机协同审校闭环",
        ],
      },
      {
        category: "大模型评测与质检",
        accent: "#2754a9",
        tags: [
          "分层防污染评测集",
          "异源双裁判校准 (κ)",
          "Bad Case 归因回归",
          "终态状态校验 (SQLite)",
          "Promptfoo",
          "OpenAI Agents SDK",
        ],
      },
      {
        category: "策略建模与商业 ROI",
        accent: "#d99b08",
        tags: [
          "不对称代价决策",
          "防时间穿越验证 (LOBO)",
          "帕累托模型选型",
          "AIGC 管线成本止损",
          "业务池 ROI 拆解",
        ],
      },
      {
        category: "AI-Native 原型与协同",
        accent: "#5c7a52",
        tags: [
          "Gemini / DeepSeek / ChatGPT",
          "Codex / Antigravity",
          "JSON 契约驱动原型",
          "双端交付 (Web + DOCX)",
          "GitHub Pages",
          "Notion / Excel",
        ],
      },
    ],
    workflowNote:
      "AI-Native 交付方式：以场景边界定义、数据契约约束与自动化验收门禁为核心，协同 AI Coding Agent 完成可交互原型与评测闭环落地。",
  },
  timeline: [
    {
      period: "2026.12",
      title: "P6 电商售后 Agent、P3 SHEIN 竞赛 & P7 迎新 AIGC 短片",
      desc: "完成 60 例防污染沙箱与异源双裁判校准、跨境冷启动不对称代价策略；并交付 50/56 点紧预算、5/5 首轮可用、0 积分修滑步的 42s 1080P AIGC 短片管线。",
    },
    {
      period: "2026.11 – 12",
      title: "P2 开源考前速成工作台 & P5 求职定制工作流",
      desc: "双仓解耦实现跨 3 门专业课零改代码复用，开源 12 题在线 Demo（5 名同学试用）；搭建单岗 JD 清洗与定制流。",
    },
    {
      period: "2026.03 – 至今",
      title: "P1 个性化英语教学讲义自动化 Agent 工作流",
      desc: "反哺自营教学业务，累计交付 200+ 份定制讲义与教案，单份备课由约 2 小时压至 15 分钟（提效 87.5%）。",
    },
    {
      period: "2024.10 – 至今",
      title: "E1 独立英语教学 & 校园实践与实习",
      desc: "脱离中介跑通 15/15 试课转化与客单价 60→150 元/h；兼任众胜教育讲师兼校招 HR、青鸟计划暑期实习生、团委文创核心负责人与辩论队三辩教练。",
    },
  ],
};
