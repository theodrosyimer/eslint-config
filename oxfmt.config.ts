import { oxfmtConfig } from '@thyi/oxc-config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...oxfmtConfig,
  ignorePatterns: ['CHANGELOG.md', '.release-it.json', 'pnpm-lock.yaml', 'docs/rules/index.html'],
})
