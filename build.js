// index.html を src/index.src.html から作る。
//  - 見出し用フォント（Dela Gothic One）は、実際に画面に出る文字だけを Google Fonts に要求する
//  - claude.ai の中で開いたとき用に、共有リンクの QR をあらかじめ埋め込む
//    （Vercel など単独で開いたときは、ページ自身の URL の QR をその場で作る）
// 使い方: npm install のあと npm run gen
// 共有リンクを変えるとき: SHARE_URL=https://... npm run gen
const fs = require('fs');
const path = require('path');
const qrcode = require('qrcode-generator');

const SHARE_URL = process.env.SHARE_URL || 'https://claude.ai/artifact/Fz8dT39C8aUGZ6uS9PUBei';
const src = fs.readFileSync(path.join(__dirname, 'src', 'index.src.html'), 'utf8');

// 画面に出る文字を集める。発明リスト（明朝で表示）とコメントは対象外
const body = src.slice(src.indexOf('<body>'));
const drawn = body
  .replace(/\/\*INV_START\*\/[\s\S]*?\/\*INV_END\*\//, '')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');
const glyphs = new Set('AI0123456789/!? ');
for (const ch of drawn) if (ch.codePointAt(0) > 0x7f) glyphs.add(ch);
for (const ch of 'ふつうに無駄かなり究極の') glyphs.add(ch);
const text = encodeURIComponent(Array.from(glyphs).sort().join(''));

const qr = qrcode(0, 'M');
qr.addData(SHARE_URL);
qr.make();
const n = qr.getModuleCount();
const rows = [];
for (let r = 0; r < n; r++) {
  let line = '';
  for (let c = 0; c < n; c++) line += qr.isDark(r, c) ? '1' : '0';
  rows.push(line);
}

for (const key of ['__GF_TEXT__', '__QR_URL__', '__QR_ROWS__']) {
  if (src.split(key).length !== 2) throw new Error('src に ' + key + ' がちょうど1つ必要です');
}
const out = src
  .replace('__GF_TEXT__', text)
  .replace('__QR_URL__', SHARE_URL)
  .replace('__QR_ROWS__', rows.join(','));
fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log('index.html', out.length, 'bytes /', glyphs.size, 'glyphs / QR', n + 'x' + n, '->', SHARE_URL);
