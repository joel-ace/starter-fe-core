import { execSync } from 'child_process';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    api: 'src/api/index.ts',
    hooks: 'src/hooks/index.ts',
    state: 'src/state/index.ts',
    types: 'src/types/index.ts',
    schemas: 'src/schemas/index.ts',
    utils: 'src/utils/index.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: [
    'react',
    'react-dom',
    'react-native',
    'react-redux',
    '@reduxjs/toolkit',
    'react-hook-form',
    '@hookform/resolvers',
    'zod',
  ],
  async onSuccess() {
    execSync('yalc push --private', { stdio: 'inherit' });
  },
});
