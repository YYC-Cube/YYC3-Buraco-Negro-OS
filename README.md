# 黑洞 OS（Buraco Negro OS） — YYC3-Simulador-De-Buraco-Negro

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Simulador-De-Buraco-Negro/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Simulador-De-Buraco-Negro/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-68%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

葡萄牙语科幻终端界面「BURACO NEGRO OS」：事件视口可视化（吸积盘弧线/恒星场/灯丝）、命令行（ajuda/status/teleporte 等）、文件导入（仅文本展示）与虚拟仓库 `.bitv1000`。基于 React 19 + Vite 8 + Tailwind CSS 4 单文件纯 SVG 绘制。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

> 本地目录名为 `YYC3-Buraco-Negro-OS`，远程仓库名为 `YYC3-Simulador-De-Buraco-Negro`，两者为同一项目。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **事件视口可视化**（`src/App.tsx`，336 行）：种子随机（`seeded()`）生成 205 颗恒星、76 条吸积盘弧线、107 条灯丝，黑洞剪影与事件视界标注，传送门模式切换配色。
- **命令行终端**：`ajuda`/`status`/`repo`/`singularidade`/`teleporte`/`reset`/`limpar`/`eco` 与自定义别名命令，启动日志与命令历史。
- **虚拟文件仓库**：`.bitv1000` 格式演示文件（manifest/kernel/README），导入文件**仅以文本展示、永不执行**。
- **模式切换**：观察 / 模拟双模式。
- **纯代码绘制**：全部图标与场景为 SVG path 常量，零第三方 UI 库。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["App 终端状态机"]
    B --> C["事件视口 SVG（恒星/弧线/灯丝）"]
    B --> D["命令解析（teleporte/reset…）"]
    B --> E["文件仓库 .bitv1000（导入仅文本）"]
    B --> F["模式切换（观察/模拟）"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/App.tsx` | 全部 UI 与终端逻辑（单文件 336 行） |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器本地演示：无账号、无上传、无追踪与遥测，终端状态留在浏览器。
- 导入文件仅以文本展示、永不执行（项目 README 声明的核心不变量）。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-buraco-negro-os/README.md) · [架构说明](./docs/yyc3-buraco-negro-os/yyc3-buraco-negro-os-架构说明.md) · [快速开始与构建测试](./docs/yyc3-buraco-negro-os/yyc3-buraco-negro-os-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-buraco-negro-os/yyc3-buraco-negro-os-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A Portuguese sci-fi terminal interface "BURACO NEGRO OS": an event-horizon visualization (accretion-disk arcs / star field / filaments), a command line (ajuda/status/teleporte…), file imports (displayed as text only) and a virtual `.bitv1000` repository. Built with React 19, Vite 8 and Tailwind CSS 4 in a single code-drawn file. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

> The local directory is named `YYC3-Buraco-Negro-OS` while the remote repository is `YYC3-Simulador-De-Buraco-Negro` — the same project.

### Features

- **Event-horizon visualization** (`src/App.tsx`, 336 lines): seeded randomness (`seeded()`) generating 205 stars, 76 accretion-disk arcs and 107 filaments, a black-hole silhouette with event-horizon markers and a portal mode that shifts the palette.
- **Command terminal**: `ajuda`/`status`/`repo`/`singularidade`/`teleporte`/`reset`/`limpar`/`eco` plus custom alias commands, boot log and command history.
- **Virtual file repository**: `.bitv1000` demo files (manifest/kernel/README); imported files are **displayed as text only, never executed**.
- **Mode switching**: observation / simulation.
- **Code-drawn visuals**: every icon and scene is an SVG path constant — zero third-party UI kits.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["App terminal state machine"]
    B --> C["Event horizon SVG (stars/arcs/filaments)"]
    B --> D["Command parsing (teleporte/reset…)"]
    B --> E["File repo .bitv1000 (text-only imports)"]
    B --> F["Mode switch (observe/simulate)"]
```

### Security / Privacy

- Pure browser-local demo: no accounts, no uploads, no tracking or telemetry — terminal state stays in the browser.
- Imported files are displayed as text only and never executed (a stated project invariant).

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
