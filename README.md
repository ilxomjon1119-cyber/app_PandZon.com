# PandZon — mustaqil server versiyasi

PandZon qisqa video ijtimoiy ilovasining Muse hostingidan mustaqil, o'z serverida
ishlaydigan to'liq kod bazasi. Node.js (Express) + SQLite (better-sqlite3) bitta
server; front-end — bitta sahifali ilova (vanilla JS), server `public/` papkadan beradi.

## Tuzilma

```
server.js          — Express server va barcha API
db.js              — SQLite sxemasi, parol xeshi (scrypt), seed ma'lumotlar
public/
  index.html       — ilova qobig'i (auth + barcha ekranlar)
  app.js           — front-end logika va i18n lug'atlar (uz/en/ru)
  style.css        — to'q/yorug' tema, Instagram uslubi
  manifest.webmanifest, icons/  — PWA
  assets/          — logotip (logo-mark.jpg, logo-full.jpg)
  media/           — seed posterlar va reel videolar
uploads/           — foydalanuvchi yuklagan fayllar (diskda saqlanadi)
data/              — SQLite baza (pandzon.db) — avtomatik yaratiladi
```

## Lokal ishga tushirish

```bash
npm install
npm start          # http://localhost:3000  (PORT env bilan o'zgaradi)
```

Demo hisob (seed): `jonystudio.official` / parol `pandzon2026`
(yana: nilufar, jasur_uz, madina, kapi.dost — parol bir xil).

## Funksiyalar

- Ro'yxatdan o'tish: ism, bitta "Email yoki telefon raqami" maydoni, username,
  parol; "Foydalanish shartlari va Maxfiylik siyosatiga roziman" belgisi majburiy,
  rozilik vaqti (`terms_accepted_at`) saqlanadi. Kirish — username+parol, sessiya
  httpOnly cookie (30 kun) + Bearer token.
- Lenta, Reels (vertikal video, oq outline tugmalar, K/M/B sonlar), hikoyalar (24 soat),
  layk, emoji reaksiyalar (❤️😂😮😢😡👍 — post va izohlarda), izohlar va javoblar,
  kuzatish, saqlash, chat (matn, rasm/video, swipe/dblclick — javob iqtibosi),
  bildirishnomalar, qidiruv (foydalanuvchi + hashtag), profil va tahrirlash,
  sozlamalar (qorong'i/yorug' rejim, til), jonli efir — "tez kunda" ekrani.
- Tillar: o'zbek (asosiy), ingliz, rus — to'liq. Yangi til: `public/app.js` dagi
  `LANGS` va `I18N` ga lug'at qo'shish kifoya (56 tilga kengaytirish shunday bo'ladi).
- PWA: manifest, 192/512/maskable ikonkalar, apple-touch-icon; Sozlamalarda
  "Ilovani o'rnatish" yo'riqnomasi.
- Yuklamalar `uploads/` ga diskka yoziladi va `/uploads/...` dan beriladi.

## Render'ga deploy

1. GitHub'ga ushbu papkani alohida repo qilib yuklang (masalan `pandzon-app`).
2. Render → New → Web Service → repo'ni tanlang:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free
3. Render avtomatik `PORT` beradi — server uni o'qiydi.
4. (Tavsiya) Disk: Free rejada disk vaqtinchalik — qayta deployda `data/` va
   `uploads/` tozalanadi. Doimiy saqlash uchun Render Disk (pullik) ulang va
   env `DATA_DIR=/var/data` qo'ying, yuklamalar uchun esa alohida disk yoki
   ob'ekt xotirasi (S3/R2) kerak bo'ladi.
5. Domen: Render service → Settings → Custom Domains → `app.pandzon.com`
   qo'shing; Render bergan CNAME yozuvini Porkbun DNS'ga kiriting
   (`app` → `<service>.onrender.com`). HTTPS sertifikatni Render avtomatik beradi.
6. Saytdagi (pandzon.com) "Ilovani ochish" tugmalari havolasini
   `https://app.pandzon.com` ga almashtiring.
