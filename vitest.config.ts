import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: { dedupe: ['react', 'react-dom'] },
  test: { include: ['packages/dsh-user-files/tests/**/*.spec.{ts,tsx}'] },
})
