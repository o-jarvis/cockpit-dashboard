# 环境变量配置清单

## 🔴 必需变量 (生产环境)

```bash
# 数据库连接 (PostgreSQL)
DATABASE_URL=postgresql://username:password@host:5432/database_name

# JWT 加密密钥 (至少 32 字符)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars

# NextAuth 配置
NEXTAUTH_URL=https://your-project.vercel.app
NEXTAUTH_SECRET=openssl-random-base64-32-chars
```

## 🟡 可选变量

```bash
# 日志级别
LOG_LEVEL=info

# API 密钥 (如集成第三方服务)
# 根据实际需求添加
```

## 🔐 密钥生成方法

```bash
# 生成 JWT_SECRET
openssl rand -base64 32

# 生成 NEXTAUTH_SECRET
openssl rand -base64 32
```

## ⚙️ Vercel 配置步骤

1. 进入项目 Dashboard
2. Settings → Environment Variables
3. 添加每个变量 (选择 Production + Preview)
4. Save
5. 重新部署

## 📝 本地开发 (.env.local)

```bash
DATABASE_URL=file:./dev.db  # 开发环境可用 SQLite
JWT_SECRET=dev-secret-key-for-local-testing
```

## ⚠️ 安全提醒

- ❌ 不要将 `.env` 文件提交到 Git
- ✅ 使用 `.gitignore` 排除环境变量文件
- ✅ 生产环境密钥定期轮换
- ✅ 不同环境使用不同密钥
