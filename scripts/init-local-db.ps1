# 本地 PostgreSQL 初始化：创建 isabel_db 并同步 Prisma 表结构 + 种子数据
# 用法：在项目根目录执行
#   .\scripts\init-local-db.ps1
# 需先在 .env 里配置 DATABASE_URL

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

if (-not (Test-Path ".env")) {
  Write-Host "❌ 未找到 .env，请先复制 .env.example 并填写 DATABASE_URL" -ForegroundColor Red
  exit 1
}

$envContent = Get-Content ".env" -Raw
if ($envContent -notmatch 'DATABASE_URL="([^"]+)"') {
  Write-Host "❌ .env 中缺少 DATABASE_URL" -ForegroundColor Red
  exit 1
}

$url = $Matches[1]
Write-Host "📦 同步表结构 (db:push)..." -ForegroundColor Cyan
npm run db:push
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "🌱 写入种子数据 (db:seed)..." -ForegroundColor Cyan
npm run db:seed
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "✅ 本地数据库就绪。可运行 npm run db:studio 查看数据。" -ForegroundColor Green
