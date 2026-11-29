# nuxt-template

基于 Nuxt 4 的主题系统脚手架，演示动态品牌色与明暗主题的 Token 化实现。项目本身不包含业务页面，`/` 路径是主题能力的展示页。

## 技术栈

- Nuxt 4.7 / Vue 3.5 / Nitro 2.14 / Vite 8.4
- UnoCSS 66 + `@unocss/preset-wind4`
- `@nuxtjs/color-mode`、`@nuxt/icon`（Lucide）、`@vueuse/nuxt`
- pnpm 管理依赖，ESLint 使用 antfu + Nuxt 规则

## 快速开始

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # 生产构建
pnpm preview    # 本地预览构建产物
pnpm lint
pnpm lint:fix
```

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `app/app.vue` | 应用入口，包裹 `NuxtLayout` 与 `NuxtPage`（keepalive 上限 5） |
| `app/layouts/default.vue` | 默认布局，右上角放置主题切换器 |
| `app/pages/index/index.vue` | 主题演示页：语义 Token、品牌色阶、动态取色器 |
| `app/components/ThemeToggle.vue` | 浅色 / 跟随系统 / 深色三态切换 |
| `app/composables/brand.ts` | 品牌色的读取、设置、重置与持久化 |
| `app/assets/main.css` | CSS 变量定义与明暗两套语义 Token |
| `uno.config.ts` | UnoCSS 语义 Token 映射与常用 shortcut |

## 主题体系

主题分为三层，数据流向如下：

1. `--brand` 是唯一的动态品牌色来源，可通过取色器修改并持久化到 `localStorage`（键名 `app-brand-color`）。
2. `primary-50` 至 `primary-900` 共 10 档色阶由 `--brand` 经 `color-mix(in oklab, ...)` 实时派生，`primary-500` 为锚点。
3. `--color-*` 语义 Token 提供明暗两套取值，UnoCSS 的 `theme.colors` 映射到这些变量。组件只使用语义类（如 `bg-surface`、`text-ink-muted`、`border-line`），无需编写 `dark:` 变体。

主题偏好由 `@nuxtjs/color-mode` 管理。品牌色在 `app/app.vue` 中通过 `onPrehydrate` 注册同步回调，于水合前从本地存储读取并写入 `--brand`，避免刷新时闪现默认色；回调源码由 `app/composables/brand.ts` 生成，与取色器共用同一套存储键和校验规则。取色器的显示值在 `onMounted` 中回读，与服务端初始渲染保持一致。

## 约定

- UnoCSS 通过源码扫描生成样式，动态 class 必须写成全量静态字符串，参见 `index.vue` 中的 `scale` 数组。
- ESLint 配置见 `eslint.config.mjs`，保存文件时自动修复；Markdown 文件不参与 lint。
- 依赖版本锁定在 `pnpm-lock.yaml`，新增依赖请使用 pnpm。
