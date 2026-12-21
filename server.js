'use strict';
// 開拓島 起動ファイル: s*.js / c*.js / index.html / style.css を読み込んで起動します。
// ファイルが足りない・貼り付けが途中で切れている場合は、ログにどのファイルか表示します。
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const MAN = { "s1.js": "4e6cbdb0b8", "s2.js": "10c424f361", "s3.js": "847a23df99", "c1.js": "20f2e6f5b2", "c2.js": "817a8a5158", "c3.js": "158732b527", "index.html": "1fadca58eb", "style.css": "a9402e3857" };
const clean = (t) => t.replace(/\r\n/g, '\n').trim();
function load(names) {
  let out = '', bad = [];
  for (const n of names) {
    const f = path.join(__dirname, n);
    if (!fs.existsSync(f)) { bad.push(n + ' が見つかりません（ファイル名と置き場所を確認）'); continue; }
    const t = clean(fs.readFileSync(f, 'utf8'));
    if (crypto.createHash('sha1').update(t).digest('hex').slice(0, 10) !== MAN[n]) bad.push(n + ' の中身が違います（貼り付けが途中で切れたか、文字が欠けています）');
    out += t;
  }
  if (bad.length) { console.error('★ ファイルに問題があります:\n  ' + bad.join('\n  ')); process.exit(1); }
  return out;
}
const code = load(["s1.js","s2.js","s3.js"]);
const app = load(["c1.js","c2.js","c3.js"]);
const index = load(['index.html']), css = load(['style.css']);
new Function('require', 'module', 'exports', '__dirname', 'APP_JS', 'INDEX', 'CSS', code)(require, module, exports, __dirname, app, index, css);
