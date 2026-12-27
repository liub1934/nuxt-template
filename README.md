# nuxt-template

基于 Nuxt 4 的主题系统脚手架，演示动态品牌色与明暗主题的 Token 化实现。

## 技术栈

- Nuxt
- Vue
- UnoCSS（preset-wind3）
- `@nuxtjs/color-mode`
- `@nuxt/icon`（Lucide）
- `@unocss/reset`
- pnpm
- ESLint（antfu + Nuxt 规则）

## 快速开始

```bash
pnpm install
pnpm dev        # http://localhost:3000/nuxt-template
pnpm build      # 生产构建
pnpm preview    # 本地预览构建产物
pnpm lint       # lint:fix 自动修复
```

## 目录结构

```
nuxt-template/
├── app/
│   ├── app.vue                 # 入口：SSR 阶段内联主题恢复脚本，防刷新闪烁
│   ├── app.config.ts           # 主题配置单一真相源：cookie 键名、四色默认值
│   ├── assets/main.css         # 通道变量静态兜底 + 明暗两套语义 Token
│   ├── components/
│   │   ├── AppHeader.vue       # 顶栏（品牌信息 + 主题切换）
│   │   ├── ThemeToggle.vue     # 浅色 / 跟随系统 / 深色三态切换
│   │   └── theme/              # 主题演示：取色器、11 档色阶卡、Token 体验区等
│   ├── layouts/default.vue     # 默认布局（页面底色 + 顶栏 + 内容区）
│   ├── pages/index.vue         # 首页，渲染 ThemeDemo
│   └── utils/
│       ├── theme.ts            # 颜色读取 / 设置 / 重置、持久化、恢复脚本生成
│       └── color.ts            # oklab 色阶计算（运行时与 SSR 脚本共用）
├── nuxt.config.ts
└── uno.config.ts               # 语义 Token 到 UnoCSS theme.colors 的映射
```

## 主题体系

三层结构，数据自上而下流动：

1. **动态基色**：`--primary` / `--success` / `--error` / `--warning` 四组，运行时可改，持久化到 cookie `app-theme-color`。存 cookie 而非 localStorage 是为了服务端渲染时可读，取色器首帧即保存值。
2. **11 档色阶**：`primary-50` 至 `primary-950`（与 Tailwind 档位一致），由基色经 `app/utils/color.ts` 在 oklab 空间计算，`*-500` 为锚点。变量存 `"r g b"` 通道值，UnoCSS 以 `rgb(var(--x) / <alpha-value>)` 映射，支持 `/50` 透明度修饰符。
3. **语义 Token**：`--color-*` 明暗两套取值，UnoCSS `theme.colors` 映射到这些变量，组件只用语义类（`bg-surface`、`text-ink-muted` 等），无需写 `dark:` 变体。动态色另有按对比度自动取白/黑的前景色 `on-{name}`，以及明暗各一份的悬停态 `-hover`。

明暗偏好由 `@nuxtjs/color-mode` 管理（存 cookie，SSR 首帧即正确）。动态色在 `app.vue` 中经 `useHead()` 内联恢复脚本：水合前从 cookie 重算全套 CSS 变量，无有效值时写配置默认色，避免刷新闪现。`main.css` 的静态值是 SSR 首屏兜底，改配置默认色时需同步。

新增一种可切换颜色：`app.config.ts` 的 `colors` 加一项 → `main.css` 补通道变量、色阶兜底与语义 Token → `uno.config.ts` 用 `colorScales(name)` 补映射 → `ThemeDemo.vue` 的 `demoMeta` 补展示项。「复制 CSS 变量」按钮经 `theme.ts` 的 `buildThemeVarsCss()` 导出当前全部动态颜色声明，可直接粘进样式表。

## 颜色类名速查

所有颜色映射在 `uno.config.ts` 的 `theme.colors`，可用于 `bg-` / `text-` / `border-` / `ring-` / `outline-` 等前缀。

静态语义色定义在 `main.css`，`.dark` 下整套换值：

| Token          | 用途                 | 示例                    |
| -------------- | -------------------- | ----------------------- |
| `page`         | 页面底色（通道值）   | `bg-page`、`bg-page/90` |
| `surface`      | 卡片 / 浮层表面      | `bg-surface`            |
| `subtle`       | 次级背景（内嵌区域） | `bg-subtle`             |
| `hover`        | 交互悬停背景         | `hover:bg-hover`        |
| `line`         | 边框 / 分割线        | `border-line`           |
| `line-strong`  | 加重边框（如输入框） | `border-line-strong`    |
| `ink`          | 主要文字             | `text-ink`              |
| `ink-muted`    | 次要文字             | `text-ink-muted`        |
| `ink-faint`    | 弱化文字 / 占位符    | `text-ink-faint`        |
| `ink-disabled` | 禁用文字             | `text-ink-disabled`     |
| `overlay`      | 弹窗 / 抽屉遮罩      | `bg-overlay`            |

动态色（`{name}` 为 `primary` / `success` / `error` / `warning`）随取色器实时联动：

| 类名模式                                      | 含义                                      |
| --------------------------------------------- | ----------------------------------------- |
| `bg-{name}` / `text-{name}` / `border-{name}` | 语义基色（light 取 600、dark 取 400 档）  |
| `bg-{name}-hover`                             | 悬停态（明暗各一份预计算值）              |
| `text-on-{name}`                              | 实色背景上的前景色（按对比度自动取白/黑） |
| `bg-{name}-fade`                              | 12% 透明浅色底，常配 `text-{name}`        |
| `bg-{name}/{opacity}`                         | 透明度修饰符（如 `bg-primary/50`）        |
| `bg-{name}-{50..950}`                         | 11 档色阶（如 `bg-primary-100`）          |

## 约定

- 色阶等动态 class 因 UnoCSS 源码扫描限制必须写成完整静态字符串，动态拼接不会被生成，参见 `ColorScale.vue` 的 `scales` 映射。
- 通道值变量不能直接 `var(--x)` 当颜色，须经 UnoCSS 的 `rgb(var(--x) / <alpha-value>)` 映射成 class 使用。
- 实色背景上的文字用 `text-on-{name}`，不写死 `text-white`。
- ESLint 保存时自动修复；Markdown 只应用 autocorrect 中文排版规则。
- 新增依赖用 pnpm，版本锁定在 `pnpm-lock.yaml`。
