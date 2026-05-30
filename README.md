# 个人网站 — NOIR_AI

影视 × AI 创作者个人作品集（React + Vite）。

## 本地开发

```bash
npm install
npm run dev
```

## 部署到 GitHub Pages

仓库：[laoqin614925.github.io](https://github.com/laoqin614925/laoqin614925.github.io)

站点地址：<https://laoqin614925.github.io/>

### 构建

构建产物输出到项目根目录的 `docs/` 文件夹：

```bash
npm run deploy
```

### GitHub 仓库设置

1. 打开仓库 **Settings → Pages**
2. **Build and deployment → Source** 选择 **Deploy from a branch**
3. **Branch** 选 `main`（或 `master`），**Folder** 选 **`/docs`**
4. 保存后等待 1–3 分钟，访问 <https://laoqin614925.github.io/>

### 更新网站

修改代码后重新构建并推送 `docs` 目录：

```bash
npm run deploy
git add .
git commit -m "更新站点"
git push
```
