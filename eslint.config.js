// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format

import { defineConfig } from 'eslint/config'
import { configs } from 'eslint-plugin-pnpm'
import oxlint from 'eslint-plugin-oxlint'

export default defineConfig(
  ...configs.json,
  ...configs.yaml,
  ...oxlint.configs['flat/recommended'],
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
  {
    rules: {},
  },
)
