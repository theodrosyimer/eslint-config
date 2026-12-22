import { createIntegrationProject } from '@thyi/test-config'

export default createIntegrationProject({
  name: 'eslint-config-integration',
  root: import.meta.dirname,
  include: ['src/**/*.integration.test.ts'],
})
