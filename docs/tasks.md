# Tasks

- [x] Task 1: 项目初始化与基础配置
  - [x] SubTask 1.1: 使用create-next-app创建Next.js项目
  - [x] SubTask 1.2: 配置Tailwind CSS和项目结构
  - [x] SubTask 1.3: 配置Supabase客户端（遵循lib/supabase.ts规范）
  - [x] SubTask 1.4: 配置IGA Pages CLI

- [x] Task 2: 数据库与API设计
  - [x] SubTask 2.1: 设计observations表结构
  - [x] SubTask 2.2: 实现观测记录API路由（CRUD）
  - [x] SubTask 2.3: 实现分类查询API

- [x] Task 3: 首页开发
  - [x] SubTask 3.1: 设计并实现首页布局（统计概览+最新记录）
  - [x] SubTask 3.2: 实现首页数据获取

- [x] Task 4: 观测记录页面开发
  - [x] SubTask 4.1: 实现记录表单页面（拍照/选择图片）
  - [x] SubTask 4.2: 实现位置获取和区域选择
  - [x] SubTask 4.3: 实现物种类型和名称选择
  - [x] SubTask 4.4: 实现记录提交功能

- [x] Task 5: 地图展示页面开发
  - [x] SubTask 5.1: 集成地图组件（Leaflet+OpenStreetMap）
  - [x] SubTask 5.2: 实现观测标记展示
  - [x] SubTask 5.3: 实现筛选功能

- [x] Task 6: 时间线页面开发
  - [x] SubTask 6.1: 实现时间线布局
  - [x] SubTask 6.2: 实现下拉加载更多

- [x] Task 7: 个人中心页面开发
  - [x] SubTask 7.1: 实现用户记录列表
  - [x] SubTask 7.2: 实现编辑和删除功能

- [x] Task 8: 部署与验证
  - [x] SubTask 8.1: 构建项目并部署到IGA Pages - 构建成功，部署需手动完成
  - [ ] SubTask 8.2: 验证功能完整性 - 需部署后验证

# Task Dependencies
- Task 2 依赖 Task 1 完成
- Task 3-7 依赖 Task 2 完成
- Task 8 依赖 Task 3-7 完成
