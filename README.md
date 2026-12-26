# LocalKit — 产品展示站

在线站点：**https://renzhifan.github.io/localkit-site/**（由 GitHub Pages 从 `master` 分支根目录自动构建发布）

Vela、Markdown Flow Studio、Text Diff Studio 三款 macOS 应用及其 Chrome 扩展的静态展示站。

纯静态 HTML / CSS / JS，零构建、零外部依赖，直接打开 `index.html` 或丢到任意静态托管即可。

## 目录结构

```
localkit-site/
├── index.html          # 页面骨架（导航、首屏、产品容器、下载、安装说明、页脚、灯箱）
├── css/style.css       # 全部样式（亮/暗双主题、响应式）
├── js/data.js          # 全部产品数据：文案、截图、功能、GitHub、夸克网盘链接
├── js/app.js           # 交互：双语切换、主题、Dock 放大、截图轮播、灯箱、一键复制
└── assets/
    ├── favicon.svg     # 站点标记
    ├── icons/          # 三个 App 图标
    └── shots/          # 产品截图（Vela 9 张，Markdown Flow Studio / Text Diff Studio 各 1 张）
```

## 夸克网盘链接与提取码

`js/data.js` 中的 `downloadLinks` 与 `downloadCodes` 已填入实际的夸克网盘分享链接与提取码（页面在产品卡片和下载卡片展示提取码，可一键复制）：

```js
// 夸克网盘分享链接与提取码
downloadLinks: {
  "vela": "https://pan.quark.cn/s/4a49f92cbce3",
  "markdown-flow-studio": "https://pan.quark.cn/s/778c959477bf",
  "text-diff-studio": "https://pan.quark.cn/s/0b238ee57700"
},
downloadCodes: {
  "vela": "4BYC",
  "markdown-flow-studio": "ySGR",
  "text-diff-studio": "ehWY"
},
```

其余可调项：

- 站名 / 作者 / 年份：`brand` 对象
- 产品文案、卖点、功能卡片、截图说明：`products` 数组（每个字段都是 `{ zh, en }` 双语）
- 新增产品：往 `products` 里加一项并补上图标、截图与 `downloadLinks` 条目即可，页面自动渲染

## 本地预览

```bash
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

直接双击 `index.html`（`file://`）也能正常工作。

## 部署

整个目录原样上传到 GitHub Pages、Vercel、Netlify、OSS 或任意 Nginx 静态目录即可，无需构建。

## 功能说明

- 中英双语一键切换（默认跟随浏览器语言，选择记入 `localStorage`）
- 亮 / 暗主题切换（默认跟随系统）
- 首屏 Dock 悬停放大，点击图标直达产品区块
- 每个产品：图标、定位、平台徽章、核心卖点、功能卡片、macOS 窗口相框截图轮播
- 截图点击打开灯箱，支持左右方向键、Esc 关闭
- 一键复制 macOS 首次打开所需的 `xattr` 命令
- 完整响应式，支持 `prefers-reduced-motion`
