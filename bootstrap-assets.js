// Birinchi ishga tushirishda bazaviy media fayllarni (logo, posterlar, reel videolar)
// assets-*.b64.json fayllardan public/ papkaga yozadi. Fayl mavjud bo'lsa tegmaydi.
const fs = require('fs');
const path = require('path');
try {
  const dir = __dirname;
  for (const name of fs.readdirSync(dir)) {
    if (!/^assets-.*\.b64\.json$/.test(name)) continue;
    const data = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
    for (const [rel, b64] of Object.entries(data)) {
      const dest = path.join(dir, rel);
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, Buffer.from(b64, 'base64'));
      }
    }
  }
} catch (e) {
  console.error('bootstrap-assets:', e.message);
}
