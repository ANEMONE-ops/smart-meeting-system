# 智能会议管理系统

一个基于 React + TypeScript + Vite 构建的现代化智能会议管理平台，集成了会议管理、区块链存证、多语言实时翻译、沉浸式虚拟会议室和 AI 个性化助手等功能模块。

## 技术栈

| 技术 | 说明 |
|------|------|
| React 18 | 前端 UI 框架 |
| TypeScript | 类型安全 |
| Vite 5 | 构建工具 |
| React Router v6 | 前端路由 |
| ECharts 5 | 数据可视化图表 |

## 功能模块

### 🏠 首页
系统概览与功能入口导航。

### 👥 用户管理
- 用户注册 / 登录
- 个人资料管理
- 账号设置

### 📅 会议管理
- 会议列表查看
- 创建新会议
- 智能议程生成
- 参与者管理
- 会议详情查看

### 🔗 区块链存证
- 会议记录上链存证
- 存证哈希校验
- 存证证书生成
- 存证状态跟踪

### 🌐 多语言处理
- 实时多语言转译
- 转译记录查看
- 支持多语种互译

### 🥽 沉浸式虚拟会议室
- 3D 虚拟会议环境
- 环境场景库（企业总部 / 海滩度假村 / 太空站等）
- 虚拟形象定制
- 沉浸式会议体验

### 🤖 AI 个性化助手
- 智能议程优化
- 用户行为预测
- 个性化提醒
- 专注度趋势分析（ECharts 可视化）

## 项目结构

```
smart-meeting-system/
├── index.html                 # 入口 HTML
├── package.json               # 依赖配置
├── vite.config.ts             # Vite 配置
├── src/
│   ├── main.tsx               # 应用入口
│   ├── App.tsx                # 根组件（路由 + 侧边栏导航）
│   ├── App.css                # 全局布局样式
│   ├── index.css              # 全局基础样式
│   ├── Home.tsx               # 首页组件
│   ├── Home.css               # 首页样式
│   ├── assets/
│   │   └── images/
│   │       └── virtualroom/   # 虚拟会议室场景图片
│   └── modules/
│       ├── user/              # 用户管理模块
│       │   ├── UserManagement.tsx
│       │   ├── LoginRegister.tsx
│       │   ├── UserProfile.tsx
│       │   └── *.css
│       ├── meeting/           # 会议管理模块
│       │   ├── MeetingManagement.tsx
│       │   ├── MeetingList.tsx
│       │   ├── MeetingCreate.tsx
│       │   ├── MeetingDetail.tsx
│       │   └── *.css
│       ├── blockchain/        # 区块链存证模块
│       │   ├── BlockchainNotarization.tsx
│       │   └── *.css
│       ├── translation/       # 多语言翻译模块
│       │   ├── TranslationModule.tsx
│       │   └── *.css
│       ├── virtualroom/       # 虚拟会议室模块
│       │   ├── VirtualRoomManagement.tsx
│       │   └── *.css
│       └── aiassistant/       # AI 助手模块
│           ├── AIAssistantManagement.tsx
│           └── *.css
```

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

浏览器访问 `http://localhost:5173` 即可预览。

### 构建生产版本

```bash
npm run build
```

构建产物输出至 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 许可证

本项目仅供学习与内部使用。
