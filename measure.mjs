// node measure.mjs  (lab8/ хавтаст ажиллуулна). Tailwind-ийг эхлээд `npm run build` хийсэн байх ёстой.
import { readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const kb = (n) => (n / 1024).toFixed(1) + ' KB';
const size = (f) => {
  if (!existsSync(f)) return `${f}: олдсонгүй`;
  const b = readFileSync(f);
  return `${f}: ${kb(b.length)} (gzip ${kb(gzipSync(b).length)})`;
};
// <!-- card --> ... <!-- /card --> дотор нэг card-ын class-ын тоо
const classes = (f) => {
  const m = readFileSync(f, 'utf8').match(/<!-- card -->([\s\S]*?)<!-- \/card -->/);
  let n = 0;
  for (const c of m[1].matchAll(/class="([^"]*)"/g)) n += c[1].trim().split(/\s+/).length;
  return n;
};

console.log(size('bootstrap/index.html'));
console.log(size('tailwind/index.html'));
console.log(size('tailwind/dist/output.css'));
console.log('Bootstrap CSS/JS (CDN): DevTools -> Network таб дээрээс харна');
console.log('Нэг card-ын class тоо  Bootstrap:', classes('bootstrap/index.html'), ' Tailwind:', classes('tailwind/index.html'));
