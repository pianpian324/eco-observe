# 生态观测公众参与平台 (EcoObserve) Spec

## Why
盐池周边区域（包括街道和中条山）拥有丰富的生态资源，但缺乏系统性的公众参与观测机制。通过分布式的数据采集，让公众记录和分享他们观察到的动植物及生物事件，可以促进对该区域生态环境的全面了解，增强社区与自然的互动。

## What Changes
- 创建基于Next.js的WebApp移动端优先界面
- 实现观测记录功能（拍照、定位、分类、描述）
- 展示观测数据地图和时间线视图
- 用户个人观测历史管理
- 响应式设计，支持移动端快速记录

## Impact
- 新增页面：首页、记录页、地图页、个人中心
- 新增API：观测记录CRUD、分类查询
- 数据存储：Supabase (observations表)

## ADDED Requirements

### Requirement: 观测记录功能
系统 SHALL 支持用户快速记录观测到的动植物或生物事件，包括：
- 拍照上传或选择图片
- 自动获取当前位置
- 选择观测类型（动物/植物/生物事件）
- 选择或搜索物种名称
- 添加简要描述
- 选择观测日期时间

#### Scenario: 成功提交观测记录
- **WHEN** 用户完成所有必填项并点击提交
- **THEN** 系统保存记录并显示成功提示，返回首页

#### Scenario: 位置获取失败
- **WHEN** 用户无法获取位置
- **THEN** 系统允许用户手动选择大致区域（盐池/街道/中条山）

### Requirement: 地图展示功能
系统 SHALL 在地图上展示所有观测记录
- 使用接颜色区分观测类型（动物=绿色/植物=蓝色/生物事件=橙色）
- 点击标记显示详情弹窗
- 支持按类型筛选显示

### Requirement: 时间线展示功能
系统 SHALL 展示观测记录的时间线视图
- 按日期分组显示
- 显示记录缩略图、物种名、位置
- 支持下拉加载更多

### Requirement: 个人观测历史
系统 SHALL 允许用户查看和管理自己的观测记录
- 列表展示用户所有记录
- 支持编辑和删除操作

## MODIFIED Requirements
（无）

## REMOVED Requirements
（无）

## Technical Stack
- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Database: Supabase
- Deployment: IGA Pages
- Map: Leaflet + OpenStreetMap

## Design Principles
- 移动端优先，简洁直观
- 自然主题配色（绿色系）
- 快速记录流程，减少输入负担
- 数据可视化呈现生态全貌
