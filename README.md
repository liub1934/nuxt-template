# nuxt-template

基于 Nuxt 4 的主题系统脚手架，演示动态品牌色与明暗主题的 Token 化实现。项目本身不包含业务页面，`/` 路径是主题能力的展示页。

## 技术栈

- Nuxt 4.7 / Vue 3.5 / Nitro 2.14 / Vite 8.4
- UnoCSS 66 + `@unocss/preset-wind3`（wind3 用传统 `rgb()`，不依赖 `color-mix`/`oklch`，兼容性更好）
- `@nuxtjs/color-mode`、`@nuxt/icon`（Lucide）、`@unocss/reset`（CSS reset，UnoCSS 默认不内置）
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

```
nuxt-template/
├── app/
│   ├── app.vue                      # 应用入口，包裹 NuxtLayout 与 NuxtPage（keepalive 上限 5）
│   ├── app.config.ts                # 主题配置（键名、颜色默认值）的单一真相源
│   ├── assets/
│   │   └── main.css                 # CSS 通道变量静态兜底 + 明暗两套语义 Token
│   ├── components/
│   │   ├── AppHeader.vue            # 吸顶毛玻璃顶栏（品牌信息 + 主题切换器）
│   │   ├── ThemeToggle.vue          # 浅色 / 跟随系统 / 深色三态切换
│   │   └── theme/
│   │       ├── ThemeDemo.vue        # 主题演示页：Token 分层、四色色阶、颜色体验区
│   │       ├── ColorScale.vue       # 单色色阶卡（11 档 + 语义样例，前景色自适应）
│   │       ├── ColorPicker.vue      # 单色取色器
│   │       ├── ThemePlayground.vue  # 静态语义 Token 体验区（文字四级色、背景四件套、边框与遮罩）
│   │       └── CopyVarsButton.vue   # 一键复制全部动态颜色的 CSS 变量声明
│   ├── layouts/
│   │   └── default.vue              # 默认布局（页面底色 + 顶栏 + 内容区）
│   ├── pages/
│   │   └── index.vue                # 首页，仅渲染 ThemeDemo
│   └── utils/
│       ├── theme.ts                 # 颜色校验、恢复脚本生成、读取 / 设置 / 重置与持久化
│       └── color.ts                 # oklab 色阶计算（自包含，运行时与 SSR 恢复脚本共用）
├── nuxt.config.ts                   # Nuxt 配置（模块、CSS、compatibilityDate）
└── uno.config.ts                    # UnoCSS 语义 Token 映射与常用 shortcut
```

## 主题体系

主题分为三层，数据流向如下：

1. 动态基色共四组：`--primary`（主色）、`--success`（成功）、`--error`（错误）、`--warning`（警告），均可运行时修改并持久化到 cookie（统一键名 `app-theme-color`，值为 URL 编码的按颜色名索引对象如 `{ primary: '#2563eb' }`；键名与四色默认值均在 `app/app.config.ts` 配置）。存 cookie 而非 localStorage 是因为服务端渲染时可读，取色器首帧即渲染保存值。
2. 每组各 11 档色阶（如 `primary-50` 至 `primary-950`，与 Tailwind 色阶档位一致）由对应基色经 JS 在 oklab 空间计算（`app/utils/color.ts`），`*-500` 为锚点。动态色变量存 `"r g b"` 通道值，UnoCSS 侧以 `rgb(var(--x) / <alpha-value>)` 映射，支持 `/50` 这类透明度修饰符；不使用 `color-mix` / `oklch`，兼容旧版浏览器。`main.css` 里的静态值是 SSR 首屏兜底，改色与水合前恢复脚本都会重算整套变量。
3. `--color-*` 语义 Token 提供明暗两套取值，UnoCSS 的 `theme.colors` 映射到这些变量。组件只使用语义类（如 `bg-surface`、`text-ink-muted`、`border-line`），无需编写 `dark:` 变体。动态色的 hover 有明暗两份通道值（`-hover-light` / `-hover-dark`），语义层按主题引用，因此 JS 写 inline style 后仍能随主题切换。
4. 动态色另有一组前景色（`on-light` / `on-dark` 通道值）：由基色在明暗语义层上的对比度在白/黑间择优计算，语义层 `--color-on-{name}` 按主题引用，`text-on-primary` 等类保证实色背景上的文字始终可读。

主题偏好由 `@nuxtjs/color-mode` 管理，明暗偏好存 cookie（`storage: 'cookie'`）—— 服务端渲染时即可读到偏好，切换按钮的选中态从 SSR 首帧就正确，刷新不会在水合后才"弹出"选中效果。动态色在 `app/app.vue` 中通过 `useAppConfig()` 取得配置，用 `useHead()` 于 SSR 阶段内联恢复脚本：水合前从 cookie 读取并写入对应 CSS 变量，无有效存储值时写入配置默认色，避免刷新时闪现默认色；脚本源码由 `app/utils/theme.ts` 生成，与取色器共用同一套配置、存储键和校验规则。取色器的显示值在 SSR 阶段经 `useCookie` 直接读取，首帧即保存值，无需水合后回读。

可切换颜色集中在 `app/app.config.ts`：顶层 `storageKey` 是所有颜色共用的 cookie 键，`colors` 字典中每项包含 `cssVar`（对应 CSS 变量）与 `defaultColor`（默认值）。所有颜色的值统一存于该键下、按颜色名索引。有 Nuxt 上下文处（组件、`app.vue`）通过 `useAppConfig().theme` 获取配置；`app/utils/theme.ts` 的工具函数在事件回调中执行、无 Nuxt 上下文，因此直接 import 同一文件的 `themeConfig`，并提供通用的 `getColor(name)` / `setColor(name, color)` / `resetColor(name)`。

新增一种可切换颜色：在 `app/app.config.ts` 的 `colors` 下加一项 → 在 `main.css` 定义对应通道变量与 11 档色阶静态兜底、明暗两套语义 Token、hover 与 on 前景色双份值 → 在 UnoCSS `theme.colors` 用 `colorScales(name)` 生成映射并补 `on-{name}` 映射 → 在 `ThemeDemo.vue` 的 `demoMeta` 补展示项。注意 `main.css` 中 `:root` 的静态通道值是 SSR 首屏兜底，修改配置默认色时也应同步对应值，以免服务端输出与实际不一致。

「复制 CSS 变量」由 `CopyVarsButton` 触发，调用 `theme.ts` 的 `buildThemeVarsCss()` 生成当前主题全部动态颜色的 `:root` 声明，值格式与 `main.css` 一致，可直接粘进样式表。

## 颜色类名速查

所有颜色都映射在 `uno.config.ts` 的 `theme.colors`，可直接用于 `bg-` / `text-` / `border-` / `ring-` / `divide-` / `outline-` / `accent-` 等工具类前缀。

### 静态语义色（明暗自动切换）

定义在 `app/assets/main.css`，`.dark` 下整套换值，组件无需写 `dark:` 变体。

| Token          | 用途                               | 示例                    |
| -------------- | ---------------------------------- | ----------------------- |
| `page`         | 页面底色（通道值，支持透明度修饰） | `bg-page`、`bg-page/90` |
| `surface`      | 卡片 / 浮层表面                    | `bg-surface`            |
| `subtle`       | 次级背景（内嵌区域）               | `bg-subtle`             |
| `hover`        | 交互悬停背景                       | `hover:bg-hover`        |
| `line`         | 边框 / 分割线                      | `border-line`           |
| `line-strong`  | 加重边框（如输入框）               | `border-line-strong`    |
| `ink`          | 主要文字                           | `text-ink`              |
| `ink-muted`    | 次要文字                           | `text-ink-muted`        |
| `ink-faint`    | 弱化文字 / 占位符                  | `text-ink-faint`        |
| `ink-disabled` | 禁用文字                           | `text-ink-disabled`     |
| `overlay`      | 弹窗 / 抽屉遮罩                    | `bg-overlay`            |

### 动态色（primary / success / error / warning 各一套）

基色运行时可改（取色器），以下类名全部实时联动。

| 类名模式                                      | 含义                                      | 示例                               |
| --------------------------------------------- | ----------------------------------------- | ---------------------------------- |
| `bg-{name}` / `text-{name}` / `border-{name}` | 语义基色（light 取 600、dark 取 400 档）  | `bg-primary text-on-primary`       |
| `bg-{name}-hover`                             | 悬停态（明暗各一份预计算值）              | `hover:bg-primary-hover`           |
| `text-on-{name}`                              | 实色背景上的前景色（按对比度自动取白/黑） | `bg-primary text-on-primary`       |
| `bg-{name}-fade`                              | 12% 透明浅色底，常配 `text-{name}`        | `bg-primary-fade text-primary`     |
| `bg-{name}/{opacity}`                         | 透明度修饰符（如 `/50`）                  | `bg-primary/50`、`ring-primary/20` |
| `bg-{name}-{50..950}`                         | 11 档色阶                                 | `bg-primary-100`、`text-error-700` |

将 `{name}` 替换为 `primary` / `success` / `error` / `warning` 即可。注意色阶类（`-50`~`-950`）因 UnoCSS 源码扫描限制必须写成完整静态字符串，动态拼接的 class 不会被生成。

### 常见需求对照

记不住类名时查这里。用法别名不进代码层 —— 同一个值只有一个类名，避免两种写法并存。

| 想要什么   | 用什么类名           |
| ---------- | -------------------- |
| 占位符文字 | `text-ink-faint`     |
| 禁用文字   | `text-ink-disabled`  |
| 链接       | `text-primary`       |
| 选中底     | `bg-primary-fade`    |
| 悬停底     | `hover:bg-hover`     |
| 加重边框   | `border-line-strong` |
| 弹窗遮罩   | `bg-overlay`         |

## 约定

- UnoCSS 通过源码扫描生成样式，动态 class 必须写成全量静态字符串，参见 `ColorScale.vue` 中的 `scales` 映射。
- 动态色变量是 `"r g b"` 通道值，不能直接用 `var(--x)` 当颜色；须经 UnoCSS 的 `rgb(var(--x) / <alpha-value>)` 映射成 class 使用。hover 有 `-hover-light` / `-hover-dark` 两份，由 `.dark` 下的语义层引用切换。
- 实色背景上的文字用 `text-on-{name}`，不要写死 `text-white` —— 前景色随基色对比度自动翻转，明暗主题都可读。
- ESLint 配置见 `eslint.config.mjs`，保存文件时自动修复；Markdown 文件只应用 autocorrect 中文排版规则（antfu 内置的 Markdown lint 与格式化已关闭）。
- 依赖版本锁定在 `pnpm-lock.yaml`，新增依赖请使用 pnpm。
