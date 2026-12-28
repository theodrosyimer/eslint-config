# Changelog

## [3.2.3](https://github.com/theodrosyimer/eslint-config/compare/3.2.2...3.2.3) (2026-12-28)

### 🐛 Bug Fixes

* **deps:** pin dependencies ([#30](https://github.com/theodrosyimer/eslint-config/issues/30)) ([4eafc7f](https://github.com/theodrosyimer/eslint-config/commit/4eafc7f9a299ef805d8da1cb4faf03bc2ae8825f))

## [3.2.2](https://github.com/theodrosyimer/eslint-config/compare/3.2.1...3.2.2) (2026-12-28)

### 🐛 Bug Fixes

* **deps:** pin dependencies ([#29](https://github.com/theodrosyimer/eslint-config/issues/29)) ([f717d05](https://github.com/theodrosyimer/eslint-config/commit/f717d059a0ea60b7faa7a31cd9725951b0350c35))

### 📚 Documentation

* regenerate rules page ([a64103f](https://github.com/theodrosyimer/eslint-config/commit/a64103ff208cb1a6264a698a5f67fbaf3cec9a71))

### 💎 Style Changes

* format README.md and pnpm-workspace.yaml with Prettier ([d88cbf3](https://github.com/theodrosyimer/eslint-config/commit/d88cbf3d32bccb86155eb5c989a6eaf5f989ae02))
* quote pnpm-workspace.yaml as oxfmt does ([dc1836b](https://github.com/theodrosyimer/eslint-config/commit/dc1836b6eeb9b9a1b92c0a6803ca3197b227362d))

### ♻️ Code Refactoring

* import typescript-eslint by name ([4e6be84](https://github.com/theodrosyimer/eslint-config/commit/4e6be84f5698ca89729c2d7bb68239d33484c825))

## [3.2.1](https://github.com/theodrosyimer/eslint-config/compare/3.2.0...3.2.1) (2026-12-10)

## [3.2.0](https://github.com/theodrosyimer/eslint-config/compare/3.1.1...3.2.0) (2026-11-14)

### ✨ Features

* refuse functions named xxxOf ([99871df](https://github.com/theodrosyimer/eslint-config/commit/99871df97fa4a1da3d3de5e47f56e64e3244328b))

## [3.1.1](https://github.com/theodrosyimer/eslint-config/compare/3.1.0...3.1.1) (2026-11-12)

## [3.1.0](https://github.com/theodrosyimer/eslint-config/compare/3.0.1...3.1.0) (2026-11-12)

### ✨ Features

* allow a port interface that only extends a library's interface ([8c62c17](https://github.com/theodrosyimer/eslint-config/commit/8c62c174748ff14e477969e0a3d72b72f1b3c1bc))

## [3.0.1](https://github.com/theodrosyimer/eslint-config/compare/3.0.0...3.0.1) (2026-10-13)

### 🐛 Bug Fixes

* **deps:** remove unused eslint-plugin-only-warn and @types/eslint ([9702ab7](https://github.com/theodrosyimer/eslint-config/commit/9702ab705233956df9f7f5daa501754c768ae249))

## [3.0.0](https://github.com/theodrosyimer/eslint-config/compare/2.15.0...3.0.0) (2026-10-13)

### ⚠ BREAKING CHANGES

* requires ESLint ^10.0.0 and TypeScript >=6.0.3 <6.1.0.
@eslint/js 10 recommended adds no-unassigned-vars and no-useless-assignment,
and react-hooks recommended-latest grows from 2 to 17 rules (React Compiler
rules), so existing projects can see new errors.

### ✨ Features

* add generated rules page with tested examples ([d27476a](https://github.com/theodrosyimer/eslint-config/commit/d27476ac7e3f96cf51c8e74f5ee7f37b6d563c0f))
* add react-web entry for web-only React apps ([b10343f](https://github.com/theodrosyimer/eslint-config/commit/b10343f9580dbe7da8c626d96d9a412d5baafc6b))
* add TanStack Query rules to the React config ([6defe88](https://github.com/theodrosyimer/eslint-config/commit/6defe88bebc50361b5464574ba15b0ec206e7c0d))
* support ESLint 10 ([5c867c9](https://github.com/theodrosyimer/eslint-config/commit/5c867c9eff512b5822c3d9eb45055c30a19af085))

### 🐛 Bug Fixes

* declare ESM package type and named export types ([b58b2ec](https://github.com/theodrosyimer/eslint-config/commit/b58b2ec9d57677637b145b7e33ee849b79319086))
* keep ajv override on v6 so ESLint loads ([01848a2](https://github.com/theodrosyimer/eslint-config/commit/01848a271e05909cdaffb53c644a57a02ef1f794))

### 📚 Documentation

* document v3 and reorder the README for first use ([3c0d791](https://github.com/theodrosyimer/eslint-config/commit/3c0d7916f8c73aff13588917005de9b9f8c378d4))
* rewrite README to match the current config ([da0afe6](https://github.com/theodrosyimer/eslint-config/commit/da0afe6f696797527d9f2875323d449e6f5bf4b0))

## [2.15.0](https://github.com/theodrosyimer/eslint-config/compare/2.14.0...2.15.0) (2026-10-04)

### ✨ Features

* add rule to enforce no blank lines before 'case' and 'default' statements ([421d65a](https://github.com/theodrosyimer/eslint-config/commit/421d65ad52ec774b1edfb7422b7e8447719392f9))

## [2.14.0](https://github.com/theodrosyimer/eslint-config/compare/2.13.1...2.14.0) (2026-10-01)

### ✨ Features

* add rule to enforce blank lines before 'if' statements ([a68e100](https://github.com/theodrosyimer/eslint-config/commit/a68e100535094109d13e5ab46ff29a983606bbd7))

## [2.13.1](https://github.com/theodrosyimer/eslint-config/compare/2.13.0...2.13.1) (2026-10-01)

### ♻️ Code Refactoring

* comment out unused imports and update dot-notation rule documentation ([456d2fa](https://github.com/theodrosyimer/eslint-config/commit/456d2fa9f61ccbc281ae9231c90197a2084c06d5))

## [2.13.0](https://github.com/theodrosyimer/eslint-config/compare/2.12.1...2.13.0) (2026-10-01)

### ✨ Features

* enable dot-notation rule and update padding-line-between-statements configuration ([12382be](https://github.com/theodrosyimer/eslint-config/commit/12382bea9caab19c670431d1cf1b6da39b9d47af))

## [2.12.1](https://github.com/theodrosyimer/eslint-config/compare/2.12.0...2.12.1) (2026-10-01)

### 🐛 Bug Fixes

* add missing @stylistic/eslint-plugin import ([2935750](https://github.com/theodrosyimer/eslint-config/commit/293575011f7ecf8a551f48f1c15ada9399ee1293))

## [2.12.0](https://github.com/theodrosyimer/eslint-config/compare/2.11.2...2.12.0) (2026-10-01)

### ✨ Features

* add @stylistic/eslint-plugin and new padding-line-between-statements rule ([2730da5](https://github.com/theodrosyimer/eslint-config/commit/2730da5490603f2eaf15b1979bcdf2af1acf7631))

## [2.11.2](https://github.com/theodrosyimer/eslint-config/compare/2.11.1...2.11.2) (2026-09-23)

### 🐛 Bug Fixes

* remove unused array-type rule from TypeScript configuration ([eee1555](https://github.com/theodrosyimer/eslint-config/commit/eee155564b14949606f630a1b39cb9f350997715))

## [2.11.1](https://github.com/theodrosyimer/eslint-config/compare/2.11.0...2.11.1) (2026-09-23)

### 🐛 Bug Fixes

* add missing ignores for .stryker-tmp and reports directories ([fea6d6a](https://github.com/theodrosyimer/eslint-config/commit/fea6d6a8f9618bf3409d2678a147edaae8cbf381))

## [2.11.0](https://github.com/theodrosyimer/eslint-config/compare/2.10.3...2.11.0) (2026-09-22)

### ✨ Features

* add method-signature-style rule to TypeScript configuration ([2602a21](https://github.com/theodrosyimer/eslint-config/commit/2602a21e714490ad5423e50472cbe96918a27c84))

## [2.10.3](https://github.com/theodrosyimer/eslint-config/compare/2.10.2...2.10.3) (2026-09-10)

### 🐛 Bug Fixes

* enhance projectService and typescript configuration in base settings ([137a5be](https://github.com/theodrosyimer/eslint-config/commit/137a5be5a43aa3a2da9a7981091222aa98cc95f2))

## [2.10.2](https://github.com/theodrosyimer/eslint-config/compare/2.10.1...2.10.2) (2026-08-30)

### 🐛 Bug Fixes

* correct import of recommended rules in baseOverrides ([765a41a](https://github.com/theodrosyimer/eslint-config/commit/765a41ae51cd5df13dd09e7c04b69cd0468a06fa))

## [2.10.1](https://github.com/theodrosyimer/eslint-config/compare/2.10.0...2.10.1) (2026-08-29)

### 🐛 Bug Fixes

* update import/order rule to import-x/order ([a044ff3](https://github.com/theodrosyimer/eslint-config/commit/a044ff30d4d92d9d20dfdccfc692bc98ec7c5222))

## [2.10.0](https://github.com/theodrosyimer/eslint-config/compare/2.9.0...2.10.0) (2026-08-29)

### ✨ Features

* migrate to eslint-plugin-import-x ([8d6de8a](https://github.com/theodrosyimer/eslint-config/commit/8d6de8a604a8c252c6e5deca93fe3ecdd144345a))

## [2.9.0](https://github.com/theodrosyimer/eslint-config/compare/2.8.5...2.9.0) (2026-08-29)

### ✨ Features

* add array-type rule for stricter type enforcement and include additional recommended configs ([6914201](https://github.com/theodrosyimer/eslint-config/commit/6914201513dc275d4b2332ca6b1d6b2b9d58bb40))

## [2.8.5](https://github.com/theodrosyimer/eslint-config/compare/2.8.4...2.8.5) (2026-08-21)

### 🐛 Bug Fixes

* enable no-explicit-any rule for stricter type safety ([0131ffc](https://github.com/theodrosyimer/eslint-config/commit/0131ffca882db104b60897716d4d7e4a46acdf16))

## [2.8.4](https://github.com/theodrosyimer/eslint-config/compare/2.8.3...2.8.4) (2026-08-21)

### 🐛 Bug Fixes

* re-enable no-explicit-any rule ([61ace62](https://github.com/theodrosyimer/eslint-config/commit/61ace628cb2a8d86cf6f4080dae11125fe31abd1))

## [2.8.3](https://github.com/theodrosyimer/eslint-config/compare/2.8.2...2.8.3) (2026-08-12)

### 🐛 Bug Fixes

* update typescript peer dependency to version 6.0.3 ([2ca6be7](https://github.com/theodrosyimer/eslint-config/commit/2ca6be7c1b0f670eb1c2ab7bfcff1a11f54b9e00))
* update typescript version to 6.0.3 for compatibility ([4d74884](https://github.com/theodrosyimer/eslint-config/commit/4d74884cc5fa28a40f61cf7a9b0598fb993339f9))

## [2.8.2](https://github.com/theodrosyimer/eslint-config/compare/2.8.1...2.8.2) (2026-08-12)

### 🐛 Bug Fixes

* update node engine requirement to allow for broader compatibility ([99fbb70](https://github.com/theodrosyimer/eslint-config/commit/99fbb707c3dba579d9051751adb08ba1e7a03494))

## [2.8.1](https://github.com/theodrosyimer/eslint-config/compare/2.8.0...2.8.1) (2026-08-12)

### 🐛 Bug Fixes

* update dependencies to include supports-color for compatibility ([e428657](https://github.com/theodrosyimer/eslint-config/commit/e428657309de7be05cc308c29cb69acf6899a2a8))
* update typescript peer dependency ([2d20544](https://github.com/theodrosyimer/eslint-config/commit/2d20544eb95ac6b6927eb54903b81d203f9bdfca))

## [2.8.0](https://github.com/theodrosyimer/eslint-config/compare/2.7.1...2.8.0) (2026-08-12)

### ✨ Features

* add TypeScript ESLint rules for non-null assertions and type assertions ([b580ead](https://github.com/theodrosyimer/eslint-config/commit/b580eadf997a6736c0be166bde29447a5d06062c))

### 🐛 Bug Fixes

* correct typo in lint command in CI workflow ([ad054bb](https://github.com/theodrosyimer/eslint-config/commit/ad054bbfbf47975b0cc831fd26e7c660af2070be))
* enable persist-credentials in checkout step for Git operations ([40328bb](https://github.com/theodrosyimer/eslint-config/commit/40328bb3f7db736fea0dd5f85a284ef657752ca0))
* update CI workflow to run format instead of lint for package code ([252620b](https://github.com/theodrosyimer/eslint-config/commit/252620b1b4efe68e80f7b13e904fb2cd6a7e38db))
* update Node.js version to 24.19.0 in .nvmrc and package.json ([0ff48d4](https://github.com/theodrosyimer/eslint-config/commit/0ff48d4597c23c1b04796f12d2e4cc04ead1b2c5))
* update packageManager field to pnpm version in package.json ([ca377dc](https://github.com/theodrosyimer/eslint-config/commit/ca377dc04ae527dcf306aa477676e21e6bafe2e7))
* update workflow names and Node.js version handling in CI configurations ([831bf9f](https://github.com/theodrosyimer/eslint-config/commit/831bf9fb9faf2658b19c16c8c77a4221a52ba1fc))

## [2.7.1](https://github.com/theodrosyimer/eslint-config/compare/2.7.0...2.7.1) (2026-04-25)

### 🐛 Bug Fixes

* update basic-ftp version to 5.3.0 ([26efc4e](https://github.com/theodrosyimer/eslint-config/commit/26efc4ef130914c88abe76157984c6844c3758d2))
* update defu version to 6.1.7 in pnpm-lock.yaml ([e3304e4](https://github.com/theodrosyimer/eslint-config/commit/e3304e4d04c4870dce1821ec3ca734987858dae3))

## [2.7.0](https://github.com/theodrosyimer/eslint-config/compare/2.6.0...2.7.0) (2026-04-11)

### ✨ Features

* update package exports to include types and add react.d.ts and turbo.d.ts files ([bb070e4](https://github.com/theodrosyimer/eslint-config/commit/bb070e4afe3276b0138cd2803d421e03ad6e8bdc))

## [2.6.0](https://github.com/theodrosyimer/eslint-config/compare/2.5.6...2.6.0) (2026-04-11)

### ✨ Features

* add turbo.js with custom ESLint rules and update package dependencies ([08c3f04](https://github.com/theodrosyimer/eslint-config/commit/08c3f04aa5d3422476f6fdde9f44d4dc1dadfbf2))
* enhance README with detailed configuration options and Turbo Addon support ([4d4128f](https://github.com/theodrosyimer/eslint-config/commit/4d4128f9c2bf4410e4fb75607487d8821f9d00d4))
* export turboAddon from turbo.js in index.js ([2d4adb5](https://github.com/theodrosyimer/eslint-config/commit/2d4adb5601ee097183bc325110b6073e384c7db5))
* simplify languageOptions in ESLint configuration and add only-warn plugin ([c2baa10](https://github.com/theodrosyimer/eslint-config/commit/c2baa1075aefb3182430688f7114c85347eb3da9))

### 🐛 Bug Fixes

* correct JSON formatting in package.json ([168629c](https://github.com/theodrosyimer/eslint-config/commit/168629c62da079312a1a7078b2692d961346caec))

## [2.5.6](https://github.com/theodrosyimer/eslint-config/compare/2.5.5...2.5.6) (2026-04-11)

### 🐛 Bug Fixes

* update ignored files in configuration to include additional patterns ([a469abb](https://github.com/theodrosyimer/eslint-config/commit/a469abb53d6712664ac44adaed9af450d9a17ee7))

## [2.5.5](https://github.com/theodrosyimer/eslint-config/compare/2.5.4...2.5.5) (2026-04-11)

### 🐛 Bug Fixes

* clarify Prettier integration description in README ([1713bb0](https://github.com/theodrosyimer/eslint-config/commit/1713bb001f5abfb97e16ecb4fd82468689d1e929))
* remove consistent-type-imports rule from base configuration ([3ae4516](https://github.com/theodrosyimer/eslint-config/commit/3ae451695c9f24033fb67f56604c475fe82fb549))

## [2.5.4](https://github.com/theodrosyimer/eslint-config/compare/2.5.3...2.5.4) (2026-04-11)

### 🐛 Bug Fixes

* add default formatter for Prettier in editor configuration ([190e0cf](https://github.com/theodrosyimer/eslint-config/commit/190e0cf3ccbcf6b03d44cf8df9adca2402079f54))

## [2.5.3](https://github.com/theodrosyimer/eslint-config/compare/2.5.2...2.5.3) (2026-04-11)

### 🐛 Bug Fixes

* update TypeScript requirements and configuration in README ([cc447a5](https://github.com/theodrosyimer/eslint-config/commit/cc447a54c6b5aedc9525a58f90d1382923948858))

## [2.5.2](https://github.com/theodrosyimer/eslint-config/compare/2.5.1...2.5.2) (2026-04-11)

### 🐛 Bug Fixes

* update ESLint configuration for React and React Native plugins ([9f2c229](https://github.com/theodrosyimer/eslint-config/commit/9f2c229faf72175294c17b5b389d7ac47d6cfa80))

### ♻️ Code Refactoring

* remove unused plugins from ESLint configuration ([41a282c](https://github.com/theodrosyimer/eslint-config/commit/41a282cd90d041b75c08ec40185e8ecaadbebc80))
* replace tseslint.config with defineConfig ([598d2e3](https://github.com/theodrosyimer/eslint-config/commit/598d2e39a547ed6eb8cd5b33b23c215d2724cad2))

## [2.5.1](https://github.com/theodrosyimer/eslint-config/compare/2.5.0...2.5.1) (2026-04-02)

## [2.5.0](https://github.com/theodrosyimer/eslint-config/compare/2.4.0...2.5.0) (2026-03-14)

### ✨ Features

* add new internal patterns for docker and scripts to baseRules ([6ed6232](https://github.com/theodrosyimer/eslint-config/commit/6ed62326e61d0adb45a0518b69499ca46005c142))

## [2.4.0](https://github.com/theodrosyimer/eslint-config/compare/2.3.2...2.4.0) (2026-03-14)

### ✨ Features

* add new internal patterns to baseRules ([832c98c](https://github.com/theodrosyimer/eslint-config/commit/832c98c8f311050b96ee9154821bf778763eb598))

## [2.3.2](https://github.com/theodrosyimer/eslint-config/compare/2.3.1...2.3.2) (2025-09-11)

### 💎 Style Changes

* format using prettier ([156387d](https://github.com/theodrosyimer/eslint-config/commit/156387dbc9d691c4dcba5a068dc6278b89161586))

## [2.3.1](https://github.com/theodrosyimer/eslint-config/compare/2.3.0...2.3.1) (2025-09-11)

## [2.3.0](https://github.com/theodrosyimer/eslint-config/compare/2.2.0...2.3.0) (2025-09-11)

### Features

* add 'preserve-caught-error' rule ([00c3fa5](https://github.com/theodrosyimer/eslint-config/commit/00c3fa520016b43161892304a955e5cf5a141192))

##

All notable changes to this project will be documented in this file. Dates are displayed in UTC.

Generated by [`auto-changelog`](https://github.com/CookPete/auto-changelog).

#### [2.3.0](https://github.com/theodrosyimer/eslint-config/compare/2.2.0...2.3.0)

- chore: update dependencies [`c398477`](https://github.com/theodrosyimer/eslint-config/commit/c398477ce5f841c6ae920adb0ca49cc67eccbc30)
- chore: update CI workflows with trusted publishing [`ca193f0`](https://github.com/theodrosyimer/eslint-config/commit/ca193f0a10fe10daa6981875ce1dad98982390ad)
- feat: add 'preserve-caught-error' rule [`00c3fa5`](https://github.com/theodrosyimer/eslint-config/commit/00c3fa520016b43161892304a955e5cf5a141192)

#### [2.2.0](https://github.com/theodrosyimer/eslint-config/compare/2.1.0...2.2.0)

> 1 September 2025

- chore(release): release v2.2.0 [`bd97449`](https://github.com/theodrosyimer/eslint-config/commit/bd9744906ea3d9c88aa06536c5adb4ab9e66f3ac)
- feat: add 'no-use-before-define' rule [`baaefb1`](https://github.com/theodrosyimer/eslint-config/commit/baaefb15eb688edf84d9f62131f5f6b02d7319b3)

#### [2.1.0](https://github.com/theodrosyimer/eslint-config/compare/2.0.13...2.1.0)

> 17 August 2025

- feat: add TypeScript definitions and update package.json for type support [`92ec0b7`](https://github.com/theodrosyimer/eslint-config/commit/92ec0b7d50ed0ed69997d44f003626675708df27)
- chore(release): release v2.1.0 [`76065b9`](https://github.com/theodrosyimer/eslint-config/commit/76065b91b2796a8b4d4d445ae37488dfc9d3cea3)

#### [2.0.13](https://github.com/theodrosyimer/eslint-config/compare/2.0.12...2.0.13)

> 15 August 2025

- chore: remove tsconfig.json as it's no longer needed [`75e2fd7`](https://github.com/theodrosyimer/eslint-config/commit/75e2fd7ba6287e35de1f0b74c3a17674eedb7c6e)
- chore(release): release v2.0.13 [`ee0c8a8`](https://github.com/theodrosyimer/eslint-config/commit/ee0c8a83f0df753b11eec0a571f4e37a3f23894a)
- refactor: update file name [`7aaaf66`](https://github.com/theodrosyimer/eslint-config/commit/7aaaf66e054d9a498f918f593a8e9f55964a418f)

#### [2.0.12](https://github.com/theodrosyimer/eslint-config/compare/2.0.11...2.0.12)

> 10 August 2025

- chore(release): release v2.0.12 [`c55f5ad`](https://github.com/theodrosyimer/eslint-config/commit/c55f5adb640e5bcf8080ff6e0d37116c7d69a86f)
- docs: remove performance optimization note from README [`288852d`](https://github.com/theodrosyimer/eslint-config/commit/288852dbd38c1de6d78294ede6686debbf9e2738)

#### [2.0.11](https://github.com/theodrosyimer/eslint-config/compare/2.0.10...2.0.11)

> 10 August 2025

- chore: update dependencies [`9e78924`](https://github.com/theodrosyimer/eslint-config/commit/9e78924e9cc7ada155161167ec12afb724218661)
- docs: update README to clarify TypeScript support and installation instructions [`0aaa274`](https://github.com/theodrosyimer/eslint-config/commit/0aaa274e4dfd1fa61b28285ea2ebd104a9460179)
- fix: simplify parserOptions in base.js and update languageOptions in node.js and react.js [`5f9dd15`](https://github.com/theodrosyimer/eslint-config/commit/5f9dd158394f6f59df9b729d3d6e791074702cac)

#### [2.0.10](https://github.com/theodrosyimer/eslint-config/compare/2.0.9...2.0.10)

> 10 August 2025

- chore(release): release v2.0.10 [`07a7107`](https://github.com/theodrosyimer/eslint-config/commit/07a71077b511e1a7fb0dfec9861a1a8520b11da2)
- fix: correct ESLint rule reference in base.js [`959c6d0`](https://github.com/theodrosyimer/eslint-config/commit/959c6d0f1b785741c2d25527777bd4baad68ede5)

#### [2.0.9](https://github.com/theodrosyimer/eslint-config/compare/2.0.8...2.0.9)

> 6 August 2025

- docs: enhance README with dual ESLint configurations for Node.js and React [`61f5be9`](https://github.com/theodrosyimer/eslint-config/commit/61f5be99c3f413c048d195143908cfa17b7569e4)
- chore(release): release v2.0.9 [`c957c57`](https://github.com/theodrosyimer/eslint-config/commit/c957c57c8bbc892e38a672dd727f6a3fff40eefa)
- fix: update ESLint path pattern for internal modules [`d62766e`](https://github.com/theodrosyimer/eslint-config/commit/d62766e1837fbcb57ce099fb6d5b099dd6830433)

#### [2.0.8](https://github.com/theodrosyimer/eslint-config/compare/2.0.7...2.0.8)

> 6 August 2025

- chore: update dependencies in pnpm-lock.yaml [`70b1fe4`](https://github.com/theodrosyimer/eslint-config/commit/70b1fe49047aaf4ed091ba3e32377416551e7dce)
- refactor: migrate ESLint configuration to modular structure [`224cd51`](https://github.com/theodrosyimer/eslint-config/commit/224cd5128002a73dd0a029f4af4b644381b2240a)
- chore(release): release v2.0.8 [`d139206`](https://github.com/theodrosyimer/eslint-config/commit/d139206b3c5d24aa492e5a563180a1a244efd297)

#### [2.0.7](https://github.com/theodrosyimer/eslint-config/compare/2.0.6...2.0.7)

> 26 July 2025

- chore(release): release v2.0.7 [`94bb6eb`](https://github.com/theodrosyimer/eslint-config/commit/94bb6ebc41789e1cd231f7689e6fd1b2126ce8ef)
- chore: update Node.js version matrix in CI workflow to include v20 [`cf21b7c`](https://github.com/theodrosyimer/eslint-config/commit/cf21b7ccd345c434bc9cc1e47198695ef6d94e9f)

#### [2.0.6](https://github.com/theodrosyimer/eslint-config/compare/2.0.5...2.0.6)

> 26 July 2025

- style: standardize ESLint config formatting [`bba82b8`](https://github.com/theodrosyimer/eslint-config/commit/bba82b87b1acf4bf537748ba9178c4ab44ae5832)
- chore(release): release v2.0.6 [`9af7c82`](https://github.com/theodrosyimer/eslint-config/commit/9af7c8263ef48f738ecbecc757100f0e5e5c784b)

#### [2.0.5](https://github.com/theodrosyimer/eslint-config/compare/2.0.4...2.0.5)

> 26 July 2025

- chore: standardize ESLint config formatting and update ignored directories [`6609eaa`](https://github.com/theodrosyimer/eslint-config/commit/6609eaa5eaa48c89678adb2b8bec78f66b0510e4)
- chore(release): release v2.0.5 [`209ebe1`](https://github.com/theodrosyimer/eslint-config/commit/209ebe1e648db1b3c9325b486e95f1cd8f134ea2)
- style: reformat tsconfig.json for improved readability [`e2cb81e`](https://github.com/theodrosyimer/eslint-config/commit/e2cb81e8cea8333c244d7eb31a24aaaa6ea6d1d9)

#### [2.0.4](https://github.com/theodrosyimer/eslint-config/compare/2.0.3...2.0.4)

> 23 July 2025

- chore(release): release v2.0.4 [`158f66f`](https://github.com/theodrosyimer/eslint-config/commit/158f66f3e2d592a8ccbfa28d7023d048ccfd5408)
- chore: update package.json description and keywords to include React and React Native [`56a9c38`](https://github.com/theodrosyimer/eslint-config/commit/56a9c38e7da7c2a5b829fea7a8f6388bf46b15e5)

#### [2.0.3](https://github.com/theodrosyimer/eslint-config/compare/2.0.2...2.0.3)

> 23 July 2025

- chore(release): release v2.0.3 [`bfbe330`](https://github.com/theodrosyimer/eslint-config/commit/bfbe330469345e9d8877e431dbf91902272068b4)
- chore: add Node.js engine requirement to package.json [`1f94bc0`](https://github.com/theodrosyimer/eslint-config/commit/1f94bc0f0fdc3dcb6eb9c8bca263a5f55e752ee0)
- chore(release): update Node.js version in workflow to 20 [`266efcb`](https://github.com/theodrosyimer/eslint-config/commit/266efcb29fb8d44b0b277daf54a70953962ce7cf)

#### [2.0.2](https://github.com/theodrosyimer/eslint-config/compare/2.0.1...2.0.2)

> 23 July 2025

- chore(release): release v2.0.2 [`dc7b99a`](https://github.com/theodrosyimer/eslint-config/commit/dc7b99a1877bb80d6d87eddaaf257c7708c2e203)
- docs: Update JSX setting in tsconfig and correct ESLint config key [`2d949fa`](https://github.com/theodrosyimer/eslint-config/commit/2d949fadb13da1881842f514a0b5a05c2abc2e4e)

### [2.0.1](https://github.com/theodrosyimer/eslint-config/compare/1.27.9...2.0.1)

> 23 July 2025

- chore: Add CHANGELOG.md to document project updates and version history [`2b64172`](https://github.com/theodrosyimer/eslint-config/commit/2b641722fec87c8f0582acec2a1b73b81595bee4)
- chore(release): release v2.0.1 [`8e23f0d`](https://github.com/theodrosyimer/eslint-config/commit/8e23f0d55bea5699a5a3f050571c3ff75dccd88b)
- chore(release): bump version to v2.0.0 [`0298c2f`](https://github.com/theodrosyimer/eslint-config/commit/0298c2f2f87080b2e2c1846ee44b1b436e257cd4)

#### [1.27.9](https://github.com/theodrosyimer/eslint-config/compare/1.27.8...1.27.9)

> 23 July 2025

- chore: Update release-it configuration and ESLint setup [`4799dbd`](https://github.com/theodrosyimer/eslint-config/commit/4799dbd06fddf7ef8e535cd3fc8ea6b24fd83eaa)
- chore(release): release v1.27.9 [`93937dd`](https://github.com/theodrosyimer/eslint-config/commit/93937dd28d06f1d6ccb1b3c38ed8bce9b9e82f03)

#### [1.27.8](https://github.com/theodrosyimer/eslint-config/compare/1.27.6...1.27.8)

> 23 July 2025

- chore(release): release v1.27.8 [`b83d86a`](https://github.com/theodrosyimer/eslint-config/commit/b83d86a49e610a908193c0430235435dd883c350)
- chore(release): bump version to v1.27.7 [`61e38a8`](https://github.com/theodrosyimer/eslint-config/commit/61e38a85e7ca0d0e7efb5189b7848679f6fdfb7f)

#### [1.27.6](https://github.com/theodrosyimer/eslint-config/compare/1.27.5...1.27.6)

> 23 July 2025

- chore: Upgrade ESLint and TypeScript dependencies with React Native configuration [`2af25b8`](https://github.com/theodrosyimer/eslint-config/commit/2af25b8a729a1b7b6e3eff76191473ebde94beaa)
- chore: Update package.json and pnpm-lock.yaml for dependency upgrades [`c2429c8`](https://github.com/theodrosyimer/eslint-config/commit/c2429c8528c9cb6d995025bdeeabc6201aa28d89)
- chore: Replace ESLint configuration with TypeScript-based setup [`f74bb5a`](https://github.com/theodrosyimer/eslint-config/commit/f74bb5a6266fc556e6fdfa87c2c0da199198b087)

#### [1.27.5](https://github.com/theodrosyimer/eslint-config/compare/1.27.4...1.27.5)

> 23 November 2024

- Security updates [`#6`](https://github.com/theodrosyimer/eslint-config/pull/6)
- style: tsconfig.json formatting [`4d5fb52`](https://github.com/theodrosyimer/eslint-config/commit/4d5fb5238e5f76da43365d86e2c01b82cf1ee348)
- chore: add package manager specification for pnpm [`13062de`](https://github.com/theodrosyimer/eslint-config/commit/13062de282108863b711859e00de9b535d53cfb3)
- chore: Update eslint configuration for React [`da5c213`](https://github.com/theodrosyimer/eslint-config/commit/da5c2132d4ddbc4b88c7e1250043913f70adeb86)

#### [1.27.4](https://github.com/theodrosyimer/eslint-config/compare/1.27.3...1.27.4)

> 16 August 2024

- chore: Update CI workflow [`3ab7abc`](https://github.com/theodrosyimer/eslint-config/commit/3ab7abc499dfa8d3ca7d5cd9bc8840adcb8b1e2f)
- ci: update actions versions [`ccd8a8d`](https://github.com/theodrosyimer/eslint-config/commit/ccd8a8da48691b87c9fddd0488fa1d46ba81389e)
- chore(release): release v1.27.4 [`4ba2a91`](https://github.com/theodrosyimer/eslint-config/commit/4ba2a91502697f2bd3e1a8324297edf8dd47d58f)

#### [1.27.3](https://github.com/theodrosyimer/eslint-config/compare/1.27.2...1.27.3)

> 26 February 2024

- chhore: remove commented out code and eslint rules [`27f6e22`](https://github.com/theodrosyimer/eslint-config/commit/27f6e22686ba621c8df45b73fc6f32974fd74f2a)
- chore(release): release v1.27.3 [`4be3ae1`](https://github.com/theodrosyimer/eslint-config/commit/4be3ae1c0d69dde8f0db11ed746520aee381e4c0)
- fix: fix typo [`9db36ae`](https://github.com/theodrosyimer/eslint-config/commit/9db36ae1c16d654226e127877893da9b144e075c)

#### [1.27.2](https://github.com/theodrosyimer/eslint-config/compare/1.27.1...1.27.2)

> 26 February 2024

- fix: restore parserOptions value [`726efc3`](https://github.com/theodrosyimer/eslint-config/commit/726efc3771bcd1e91190d62e66b73bb7721e67b4)
- chore(release): release v1.27.2 [`ec8b5a5`](https://github.com/theodrosyimer/eslint-config/commit/ec8b5a582770e7cd28dab0202fa3b8295086e17e)

#### [1.27.1](https://github.com/theodrosyimer/eslint-config/compare/1.27.0...1.27.1)

> 26 February 2024

- chore: update devDependencies in package.json and pnpm-lock.yaml [`229b786`](https://github.com/theodrosyimer/eslint-config/commit/229b786b3c99aadbfaf4fd3df058a6ce1c115a40)
- chore: update TypeScript configuration in eslint file [`2802d53`](https://github.com/theodrosyimer/eslint-config/commit/2802d5310ae1ef3cdfd3229a245fb13c75ad58ae)
- chore(release): release v1.27.1 [`7795716`](https://github.com/theodrosyimer/eslint-config/commit/7795716590864351e1930cfe408071edfe8d1abd)

#### [1.27.0](https://github.com/theodrosyimer/eslint-config/compare/1.26.2...1.27.0)

> 26 February 2024

- refactor: refactor tsconfig.json [`ba0ad1e`](https://github.com/theodrosyimer/eslint-config/commit/ba0ad1ec8b4ef1744295055052658fc9c06a965b)
- feat: update devDependencies in .eslintrc.cjs [`fa65d8d`](https://github.com/theodrosyimer/eslint-config/commit/fa65d8d5d6f353436f876b82d7098183207cbb1a)
- chore(release): release v1.27.0 [`3aa4704`](https://github.com/theodrosyimer/eslint-config/commit/3aa4704ec5e261f0841f6ab5be872562d8bcb664)

#### [1.26.2](https://github.com/theodrosyimer/eslint-config/compare/1.26.1...1.26.2)

> 25 January 2024

- chore(release): release v1.26.2 [`c0a7386`](https://github.com/theodrosyimer/eslint-config/commit/c0a7386f1de76583fa5c419afc9a49d2c5417e31)
- fix: disable no-unused-vars rule in TypeScript configuration [`c9fd7a2`](https://github.com/theodrosyimer/eslint-config/commit/c9fd7a2d3f66d5dab8aea9681ec104c280d64596)

#### [1.26.1](https://github.com/theodrosyimer/eslint-config/compare/1.26.0...1.26.1)

> 23 January 2024

- fix: fix no-use-before-define rule in TypeScript configuration [`fe88248`](https://github.com/theodrosyimer/eslint-config/commit/fe8824842f28b18b633aa128e53b5fdbbbd62895)
- chore(release): release v1.26.1 [`a0008ea`](https://github.com/theodrosyimer/eslint-config/commit/a0008ea1017bcd0d2632210009c7eaad65e5a168)

#### [1.26.0](https://github.com/theodrosyimer/eslint-config/compare/1.25.4...1.26.0)

> 22 January 2024

- chore(release): release v1.26.0 [`1cda0d6`](https://github.com/theodrosyimer/eslint-config/commit/1cda0d6255ba5a98987fb23581921bbd7830f2cf)
- feat: add ignoreOnInitialization option to ESLint config [`c10fb0e`](https://github.com/theodrosyimer/eslint-config/commit/c10fb0e2b9c914fb517ad1ad9fd482ea56d68b9b)

#### [1.25.4](https://github.com/theodrosyimer/eslint-config/compare/1.25.3...1.25.4)

> 16 January 2024

- fix: fix .eslintrc import in index.js [`4218232`](https://github.com/theodrosyimer/eslint-config/commit/421823266063e98e621dfd79e828656731cc4e86)
- chore(release): release v1.25.4 [`043e5c0`](https://github.com/theodrosyimer/eslint-config/commit/043e5c0cc7d8d1765e56bd2cf0ddafc41fbebc29)

#### [1.25.3](https://github.com/theodrosyimer/eslint-config/compare/1.25.2...1.25.3)

> 16 January 2024

- fix: disable space-before-function-paren rule in typescript.js [`37b5cde`](https://github.com/theodrosyimer/eslint-config/commit/37b5cde9362a3c5fb204afbcfcab9d5e3706852f)
- chore(release): release v1.25.3 [`846ad7c`](https://github.com/theodrosyimer/eslint-config/commit/846ad7c70be95f4078da9fb8c8e44ad769283a4e)

#### [1.25.2](https://github.com/theodrosyimer/eslint-config/compare/1.25.1...1.25.2)

> 16 January 2024

- fix: fix space-before-function-paren rule in typescript.js [`514a8a9`](https://github.com/theodrosyimer/eslint-config/commit/514a8a9c3513d5485ea2bca2c7fb93eef0a46d2e)
- chore(release): release v1.25.2 [`cd9fbb9`](https://github.com/theodrosyimer/eslint-config/commit/cd9fbb9ff1e5a88d870957d4b14329f9da6907e5)

#### [1.25.1](https://github.com/theodrosyimer/eslint-config/compare/1.25.0...1.25.1)

> 16 January 2024

- chore(release): release v1.25.1 [`5ad73b7`](https://github.com/theodrosyimer/eslint-config/commit/5ad73b764958cf9c40beed2bb8d0a267dd89c6cc)
- fix: fix ESLint configuration file name [`95482cd`](https://github.com/theodrosyimer/eslint-config/commit/95482cd29638cc0ea7f8b46ac4aede992f5fb22a)

#### [1.25.0](https://github.com/theodrosyimer/eslint-config/compare/1.24.0...1.25.0)

> 16 January 2024

- feat: add types to ESLint configuration [`2207623`](https://github.com/theodrosyimer/eslint-config/commit/22076239ac06eb200d901434691a24c6402e9d84)
- chore(release): release v1.25.0 [`fbb977a`](https://github.com/theodrosyimer/eslint-config/commit/fbb977a43d988f48bb1330366f43b4285bb0ed91)

#### [1.24.0](https://github.com/theodrosyimer/eslint-config/compare/1.23.1...1.24.0)

> 16 January 2024

- feat: update ESLint configuration and TypeScript setup [`ba2abb6`](https://github.com/theodrosyimer/eslint-config/commit/ba2abb6b010f8249c110cf50ca743056687cb5e5)
- chore(release): release v1.24.0 [`e177847`](https://github.com/theodrosyimer/eslint-config/commit/e177847a36ab19402e264114bee68b262cd638d6)

#### [1.23.1](https://github.com/theodrosyimer/eslint-config/compare/1.23.0...1.23.1)

> 16 January 2024

- fix: fix linting errors and update TypeScript configuration [`288cb3c`](https://github.com/theodrosyimer/eslint-config/commit/288cb3ce69a5186360fae90d96ee5d97f55ebd5c)
- chore(release): release v1.23.1 [`c5eb491`](https://github.com/theodrosyimer/eslint-config/commit/c5eb4918513adb2162abd113bc928d53a927e704)

#### [1.23.0](https://github.com/theodrosyimer/eslint-config/compare/1.22.1...1.23.0)

> 16 January 2024

- feat: update ESLint and TypeScript configurations [`946b638`](https://github.com/theodrosyimer/eslint-config/commit/946b638da204ae9a1401f4ca08e7081d47337dd4)
- chore(release): release v1.23.0 [`61811c2`](https://github.com/theodrosyimer/eslint-config/commit/61811c212c96bde18ff4ec95de01bbffebf0a094)

#### [1.22.1](https://github.com/theodrosyimer/eslint-config/compare/1.22.0...1.22.1)

> 16 January 2024

- fix: update eslint configuration and TypeScript rules [`bc0197c`](https://github.com/theodrosyimer/eslint-config/commit/bc0197ced950a950b1afee979d6c796f9eef3d6d)
- chore(release): release v1.22.1 [`3795a63`](https://github.com/theodrosyimer/eslint-config/commit/3795a63739b5875bcaf19b5141823a0f844b512f)

#### [1.22.0](https://github.com/theodrosyimer/eslint-config/compare/1.21.7...1.22.0)

> 15 January 2024

- chore(release): release v1.22.0 [`a32d274`](https://github.com/theodrosyimer/eslint-config/commit/a32d27427cfe7697384c7f17a8156def44ffe2d1)
- feat: add '@typescript-eslint/no-unnecessary-condition' rule [`2542f01`](https://github.com/theodrosyimer/eslint-config/commit/2542f013809a760fb29280ccb78471b876028eae)

#### [1.21.7](https://github.com/theodrosyimer/eslint-config/compare/1.21.6...1.21.7)

> 30 December 2023

- chore: remove lock file [`4d114a8`](https://github.com/theodrosyimer/eslint-config/commit/4d114a8267021e2700040458271bb1b151bc7b77)
- chore: re-add lock file [`53cd830`](https://github.com/theodrosyimer/eslint-config/commit/53cd8303d5c7b018826a58e03a3b4f112e8fa7c5)
- chore: update peer dependencies [`c1c5fd8`](https://github.com/theodrosyimer/eslint-config/commit/c1c5fd8039fde560f319f7a260a6d44491a4bc9a)

#### [1.21.6](https://github.com/theodrosyimer/eslint-config/compare/1.21.5...1.21.6)

> 25 December 2023

- fix: update  rule [`c46867e`](https://github.com/theodrosyimer/eslint-config/commit/c46867eec8087931e92ca221b7295e23d129f120)
- chore(release): release v1.21.6 [`09f402b`](https://github.com/theodrosyimer/eslint-config/commit/09f402b9816af5f978cd026b6c719c782867fddb)

#### [1.21.5](https://github.com/theodrosyimer/eslint-config/compare/1.21.4...1.21.5)

> 25 December 2023

- chore: update dependencies [`d422b2b`](https://github.com/theodrosyimer/eslint-config/commit/d422b2b3090b97661084a149e959bda64b01b21e)
- fix: fix annoying rules [`f91cb44`](https://github.com/theodrosyimer/eslint-config/commit/f91cb446948fe99c9d0f1f36586e62c6c49a1140)
- chore(release): release v1.21.5 [`5ac7e5c`](https://github.com/theodrosyimer/eslint-config/commit/5ac7e5c2f0687cd2e1be3873f1fa8eb6f179b07b)

#### [1.21.4](https://github.com/theodrosyimer/eslint-config/compare/1.21.3...1.21.4)

> 31 October 2023

- build(deps): bump word-wrap from 1.2.3 to 1.2.5 [`#4`](https://github.com/theodrosyimer/eslint-config/pull/4)
- chore(release): release v1.21.4 [`f6e86b9`](https://github.com/theodrosyimer/eslint-config/commit/f6e86b9ede72fdda88e8941859451323280e9cb0)

#### [1.21.3](https://github.com/theodrosyimer/eslint-config/compare/1.21.2...1.21.3)

> 28 October 2023

- build(deps): bump @babel/traverse from 7.22.5 to 7.23.2 [`#3`](https://github.com/theodrosyimer/eslint-config/pull/3)
- chore(release): release v1.21.3 [`28dec9b`](https://github.com/theodrosyimer/eslint-config/commit/28dec9b9504b8bda18d61095141013ba51c0e6d3)

#### [1.21.2](https://github.com/theodrosyimer/eslint-config/compare/1.21.1...1.21.2)

> 28 October 2023

- build(deps): bump word-wrap from 1.2.3 to 1.2.5 [`#2`](https://github.com/theodrosyimer/eslint-config/pull/2)
- chore(release): release v1.21.2 [`ed03dae`](https://github.com/theodrosyimer/eslint-config/commit/ed03dae8fb3e385728a46c8915647bcbfd025e39)

#### [1.21.1](https://github.com/theodrosyimer/eslint-config/compare/1.21.0...1.21.1)

> 28 October 2023

- build(deps): bump semver from 5.7.1 to 5.7.2 [`#1`](https://github.com/theodrosyimer/eslint-config/pull/1)
- chore(release): release v1.21.1 [`664fa72`](https://github.com/theodrosyimer/eslint-config/commit/664fa72c6ac14fdb8421d8e76bcd52924f9ce9e2)

#### [1.21.0](https://github.com/theodrosyimer/eslint-config/compare/1.20.0...1.21.0)

> 21 June 2023

- feat: change rules [`e52f1be`](https://github.com/theodrosyimer/eslint-config/commit/e52f1be586d7b6fda48892c0e7aaac7f7814cd05)
- chore(release): release v1.21.0 [`10280f3`](https://github.com/theodrosyimer/eslint-config/commit/10280f33ca727421775e7cd443e327cd06d64ed7)

#### [1.20.0](https://github.com/theodrosyimer/eslint-config/compare/1.19.0...1.20.0)

> 21 June 2023

- chore(release): release v1.20.0 [`ebf756d`](https://github.com/theodrosyimer/eslint-config/commit/ebf756d1ed5ae193a18b804c249764ac3e155749)
- feat: edit rule [`6b9e407`](https://github.com/theodrosyimer/eslint-config/commit/6b9e40783bfd36a5f809b8870011bf22023e6d5c)

#### [1.19.0](https://github.com/theodrosyimer/eslint-config/compare/1.18.0...1.19.0)

> 21 June 2023

- chore(release): release v1.19.0 [`00629d5`](https://github.com/theodrosyimer/eslint-config/commit/00629d57f3d66d2a10a8367217e9a53b71bf7ca1)
- feat: edit rule [`aa1b4ea`](https://github.com/theodrosyimer/eslint-config/commit/aa1b4ea688e7a60c05f57dfbf66dedffd7448b30)

#### [1.18.0](https://github.com/theodrosyimer/eslint-config/compare/1.17.0...1.18.0)

> 21 June 2023

- chore(release): release v1.18.0 [`2d3c14b`](https://github.com/theodrosyimer/eslint-config/commit/2d3c14b17953be23d1e90359474b90a58662c6ac)
- feat: add camelcase rule [`382fe7b`](https://github.com/theodrosyimer/eslint-config/commit/382fe7b04f4db14005309e8ba08f19f828212035)

#### [1.17.0](https://github.com/theodrosyimer/eslint-config/compare/1.16.0...1.17.0)

> 21 June 2023

- feat: remove babel rules [`1adb712`](https://github.com/theodrosyimer/eslint-config/commit/1adb712e5432f9037dbf2857bab8859a586015ff)
- chore(release): release v1.17.0 [`205ed4f`](https://github.com/theodrosyimer/eslint-config/commit/205ed4fa2f42471a51ec72252e1eb2a2d328d32d)

#### [1.16.0](https://github.com/theodrosyimer/eslint-config/compare/1.15.2...1.16.0)

> 18 June 2023

- chore(release): release v1.16.0 [`11968a0`](https://github.com/theodrosyimer/eslint-config/commit/11968a0ad3aaaa982523f55081b778c2d7c18493)
- feat: change to off [`85b89a8`](https://github.com/theodrosyimer/eslint-config/commit/85b89a84f3464f38d66ef4304c6472c58281e7ad)

#### [1.15.2](https://github.com/theodrosyimer/eslint-config/compare/1.15.1...1.15.2)

> 18 June 2023

- add .ejs for jsx extension [`f0683c8`](https://github.com/theodrosyimer/eslint-config/commit/f0683c8d019f0902830352c521713dd2b9c21686)
- chore(release): release v1.15.2 [`f02f7b1`](https://github.com/theodrosyimer/eslint-config/commit/f02f7b179efa6400ff7e18456c85febb9091429e)

#### [1.15.1](https://github.com/theodrosyimer/eslint-config/compare/1.15.0...1.15.1)

> 16 June 2023

- fix : react config [`430f0a8`](https://github.com/theodrosyimer/eslint-config/commit/430f0a8135239c139358fc7cd965f9edfc5d33fc)
- chore(release): release v1.15.1 [`0717268`](https://github.com/theodrosyimer/eslint-config/commit/0717268f0f6edceb40297444a3a2982a4e7a89f3)

#### [1.15.0](https://github.com/theodrosyimer/eslint-config/compare/1.14.3...1.15.0)

> 16 June 2023

- fix: fix CI [`fb95ebd`](https://github.com/theodrosyimer/eslint-config/commit/fb95ebdb5405f28eb13998dcc4a96aab8963879f)
- fix: fix CI [`391f729`](https://github.com/theodrosyimer/eslint-config/commit/391f729b1375d4ab5a1c805b9376ebf01b4213d1)
- feat: add react support [`19d9196`](https://github.com/theodrosyimer/eslint-config/commit/19d9196fea66f0e86dd9e3d82768ef71168bde3f)

#### [1.14.3](https://github.com/theodrosyimer/eslint-config/compare/1.14.1...1.14.3)

> 8 May 2023

- build: remove main.yml [`e0eae24`](https://github.com/theodrosyimer/eslint-config/commit/e0eae249c128e1c6363e7c9cd22a4912080ece0d)
- chore(release): release v1.14.3 [`710eac8`](https://github.com/theodrosyimer/eslint-config/commit/710eac8bfe1e62180dec7f520bc3b42019d71a74)
- fix: fix github action [`107081d`](https://github.com/theodrosyimer/eslint-config/commit/107081d4008004e19e8c985a01c7aaf4113f3eb7)

#### [1.14.1](https://github.com/theodrosyimer/eslint-config/compare/1.14.0...1.14.1)

> 8 May 2023

- chore(release): release v1.14.1 [`181ff6d`](https://github.com/theodrosyimer/eslint-config/commit/181ff6d1358b9e0f0216b824a9ce6143363f0eac)
- fix(main.yml): fix github action [`5e48e9a`](https://github.com/theodrosyimer/eslint-config/commit/5e48e9a79e3d90e603111b252611e944498f0fa4)

#### [1.14.0](https://github.com/theodrosyimer/eslint-config/compare/1.13.6...1.14.0)

> 8 May 2023

- feat: change object settings [`c747294`](https://github.com/theodrosyimer/eslint-config/commit/c7472948f812883f42ac41eaebf76f7097731351)
- chore(release): release v1.14.0 [`e7cd3e6`](https://github.com/theodrosyimer/eslint-config/commit/e7cd3e621b3921d9cbcf0b11a3c35082913b338d)

#### [1.13.6](https://github.com/theodrosyimer/eslint-config/compare/1.13.5...1.13.6)

> 3 May 2023

- fix: fix cache dependency path [`023de77`](https://github.com/theodrosyimer/eslint-config/commit/023de7783a40cbd900921591c9b36995a6c0c536)
- fix fix order of execution [`a3394c4`](https://github.com/theodrosyimer/eslint-config/commit/a3394c4eddffc4d31598848a490831db827cfcb8)
- build: modify build config [`d6ab847`](https://github.com/theodrosyimer/eslint-config/commit/d6ab84763a080ee9fbfc6bca43b17a29290f9d2f)

#### [1.13.5](https://github.com/theodrosyimer/eslint-config/compare/1.13.4...1.13.5)

> 1 May 2023

- refactor: use the more explicit words than 0, 1, 2 [`21ad8e5`](https://github.com/theodrosyimer/eslint-config/commit/21ad8e5cacc6cf9a2b14d2528bf1fcb2b0080340)
- chore(release): release v1.13.5 [`3e57bde`](https://github.com/theodrosyimer/eslint-config/commit/3e57bde79ebf6119416cd05b7e3655c45c4928bd)

#### [1.13.4](https://github.com/theodrosyimer/eslint-config/compare/1.13.3...1.13.4)

> 30 April 2023

- chore(release): release v1.13.4 [`b5bfd0c`](https://github.com/theodrosyimer/eslint-config/commit/b5bfd0c0c4930ffa449df83de12e32be880a2161)
- fix: remove ts rule from js rule [`f83be90`](https://github.com/theodrosyimer/eslint-config/commit/f83be9080625b0db758db8564a9039f07c7b0ea5)

#### [1.13.3](https://github.com/theodrosyimer/eslint-config/compare/1.13.2...1.13.3)

> 24 April 2023

- chore(release): release v1.13.3 [`4e6368e`](https://github.com/theodrosyimer/eslint-config/commit/4e6368e4537f43f1f26967b6e1fc5a1e3b43029e)

#### [1.13.2](https://github.com/theodrosyimer/eslint-config/compare/1.11.1...1.13.2)

> 24 April 2023

- chore(release): release v1.13.2 [`084ca84`](https://github.com/theodrosyimer/eslint-config/commit/084ca84d653344278ecadfd5648cebd3cc053980)
- fix: release-it config [`088d822`](https://github.com/theodrosyimer/eslint-config/commit/088d8220b0d1aea0782b5866bb9cb55f71dd7797)
- fix: release-it [`95c2617`](https://github.com/theodrosyimer/eslint-config/commit/95c2617f3de924645d1320641342d74b90b4ab00)

#### [1.11.1](https://github.com/theodrosyimer/eslint-config/compare/1.11.0...1.11.1)

> 24 April 2023

- chore(release): release v1.11.1 [`83f19e6`](https://github.com/theodrosyimer/eslint-config/commit/83f19e65d948129dd898065ea69bcd1ab20e31c7)
- fix: fix config error [`add0fe1`](https://github.com/theodrosyimer/eslint-config/commit/add0fe1773528c35bf724ca700940e13f6c7eae8)
- fix: try to fix config error [`3417b92`](https://github.com/theodrosyimer/eslint-config/commit/3417b92df511afab71c22eb85a73309a4a0ca734)

#### [1.11.0](https://github.com/theodrosyimer/eslint-config/compare/1.10.0...1.11.0)

> 24 April 2023

- chore(release): release v1.11.0 [`56cdad2`](https://github.com/theodrosyimer/eslint-config/commit/56cdad24182b1c03e4e736cd4cf0ff36270014bb)
- feat: automate bump version [`94aa999`](https://github.com/theodrosyimer/eslint-config/commit/94aa999a892d15c9a71616f87ddf677f4fa0ee54)
- fix: config [`501e49b`](https://github.com/theodrosyimer/eslint-config/commit/501e49bc4b5fcf122596e17f189b14a54da32df2)

#### [1.10.0](https://github.com/theodrosyimer/eslint-config/compare/1.9.0...1.10.0)

> 24 April 2023

- fix: publish to npm [`cefa91a`](https://github.com/theodrosyimer/eslint-config/commit/cefa91ac1cda6a5ba2043a984f5a104ded62de1b)
- chore(release): release v1.10.0 [`626a57e`](https://github.com/theodrosyimer/eslint-config/commit/626a57e7b702aff2dcab2b1f24ffdc4fd52f7c84)

#### [1.9.0](https://github.com/theodrosyimer/eslint-config/compare/1.8.0...1.9.0)

> 24 April 2023

- chore(release): release v1.9.0 [`a82b736`](https://github.com/theodrosyimer/eslint-config/commit/a82b736a95868cb0ec9b7e645210cf3ddcb9ac16)
- fix: fix config [`dadfdd9`](https://github.com/theodrosyimer/eslint-config/commit/dadfdd9e698e777d3561a7ef4ccb239f27de7dd9)

#### 1.8.0

> 24 April 2023

- feat: add release-it to automate push and publish [`b199da2`](https://github.com/theodrosyimer/eslint-config/commit/b199da29cdb5682ae95ef6c31b1f0c2d90dc93fb)
- first commit [`8a66808`](https://github.com/theodrosyimer/eslint-config/commit/8a6680899b78479cd3fe96cc001e4f90bfdc87b0)
- refactor: refactor to use esm [`525d7b8`](https://github.com/theodrosyimer/eslint-config/commit/525d7b8602a8238a5d209bd13ef641e5f1db6777)
