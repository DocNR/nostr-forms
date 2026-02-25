import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/formstr-embed.iife.js',
      format: 'iife',
      name: 'Formstr',
      exports: 'named',
      sourcemap: true,
    },
    {
      file: 'dist/formstr-embed.esm.js',
      format: 'esm',
      sourcemap: true,
    },
  ],
  plugins: [
    resolve({
      browser: true,
      exportConditions: ['default', 'module', 'import'],
      preferBuiltins: false,
    }),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }),
    terser(),
  ],
};
