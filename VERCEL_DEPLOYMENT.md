# Vercel 部署准备报告

**项目:** dashboard-mvp (一人公司可视化全自动驾驶舱)  
**生成时间:** 2026-03-12 21:05  
**状态:** ✅ 代码已推送，准备部署  
**GitHub:** https://github.com/o-jarvis/cockpit-dashboard

---

## 1. 部署配置检查

### ✅ next.config.ts
```typescript
const nextConfig = {
  reactStrictMode: true,
}
```
- **状态:** 配置正常
- **构建命令:** `next build`
- **输出目录:** `.next` (Vercel 自动识别)

### ⚠️ vercel.json
- **状态:** 不存在 (可选)
- **建议:** Vercel 可自动识别 Next.js 项目，无需 vercel.json
- **如需自定义，可创建:**
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

### ✅ package.json 脚本
- `build`: `next build` ✅
- `start`: `next start` ✅
- `dev`: `next dev` ✅

---

## 2. 环境变量清单

### 🔐 必需环境变量

| 变量名 | 说明 | 示例值 | 敏感度 |
|--------|------|--------|--------|
| `DATABASE_URL` | 数据库连接字符串 | `postgresql://user:pass@host:5432/db` | 🔴 高 |
| `JWT_SECRET` | JWT 令牌加密密钥 | `your-secret-key-here` | 🔴 高 |

### 📋 推荐环境变量

| 变量名 | 说明 | 示例值 | 敏感度 |
|--------|------|--------|--------|
| `NEXTAUTH_URL` | NextAuth 回调 URL | `https://your-domain.vercel.app` | 🟡 中 |
| `NEXTAUTH_SECRET` | NextAuth 加密密钥 | `openssl rand -base64 32` | 🔴 高 |

### ⚠️ 重要提示

**当前项目使用 SQLite (`file:./dev.db`)，Vercel 不支持持久化 SQLite 文件！**

**解决方案（2 选 1）：**

**方案 A：使用 Vercel Postgres（推荐）**
1. 在 Vercel Dashboard 添加 Vercel Postgres 插件
2. 更新 `DATABASE_URL` 为 PostgreSQL 连接字符串
3. 运行 `npx prisma migrate deploy`

**方案 B：使用外部 SQLite（测试用）**
- 使用 Neon/Supabase 免费 PostgreSQL
- 或暂时用内存数据库演示

---

## 🚀 快速部署步骤

### 步骤 1：登录 Vercel
```bash
npm i -g vercel
vercel login
```

### 步骤 2：导入项目
1. 访问 https://vercel.com/new
2. 导入 GitHub 仓库：`o-jarvis/cockpit-dashboard`
3. 选择框架：Next.js（自动识别）

### 步骤 3：配置环境变量
在 Vercel Dashboard → Settings → Environment Variables 添加：

```
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-jwt-secret-key-min-32-chars
NEXTAUTH_URL=https://your-project.vercel.app
NEXTAUTH_SECRET=openssl-rand-base64-32-chars
```

### 步骤 4：部署
```bash
cd /opt/openclaw/workers/dashboard-mvp
vercel --prod
```

### 步骤 5：验证
- 访问部署 URL
- 测试用户注册/登录
- 测试收入数据 CRUD

---

## 3. GitHub 仓库检查

### ✅ 仓库状态
- **远程仓库:** `https://github.com/fengweimvp/dashboard-mvp.git`
- **当前分支:** `main`
- **最新提交:** `428ad5c feat: initial MVP Phase 1 implementation`

### ⚠️ 待处理事项
- **未提交更改:** README.md 有本地修改
- **建议:** `git add README.md && git commit -m "docs: update README" && git push`

### ✅ .gitignore 配置
- 包含 `.env*` (环境变量不提交) ✅
- 包含 `.next/` (构建产物不提交) ✅
- 包含 `.vercel` (Vercel 配置不提交) ✅
- 包含 `node_modules` ✅
- 包含 Prisma 生成文件 ✅

### ✅ README.md 完整性
- 项目描述 ✅
- 技术栈说明 ✅
- 项目结构 ✅
- 环境变量说明 ✅
- 开发指南 ✅
- 功能清单 ✅
- **待补充:** GitHub 仓库链接、部署文档链接

---

## 4. Vercel 部署步骤

### 步骤 1: 准备工作

```bash
# 1. 提交所有本地更改
cd /opt/openclaw/workers/dashboard-mvp
git add .
git commit -m "chore: prepare for Vercel deployment"
git push origin main

# 2. 确保 GitHub 仓库是最新的
git status  # 确认 working tree clean
```

### 步骤 2: 数据库迁移 (关键!)

**选项 A: Vercel Postgres (推荐)**
```bash
# 在 Vercel Dashboard 创建 Postgres 数据库
# 获取连接字符串后更新 Prisma schema
```

**选项 B: 第三方 PostgreSQL (Neon/Supabase)**
```bash
# 1. 在 neon.tech 或 supabase.com 创建数据库
# 2. 获取连接字符串
# 3. 更新 prisma.schema:
#    datasource db {
#      provider = "postgresql"
#      url      = env("DATABASE_URL")
#    }
```

### 步骤 3: Vercel 部署

#### 方法 A: Vercel CLI (推荐)

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 登录 Vercel
vercel login

# 3. 初始化项目 (首次)
vercel link  # 连接 GitHub 仓库

# 4. 部署
vercel --prod
```

#### 方法 B: Vercel Dashboard

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Add New Project"
3. 选择 "Import Git Repository"
4. 选择 `fengweimvp/dashboard-mvp`
5. 点击 "Import"

### 步骤 4: 配置环境变量

**在 Vercel Dashboard:**
1. 进入项目 → Settings → Environment Variables
2. 添加以下变量:

```
DATABASE_URL=postgresql://...
JWT_SECRET=<生成随机密钥>
NEXTAUTH_URL=https://<your-project>.vercel.app
NEXTAUTH_SECRET=<生成随机密钥>
```

3. 选择环境: Production (和 Preview)
4. 保存后重新部署

### 步骤 5: 验证部署

```bash
# 获取部署 URL
vercel --prod

# 访问部署的 URL 检查:
# 1. 页面加载正常
# 2. 无控制台错误
# 3. 数据库连接成功
```

---

## 5. 部署前检查清单

- [ ] 所有代码已推送到 GitHub
- [ ] 数据库迁移到 PostgreSQL
- [ ] Prisma schema 已更新
- [ ] 环境变量已配置
- [ ] README.md 已更新部署说明
- [ ] 本地测试 `npm run build` 成功

---

## 6. 潜在问题与解决方案

### ❌ 问题 1: SQLite 不支持
**解决:** 迁移到 PostgreSQL (见步骤 2)

### ❌ 问题 2: 构建失败
**解决:** 
```bash
# 本地测试构建
npm run build

# 查看错误日志
cat .next/build-manifest.json
```

### ❌ 问题 3: 环境变量缺失
**解决:** 在 Vercel Dashboard 补充所有必需变量

---

## 交付物

1. ✅ 部署配置检查报告 (本文档)
2. ✅ 环境变量清单 (见第 2 节)
3. ✅ Vercel 部署步骤文档 (见第 4 节)

---

**下一步行动:**
1. 提交本地更改到 GitHub
2. 迁移数据库到 PostgreSQL
3. 执行 Vercel 部署

**联系人:** 锋哥  
**项目路径:** `/opt/openclaw/workers/dashboard-mvp`
