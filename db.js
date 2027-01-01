'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const Database = require('better-sqlite3');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(path.join(DATA_DIR, 'pandzon.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT,
  phone TEXT,
  password_hash TEXT NOT NULL,
  bio TEXT DEFAULT '',
  avatar_color TEXT DEFAULT '#7b2ff7',
  terms_accepted_at TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone ON users(phone) WHERE phone IS NOT NULL;

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL DEFAULT 'image',
  media_url TEXT NOT NULL,
  poster_url TEXT,
  caption TEXT DEFAULT '',
  music TEXT DEFAULT '',
  like_base INTEGER NOT NULL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS likes (
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE IF NOT EXISTS reactions (
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id INTEGER REFERENCES comments(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS comment_reactions (
  comment_id INTEGER NOT NULL REFERENCES comments(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,
  PRIMARY KEY (comment_id, user_id)
);

CREATE TABLE IF NOT EXISTS follows (
  follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (follower_id, following_id)
);

CREATE TABLE IF NOT EXISTS saves (
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE IF NOT EXISTS stories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  media_url TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'image',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text TEXT DEFAULT '',
  media_url TEXT,
  media_type TEXT,
  reply_to_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  actor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
  text TEXT DEFAULT '',
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);
`);

// ---------- premium migratsiyasi (eski bazalar uchun) ----------
const userCols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
if (!userCols.includes('premium_until')) db.exec('ALTER TABLE users ADD COLUMN premium_until TEXT');

// ---------- parol yordamchilari (scrypt, ichki modul) ----------
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return salt + ':' + hash;
}
function verifyPassword(password, stored) {
  try {
    const [salt, hash] = String(stored).split(':');
    const test = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(test, 'hex'));
  } catch { return false; }
}

// ---------- seed ----------
function seed() {
  const count = db.prepare('SELECT COUNT(*) AS c FROM users').get().c;
  if (count > 0) return;
  const insUser = db.prepare(`INSERT INTO users (name, username, email, phone, password_hash, bio, avatar_color, terms_accepted_at)
    VALUES (@name, @username, @email, @phone, @hash, @bio, @color, datetime('now'))`);
  const demoHash = hashPassword('pandzon2026');
  const users = {};
  const defs = [
    { name: 'Jony Studio', username: 'jonystudio.official', email: 'studio@pandzon.com', phone: null, bio: 'PandZon asoschisi 🐼 Kapi va do\'stlari', color: '#f107a3' },
    { name: 'Nilufar', username: 'nilufar', email: null, phone: '+998901112233', bio: 'Video ishqibozi 🎬', color: '#12d8a0' },
    { name: 'Jasur', username: 'jasur_uz', email: null, phone: '+998935556677', bio: 'Toshkent 🇺🇿', color: '#ff8a00' },
    { name: 'Madina', username: 'madina', email: 'madina@example.com', phone: null, bio: 'Salom hammaga! ✨', color: '#56ccf2' },
    { name: 'Kapi Dost', username: 'kapi.dost', email: null, phone: '+998977778899', bio: 'Kapi fanati 🥕', color: '#f9d423' },
  ];
  for (const d of defs) {
    const r = insUser.run({ name: d.name, username: d.username, email: d.email, phone: d.phone, hash: demoHash, bio: d.bio, color: d.color });
    users[d.username] = r.lastInsertRowid;
  }
  const jony = users['jonystudio.official'];
  const insPost = db.prepare(`INSERT INTO posts (user_id, type, media_url, poster_url, caption, music, like_base, created_at)
    VALUES (@uid, @type, @media, @poster, @caption, @music, @base, datetime('now', @ago))`);
  const posts = {};
  const postDefs = [
    { key: 'toyxona', type: 'video', media: '/media/reel-toyxona.mp4', poster: '/media/poster-toyxona.png', caption: 'To\'yxona maxluqlari ⚔️ Yangi qism tayyor! #pandzon #video', music: 'original audio · jonystudio.official', base: 48200, ago: '-5 hours' },
    { key: 'kapi', type: 'video', media: '/media/reel-kapi.mp4', poster: '/media/poster-kapi.png', caption: 'Kapi va Sehrli sabzi 🥕✨ #kapi #multfilm', music: 'adventure pop · Jony Studio', base: 24500, ago: '-9 hours' },
    { key: 'osh', type: 'image', media: '/media/poster-osh.png', poster: '/media/poster-osh.png', caption: 'Bugungi osh tayyor! 🍚 Kim oshni yaxshi ko\'radi? #osh #toshkent', music: '', base: 7645, ago: '-1 day' },
    { key: 'chimyon', type: 'video', media: '/media/reel-chimyon.mp4', poster: '/media/poster-chimyon-v.png', caption: 'Chimyonga sayohat 🏔️ Tabiat ajoyib! #chimyon #sayohat', music: 'original audio · jonystudio.official', base: 1248, ago: '-2 days' },
  ];
  for (const p of postDefs) {
    const r = insPost.run({ uid: jony, type: p.type, media: p.media, poster: p.poster, caption: p.caption, music: p.music, base: p.base, ago: p.ago });
    posts[p.key] = r.lastInsertRowid;
  }
  // rasmiy akkaunt — premium yulduzcha (doimiy belgi va namuna)
  db.prepare("UPDATE users SET premium_until = datetime('now', '+3650 days') WHERE id = ?").run(jony);
  // kuzatuvlar
  const insFollow = db.prepare('INSERT OR IGNORE INTO follows (follower_id, following_id) VALUES (?, ?)');
  for (const u of ['nilufar', 'jasur_uz', 'madina', 'kapi.dost']) insFollow.run(users[u], jony);
  insFollow.run(jony, users['nilufar']); insFollow.run(jony, users['kapi.dost']);
  // layklar va reaksiyalar
  const insLike = db.prepare('INSERT OR IGNORE INTO likes (post_id, user_id) VALUES (?, ?)');
  const insReact = db.prepare('INSERT OR IGNORE INTO reactions (post_id, user_id, emoji) VALUES (?, ?, ?)');
  insLike.run(posts.toyxona, users['nilufar']); insLike.run(posts.toyxona, users['jasur_uz']);
  insLike.run(posts.kapi, users['madina']); insLike.run(posts.kapi, users['kapi.dost']);
  insLike.run(posts.osh, users['nilufar']);
  insReact.run(posts.toyxona, users['nilufar'], '😮'); insReact.run(posts.kapi, users['kapi.dost'], '❤️');
  // izohlar
  const insComment = db.prepare('INSERT INTO comments (post_id, user_id, parent_id, text) VALUES (?, ?, ?, ?)');
  const c1 = insComment.run(posts.toyxona, users['nilufar'], null, 'Zo\'r chiqibdi! 🔥 Keyingi qism qachon?').lastInsertRowid;
  insComment.run(posts.toyxona, jony, c1, 'Tez kunda! Kuzatib boring ⚔️');
  insComment.run(posts.kapi, users['kapi.dost'], null, 'Kapi juda kulgili 🥕😂');
  insComment.run(posts.osh, users['madina'], null, 'Maza qilib yedim deb yozing 😄');
  // hikoyalar
  const insStory = db.prepare('INSERT INTO stories (user_id, media_url, type) VALUES (?, ?, ?)');
  insStory.run(jony, '/media/poster-kapi.png', 'image');
  insStory.run(users['nilufar'], '/media/poster-osh.png', 'image');
  insStory.run(users['kapi.dost'], '/media/poster-chimyon.png', 'image');
  // xabarlar (jonystudio <-> nilufar)
  const insMsg = db.prepare('INSERT INTO messages (sender_id, receiver_id, text) VALUES (?, ?, ?)');
  insMsg.run(users['nilufar'], jony, 'Salom! Yangi videoni ko\'rdingizmi? 😍');
  insMsg.run(jony, users['nilufar'], 'Ha, zo\'r chiqibdi! PandZonda ulashdingmi?');
  // bildirishnomalar
  const insNotif = db.prepare('INSERT INTO notifications (user_id, actor_id, type, post_id, text) VALUES (?, ?, ?, ?, ?)');
  insNotif.run(jony, users['nilufar'], 'like', posts.toyxona, '');
  insNotif.run(jony, users['jasur_uz'], 'follow', null, '');
  insNotif.run(jony, users['kapi.dost'], 'comment', posts.kapi, '');
  console.log('[seed] demo ma\'lumotlar yaratildi');
}
seed();

module.exports = { db, hashPassword, verifyPassword, DATA_DIR };
