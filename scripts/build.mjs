import * as esbuild from 'esbuild';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');
const appVersion = process.env.VITE_APP_VERSION || 'local';

await mkdir(assetsDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  outfile: path.join(assetsDir, 'app.js'),
  format: 'esm',
  jsx: 'automatic',
  sourcemap: true,
  minify: true,
  define: {
    'import.meta.env.MODE': JSON.stringify(process.env.NODE_ENV || 'production'),
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(appVersion),
  },
  loader: {
    '.tsx': 'tsx',
    '.ts': 'ts',
  },
});

await writeFile(
  path.join(distDir, 'index.html'),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#101820" />
    <title>Avelpush PaaS Test App</title>
    <script type="module" crossorigin src="/assets/app.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/app.css" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`,
);

console.log('Built React app into dist/');
