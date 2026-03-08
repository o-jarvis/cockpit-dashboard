# GitHub 仓库创建脚本

请运行以下命令创建 GitHub 仓库：

## 方法 1: 使用 GitHub CLI (需要先登录)

```bash
# 登录 GitHub
gh auth login

# 创建仓库
cd cockpit-dashboard
gh repo create cockpit-dashboard \
  --public \
  --description "A modern dashboard template built with Next.js 14, TypeScript, and shadcn/ui" \
  --source=. \
  --remote=origin \
  --push
```

## 方法 2: 使用 curl API

```bash
# 设置环境变量
export GITHUB_TOKEN=your_personal_access_token

# 创建仓库
curl -X POST \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d @repo-config.json

# 添加远程并推送
git remote add origin https://github.com/your-username/cockpit-dashboard.git
git push -u origin master
```

## 方法 3: 通过 GitHub 网页界面

1. 访问 https://github.com/new
2. 输入仓库名称: `cockpit-dashboard`
3. 设置为 Public 或 Private
4. 勾选 "Initialize this repository with a README"
5. 点击 "Create repository"
6. 然后在本地添加远程并推送

```bash
cd cockpit-dashboard
git remote add origin https://github.com/your-username/cockpit-dashboard.git
git branch -m main
git push -u origin main
```
