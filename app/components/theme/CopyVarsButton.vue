<script lang="ts" setup>
import { ref } from 'vue'

type State = 'idle' | 'copied' | 'failed'

const state = ref<State>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

/**
 * 写剪贴板：优先 Clipboard API；非安全上下文（http 局域网 IP 等）
 * 或权限缺失时回退到临时 textarea + execCommand，保证可用。
 */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  }
  catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.append(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    }
    catch {
      return false
    }
  }
}

function setState(next: State) {
  state.value = next
  clearTimeout(timer)
  timer = setTimeout(() => state.value = 'idle', 2000)
}

async function onCopy() {
  setState(await writeClipboard(buildThemeVarsCss())
    ? 'copied'
    : 'failed')
}
</script>

<template>
  <button
    type="button"
    class="inline-flex shrink-0 items-center gap-1.5 border border-line rounded-full bg-surface px-3 py-1.5 text-xs text-ink-muted transition-colors hover:bg-hover hover:text-ink"
    @click="onCopy"
  >
    <Icon
      :name="state === 'copied'
        ? 'lucide:check'
        : state === 'failed'
          ? 'lucide:circle-alert'
          : 'lucide:copy'"
      class="size-3.5"
    />
    {{
      state === 'copied'
        ? '已复制'
        : state === 'failed'
          ? '复制失败'
          : '复制 CSS 变量'
    }}
  </button>
</template>
