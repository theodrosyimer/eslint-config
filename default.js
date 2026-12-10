import { defineConfig } from 'eslint/config'

import {
  baseConfig,
  baseLanguageOptions,
  baseOverrides,
  baseRecommendedConfig,
  baseRules,
  baseSettings,
} from './base.js'

export default defineConfig(
  baseConfig,
  ...baseRecommendedConfig,
  {
    languageOptions: baseLanguageOptions,
    settings: baseSettings,
    rules: {
      ...baseRules,
      '@typescript-eslint/no-floating-promises': [
        'error',
        {
          allowForKnownSafeCalls: [{ from: 'file', name: 'invalidateQueries' }],
        },
      ],
      '@typescript-eslint/no-require-imports': [
        'error',
        {
          allow: ['package.json', 'path', 'zod', 'dotenv', '@/scripts/*'],
        },
      ],
    },
  },
  ...baseOverrides,
)
