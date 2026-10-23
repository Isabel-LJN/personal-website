# Isabel Personal Website

基于 [Next.js](https://nextjs.org/) 15 的个人站点：作品集、博客、知识库与联系表单等。数据层使用 [Prisma](https://www.prisma.io/) + PostgreSQL；未配置数据库时，部分页面会使用内置 fallback 数据。

## 运行命令

**第一次在本机跑（只需做一次）：**

```bash
cd /Users/isabel/development/personal-website
npm install
cp .env.example .env
```

**日常开发（改代码、本地预览）：**

```bash
cd /Users/isabel/development/personal-website
npm run dev
```

然后打开 [http://localhost:3000](http://localhost:3000)。停止服务：终端里按 `Ctrl + C`。

**生产模式（先构建再启动，用来检查上线效果）：**

```bash
npm run build
npm run start
```

同样在 [http://localhost:3000](http://localhost:3000) 访问（`start` 默认端口 3000）。

> 若终端提示 `command not found: npm`，请先安装 [Node.js LTS](https://nodejs.org)，**新开一个终端**后再执行上面命令。

## 环境要求

| 工具 | 说明 |
|------|------|
| **Node.js** | 建议 **20 LTS** 或更高（自带 `npm`）。终端里若出现 `command not found: npm`，请先安装 Node：[nodejs.org](https://nodejs.org) 或 `brew install node` |
| **PostgreSQL** | 可选。需要联系表单入库、Prisma 管理的内容等完整功能时再配置 |

## 快速开始

与上文「运行命令」相同：首次 `npm install` + `cp .env.example .env`，之后用 `npm run dev`。

`npm install` 会执行 `postinstall`，自动运行 `prisma generate`（无需单独执行即可开发）。

## 环境变量

复制 `.env.example` 为 `.env` 后按需修改：

| 变量 | 说明 |
|------|------|
| `DATABASE_URL` | PostgreSQL 连接串。不填或连不上时，站点会走 fallback，数据库相关功能不可用 |
| `NEXT_PUBLIC_SITE_URL` | 站点 URL，本地一般为 `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_NAME` | 站点名称 |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | 站点描述（SEO） |

示例（本地 Postgres，用户 `postgres`，库名 `isabel_db`）：

```env
DATABASE_URL="postgresql://postgres:你的密码@localhost:5432/isabel_db?schema=public"
```

## 数据库（可选）

1. 安装并启动 PostgreSQL，创建数据库 `isabel_db`。
2. 在 `.env` 中填写正确的 `DATABASE_URL`。
3. 同步 schema 与种子数据：

```bash
npm run db:push
npm run db:seed
```

其他命令：

```bash
npm run db:generate   # 重新生成 Prisma Client
npm run db:studio     # Prisma Studio 可视化编辑
```

## 常用脚本

| 命令 | 作用 |
|------|------|
| `npm run dev` | 本地开发（热更新） |
| `npm run build` | 生产构建（含 `prisma generate`） |
| `npm run start` | 运行生产构建结果 |
| `npm run lint` | ESLint |
| `npm run deploy` | 部署到 Vercel 生产环境 |
| `npm run deploy:preview` | Vercel 预览部署 |

## 部署

项目面向 [Vercel](https://vercel.com/)（见 `vercel.json`）。在 Vercel 项目设置中配置与本地相同的环境变量，尤其是 `DATABASE_URL` 与 `NEXT_PUBLIC_*`。

## 技术栈

- Next.js 15、React 19、TypeScript  
- Tailwind CSS 4  
- Prisma 5、PostgreSQL  
- Framer Motion、GSAP、Three.js（部分动效与 3D）

## 仓库

```bash
git clone https://github.com/Isabel-LJN/personal-website.git
```
