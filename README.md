# EcoObserve · 生态观测公众参与平台

🌿 **让自然被看见，让记录变得简单。**

EcoObserve 是一个面向盐池周边区域（含街道及中条山）的移动端优先的生态观测 WebApp。用户可以拍照记录观测到的动植物及生物事件，并通过地图与时间线浏览区域内的所有观测数据，增强社区与自然的互动。

---

## ✨ 功能特性

| 模块 | 说明 |
|------|------|
| 📱 快速记录 | 支持拍照上传、自动获取 GPS 定位或手动选择大致区域（盐池 / 街道 / 中条山），可选择观测类型（动物 / 植物 / 生物事件）并补充物种名称与描述。 |
| 🗺️ 地图展示 | 基于 Leaflet + OpenStreetMap，按类型用不同颜色展示所有观测点，点击标记可查看详情，支持按类型筛选。 |
| 📅 时间线 | 按日期分组展示观测记录，支持滚动分页加载更多记录。 |
| 📊 观测统计 | 首页展示总记录数及各类型的数量统计。 |
| 👤 个人中心 | 查看并管理自己提交的观测记录，支持编辑与删除。 |
| 💾 双模式存储 | 默认使用 Supabase 作为云端数据库；在未配置环境变量时自动降级为浏览器 localStorage，无需后端即可演示。 |

---

## 🛠 技术栈

- **框架**: [Next.js 16](https://nextjs.org/) (App Router) + React 19
- **样式**: [Tailwind CSS 4](https://tailwindcss.com/) （自然绿色系主题配色）
- **数据库**: [Supabase](https://supabase.com/)（PostgreSQL + Row Level Security）
- **地图**: [Leaflet](https://leafletjs.com/) + [react-leaflet](https://react-leaflet.js.org/) + OpenStreetMap
- **语言**: TypeScript（严格模式）
- **代码检查**: ESLint 9 + Next.js rules

---

## 📁 项目结构

```
eco-observe/
├── docs/                      # 项目文档（需求规格 / 任务清单 / 验收）
├── public/                    # 静态资源
├── src/
│   ├── app/                   # Next.js App Router 页面
│   │   ├── page.tsx           # 首页：统计 + 最新记录
│   │   ├── record/page.tsx    # 记录页：表单 + 定位
│   │   ├── map/page.tsx       # 地图页：观测点分布图
│   │   ├── timeline/page.tsx  # 时间线页：按日期分组
│   │   ├── profile/page.tsx   # 个人中心：我的记录
│   │   ├── layout.tsx         # 根布局
│   │   ├── globals.css        # 全局样式与主题变量
│   │   └── api/               # Route Handlers（API 接口）
│   │       ├── observations/route.ts       # GET 列表 / POST 创建
│   │       ├── observations/[id]/route.ts  # GET 详情 / PUT 更新 / DELETE 删除
│   │       └── stats/route.ts              # 观测分类统计
│   ├── components/            # 可复用组件（BottomNav / MapView / ObservationCard / StatCard）
│   └── lib/                   # 工具与数据层（observations CRUD / supabase 客户端 / auth / api hook）
├── supabase/
│   └── migrations/            # 数据库迁移脚本（observations 表 + RLS 策略）
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🚀 快速开始

### 环境要求

- Node.js ≥ 18
- npm / yarn / pnpm / bun

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

然后在浏览器打开 <http://localhost:3000>。

### 构建与部署

```bash
npm run build   # 生产构建
npm start       # 启动生产服务
npm run lint    # 代码检查
```

---

## 🔧 Supabase 环境变量（可选）

本项目在未配置时会自动使用浏览器 `localStorage` 演示，无需任何后端依赖。

如需使用云端数据库，在项目根目录创建 `.env.local`：

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

然后在 Supabase 控制台执行 `supabase/migrations/001_create_observations.sql` 中的 SQL 创建 `observations` 表。

---

## 📝 设计原则

- **移动端优先**：适配手机屏幕，操作路径尽可能短；
- **自然主题配色**：绿色系视觉传递生态友好氛围；
- **快速记录流程**：最少输入即可提交，降低用户负担；
- **数据可视化**：用地图与时间线呈现区域生态全貌。

---

## 📚 更多文档

- [需求规格](./docs/spec.md)
- [开发任务清单](./docs/tasks.md)
- [验收检查列表](./docs/checklist.md)

---

## 📜 License

MIT
