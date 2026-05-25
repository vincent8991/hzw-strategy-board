# 鸿之微 战略看板

面向鸿之微战略团队的静态情报展示网页。系统只读展示仓库中的 `data/signals.json`，不提供录入、编辑或写入能力。

## 技术选型

- Vite + TypeScript：静态构建快，适合 GitHub Pages，保留类型约束。
- 原生 DOM + 手写 CSS：不引入重型 UI 库，便于精确控制 Economist 风格。
- JSON 文件数据源：`data/signals.json` 与应用代码分离，后续更新数据只改 JSON。

## 本地运行

```bash
npm install
npm run dev
```

默认地址：

```text
http://127.0.0.1:5173/
```

## 构建

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。构建脚本会把根目录 `data/` 复制到 `dist/data/`，页面运行时通过 `fetch` 只读加载。

## GitHub Pages 部署

1. 将代码提交到 GitHub 仓库的 `main` 分支。
2. 进入仓库 `Settings` -> `Pages`。
3. `Build and deployment` 选择 `GitHub Actions`。
4. 推送到 `main` 后，`.github/workflows/deploy.yml` 会自动构建并部署。
5. Vite 的 `base` 会在 GitHub Actions 中自动设置为仓库名路径。

## 数据更新

只修改：

```text
data/signals.json
```

保持 JSON 数组结构和缩进格式。网页不会写入数据，也不使用 localStorage 作为数据源。
