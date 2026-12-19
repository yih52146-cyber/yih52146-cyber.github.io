# AI Product Manager Portfolio (Next.js + Lenis + Framer Motion)

基于 `jackiezhang.co.za` 触感纸本设计系统，结合 AI 产品经理作品集叙事框架（`Why / How / Scope / Eval`）搭建的 Next.js 15 工程。

## 快速启动

```bash
cd "E:\antigraviti\实习\作品集\portfolio-next"
npm install
npm run dev
```

启动后在浏览器访问 `http://localhost:3000`。

## 如何填入你自己的作品集内容

你只需要重点编辑 **`src/data/portfolio.ts`** 一个文件：
- `siteProfile`：修改姓名、城市时区、核心宣言、邮箱和左右边轨文字。
- `philosophyPillars`：修改 3 条个人产品理念。
- `projects`：替换为你的核心项目（自动渲染首页的门票/吊牌/线圈本卡片，以及 `/work/[slug]` 深度复盘页）。
- `aiDemos`：替换为你的可点击在线 Demo（自动渲染绿色手工切割垫展板）。

## 免费部署上线

将 `portfolio-next` 文件夹推送到 GitHub 后，在 Vercel 中导入该仓库，点击 **Deploy** 即可免费获得公网访问链接。
