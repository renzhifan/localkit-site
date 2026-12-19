window.SITE_DATA = {
  brand: {
    name: "LocalKit",
    author: "renzhifan",
    github: "https://github.com/renzhifan",
    year: 2026
  },

  // 夸克网盘分享链接与提取码
  downloadLinks: {
    "vela": "https://pan.quark.cn/s/3ffa5ef0c048",
    "markdown-flow-studio": "https://pan.quark.cn/s/778c959477bf",
    "text-diff-studio": "https://pan.quark.cn/s/0b238ee57700"
  },
  downloadCodes: {
    "vela": "Chtz",
    "markdown-flow-studio": "ySGR",
    "text-diff-studio": "ehWY"
  },

  products: [
    {
      id: "vela",
      name: "Vela",
      appName: "Vela.app",
      icon: "assets/icons/vela.png",
      accent: "#7CE8E0",
      accentRgb: "124,232,224",
      accentInkLight: "#0B8A84",
      accentInkDark: "#8CF0E9",
      windowTitle: "Vela",
      macCommand: 'xattr -dr com.apple.quarantine "/Applications/Vela.app"',
      repo: "https://github.com/renzhifan/Vela",
      tagline: {
        zh: "原生 macOS SSH / SFTP / 串口终端工作台",
        en: "Native macOS SSH, SFTP & serial terminal workbench"
      },
      description: {
        zh: "用 SwiftUI + AppKit + SwiftTerm 打造的一体化终端工作台。多标签分屏、跳板机、SFTP 文件面板、脚本片段并发执行、端口转发与实时监控，全部装进一个原生窗口。",
        en: "An all-in-one terminal workbench built with SwiftUI, AppKit and SwiftTerm. Tabs and split panes, jump hosts, an SFTP file panel, parallel snippet execution, port forwarding and live monitoring — all inside one native window."
      },
      platforms: [
        { icon: "monitor", label: { zh: "macOS 13+ · Apple Silicon / Intel", en: "macOS 13+ · Apple Silicon / Intel" } }
      ],
      deliverables: {
        zh: "压缩包内含 Vela.app（macOS 13+，Apple Silicon / Intel 通用）",
        en: "ZIP contains Vela.app (macOS 13+, universal for Apple Silicon & Intel)"
      },
      highlights: [
        {
          icon: "terminal",
          title: { zh: "终端会话", en: "Terminal sessions" },
          desc: { zh: "多标签、分屏、广播输入，本地 Shell / SSH / 串口一应俱全", en: "Tabs, split panes and broadcast input for local shell, SSH and serial" }
        },
        {
          icon: "server",
          title: { zh: "主机与跳板机", en: "Hosts & jump chain" },
          desc: { zh: "分组管理、导入 ~/.ssh/config、-J 跳板机按顺序串联", en: "Grouped hosts, ~/.ssh/config import and ordered -J jump chains" }
        },
        {
          icon: "folder",
          title: { zh: "SFTP 文件面板", en: "SFTP file panel" },
          desc: { zh: "浏览、上传下载、在线编辑文本、修改权限一步到位", en: "Browse, upload, download, edit text and change permissions in place" }
        },
        {
          icon: "activity",
          title: { zh: "实时监控", en: "Live monitoring" },
          desc: { zh: "每 2 秒刷新 CPU、内存、磁盘、负载与网络速率", en: "CPU, memory, disk, load and network refreshed every 2 seconds" }
        }
      ],
      shots: [
        { src: "assets/shots/vela-01-welcome.jpg", zh: "欢迎页 · 本地终端 / 新建主机 / 导入 SSH 配置", en: "Welcome · local terminal, new host, import SSH config" },
        { src: "assets/shots/vela-02-terminal.jpg", zh: "多标签终端与主机分组侧边栏", en: "Tabbed terminal with grouped host sidebar" },
        { src: "assets/shots/vela-03-split.jpg", zh: "分屏 · 两个独立会话并排显示", en: "Split view · two independent sessions side by side" },
        { src: "assets/shots/vela-04-broadcast.jpg", zh: "广播输入 · 一条命令同时发往所有标签页", en: "Broadcast input · one command reaches every tab" },
        { src: "assets/shots/vela-06-host-jump.jpg", zh: "跳板机 · 按勾选顺序串联 -J 链路", en: "Jump hosts · ordered -J chain" },
        { src: "assets/shots/vela-07-snippets.jpg", zh: "脚本片段 · 多主机并发执行并汇总结果", en: "Snippets · parallel execution across hosts with merged output" },
        { src: "assets/shots/vela-11-forwarding.jpg", zh: "端口转发 · 本地 -L 与远程 -R 规则", en: "Port forwarding · local -L and remote -R rules" },
        { src: "assets/shots/vela-13-files.jpg", zh: "SFTP 文件管理面板", en: "SFTP file panel" },
        { src: "assets/shots/vela-14-monitor.jpg", zh: "实时监控 · CPU / 内存 / 磁盘 / 网络", en: "Live monitoring · CPU, memory, disk, network" }
      ],
      features: [
        {
          icon: "layers",
          title: { zh: "多标签 · 分屏 · 广播输入", en: "Tabs, splits & broadcast" },
          desc: { zh: "同一窗口并排两个独立会话；开启广播后，一条命令同时发往所有标签页。", en: "Two independent sessions side by side; with broadcast on, one command reaches every tab." }
        },
        {
          icon: "server",
          title: { zh: "主机管理", en: "Host management" },
          desc: { zh: "可折叠分组、搜索框直接输入 user@host 连接、标签备注与拖拽排序。", en: "Collapsible groups, connect by typing user@host, tags, notes and drag-and-drop ordering." }
        },
        {
          icon: "gitBranch",
          title: { zh: "跳板机与 Mosh", en: "Jump hosts & Mosh" },
          desc: { zh: "按勾选顺序拼出 ssh -J 链路；优先尝试 Mosh，不可用时自动回退 SSH。", en: "Builds an ssh -J chain in the order you pick; prefers Mosh and falls back to SSH automatically." }
        },
        {
          icon: "key",
          title: { zh: "凭据安全", en: "Secure credentials" },
          desc: { zh: "密码与私钥只保存在内存与 macOS 钥匙串，不写入配置，也不进导出文件。", en: "Passwords and keys live only in memory and the macOS Keychain — never in config or exports." }
        },
        {
          icon: "arrows",
          title: { zh: "端口转发", en: "Port forwarding" },
          desc: { zh: "本地 -L 与远程 -R 规则，可归属单台主机，也可全局生效。", en: "Local -L and remote -R rules scoped to one host or applied globally." }
        },
        {
          icon: "code",
          title: { zh: "脚本片段", en: "Snippets" },
          desc: { zh: "分组管理，勾选多台主机并发执行并汇总输出，也可在当前终端直接运行。", en: "Grouped snippets that run in parallel across selected hosts with merged output, or right in the current tab." }
        },
        {
          icon: "clock",
          title: { zh: "会话历史与日志", en: "History & logs" },
          desc: { zh: "每条会话记录起止时间与类型，原始日志落盘备份，可一键重连。", en: "Every session is logged with timing and type; raw logs are saved to disk for one-click reconnect." }
        },
        {
          icon: "sliders",
          title: { zh: "主题与字体", en: "Themes & fonts" },
          desc: { zh: "12 套 iTerm2 风格 .xrdb 主题（支持导入）与 5 款内置 Nerd Font。", en: "12 iTerm2-style .xrdb themes (importable) and 5 bundled Nerd Fonts." }
        }
      ]
    },

    {
      id: "markdown-flow-studio",
      name: "Markdown Flow Studio",
      appName: "Markdown Flow Studio.app",
      icon: "assets/icons/markdown-flow-studio.png",
      accent: "#8B8BFF",
      accentRgb: "139,139,255",
      accentInkLight: "#4747D1",
      accentInkDark: "#A6A6FF",
      windowTitle: "Markdown Flow Studio",
      macCommand: 'xattr -dr com.apple.quarantine "/Applications/Markdown Flow Studio.app"',
      repo: "https://github.com/renzhifan/markdown-flow-studio",
      tagline: {
        zh: "Markdown + Mermaid 实时预览工作室",
        en: "Live Markdown + Mermaid preview studio"
      },
      description: {
        zh: "左侧编辑、右侧即时预览。复杂的 Mermaid 流程图、代码高亮、图表灯箱缩放，以及 HTML / SVG / PNG / PDF 多格式导出——全程离线，数据只留在本机。",
        en: "Write on the left, preview instantly on the right. Rich Mermaid diagrams, syntax highlighting, a zoomable lightbox, and export to HTML, SVG, PNG or PDF — fully offline, everything stays on your machine."
      },
      platforms: [
        { icon: "monitor", label: { zh: "macOS 13+ · Apple Silicon / Intel", en: "macOS 13+ · Apple Silicon / Intel" } },
        { icon: "chrome", label: { zh: "Chrome 扩展 · Manifest V3", en: "Chrome extension · Manifest V3" } }
      ],
      deliverables: {
        zh: "压缩包内含 macOS 应用（Markdown Flow Studio.app）与 Chrome 扩展包",
        en: "ZIP contains the macOS app (Markdown Flow Studio.app) and the Chrome extension package"
      },
      highlights: [
        {
          icon: "zap",
          title: { zh: "实时预览", en: "Live preview" },
          desc: { zh: "约 180ms 自动刷新，GFM 表格、任务列表与代码高亮开箱即用", en: "Refreshes in ~180ms with GFM tables, task lists and syntax highlighting built in" }
        },
        {
          icon: "gitBranch",
          title: { zh: "复杂 Mermaid", en: "Rich Mermaid" },
          desc: { zh: "判断分支、彩色分组、虚线依赖、多行标签与子图全部支持", en: "Decisions, colored groups, dashed links, multi-line labels and subgraphs" }
        },
        {
          icon: "maximize",
          title: { zh: "图表灯箱", en: "Diagram lightbox" },
          desc: { zh: "滚轮缩放、拖动平移、适应窗口与 1:1 还原，图内直接下载", en: "Wheel zoom, drag to pan, fit or 1:1 view — download straight from the lightbox" }
        },
        {
          icon: "download",
          title: { zh: "多格式导出", en: "Multi-format export" },
          desc: { zh: "独立 HTML、SVG、2x PNG，以及按 A4 排版的打印 / PDF", en: "Standalone HTML, SVG, 2x PNG, plus A4-friendly print / PDF" }
        }
      ],
      shots: [
        { src: "assets/shots/mfs-01-main.jpg", zh: "分栏工作区 · 左写右看，Mermaid 图表实时渲染", en: "Split workspace · write left, preview right with live Mermaid" }
      ],
      features: [
        {
          icon: "eye",
          title: { zh: "实时预览", en: "Live preview" },
          desc: { zh: "Marked 渲染 + DOMPurify 过滤 + Highlight.js 高亮，边写边看。", en: "Marked rendering, DOMPurify sanitizing and Highlight.js — watch it render as you type." }
        },
        {
          icon: "gitBranch",
          title: { zh: "Mermaid 11 图表", en: "Mermaid 11 diagrams" },
          desc: { zh: "flowchart、sequence、class、state、ER、gantt、pie、timeline、mindmap 直接写在代码块里。", en: "flowchart, sequence, class, state, ER, gantt, pie, timeline and mindmap right inside fenced blocks." }
        },
        {
          icon: "code",
          title: { zh: "图表工具条", en: "Diagram toolbar" },
          desc: { zh: "每张图可放大查看、导出 SVG / PNG、复制代码、一键定位到源码行。", en: "Zoom, export SVG / PNG, copy code or jump to the source line from every diagram." }
        },
        {
          icon: "sliders",
          title: { zh: "六种图表主题", en: "Six diagram themes" },
          desc: { zh: "跟随页面、default、neutral、forest、dark、base 一键切换。", en: "Follow page, default, neutral, forest, dark or base — switch with one click." }
        },
        {
          icon: "fileText",
          title: { zh: "导出与打印", en: "Export & print" },
          desc: { zh: "导出可独立打开的 HTML（内联样式与 SVG），A4 排版避免图表与表格跨页截断。", en: "Export standalone HTML with inlined styles and SVG; A4 print layout avoids split diagrams and tables." }
        },
        {
          icon: "save",
          title: { zh: "本地持久化", en: "Local persistence" },
          desc: { zh: "新建、打开、保存、拖拽 .md 文件，内容与设置自动保存，刷新不丢。", en: "New, open, save and drag-drop .md files; content and settings auto-save across reloads." }
        }
      ]
    },

    {
      id: "text-diff-studio",
      name: "Text Diff Studio",
      appName: "Text Diff Studio.app",
      icon: "assets/icons/text-diff-studio.png",
      accent: "#5B9BFF",
      accentRgb: "91,155,255",
      accentInkLight: "#1F5FD6",
      accentInkDark: "#8DBAFF",
      windowTitle: "Text Diff Studio",
      macCommand: 'xattr -dr com.apple.quarantine "/Applications/Text Diff Studio.app"',
      repo: "https://github.com/renzhifan/text-diff-studio",
      tagline: {
        zh: "本地离线的双栏文本比对工具",
        en: "Offline side-by-side text diff studio"
      },
      description: {
        zh: "行级 + 字符级差异高亮、逐块合并、差异导航、忽略选项、编码识别与报告导出。内容只在本地处理，从不上传服务器。",
        en: "Line-level and character-level diff highlighting, block-by-block merging, diff navigation, ignore options, encoding detection and report export — processed locally, never uploaded."
      },
      platforms: [
        { icon: "monitor", label: { zh: "macOS 13+ · Apple Silicon / Intel", en: "macOS 13+ · Apple Silicon / Intel" } },
        { icon: "chrome", label: { zh: "Chrome 扩展 · Manifest V3", en: "Chrome extension · Manifest V3" } }
      ],
      deliverables: {
        zh: "压缩包内含 macOS 应用（Text Diff Studio.app）与 Chrome 扩展包",
        en: "ZIP contains the macOS app (Text Diff Studio.app) and the Chrome extension package"
      },
      highlights: [
        {
          icon: "columns",
          title: { zh: "行级差异", en: "Line-level diff" },
          desc: { zh: "Myers 算法对齐行，新增、删除、修改三色标记一目了然", en: "Myers alignment with clear green / red / yellow markers for insert, delete and change" }
        },
        {
          icon: "type",
          title: { zh: "字符级高亮", en: "Character-level highlight" },
          desc: { zh: "修改块内逐字标出变化片段，中文与 Emoji 不拆坏", en: "Pinpoints exact edits inside changed lines; CJK and emoji stay intact" }
        },
        {
          icon: "gitMerge",
          title: { zh: "逐块合并", en: "Block-by-block merge" },
          desc: { zh: "每个差异块一键采纳到另一侧，立刻重新对比", en: "Adopt any block into the other side with one click and re-diff instantly" }
        },
        {
          icon: "fileText",
          title: { zh: "报告导出", en: "Report export" },
          desc: { zh: "行数、字符数、统计与逐块明细，生成纯文本比对报告", en: "Line and char counts, stats and every block in a plain-text diff report" }
        }
      ],
      shots: [
        { src: "assets/shots/tds-01-main.jpg", zh: "双栏编辑器 · 行级与字符级差异高亮、逐块合并", en: "Dual-pane editor · line & character highlights with block merge" }
      ],
      features: [
        {
          icon: "zap",
          title: { zh: "实时对比", en: "Real-time diff" },
          desc: { zh: "输入即对比（约 320ms 防抖），也可切换为手动触发开始对比。", en: "Diffs as you type (~320ms debounce), or switch to manual trigger." }
        },
        {
          icon: "navigation",
          title: { zh: "差异导航", en: "Diff navigation" },
          desc: { zh: "F7 / Shift+F7 在差异块间循环跳转，两侧编辑器同步滚动并高亮。", en: "F7 / Shift+F7 cycles through blocks with synchronized scroll and highlight." }
        },
        {
          icon: "sliders",
          title: { zh: "对比选项", en: "Diff options" },
          desc: { zh: "忽略空白、忽略大小写，可单独或组合开启。", en: "Ignore whitespace and/or case, independently or together." }
        },
        {
          icon: "search",
          title: { zh: "查找与编码", en: "Search & encoding" },
          desc: { zh: "当前侧全文查找并高亮；导入支持 UTF-8 与 GB18030 / GBK。", en: "Find and highlight on either side; import UTF-8 or GB18030 / GBK files." }
        },
        {
          icon: "download",
          title: { zh: "合并与下载", en: "Merge & download" },
          desc: { zh: "逐块合并或整篇覆盖，下载原文、目标文本与比对报告。", en: "Merge block by block or whole-document, and download either side or the report." }
        },
        {
          icon: "save",
          title: { zh: "本地持久化", en: "Local persistence" },
          desc: { zh: "两侧文本、选项与导入编码自动保存，刷新后继续上次的工作。", en: "Both sides, options and encoding auto-save so you pick up where you left off." }
        }
      ]
    }
  ]
};
