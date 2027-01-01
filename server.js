'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const { db, hashPassword, verifyPassword } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const UPLOAD_DIR = path.join(__dirname, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(express.json({ limit: '4mb' }));
// Digital Asset Links: Android APK (com.pandzon.app) shu domen bilan bog'liqligini
// tasdiqlaydi — TWA ilova brauzer chizig'isiz, to'liq ekranda ochilishi uchun kerak
app.get('/.well-known/assetlinks.json', (req, res) => {
  res.type('application/json');
  res.json([{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: 'com.pandzon.app',
      sha256_cert_fingerprints: [
        'E9:F8:53:97:04:F6:36:89:F0:4D:06:D6:9F:5D:25:CB:B6:F2:F1:1A:50:7A:54:CF:B0:CE:58:08:B6:AE:51:4E',
      ],
    },
  }]);
});
// Service worker: ildiz (/) qamrovida, har doim yangi, to'g'ri MIME bilan
app.get('/sw.js', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.type('application/javascript');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

// ---------- yordamchilar ----------
function parseCookies(req) {
  const out = {};
  const h = req.headers.cookie || '';
  for (const part of h.split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
function currentUser(req) {
  const token = parseCookies(req).pz_session || (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return null;
  const row = db.prepare(`SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?`).get(token);
  return row || null;
}
function requireAuth(req, res, next) {
  const u = currentUser(req);
  if (!u) return res.status(401).json({ error: 'unauthorized' });
  req.user = u;
  next();
}
function publicUser(u) {
  if (!u) return null;
  const premium = !!(u.premium_until && new Date(String(u.premium_until).replace(' ', 'T') + 'Z').getTime() > Date.now());
  return { id: u.id, name: u.name, username: u.username, bio: u.bio || '', avatarColor: u.avatar_color, premium, premiumUntil: premium ? u.premium_until : null };
}
function notify(userId, actorId, type, postId, text) {
  if (userId === actorId) return;
  db.prepare('INSERT INTO notifications (user_id, actor_id, type, post_id, text) VALUES (?, ?, ?, ?, ?)')
    .run(userId, actorId, type, postId || null, text || '');
}
function postView(p, me) {
  const likeCount = db.prepare('SELECT COUNT(*) c FROM likes WHERE post_id = ?').get(p.id).c;
  const commentCount = db.prepare('SELECT COUNT(*) c FROM comments WHERE post_id = ?').get(p.id).c;
  const reactions = db.prepare('SELECT emoji, COUNT(*) c FROM reactions WHERE post_id = ? GROUP BY emoji ORDER BY c DESC').all(p.id);
  let myLike = false, myReaction = null, saved = false;
  if (me) {
    myLike = !!db.prepare('SELECT 1 FROM likes WHERE post_id = ? AND user_id = ?').get(p.id, me.id);
    const r = db.prepare('SELECT emoji FROM reactions WHERE post_id = ? AND user_id = ?').get(p.id, me.id);
    myReaction = r ? r.emoji : null;
    saved = !!db.prepare('SELECT 1 FROM saves WHERE post_id = ? AND user_id = ?').get(p.id, me.id);
  }
  const author = db.prepare('SELECT * FROM users WHERE id = ?').get(p.user_id);
  const following = me ? !!db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(me.id, p.user_id) : false;
  return {
    id: p.id, type: p.type, mediaUrl: p.media_url, posterUrl: p.poster_url, caption: p.caption,
    music: p.music, createdAt: p.created_at, author: publicUser(author),
    likeCount: (p.like_base || 0) + likeCount, commentCount, reactions,
    myLike, myReaction, saved, following,
  };
}
function commentView(c, me) {
  const author = db.prepare('SELECT * FROM users WHERE id = ?').get(c.user_id);
  const reactions = db.prepare('SELECT emoji, COUNT(*) c FROM comment_reactions WHERE comment_id = ? GROUP BY emoji ORDER BY c DESC').all(c.id);
  let myReaction = null;
  if (me) {
    const r = db.prepare('SELECT emoji FROM comment_reactions WHERE comment_id = ? AND user_id = ?').get(c.id, me.id);
    myReaction = r ? r.emoji : null;
  }
  const replies = db.prepare('SELECT * FROM comments WHERE parent_id = ? ORDER BY id ASC').all(c.id)
    .map(r => commentView(r, me));
  return { id: c.id, text: c.text, createdAt: c.created_at, author: publicUser(author), reactions, myReaction, replies };
}

// ---------- autentifikatsiya ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function parseContact(raw) {
  const v = String(raw || '').trim();
  if (EMAIL_RE.test(v)) return { email: v.toLowerCase(), phone: null };
  const digits = v.replace(/[^\d]/g, '');
  if (digits.length >= 7 && digits.length <= 15 && /^\+?[\d\s\-()]+$/.test(v)) {
    return { email: null, phone: '+' + digits.replace(/^\+/, '') };
  }
  return null;
}

app.post('/api/auth/register', (req, res) => {
  const { name, contact, username, password, termsAccepted } = req.body || {};
  if (!name || !username || !password) return res.status(400).json({ error: 'missing_fields' });
  if (termsAccepted !== true) return res.status(400).json({ error: 'terms_required' });
  const c = parseContact(contact);
  if (!c) return res.status(400).json({ error: 'invalid_contact' });
  const uname = String(username).trim().toLowerCase();
  if (!/^[a-z0-9._]{3,30}$/.test(uname)) return res.status(400).json({ error: 'invalid_username' });
  if (String(password).length < 6) return res.status(400).json({ error: 'weak_password' });
  if (db.prepare('SELECT 1 FROM users WHERE username = ?').get(uname)) return res.status(409).json({ error: 'username_taken' });
  if (c.email && db.prepare('SELECT 1 FROM users WHERE email = ?').get(c.email)) return res.status(409).json({ error: 'email_taken' });
  if (c.phone && db.prepare('SELECT 1 FROM users WHERE phone = ?').get(c.phone)) return res.status(409).json({ error: 'phone_taken' });
  const info = db.prepare(`INSERT INTO users (name, username, email, phone, password_hash, terms_accepted_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))`)
    .run(String(name).trim(), uname, c.email, c.phone, hashPassword(String(password)));
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
  const token = createSession(user.id);
  setSessionCookie(res, token);
  res.json({ user: selfUser(user), token });
});
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(String(username || '').trim().toLowerCase());
  if (!user || !verifyPassword(String(password || ''), user.password_hash)) {
    return res.status(401).json({ error: 'invalid_credentials' });
  }
  const token = createSession(user.id);
  setSessionCookie(res, token);
  res.json({ user: selfUser(user), token });
});
app.post('/api/auth/logout', requireAuth, (req, res) => {
  const token = parseCookies(req).pz_session || (req.headers.authorization || '').replace('Bearer ', '');
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  res.setHeader('Set-Cookie', 'pz_session=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax');
  res.json({ ok: true });
});
app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: selfUser(req.user) }));

function createSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions (token, user_id) VALUES (?, ?)').run(token, userId);
  return token;
}
function setSessionCookie(res, token) {
  res.setHeader('Set-Cookie', `pz_session=${token}; HttpOnly; Path=/; Max-Age=${30 * 24 * 3600}; SameSite=Lax`);
}
function selfUser(u) {
  return { ...publicUser(u), email: u.email, phone: u.phone, termsAcceptedAt: u.terms_accepted_at, createdAt: u.created_at };
}

// ---------- yuklash (raw stream, diskka) ----------
app.post('/api/upload', requireAuth, (req, res) => {
  const kind = req.query.kind === 'video' ? 'video' : 'image';
  const extMap = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
  const ext = extMap[req.headers['content-type']] || (kind === 'video' ? 'mp4' : 'jpg');
  const fname = Date.now() + '-' + crypto.randomBytes(6).toString('hex') + '.' + ext;
  const fpath = path.join(UPLOAD_DIR, fname);
  const out = fs.createWriteStream(fpath);
  let size = 0;
  req.on('data', chunk => { size += chunk.length; if (size > 200 * 1024 * 1024) req.destroy(); });
  req.pipe(out);
  req.on('error', () => { fs.unlink(fpath, () => {}); });
  out.on('finish', () => {
    if (!size) { fs.unlink(fpath, () => {}); return res.status(400).json({ error: 'empty_file' }); }
    res.json({ url: '/uploads/' + fname, type: kind });
  });
});

// ---------- postlar / lenta / reels ----------
app.get('/api/feed', requireAuth, (req, res) => {
  const posts = db.prepare('SELECT * FROM posts ORDER BY id DESC LIMIT 100').all();
  res.json({ posts: posts.map(p => postView(p, req.user)) });
});
app.get('/api/reels', requireAuth, (req, res) => {
  const posts = db.prepare("SELECT * FROM posts WHERE type = 'video' ORDER BY id DESC LIMIT 100").all();
  res.json({ posts: posts.map(p => postView(p, req.user)) });
});
app.post('/api/posts', requireAuth, (req, res) => {
  const { caption, mediaUrl, type, posterUrl, music } = req.body || {};
  if (!mediaUrl) return res.status(400).json({ error: 'media_required' });
  const info = db.prepare('INSERT INTO posts (user_id, type, media_url, poster_url, caption, music) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.user.id, type === 'video' ? 'video' : 'image', mediaUrl, posterUrl || (type === 'video' ? null : mediaUrl), caption || '', music || '');
  const p = db.prepare('SELECT * FROM posts WHERE id = ?').get(info.lastInsertRowid);
  res.json({ post: postView(p, req.user) });
});
app.post('/api/posts/:id/like', requireAuth, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: 'not_found' });
  const existing = db.prepare('SELECT 1 FROM likes WHERE post_id = ? AND user_id = ?').get(post.id, req.user.id);
  if (existing) db.prepare('DELETE FROM likes WHERE post_id = ? AND user_id = ?').run(post.id, req.user.id);
  else { db.prepare('INSERT INTO likes (post_id, user_id) VALUES (?, ?)').run(post.id, req.user.id); notify(post.user_id, req.user.id, 'like', post.id); }
  res.json({ post: postView(post, req.user) });
});
app.post('/api/posts/:id/react', requireAuth, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: 'not_found' });
  const emoji = String((req.body || {}).emoji || '');
  if (!['❤️', '😂', '😮', '😢', '😡', '👍'].includes(emoji)) return res.status(400).json({ error: 'invalid_emoji' });
  const existing = db.prepare('SELECT emoji FROM reactions WHERE post_id = ? AND user_id = ?').get(post.id, req.user.id);
  if (existing && existing.emoji === emoji) db.prepare('DELETE FROM reactions WHERE post_id = ? AND user_id = ?').run(post.id, req.user.id);
  else {
    db.prepare('INSERT INTO reactions (post_id, user_id, emoji) VALUES (?, ?, ?) ON CONFLICT(post_id, user_id) DO UPDATE SET emoji = excluded.emoji').run(post.id, req.user.id, emoji);
    if (!existing) notify(post.user_id, req.user.id, 'reaction', post.id, emoji);
  }
  res.json({ post: postView(post, req.user) });
});
app.post('/api/posts/:id/save', requireAuth, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: 'not_found' });
  const existing = db.prepare('SELECT 1 FROM saves WHERE post_id = ? AND user_id = ?').get(post.id, req.user.id);
  if (existing) db.prepare('DELETE FROM saves WHERE post_id = ? AND user_id = ?').run(post.id, req.user.id);
  else db.prepare('INSERT INTO saves (post_id, user_id) VALUES (?, ?)').run(post.id, req.user.id);
  res.json({ post: postView(post, req.user) });
});
app.get('/api/saved', requireAuth, (req, res) => {
  const posts = db.prepare('SELECT p.* FROM saves s JOIN posts p ON p.id = s.post_id WHERE s.user_id = ? ORDER BY p.id DESC').all(req.user.id);
  res.json({ posts: posts.map(p => postView(p, req.user)) });
});

// ---------- izohlar ----------
app.get('/api/posts/:id/comments', requireAuth, (req, res) => {
  const rows = db.prepare('SELECT * FROM comments WHERE post_id = ? AND parent_id IS NULL ORDER BY id ASC').all(req.params.id);
  res.json({ comments: rows.map(c => commentView(c, req.user)) });
});
app.post('/api/posts/:id/comments', requireAuth, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: 'not_found' });
  const text = String((req.body || {}).text || '').trim();
  if (!text) return res.status(400).json({ error: 'empty_text' });
  let parentId = (req.body || {}).parentId || null;
  if (parentId) {
    const parent = db.prepare('SELECT * FROM comments WHERE id = ? AND post_id = ?').get(parentId, post.id);
    if (!parent) parentId = null;
  }
  const info = db.prepare('INSERT INTO comments (post_id, user_id, parent_id, text) VALUES (?, ?, ?, ?)').run(post.id, req.user.id, parentId, text);
  notify(post.user_id, req.user.id, 'comment', post.id, text.slice(0, 80));
  if (parentId) {
    const parent = db.prepare('SELECT * FROM comments WHERE id = ?').get(parentId);
    if (parent) notify(parent.user_id, req.user.id, 'reply', post.id, text.slice(0, 80));
  }
  const c = db.prepare('SELECT * FROM comments WHERE id = ?').get(info.lastInsertRowid);
  res.json({ comment: commentView(c, req.user) });
});
app.post('/api/comments/:id/react', requireAuth, (req, res) => {
  const c = db.prepare('SELECT * FROM comments WHERE id = ?').get(req.params.id);
  if (!c) return res.status(404).json({ error: 'not_found' });
  const emoji = String((req.body || {}).emoji || '');
  if (!['❤️', '😂', '😮', '😢', '😡', '👍'].includes(emoji)) return res.status(400).json({ error: 'invalid_emoji' });
  const existing = db.prepare('SELECT emoji FROM comment_reactions WHERE comment_id = ? AND user_id = ?').get(c.id, req.user.id);
  if (existing && existing.emoji === emoji) db.prepare('DELETE FROM comment_reactions WHERE comment_id = ? AND user_id = ?').run(c.id, req.user.id);
  else db.prepare('INSERT INTO comment_reactions (comment_id, user_id, emoji) VALUES (?, ?, ?) ON CONFLICT(comment_id, user_id) DO UPDATE SET emoji = excluded.emoji').run(c.id, req.user.id, emoji);
  res.json({ comment: commentView(db.prepare('SELECT * FROM comments WHERE id = ?').get(c.id), req.user) });
});

// ---------- hikoyalar ----------
app.get('/api/stories', requireAuth, (req, res) => {
  const rows = db.prepare("SELECT * FROM stories WHERE created_at > datetime('now', '-24 hours') ORDER BY id ASC").all();
  const byUser = {};
  for (const s of rows) {
    if (!byUser[s.user_id]) {
      const author = db.prepare('SELECT * FROM users WHERE id = ?').get(s.user_id);
      byUser[s.user_id] = { author: publicUser(author), items: [] };
    }
    byUser[s.user_id].items.push({ id: s.id, mediaUrl: s.media_url, type: s.type, createdAt: s.created_at });
  }
  res.json({ groups: Object.values(byUser) });
});
app.post('/api/stories', requireAuth, (req, res) => {
  const { mediaUrl, type } = req.body || {};
  if (!mediaUrl) return res.status(400).json({ error: 'media_required' });
  const info = db.prepare('INSERT INTO stories (user_id, media_url, type) VALUES (?, ?, ?)').run(req.user.id, mediaUrl, type === 'video' ? 'video' : 'image');
  res.json({ story: { id: info.lastInsertRowid, mediaUrl, type: type === 'video' ? 'video' : 'image' } });
});

// ---------- foydalanuvchilar / kuzatish / profil ----------
app.post('/api/users/:id/follow', requireAuth, (req, res) => {
  const target = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!target) return res.status(404).json({ error: 'not_found' });
  if (target.id === req.user.id) return res.status(400).json({ error: 'self_follow' });
  const existing = db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(req.user.id, target.id);
  if (existing) db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(req.user.id, target.id);
  else { db.prepare('INSERT INTO follows (follower_id, following_id) VALUES (?, ?)').run(req.user.id, target.id); notify(target.id, req.user.id, 'follow', null); }
  res.json({ user: userProfile(target, req.user) });
});
function userProfile(u, me) {
  const postsCount = db.prepare('SELECT COUNT(*) c FROM posts WHERE user_id = ?').get(u.id).c;
  const followers = db.prepare('SELECT COUNT(*) c FROM follows WHERE following_id = ?').get(u.id).c;
  const following = db.prepare('SELECT COUNT(*) c FROM follows WHERE follower_id = ?').get(u.id).c;
  const isFollowing = me ? !!db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(me.id, u.id) : false;
  return { ...publicUser(u), postsCount, followers, following, isFollowing, isMe: me ? me.id === u.id : false };
}
app.get('/api/users/:id', requireAuth, (req, res) => {
  const u = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!u) return res.status(404).json({ error: 'not_found' });
  const posts = db.prepare('SELECT * FROM posts WHERE user_id = ? ORDER BY id DESC').all(u.id);
  res.json({ user: userProfile(u, req.user), posts: posts.map(p => postView(p, req.user)) });
});
app.put('/api/profile', requireAuth, (req, res) => {
  const { name, bio, avatarColor, email, phone } = req.body || {};
  const fields = [], vals = [];
  if (name !== undefined) { fields.push('name = ?'); vals.push(String(name).trim().slice(0, 60)); }
  if (bio !== undefined) { fields.push('bio = ?'); vals.push(String(bio).slice(0, 150)); }
  if (avatarColor !== undefined) { fields.push('avatar_color = ?'); vals.push(String(avatarColor).slice(0, 20)); }
  if (email !== undefined) {
    const e = String(email).trim().toLowerCase();
    if (e && !EMAIL_RE.test(e)) return res.status(400).json({ error: 'invalid_contact' });
    if (e && db.prepare('SELECT 1 FROM users WHERE email = ? AND id != ?').get(e, req.user.id)) return res.status(409).json({ error: 'email_taken' });
    fields.push('email = ?'); vals.push(e || null);
  }
  if (phone !== undefined) {
    const p = String(phone).trim();
    if (p && db.prepare('SELECT 1 FROM users WHERE phone = ? AND id != ?').get(p, req.user.id)) return res.status(409).json({ error: 'phone_taken' });
    fields.push('phone = ?'); vals.push(p || null);
  }
  if (fields.length) { vals.push(req.user.id); db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...vals); }
  const u = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  res.json({ user: selfUser(u) });
});

// ---------- qidiruv ----------
app.get('/api/search', requireAuth, (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json({ users: [], posts: [] });
  const like = '%' + q.replace(/^#/, '') + '%';
  const users = db.prepare('SELECT * FROM users WHERE username LIKE ? OR name LIKE ? LIMIT 20').all(like, like).map(u => userProfile(u, req.user));
  const posts = db.prepare('SELECT * FROM posts WHERE caption LIKE ? ORDER BY id DESC LIMIT 30').all(like).map(p => postView(p, req.user));
  res.json({ users, posts });
});

// ---------- chat ----------
app.get('/api/conversations', requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT m.*, CASE WHEN m.sender_id = @me THEN m.receiver_id ELSE m.sender_id END AS partner_id
    FROM messages m
    WHERE (m.sender_id = @me OR m.receiver_id = @me)
    AND m.id = (SELECT MAX(m2.id) FROM messages m2
      WHERE (m2.sender_id = m.sender_id AND m2.receiver_id = m.receiver_id)
         OR (m2.sender_id = m.receiver_id AND m2.receiver_id = m.sender_id))
    ORDER BY m.id DESC`).all({ me: req.user.id });
  const list = rows.map(r => {
    const partner = db.prepare('SELECT * FROM users WHERE id = ?').get(r.partner_id);
    return { partner: publicUser(partner), last: { id: r.id, text: r.text, mediaType: r.media_type, createdAt: r.created_at, mine: r.sender_id === req.user.id } };
  });
  res.json({ conversations: list });
});
app.get('/api/messages/:userId', requireAuth, (req, res) => {
  const partner = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.userId);
  if (!partner) return res.status(404).json({ error: 'not_found' });
  const rows = db.prepare(`SELECT * FROM messages WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?) ORDER BY id ASC LIMIT 500`)
    .all(req.user.id, partner.id, partner.id, req.user.id);
  const msgs = rows.map(m => {
    let reply = null;
    if (m.reply_to_id) {
      const r = db.prepare('SELECT * FROM messages WHERE id = ?').get(m.reply_to_id);
      if (r) reply = { id: r.id, text: r.text, mediaType: r.media_type, mine: r.sender_id === req.user.id };
    }
    return { id: m.id, text: m.text, mediaUrl: m.media_url, mediaType: m.media_type, createdAt: m.created_at, mine: m.sender_id === req.user.id, replyTo: reply };
  });
  res.json({ partner: publicUser(partner), messages: msgs });
});
app.post('/api/messages/:userId', requireAuth, (req, res) => {
  const partner = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.userId);
  if (!partner) return res.status(404).json({ error: 'not_found' });
  const { text, mediaUrl, mediaType, replyToId } = req.body || {};
  if (!text && !mediaUrl) return res.status(400).json({ error: 'empty_message' });
  const info = db.prepare('INSERT INTO messages (sender_id, receiver_id, text, media_url, media_type, reply_to_id) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.user.id, partner.id, text || '', mediaUrl || null, mediaType || null, replyToId || null);
  const m = db.prepare('SELECT * FROM messages WHERE id = ?').get(info.lastInsertRowid);
  res.json({ message: { id: m.id, text: m.text, mediaUrl: m.media_url, mediaType: m.media_type, createdAt: m.created_at, mine: true, replyTo: null } });
});

// ---------- bildirishnomalar ----------
app.get('/api/notifications', requireAuth, (req, res) => {
  const rows = db.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 100').all(req.user.id);
  const list = rows.map(n => {
    const actor = db.prepare('SELECT * FROM users WHERE id = ?').get(n.actor_id);
    return { id: n.id, type: n.type, postId: n.post_id, text: n.text, isRead: !!n.is_read, createdAt: n.created_at, actor: publicUser(actor) };
  });
  const unread = db.prepare('SELECT COUNT(*) c FROM notifications WHERE user_id = ? AND is_read = 0').get(req.user.id).c;
  res.json({ notifications: list, unread });
});
app.post('/api/notifications/read', requireAuth, (req, res) => {
  db.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').run(req.user.id);
  res.json({ ok: true });
});

// ---------- premium boshqaruvi (faqat admin siri bilan) ----------
app.post('/api/admin/grant-premium', (req, res) => {
  const secret = process.env.ADMIN_SECRET;
  if (!secret || req.headers['x-admin-secret'] !== secret) return res.status(403).json({ error: 'forbidden' });
  const { username, days } = req.body || {};
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(String(username || '').trim().toLowerCase());
  if (!user) return res.status(404).json({ error: 'user_not_found' });
  const d = parseInt(days, 10);
  if (Number.isNaN(d) || d < 0 || d > 3650) return res.status(400).json({ error: 'invalid_days' });
  if (d === 0) {
    db.prepare('UPDATE users SET premium_until = NULL WHERE id = ?').run(user.id);
    return res.json({ ok: true, username: user.username, premiumUntil: null });
  }
  const row = db.prepare("UPDATE users SET premium_until = datetime(CASE WHEN premium_until IS NOT NULL AND premium_until > datetime('now') THEN premium_until ELSE datetime('now') END, '+' || ? || ' days') WHERE id = ? RETURNING premium_until").get(d, user.id);
  res.json({ ok: true, username: user.username, premiumUntil: row ? row.premium_until : null });
});

// ---------- SPA fallback ----------
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'not_found' });
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`PandZon server ishga tushdi: http://localhost:${PORT}`));
