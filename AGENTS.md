# Victor's Resume

一个现代化的个人在线简历网站，采用深色科技风格设计，支持响应式布局和实时内容管理。

## 技术栈

* **前端**: React 19 + TypeScript + Vite + Tailwind CSS v4
* **UI 组件**: shadcn/ui + Radix UI
* **路由**: TanStack Router
* **后端**: Supabase (PostgreSQL + Auth + Storage)
* **部署**: 静态网站托管

## 功能特性

* 深色科技风格主题，支持明暗切换
* 响应式设计，适配桌面和移动端
* 模块化简历内容展示（教育背景、实习经历、科研项目、作品集等）
* 管理员后台，支持在线编辑简历内容
* 访客统计功能，记录访问数据
* 简历 PDF 下载功能
* 微信二维码联系功能

## 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev

# 构建生产版本
pnpm run build
```

## 项目结构

```text
src/
├── components/      # UI组件
├── routes/          # 页面路由
├── hooks/           # 自定义Hooks
├── lib/             # 工具函数
├── supabase/        # Supabase客户端
└── styles.css       # 全局样式
```