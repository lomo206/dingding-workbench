#!/bin/bash
# 一键部署脚本
set -e
echo "=== 1. 清理并构建 ==="
rm -rf dist
npx vite build
echo "=== 2. 提交到 main ==="
git add -A
git commit -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')" || echo "没有需要提交的更改"
git push origin main
echo "=== 3. 部署到 gh-pages ==="
npx gh-pages -d dist -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
echo "=== 完成！访问 https://lomo206.github.io/dingding-workbench/ ==="