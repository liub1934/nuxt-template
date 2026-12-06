import antfu from '@antfu/eslint-config'
import withNuxt from './.nuxt/eslint.config.mjs'
import autocorrect from 'eslint-plugin-autocorrect'

export default withNuxt(
  antfu({
    unocss: true,
    markdown: false,
    formatters: {
      /**
       * Format CSS, LESS, SCSS files, also the `<style>` blocks in Vue
       * By default uses Prettier
       */
      css: true,
      /**
       * Format HTML files
       * By default uses Prettier
       */
      html: true,
      /**
       * Format Markdown files
       * Supports Prettier and dprint
       * By default uses Prettier
       */
      markdown: 'prettier',
    },
    ignores: [],
  }),
  {
    rules: {
      'no-console': 'off',
      'node/prefer-global/process': 'off',
      'symbol-description': 'off',
      'perfectionist/sort-imports': 'off',
    },
  },
  // Markdown 中文排版规则自动修复
  {
    files: ['**/*.md', '*.md'],
    plugins: {
      autocorrect,
    },
    rules: {
      'style/no-trailing-spaces': 'off', // 保留行尾两个空格换行
      'autocorrect/issue': [
        'error',
        { messageStyle: 'correct' },
      ],
    },
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/valid-attribute-name': 'off',
      'vue/block-order': [
        'error',
        {
          order: ['script', 'template', 'style'],
        },
      ],
      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: {
            max: 1,
          },
          multiline: {
            max: 1,
          },
        },
      ],
      'vue/html-comment-content-spacing': [
        'error',
        'always',
        {
          exceptions: [],
        },
      ],
      'vue/no-deprecated-model-definition': [
        'error',
        {
          allowVue3Compat: true,
        },
      ],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/html-self-closing': [
        'error',
        {
          html: {
            void: 'always',
            normal: 'always',
            component: 'always',
          },
          svg: 'always',
          math: 'always',
        },
      ],
    },
  },

)
