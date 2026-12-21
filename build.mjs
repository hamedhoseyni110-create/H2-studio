import esbuild from 'esbuild';
import fs from 'node:fs';
import zlib from 'node:zlib';

await esbuild.build({
  entryPoints: ['scene.js'],
  outfile: 'scene.bundle.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  treeShaking: true,
  legalComments: 'none',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

function measure(filePath) {
  const buf = fs.readFileSync(filePath);
  const gz = zlib.gzipSync(buf, { level: 9 }).length;
  const br = zlib.brotliCompressSync(buf, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
  }).length;
  return { raw: buf.length, gz, br };
}

const files = [
  'scene.bundle.js',
  'app.js',
  'styles.css',
  'index.html',
  'assets/matcaps/prismatic-holo.webp',
  'assets/matcaps/crystal-glass.webp',
  'assets/matcaps/iridescent-violet.webp',
];

let totalRaw = 0;
let totalGz = 0;
let totalBr = 0;

console.log('\n=== H2 Studio v9 (Real Project) Bundle Size Report ===');
for (const f of files) {
  const m = measure(f);
  totalRaw += m.raw;
  totalGz += m.gz;
  totalBr += m.br;
  console.log(
    `${f.padEnd(38)} raw: ${(m.raw / 1024).toFixed(2).padStart(7)} KB | gzip: ${(m.gz / 1024).toFixed(2).padStart(7)} KB | brotli: ${(m.br / 1024).toFixed(2).padStart(7)} KB`
  );
}
console.log('----------------------------------------------------------------------------------------');
console.log(
  `${'TOTAL 3D + UI CORE'.padEnd(38)} raw: ${(totalRaw / 1024).toFixed(2).padStart(7)} KB | gzip: ${(totalGz / 1024).toFixed(2).padStart(7)} KB | brotli: ${(totalBr / 1024).toFixed(2).padStart(7)} KB`
);
