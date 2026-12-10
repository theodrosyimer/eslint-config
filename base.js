import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import * as tsParser from '@typescript-eslint/parser'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import { importX } from 'eslint-plugin-import-x'
import globals from 'globals'
import { configs as tseslintConfigs } from 'typescript-eslint'

export const baseConfig = {
  ignores: [
    '**/*.json',
    '**/dist/**',
    '**/node_modules/**',
    '**/coverage/**',
    '**/build/**',
    '**/output/**',
    '**/lib/**',
    '**/html/**',
    '**/.turbo/**',
    '**/.expo/**',
    '**/.next/**',
    'eslint.config.*',
    'babel.config.js',
    'metro.config.js',
    '**/.stryker-tmp/**',
    '**/reports/**',
  ],
}

export const baseLanguageOptions = {
  globals: {
    ...globals.node,
  },
  parser: tsParser,
  ecmaVersion: 'latest',
  sourceType: 'module',
  parserOptions: {
    projectService: {
      allowDefaultProject: ['*.config.js', '*.config.ts', '*.config.mjs'],
    },
  },
}

// Live-types repos resolve #/ and workspace specifiers through the
// @repo/source condition; without it the resolver follows `default`
// into gitignored dist/. Inert in repos whose exports never declare it.
// Supplying conditionNames REPLACES the resolver defaults, hence the tail.
export const baseSettings = {
  'import-x/resolver': {
    typescript: {
      conditionNames: [
        '@repo/source',
        'types',
        'import',
        'esm2020',
        'es2020',
        'es2015',
        'require',
        'node',
        'node-addons',
        'browser',
        'default',
      ],
    },
    node: true,
  },
}

export const baseRules = {
  eqeqeq: [
    'error',
    'always',
    {
      null: 'ignore',
    },
  ],
  'no-await-in-loop': 'off',
  'no-use-before-define': ['error', { functions: false }],
  // A function is led by a verb, never named `xxxOf` (the naming-conventions
  // note, Universal section): `outcomeOf` → `getOutcome`, `requestHashOf` →
  // `hashRequest`. One selector per place a function gets its name; `valueOf`
  // stays, since it overrides Object.prototype's.
  'no-restricted-syntax': [
    'error',
    ...[
      ['FunctionDeclaration', 'id'],
      ['VariableDeclarator[init.type=/^(ArrowFunctionExpression|FunctionExpression)$/]', 'id'],
      ['MethodDefinition', 'key'],
      ['TSMethodSignature', 'key'],
      ['TSPropertySignature[typeAnnotation.typeAnnotation.type="TSFunctionType"]', 'key'],
      ['Property[value.type=/^(ArrowFunctionExpression|FunctionExpression)$/]', 'key'],
      ['PropertyDefinition[value.type=/^(ArrowFunctionExpression|FunctionExpression)$/]', 'key'],
    ].map(([node, field]) => ({
      selector: `${node}[${field}.name=/^(?!valueOf$)\\w*[a-z0-9]Of$/]`,
      message: 'A function is led by a verb, never named xxxOf: outcomeOf → getOutcome.',
    })),
  ],
  'preserve-caught-error': [
    'error',
    {
      requireCatchParameter: true,
    },
  ],
  '@typescript-eslint/consistent-type-definitions': 'off',
  '@typescript-eslint/method-signature-style': 'error',
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/array-type': ['error', { default: 'generic' }],
  // Index-signature access has ONE owner and it is the compiler:
  // `noPropertyAccessFromIndexSignature` in
  // packages/config/typescript/base.json. `stylisticTypeChecked` turns
  // `dot-notation` on, which demands the opposite and whose auto-fix
  // introduced 40 TS4111 errors during the conversion
  'dot-notation': 'off',
  '@typescript-eslint/dot-notation': 'off',
  '@typescript-eslint/no-extraneous-class': [
    'warn',
    {
      allowEmpty: true,
    },
  ],
  '@typescript-eslint/no-misused-promises': [
    'error',
    {
      checksVoidReturn: {
        attributes: false,
      },
    },
  ],
  // The non-null assertion `!` is banned, along with the three ways round it.
  // `!` asserts something no test can fail on: it silences the checker at one
  // expression and leaves nothing behind that would notice when the assumption
  // stops holding. Every case has an alternative that keeps the check — narrow
  // it, guard it where the guard is reachable, or carry the value instead of
  // reaching back for it.
  //
  // Two of these are the real gap: `no-non-null-assertion` and
  // `-asserted-nullish-coalescing` ship in typescript-eslint's `strict` preset,
  // and baseRecommendedConfig extends recommendedTypeChecked + stylisticTypeChecked,
  // which do not include them. The other two already arrive via `recommended`
  // and are pinned here so a preset reshuffle cannot silently drop them.
  // None of the four need type information, so they cost nothing.
  '@typescript-eslint/no-non-null-assertion': 'error',
  '@typescript-eslint/no-non-null-asserted-nullish-coalescing': 'error',
  '@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
  '@typescript-eslint/no-extra-non-null-assertion': 'error',
  // Same family, same reason: `as` re-labels a value without checking it.
  // `stylisticTypeChecked` already enables this rule, but with the default
  // `assertionStyle: 'as'`, which only picks a SYNTAX. 'never' is what actually
  // bans it. `as const` is unaffected — the rule always permits const
  // assertions — so `satisfies` + `as const` idioms keep working.
  // The interop exception lives in baseOverrides below, by path.
  '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
  '@typescript-eslint/no-unnecessary-condition': 'error',
  '@typescript-eslint/no-unused-vars': [
    'error',
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    },
  ],
  '@typescript-eslint/no-unsafe-argument': 'warn',
  '@typescript-eslint/require-await': 'off',
  '@stylistic/padding-line-between-statements': [
    'error',
    { blankLine: 'always', prev: '*', next: 'for' },
    { blankLine: 'always', prev: '*', next: 'return' },
    { blankLine: 'always', prev: '*', next: 'block-like' },
    { blankLine: 'always', prev: '*', next: 'if' },
    { blankLine: 'never', prev: '*', next: ['case', 'default'] },
  ],
  'sort-imports': [
    'error',
    {
      ignoreDeclarationSort: true,
    },
  ],
  'import-x/order': [
    'error',
    {
      groups: [['builtin'], ['external'], ['internal'], ['parent', 'sibling', 'index']],
      pathGroups: [
        {
          pattern: '@/**',
          group: 'internal',
          position: 'after',
        },
        {
          pattern: '#/**',
          group: 'internal',
          position: 'after',
        },
        {
          pattern: '~/**',
          group: 'internal',
          position: 'after',
        },
        {
          pattern: '@docker/**',
          group: 'internal',
          position: 'after',
        },
        {
          pattern: '@scripts/**',
          group: 'internal',
          position: 'after',
        },
      ],
      pathGroupsExcludedImportTypes: ['builtin'],
      'newlines-between': 'always',
      alphabetize: {
        order: 'asc',
        caseInsensitive: true,
      },
    },
  ],
}

export const baseOverrides = [
  {
    // Test-specific overrides
    files: ['tests/**/*.ts', '**/*spec.ts', '**/*test.ts'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      'max-lines-per-function': 'off',
      'max-nested-callbacks': 'off',
    },
  },
  {
    // JavaScript-specific overrides
    files: ['**/*.js', '**/*.cjs', '**/*.mjs'],
    rules: {
      ...tseslintConfigs.disableTypeChecked.rules,
      ...importX.flatConfigs.recommended.rules,
    },
  },
  {
    // Third-party interop — the one place `as` is allowed.
    //
    // The exception is SEMANTIC ("this value crosses a boundary we do not own"),
    // and a path can only approximate it. This covers the hexagonal layout where
    // adapters, repositories and mappers live; anywhere else, the escape is an
    // inline disable carrying a reason, which is greppable and reviewable in a
    // way a whole exempt directory is not.
    //
    // Deliberately NOT extended to tests: a cast in a test is usually a fixture
    // that should be typed, not interop.
    files: ['**/infrastructure/**/*.ts', '**/infrastructure/**/*.tsx'],
    rules: {
      '@typescript-eslint/consistent-type-assertions': 'off',
    },
  },
  {
    // A port that IS a library's interface. Every port is an interface named
    // with the `Port` suffix, so a port that adds nothing to the library's
    // interface is `interface EventStorePort extends EmmettEventStore<…> {}`:
    // one `extends` and no member, which the rule otherwise refuses. Its own
    // option for that shape, by path: only a port file gets it, an interface
    // with no `extends` is still refused there, and elsewhere a type alias
    // stays the fix.
    files: ['**/*.port.ts'],
    rules: {
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },
]

export const baseRecommendedConfig = [
  eslint.configs.recommended,
  tseslintConfigs.recommendedTypeChecked,
  tseslintConfigs.stylisticTypeChecked,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  importX.flatConfigs.react,
  importX.flatConfigs['react-native'],
  eslintConfigPrettier,
  {
    plugins: {
      '@stylistic': stylistic,
    },
  },
]
