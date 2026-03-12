# dashboard-mvp

锋维智能管理仪表盘 MVP 版本

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **UI库**: shadcn/ui + Tailwind CSS
- **图表**: Recharts
- **数据库**: SQLite (better-sqlite3)
- **开发语言**: TypeScript

## 项目结构

```
dashboard-mvp/
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # Dashboard 主页
│   └── globals.css         # 全局样式
├── components/
│   ├── layout/             # 布局组件
│   │   ├── header.tsx      # 顶部导航
│   │   ├── sidebar.tsx     # 侧边栏
│   │   └── footer.tsx      # 底部
│   ├── dashboard/          # 仪表盘组件
│   │   ├── kpi-cards.tsx   # KPI 卡片
│   │   └── chart-section.tsx  # 图表区域
│   └── ui/                 # shadcn/ui 组件
│       ├── card.tsx
│       └── button.tsx
├── lib/
│   ├── db/                 # 数据库模块
│   │   └── index.ts
│   └── utils.ts            # 工具函数
├── public/                 # 静态资源
├── .env                    # 环境变量
├── next.config.ts          # Next.js 配置
├── prisma.config.ts        # Prisma 配置
├── tailwind.config.ts      # Tailwind 配置
├── tsconfig.json           # TypeScript 配置
└── package.json
```

## 环境变量

创建 `.env` 文件：

```env
DATABASE_URL=file:./dev.db
```

## 开始开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看结果。

## 已完成的功能

### Week 1 - 基础架构
- ✅ Next.js 14 项目初始化
- ✅ TypeScript + ESLint 配置
- ✅ shadcn/ui + Tailwind CSS 集成
- ✅ 项目目录结构设计
- ✅ 基础布局组件 (Header/Sidebar/Footer)

### Week 2 - 核心功能
- ✅ Dashboard 首页框架
- ✅ KPI 卡片组件 (MRR/成本/客户)
- ✅ 数据可视化组件 (Recharts)
- ✅ SQLite 数据库配置
- ✅ 用户认证框架 (后续实现)

## 下一步计划

1. **数据库表结构** - 创建 users 和 sessions 表
2. **API Routes** - 实现用户认证 API
3. **用户认证** - Email/Password登录
4. **测试** - 编写单元测试
5. **部署** - Vercel 部署

## 项目地址

- 本地路径: `/opt/openclaw/workers/dashboard-mvp`
- GitHub: 待添加

## License

MIT
