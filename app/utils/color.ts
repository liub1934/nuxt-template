/**
 * oklab 色阶计算（纯函数，无外部依赖）
 *
 * 替代 CSS 原生混色函数：在 JS 侧按相同算法把基色与白/黑
 * 在 oklab 空间线性插值，输出 "r g b" 通道串，配合
 * rgb(var(--x) / <alpha-value>) 使用。
 *
 * computeColorVars 刻意写成自包含函数：运行时直接调用，SSR 恢复脚本则
 * 把它 toString 后内联，两处共用同一份算法，保证首屏与交互结果一致。
 */

/**
 * 计算某基色的全部 CSS 变量赋值（自包含，可 toString 内联）。
 *
 * @param name    语义色名，如 'primary'
 * @param baseVar 基色 CSS 变量名，如 '--primary'
 * @param hex     基色 hex（#rrggbb）
 * @returns [varName, value] 数组，value 均为 "r g b" 通道串
 */
export function computeColorVars(name: string, baseVar: string, hex: string): Array<[string, string]> {
  // ---- 全部辅助函数内聚于此，保证 toString() 后可直接执行 ----

  function hexToRgb(value: string): [number, number, number] {
    const m = /^#([\da-f]{6})$/i.exec(value)
    const s = m && m[1]
      ? m[1]
      : '000000'
    return [
      Number.parseInt(s.slice(0, 2), 16),
      Number.parseInt(s.slice(2, 4), 16),
      Number.parseInt(s.slice(4, 6), 16),
    ]
  }

  function hexToChannels(value: string): string {
    return hexToRgb(value).join(' ')
  }

  function srgbToLinear(c: number): number {
    return c <= 0.04045
      ? c / 12.92
      : ((c + 0.055) / 1.055) ** 2.4
  }

  function linearToSrgb(c: number): number {
    return c <= 0.0031308
      ? 12.92 * c
      : 1.055 * c ** (1 / 2.4) - 0.055
  }

  function hexToOklab(value: string): [number, number, number] {
    const [r8, g8, b8] = hexToRgb(value)
    const r = srgbToLinear(r8 / 255)
    const g = srgbToLinear(g8 / 255)
    const b = srgbToLinear(b8 / 255)

    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

    return [
      0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
    ]
  }

  function oklabToHex(lab: [number, number, number]): string {
    const [L, a, b] = lab
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b
    const l = l_ ** 3
    const m = m_ ** 3
    const s = s_ ** 3

    const r = linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)
    const g = linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)
    const b2 = linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)

    const clamp8 = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255)
    return `#${[
      clamp8(r),
      clamp8(g),
      clamp8(b2),
    ]
      .map(v => v.toString(16).padStart(2, '0'))
      .join('')}`
  }

  function mixOklab(target: string, pct: number): string {
    const [l1, a1, b1] = hexToOklab(hex)
    const [l2, a2, b2] = hexToOklab(target)
    const k = 1 - pct
    return oklabToHex([
      l1 * pct + l2 * k,
      a1 * pct + a2 * k,
      b1 * pct + b2 * k,
    ])
  }

  function relLuminance(value: string): number {
    const [r, g, b] = hexToRgb(value)
    return 0.2126 * srgbToLinear(r / 255)
      + 0.7152 * srgbToLinear(g / 255)
      + 0.0722 * srgbToLinear(b / 255)
  }

  function contrastRatio(a: string, b: string): number {
    const la = relLuminance(a)
    const lb = relLuminance(b)
    const hi = Math.max(la, lb)
    const lo = Math.min(la, lb)
    return (hi + 0.05) / (lo + 0.05)
  }

  /** 实色背景上的前景色：白/黑中取对比度更高者，保证明暗两主题都够读 */
  function bestFg(bg: string): string {
    return contrastRatio(bg, '#ffffff') >= contrastRatio(bg, '#09090b')
      ? '#ffffff'
      : '#09090b'
  }

  // 与 main.css 完全一致的色阶配比：50~400 混白、500 锚点、600~900 混黑
  const ratios = [
    0.1,
    0.2,
    0.34,
    0.48,
    0.65,
    1,
    0.88,
    0.74,
    0.6,
    0.46,
  ]
  const steps = [
    50,
    100,
    200,
    300,
    400,
    500,
    600,
    700,
    800,
    900,
  ]

  const vars: Array<[string, string]> = [
    [
      baseVar,
      hexToChannels(hex),
    ],
  ]
  // 语义层取值：light 用 600、dark 用 400，记录两者供前景色对比计算
  let lightBg = hex
  let darkBg = hex
  ratios.forEach((pct, i) => {
    if (i === 5) {
      vars.push([
        `--color-${name}-${steps[i]}`,
        hexToChannels(hex),
      ])
    }
    else {
      const mixed = mixOklab(i < 5
        ? '#ffffff'
        : '#000000', pct)
      if (i === 4)
        darkBg = mixed
      if (i === 6)
        lightBg = mixed
      vars.push([
        `--color-${name}-${steps[i]}`,
        hexToChannels(mixed),
      ])
    }
  })

  // 前景色：明暗语义层各自的最优白/黑前景，由 CSS 按主题引用
  vars.push([
    `--color-${name}-on-light`,
    hexToChannels(bestFg(lightBg)),
  ])
  vars.push([
    `--color-${name}-on-dark`,
    hexToChannels(bestFg(darkBg)),
  ])

  // hover：light 86% 混黑、dark 84% 混白，各写一份由 CSS 按主题引用
  vars.push([
    `--color-${name}-hover-light`,
    hexToChannels(mixOklab('#000000', 0.86)),
  ])
  vars.push([
    `--color-${name}-hover-dark`,
    hexToChannels(mixOklab('#ffffff', 0.84)),
  ])

  return vars
}
