'use strict';
/* ================= i18n =================
   Yangi til qo'shish: LANGS ga yozuv va I18N ga lug'at qo'shish kifoya. */
const LANGS = [
  { code: 'uz', label: "🇺🇿 O'zbekcha" },
  { code: 'en', label: '🇬🇧 English' },
  { code: 'ru', label: '🇷🇺 Русский' },
];
const I18N = {
uz: {
  tagline: "Qisqa videolar, postlar va do'stlar — hammasi bitta joyda. Hisob oching, video yuklang va butun dunyo bilan ulashing.",
  register: "Ro'yxatdan o'tish", login: 'Kirish', your_name: 'Ismingiz', contact_ph: 'Email yoki telefon raqami',
  username: 'Foydalanuvchi nomi', password: 'Parol', terms_name: 'Foydalanish shartlari', and: 'va',
  privacy_name: 'Maxfiylik siyosati', terms_tail: 'ga roziman', create_account: 'Hisob ochish',
  auth_note: "Hisobingiz serverda saqlanadi: postlaringiz, layklaringiz va xabarlaringiz hamma qurilmada ko'rinadi.",
  install_title: "PandZon ilovasini o'rnating", install_sub: 'Bosh ekrandan tez ochish uchun', install_btn: "O'rnatish",
  your_story: 'Sizning hikoyangiz', notifications: 'Bildirishnomalar', messages: 'Xabarlar',
  messages_hint: "Yangi suhbat boshlash uchun profildan foydalanuvchini tanlang", message_ph: 'Xabar yozing...',
  search_ph: 'Qidirish...', search_hint: 'Foydalanuvchi yoki #hashtag yozing', settings: 'Sozlamalar',
  account: "Hisob ma'lumotlari", edit_profile: 'Profilni tahrirlash', dark_mode: "Qorong'i rejim", language: 'Til',
  install_app: "Ilovani o'rnatish", about: 'Ilova haqida', logout: 'Chiqish', live_title: 'Jonli efir tez kunda',
  live_text: "Jonli efir imkoniyati keyingi bosqichda qo'shiladi. Hozircha video va hikoyalar joylang!", back: 'Orqaga',
  create: 'Yaratish', upload_post: 'Post yuklash', upload_reel: 'Video yuklash (Reels)', add_story: "Hikoya qo'shish",
  go_live: 'Jonli efir', soon: 'Tez kunda', caption_ph: 'Izoh yozing... #hashtag', publish: 'Joylash',
  comments: 'Izohlar', comment_ph: 'Izoh yozing...', save: 'Saqlash', copy_link: 'Havolani nusxalash',
  not_interested: 'Qiziq emas', report: 'Shikoyat qilish', bio: 'Bio', phone: 'Telefon raqami',
  avatar_color: 'Avatar rangi', save_btn: 'Saqlash', likes_word: 'ta layk', view_comments: 'ta izohni ko\'rish',
  follow: 'Kuzatish', following_btn: 'Kuzatilmoqda', message_btn: 'Xabar', posts_w: 'post', followers_w: 'kuzatuvchi', following_w: 'kuzatuv',
  reply: 'Javob berish', photo: '📷 Rasm', video: '🎥 Video', online: 'onlayn',
  notif_like: 'postingizga layk bosdi', notif_reaction: 'postingizga reaksiya qoldirdi', notif_comment: 'postingizga izoh yozdi',
  notif_reply: 'izohingizga javob berdi', notif_follow: 'sizni kuzata boshladi',
  err_missing: "Barcha maydonlarni to'ldiring", err_terms: 'Davom etish uchun shartlarga rozilik belgilang',
  err_invalid_contact: "Email yoki telefon raqamini to'g'ri kiriting.", err_username_taken: 'Bu foydalanuvchi nomi band',
  err_email_taken: 'Bu email allaqachon ro\'yxatdan o\'tgan', err_phone_taken: 'Bu telefon raqami allaqachon ro\'yxatdan o\'tgan',
  err_invalid_username: 'Foydalanuvchi nomi: 3-30 belgi, harf/raqam/nuqta', err_weak_password: 'Parol kamida 6 belgi bo\'lsin',
  err_invalid_credentials: 'Foydalanuvchi nomi yoki parol xato', err_generic: 'Xatolik yuz berdi, qayta urining',
  toast_copied: 'Havola nusxalandi', toast_saved: 'Saqlandi', toast_published: 'Joylandi', toast_reported: 'Shikoyat yuborildi, rahmat',
  toast_hidden: 'Post yashirildi', toast_logged_out: 'Chiqdingiz', install_ios: "1) Pastdagi Ulashish (□↑) tugmasini bosing\n2) «Bosh ekranga qo'shish» ni tanlang\n3) «Qo'shish» ni bosing",
  install_android: "1) Brauzer menyusini (⋮) oching\n2) «Ilovani o'rnatish» ni tanlang\n3) «O'rnatish» ni tasdiqlang",
  install_done: "Ilova allaqachon o'rnatilgan rejimda ochilgan", about_text: "PandZon 1.0 — Jony Studio tomonidan yaratilgan yangi avlod video ijtimoiy tarmog'i.",
  empty_feed: "Hozircha postlar yo'q. Birinchi bo'lib siz joylang!", no_notifications: "Bildirishnomalar yo'q",
  no_conversations: "Suhbatlar yo'q", saved_empty: "Saqlangan postlar yo'q", no_posts: "Postlar yo'q",
  terms_text: "Foydalanish shartlari\n\nPandZondan foydalanish orqali siz boshqa foydalanuvchilarni hurmat qilishga, qonunga zid va boshqalarning huquqlarini buzuvchi kontent joylamaslikka rozilik bildirasiz.\n\nQoidalarni buzgan kontent va akkauntlar ogohlantirishsiz olib tashlanishi mumkin. Ilova imkoniyatlari bosqichma-bosqich kengayib boradi.",
  privacy_text: "Maxfiylik siyosati\n\nPandZon foydalanuvchilarining shaxsiy ma'lumotlarini hurmat qiladi. Ilovada ro'yxatdan o'tishda kiritilgan ma'lumotlar faqat xizmatni taqdim etish uchun ishlatiladi va uchinchi shaxslarga sotilmaydi.\n\nFoydalanuvchi o'z profilini, joylagan videolari va shaxsiy ma'lumotlarini istalgan vaqtda tahrirlashi yoki o'chirishi mumkin.",
},
en: {
  tagline: 'Short videos, posts and friends — all in one place. Create an account, upload videos and share with the world.',
  register: 'Sign up', login: 'Log in', your_name: 'Your name', contact_ph: 'Email or phone number',
  username: 'Username', password: 'Password', terms_name: 'Terms of Use', and: 'and',
  privacy_name: 'Privacy Policy', terms_tail: '', create_account: 'Create account',
  auth_note: 'Your account is stored on the server: your posts, likes and messages appear on every device.',
  install_title: 'Install the PandZon app', install_sub: 'For quick access from your home screen', install_btn: 'Install',
  your_story: 'Your story', notifications: 'Notifications', messages: 'Messages',
  messages_hint: 'To start a new chat, pick a user from their profile', message_ph: 'Type a message...',
  search_ph: 'Search...', search_hint: 'Type a username or #hashtag', settings: 'Settings',
  account: 'Account details', edit_profile: 'Edit profile', dark_mode: 'Dark mode', language: 'Language',
  install_app: 'Install the app', about: 'About', logout: 'Log out', live_title: 'Live is coming soon',
  live_text: 'Live streaming arrives in the next stage. For now, post videos and stories!', back: 'Back',
  create: 'Create', upload_post: 'Upload post', upload_reel: 'Upload video (Reels)', add_story: 'Add story',
  go_live: 'Go live', soon: 'Soon', caption_ph: 'Write a caption... #hashtag', publish: 'Publish',
  comments: 'Comments', comment_ph: 'Write a comment...', save: 'Save', copy_link: 'Copy link',
  not_interested: 'Not interested', report: 'Report', bio: 'Bio', phone: 'Phone number',
  avatar_color: 'Avatar color', save_btn: 'Save', likes_word: 'likes', view_comments: 'View comments',
  follow: 'Follow', following_btn: 'Following', message_btn: 'Message', posts_w: 'posts', followers_w: 'followers', following_w: 'following',
  reply: 'Reply', photo: '📷 Photo', video: '🎥 Video', online: 'online',
  notif_like: 'liked your post', notif_reaction: 'reacted to your post', notif_comment: 'commented on your post',
  notif_reply: 'replied to your comment', notif_follow: 'started following you',
  err_missing: 'Fill in all fields', err_terms: 'Please accept the terms to continue',
  err_invalid_contact: 'Enter a valid email or phone number.', err_username_taken: 'This username is taken',
  err_email_taken: 'This email is already registered', err_phone_taken: 'This phone number is already registered',
  err_invalid_username: 'Username: 3-30 chars, letters/digits/dots', err_weak_password: 'Password must be at least 6 characters',
  err_invalid_credentials: 'Wrong username or password', err_generic: 'Something went wrong, try again',
  toast_copied: 'Link copied', toast_saved: 'Saved', toast_published: 'Published', toast_reported: 'Report sent, thank you',
  toast_hidden: 'Post hidden', toast_logged_out: 'Logged out', install_ios: '1) Tap the Share button (□↑) below\n2) Choose "Add to Home Screen"\n3) Tap "Add"',
  install_android: '1) Open the browser menu (⋮)\n2) Choose "Install app"\n3) Confirm "Install"',
  install_done: 'The app is already running in installed mode', about_text: 'PandZon 1.0 — a new-generation video social network by Jony Studio.',
  empty_feed: 'No posts yet. Be the first to publish!', no_notifications: 'No notifications',
  no_conversations: 'No conversations', saved_empty: 'No saved posts', no_posts: 'No posts',
  terms_text: 'Terms of Use\n\nBy using PandZon you agree to respect other users and not to post content that is illegal or violates the rights of others.\n\nContent and accounts that break the rules may be removed without warning. App features are expanded step by step.',
  privacy_text: 'Privacy Policy\n\nPandZon respects the personal data of its users. The information entered when registering is used only to provide the service and is not sold to third parties.\n\nUsers can edit or delete their profile, posted videos and personal data at any time.',
},
ru: {
  tagline: 'Короткие видео, посты и друзья — всё в одном месте. Создайте аккаунт, загружайте видео и делитесь со всем миром.',
  register: 'Регистрация', login: 'Войти', your_name: 'Ваше имя', contact_ph: 'Email или номер телефона',
  username: 'Имя пользователя', password: 'Пароль', terms_name: 'Условия использования', and: 'и',
  privacy_name: 'Политику конфиденциальности', terms_tail: '', create_account: 'Создать аккаунт',
  auth_note: 'Ваш аккаунт хранится на сервере: посты, лайки и сообщения видны на всех устройствах.',
  install_title: 'Установите приложение PandZon', install_sub: 'Для быстрого доступа с главного экрана', install_btn: 'Установить',
  your_story: 'Ваша история', notifications: 'Уведомления', messages: 'Сообщения',
  messages_hint: 'Чтобы начать переписку, выберите пользователя в его профиле', message_ph: 'Напишите сообщение...',
  search_ph: 'Поиск...', search_hint: 'Введите имя пользователя или #хештег', settings: 'Настройки',
  account: 'Данные аккаунта', edit_profile: 'Редактировать профиль', dark_mode: 'Тёмная тема', language: 'Язык',
  install_app: 'Установить приложение', about: 'О приложении', logout: 'Выйти', live_title: 'Эфир уже скоро',
  live_text: 'Прямые эфиры появятся на следующем этапе. Пока публикуйте видео и истории!', back: 'Назад',
  create: 'Создать', upload_post: 'Загрузить пост', upload_reel: 'Загрузить видео (Reels)', add_story: 'Добавить историю',
  go_live: 'Прямой эфир', soon: 'Скоро', caption_ph: 'Подпись... #хештег', publish: 'Опубликовать',
  comments: 'Комментарии', comment_ph: 'Напишите комментарий...', save: 'Сохранить', copy_link: 'Копировать ссылку',
  not_interested: 'Не интересно', report: 'Пожаловаться', bio: 'О себе', phone: 'Номер телефона',
  avatar_color: 'Цвет аватара', save_btn: 'Сохранить', likes_word: 'лайков', view_comments: 'Смотреть комментарии',
  follow: 'Подписаться', following_btn: 'Вы подписаны', message_btn: 'Сообщение', posts_w: 'постов', followers_w: 'подписчиков', following_w: 'подписок',
  reply: 'Ответить', photo: '📷 Фото', video: '🎥 Видео', online: 'в сети',
  notif_like: 'оценил(а) ваш пост', notif_reaction: 'отреагировал(а) на ваш пост', notif_comment: 'прокомментировал(а) ваш пост',
  notif_reply: 'ответил(а) на ваш комментарий', notif_follow: 'подписался(ась) на вас',
  err_missing: 'Заполните все поля', err_terms: 'Отметьте согласие с условиями, чтобы продолжить',
  err_invalid_contact: 'Введите корректный email или номер телефона.', err_username_taken: 'Это имя пользователя занято',
  err_email_taken: 'Этот email уже зарегистрирован', err_phone_taken: 'Этот номер телефона уже зарегистрирован',
  err_invalid_username: 'Имя пользователя: 3-30 символов, буквы/цифры/точки', err_weak_password: 'Пароль — минимум 6 символов',
  err_invalid_credentials: 'Неверное имя пользователя или пароль', err_generic: 'Что-то пошло не так, попробуйте ещё раз',
  toast_copied: 'Ссылка скопирована', toast_saved: 'Сохранено', toast_published: 'Опубликовано', toast_reported: 'Жалоба отправлена, спасибо',
  toast_hidden: 'Пост скрыт', toast_logged_out: 'Вы вышли', install_ios: '1) Нажмите кнопку «Поделиться» (□↑) внизу\n2) Выберите «На экран "Домой"»\n3) Нажмите «Добавить»',
  install_android: '1) Откройте меню браузера (⋮)\n2) Выберите «Установить приложение»\n3) Подтвердите «Установить»',
  install_done: 'Приложение уже запущено в установленном режиме', about_text: 'PandZon 1.0 — видеосоциальная сеть нового поколения от Jony Studio.',
  empty_feed: 'Постов пока нет. Опубликуйте первым!', no_notifications: 'Нет уведомлений',
  no_conversations: 'Нет переписок', saved_empty: 'Нет сохранённых постов', no_posts: 'Нет постов',
  terms_text: 'Условия использования\n\nИспользуя PandZon, вы соглашаетесь уважать других пользователей и не публиковать контент, нарушающий закон или права других людей.\n\nКонтент и аккаунты, нарушающие правила, могут быть удалены без предупреждения. Возможности приложения расширяются поэтапно.',
  privacy_text: 'Политика конфиденциальности\n\nPandZon уважает личные данные пользователей. Информация, введённая при регистрации, используется только для предоставления сервиса и не продаётся третьим лицам.\n\nПользователь может в любое время изменить или удалить свой профиль, опубликованные видео и личные данные.',
},
};

/* ================= holat va yordamchilar ================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const state = {
  me: null, lang: localStorage.getItem('pz_lang') || 'uz',
  theme: localStorage.getItem('pz_theme') || 'dark',
  view: 'home', feed: [], reels: [], currentPost: null, menuPost: null,
  chatPartner: null, replyTo: null, commentReplyTo: null,
  profileUser: null, profileTab: 'posts', hiddenPosts: new Set(),
  deferredInstall: null, createMode: null, createFile: null, createUrl: null,
  storyGroups: [], storyTimer: null,
};
if (!I18N[state.lang]) state.lang = 'uz';
function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key; }
function fmt(n) {
  n = Number(n) || 0;
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function avatarHtml(user, cls) {
  const letter = esc((user.name || user.username || 'P').trim().charAt(0).toUpperCase());
  return `<span class="avatar ${cls || ''}" style="background:${esc(user.avatarColor || '#7b2ff7')}">${letter}</span>`;
}
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}
function applyI18n() {
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('#authLangSelect').value = state.lang;
  const ls = $('#langSelect'); if (ls) ls.value = state.lang;
}
function fillLangSelects() {
  const opts = LANGS.map(l => `<option value="${l.code}">${l.label}</option>`).join('');
  $('#authLangSelect').innerHTML = opts;
  $('#langSelect').innerHTML = opts;
}
function setLang(code) {
  if (!I18N[code]) return;
  state.lang = code; localStorage.setItem('pz_lang', code); applyI18n();
  if (state.me) showView(state.view, true);
}
function setTheme(theme) {
  state.theme = theme; localStorage.setItem('pz_theme', theme);
  document.documentElement.dataset.theme = theme;
  $('#themeToggle').checked = theme === 'dark';
}

async function api(method, url, body) {
  const opt = { method, headers: {} };
  if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
  const r = await fetch(url, opt);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || 'error'); e.code = data.error; e.status = r.status; throw e; }
  return data;
}
function errText(e) {
  const map = {
    invalid_contact: 'err_invalid_contact', username_taken: 'err_username_taken', email_taken: 'err_email_taken',
    phone_taken: 'err_phone_taken', invalid_username: 'err_invalid_username', weak_password: 'err_weak_password',
    invalid_credentials: 'err_invalid_credentials', terms_required: 'err_terms', missing_fields: 'err_missing',
  };
  return t(map[e && e.code] || 'err_generic');
}
async function uploadFile(file) {
  const kind = file.type.startsWith('video') ? 'video' : 'image';
  const r = await fetch('/api/upload?kind=' + kind, { method: 'POST', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'upload_failed');
  return data.url;
}

/* ================= varaqlar (sheet/modal) ================= */
function openSheet(id) { $('#sheetBackdrop').classList.remove('hidden'); $(id).classList.remove('hidden'); }
function closeSheets() {
  $('#sheetBackdrop').classList.add('hidden');
  ['#createSheet', '#commentsSheet', '#postMenuSheet'].forEach(s => $(s).classList.add('hidden'));
  hideEmojiBar();
}
function openModal(id) { $(id).classList.remove('hidden'); }
function closeModal(id) { $(id).classList.add('hidden'); }
function showDoc(kind) {
  $('#docTitle').textContent = t(kind === 'terms' ? 'terms_name' : 'privacy_name');
  $('#docBody').textContent = t(kind === 'terms' ? 'terms_text' : 'privacy_text');
  openModal('#docModal');
}
const EMOJIS = ['❤️', '😂', '😮', '😢', '😡', '👍'];
let emojiTarget = null; // {kind:'post'|'comment'|'input', ...}
function showEmojiBar(target) {
  emojiTarget = target;
  const bar = $('#emojiBar');
  bar.innerHTML = EMOJIS.map(e => `<button data-emoji="${e}">${e}</button>`).join('');
  bar.classList.remove('hidden');
  bar.querySelectorAll('button').forEach(b => b.onclick = () => { onEmojiPick(b.dataset.emoji); });
}
function hideEmojiBar() { $('#emojiBar').classList.add('hidden'); emojiTarget = null; }
async function onEmojiPick(emoji) {
  const target = emojiTarget; hideEmojiBar();
  if (!target) return;
  if (target.kind === 'post') { await reactPost(target.post, emoji); }
  else if (target.kind === 'comment') { await reactComment(target.commentId, emoji); }
  else if (target.kind === 'input') { const el = $(target.selector); el.value += emoji; el.focus(); }
  else if (target.kind === 'story') { toast(emoji); closeStory(); }
}

/* ================= navigatsiya ================= */
function showView(name, keep) {
  state.view = name;
  ['home', 'reels', 'search', 'notifications', 'messages', 'chat', 'profile', 'settings', 'live'].forEach(v => {
    $('#view-' + v).classList.toggle('hidden', v !== name);
  });
  $$('.nav-btn').forEach(b => b.classList.toggle('active',
    b.dataset.nav === name || (name === 'chat' && b.dataset.nav === 'messages') ||
    (name === 'settings' && b.dataset.nav === 'profile')));
  $('.topbar').style.display = (name === 'chat' || name === 'reels') ? 'none' : 'flex';
  $('#mainScroll').scrollTop = 0;
  if (name === 'home' && !keep) loadHome();
  if (name === 'reels') loadReels();
  if (name === 'notifications') loadNotifications();
  if (name === 'messages') loadConversations();
  if (name === 'profile') openProfile(state.me.id);
}

/* ================= autentifikatsiya ================= */
function enterApp() {
  $('#authScreen').classList.add('hidden');
  $('#appScreen').classList.remove('hidden');
  $('#navAvatar').textContent = (state.me.name || 'P').charAt(0).toUpperCase();
  $('#navAvatar').style.background = state.me.avatarColor || '#7b2ff7';
  $('#settingsContact').textContent = state.me.email || state.me.phone || '';
  updateNotifBadge();
  maybeShowInstallBanner();
  showView('home');
}
function leaveApp() {
  state.me = null;
  $('#appScreen').classList.add('hidden');
  $('#authScreen').classList.remove('hidden');
}
async function tryRestoreSession() {
  try {
    const { user } = await api('GET', '/api/auth/me');
    state.me = user; enterApp();
  } catch { /* kirish kerak */ }
}
function initAuth() {
  const tabR = $('#tabRegister'), tabL = $('#tabLogin');
  const switchTab = reg => {
    tabR.classList.toggle('active', reg); tabL.classList.toggle('active', !reg);
    $('#registerForm').classList.toggle('hidden', !reg);
    $('#loginForm').classList.toggle('hidden', reg);
    $('#authError').textContent = '';
  };
  tabR.onclick = () => switchTab(true);
  tabL.onclick = () => switchTab(false);
  $('#regTerms').onchange = e => { $('#regSubmit').disabled = !e.target.checked; };
  $('#termsLink').onclick = e => { e.preventDefault(); showDoc('terms'); };
  $('#privacyLink').onclick = e => { e.preventDefault(); showDoc('privacy'); };
  $('#docClose').onclick = () => closeModal('#docModal');
  $('#registerForm').onsubmit = async e => {
    e.preventDefault();
    const name = $('#regName').value.trim(), contact = $('#regContact').value.trim(),
      username = $('#regUsername').value.trim(), password = $('#regPassword').value;
    if (!name || !contact || !username || !password) { $('#authError').textContent = t('err_missing'); return; }
    if (!$('#regTerms').checked) { $('#authError').textContent = t('err_terms'); return; }
    try {
      const { user } = await api('POST', '/api/auth/register', { name, contact, username, password, termsAccepted: true });
      state.me = user; enterApp();
    } catch (err) { $('#authError').textContent = errText(err); }
  };
  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    try {
      const { user } = await api('POST', '/api/auth/login', { username: $('#loginUsername').value.trim(), password: $('#loginPassword').value });
      state.me = user; enterApp();
    } catch (err) { $('#authError').textContent = errText(err); }
  };
}

/* ================= lenta va postlar ================= */
function mediaHtml(post, forReel) {
  if (post.type === 'video') {
    return `<video src="${esc(post.mediaUrl)}" poster="${esc(post.posterUrl || '')}" ${forReel ? 'loop playsinline' : 'controls playsinline'} preload="metadata"></video>`;
  }
  return `<img src="${esc(post.mediaUrl)}" alt="" loading="lazy">`;
}
function chipsHtml(post) {
  if (!post.reactions || !post.reactions.length) return '';
  return `<div class="reaction-chips">${post.reactions.map(r =>
    `<span class="reaction-chip ${post.myReaction === r.emoji ? 'mine' : ''}">${r.emoji} ${fmt(r.c)}</span>`).join('')}</div>`;
}
function heartSvg(filled) {
  return `<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.6 3.6 6.7C19.5 16.3 12 21 12 21z" fill="${filled ? '#ff2e63' : 'none'}" stroke="${filled ? '#ff2e63' : 'currentColor'}" stroke-width="1.8" transform="scale(0.92) translate(1,0.5)"/></svg>`;
}
function postCardHtml(post) {
  const a = post.author;
  const isMe = state.me && a.id === state.me.id;
  return `<article class="post" data-post-id="${post.id}">
    <div class="post-head">
      ${avatarHtml(a)}
      <div class="p-names">
        <div class="p-user" data-user="${a.id}">${esc(a.username)}</div>
        ${post.music ? `<div class="p-music">♪ ${esc(post.music)}</div>` : ''}
      </div>
      ${!isMe ? `<button class="follow-btn ${post.following ? 'on' : ''}" data-follow="${a.id}">${post.following ? t('following_btn') : t('follow')}</button>` : ''}
      <button class="icon-btn sm" data-menu="${post.id}">•••</button>
    </div>
    <div class="post-media" data-dbl="${post.id}">${mediaHtml(post, false)}</div>
    <div class="post-actions">
      <button class="icon-btn ${post.myLike ? 'liked' : ''}" data-like="${post.id}">${heartSvg(post.myLike)}</button>
      <button class="icon-btn" data-react="${post.id}">😊</button>
      <button class="icon-btn" data-comments="${post.id}"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20l.8-4.1A8 8 0 1 1 21 12z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
      <button class="icon-btn" data-share="${post.id}"><svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></button>
      <span class="spacer"></span>
      <button class="icon-btn ${post.saved ? 'saved-on' : ''}" data-save="${post.id}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z" fill="${post.saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></button>
    </div>
    <div class="like-count">${fmt(post.likeCount)} ${t('likes_word')}</div>
    ${chipsHtml(post)}
    <div class="post-caption"><b>${esc(a.username)}</b>${esc(post.caption)}</div>
    ${post.commentCount ? `<button class="view-comments" data-comments="${post.id}">${fmt(post.commentCount)} ${t('view_comments')}</button>` : ''}
  </article>`;
}
function bindPostEvents(root) {
  root.querySelectorAll('[data-like]').forEach(b => b.onclick = () => toggleLike(+b.dataset.like));
  root.querySelectorAll('[data-save]').forEach(b => b.onclick = () => toggleSave(+b.dataset.save));
  root.querySelectorAll('[data-react]').forEach(b => b.onclick = () => {
    const post = findPost(+b.dataset.react); if (post) showEmojiBar({ kind: 'post', post });
  });
  root.querySelectorAll('[data-comments]').forEach(b => b.onclick = () => openComments(+b.dataset.comments));
  root.querySelectorAll('[data-follow]').forEach(b => b.onclick = () => toggleFollow(+b.dataset.follow));
  root.querySelectorAll('[data-menu]').forEach(b => b.onclick = () => openPostMenu(+b.dataset.menu));
  root.querySelectorAll('[data-share]').forEach(b => b.onclick = () => sharePost(+b.dataset.share));
  root.querySelectorAll('[data-user]').forEach(b => b.onclick = () => openProfile(+b.dataset.user));
  root.querySelectorAll('[data-dbl]').forEach(m => {
    let last = 0;
    m.addEventListener('click', e => {
      const now = Date.now();
      if (now - last < 300) {
        const id = +m.dataset.dbl; const post = findPost(id);
        if (post && !post.myLike) toggleLike(id);
        const heart = document.createElement('div'); heart.className = 'big-heart'; heart.textContent = '❤️';
        m.appendChild(heart); setTimeout(() => heart.remove(), 720);
      }
      last = now;
    });
  });
}
function findPost(id) {
  return state.feed.find(p => p.id === id) || state.reels.find(p => p.id === id) ||
    (state.profilePosts || []).find(p => p.id === id) || null;
}
function replacePost(updated) {
  const swap = arr => { const i = arr.findIndex(p => p.id === updated.id); if (i >= 0) arr[i] = updated; };
  swap(state.feed); swap(state.reels); if (state.profilePosts) swap(state.profilePosts);
  document.querySelectorAll(`[data-post-id="${updated.id}"]`).forEach(el => {
    const tmp = document.createElement('div'); tmp.innerHTML = postCardHtml(updated);
    const node = tmp.firstElementChild; el.replaceWith(node); bindPostEvents(node.parentElement || document);
  });
  renderReels();
}
async function toggleLike(id) {
  try { const { post } = await api('POST', `/api/posts/${id}/like`); replacePost(post); } catch { toast(t('err_generic')); }
}
async function toggleSave(id) {
  try { const { post } = await api('POST', `/api/posts/${id}/save`); replacePost(post); toast(t('toast_saved')); } catch { toast(t('err_generic')); }
}
async function reactPost(post, emoji) {
  try { const { post: updated } = await api('POST', `/api/posts/${post.id}/react`, { emoji }); replacePost(updated); } catch { toast(t('err_generic')); }
}
async function toggleFollow(userId) {
  try {
    const { user } = await api('POST', `/api/users/${userId}/follow`);
    state.feed.forEach(p => { if (p.author.id === userId) p.following = user.isFollowing; });
    state.reels.forEach(p => { if (p.author.id === userId) p.following = user.isFollowing; });
    document.querySelectorAll(`[data-follow="${userId}"]`).forEach(b => {
      b.textContent = user.isFollowing ? t('following_btn') : t('follow');
      b.classList.toggle('on', user.isFollowing);
    });
    document.querySelectorAll(`[data-rfollow="${userId}"]`).forEach(b => {
      b.textContent = user.isFollowing ? t('following_btn') : t('follow');
      b.classList.toggle('on', user.isFollowing);
    });
    if (state.profileUser && state.profileUser.id === userId) { state.profileUser = user; renderProfileHead(); }
  } catch { toast(t('err_generic')); }
}
function sharePost(id) {
  const url = location.origin + '/#post-' + id;
  if (navigator.share) navigator.share({ title: 'PandZon', url }).catch(() => {});
  else if (navigator.clipboard) { navigator.clipboard.writeText(url); toast(t('toast_copied')); }
}
function openPostMenu(id) {
  const post = findPost(id); if (!post) return;
  state.menuPost = post;
  $('#menuSave').querySelector('span').textContent = post.saved ? t('save') + ' ✓' : t('save');
  openSheet('#postMenuSheet');
}

/* ================= hikoyalar ================= */
async function loadStories() {
  try {
    const { groups } = await api('GET', '/api/stories');
    state.storyGroups = groups;
    const row = $('#storiesRow');
    const mine = groups.find(g => g.author.id === state.me.id);
    let html = `<div class="story-item story-add" id="myStoryItem">
        <div class="story-ring"><span class="story-ph" style="background:${esc(state.me.avatarColor || '#7b2ff7')}">${esc(state.me.name.charAt(0).toUpperCase())}</span></div>
        <span>${t('your_story')}</span><span class="plus">+</span></div>`;
    html += groups.filter(g => g.author.id !== state.me.id).map((g, i) =>
      `<div class="story-item" data-story="${i}"><div class="story-ring">${g.items[0].type === 'image' ? `<img src="${esc(g.items[0].mediaUrl)}">` : `<span class="story-ph" style="background:${esc(g.author.avatarColor)}">${esc(g.author.name.charAt(0).toUpperCase())}</span>`}</div><span>${esc(g.author.username)}</span></div>`).join('');
    row.innerHTML = html;
    $('#myStoryItem').onclick = () => { if (mine) openStory(groups.indexOf(mine)); else startCreate('story'); };
    row.querySelectorAll('[data-story]').forEach(el => el.onclick = () => openStory(+el.dataset.story));
  } catch { /* jim */ }
}
function openStory(groupIdx) {
  const g = state.storyGroups[groupIdx]; if (!g) return;
  let idx = 0;
  const viewer = $('#storyViewer');
  const render = () => {
    const item = g.items[idx];
    $('#storyAuthor').innerHTML = `${avatarHtml(g.author)} ${esc(g.author.username)}`;
    $('#storyMedia').innerHTML = item.type === 'video'
      ? `<video src="${esc(item.mediaUrl)}" autoplay playsinline></video>`
      : `<img src="${esc(item.mediaUrl)}">`;
    $('#storyReactions').innerHTML = ['❤️', '😂', '😮', '🔥'].map(e => `<button data-se="${e}">${e}</button>`).join('');
    $('#storyReactions').querySelectorAll('button').forEach(b => b.onclick = ev => { ev.stopPropagation(); toast(b.dataset.se); });
    const fill = $('#storyProgressFill');
    fill.style.transition = 'none'; fill.style.width = '0';
    requestAnimationFrame(() => { fill.style.transition = 'width 5s linear'; fill.style.width = '100%'; });
    clearTimeout(state.storyTimer);
    state.storyTimer = setTimeout(() => { idx++; if (idx < g.items.length) render(); else closeStory(); }, 5000);
  };
  viewer.classList.remove('hidden');
  viewer.onclick = e => { if (e.clientX > window.innerWidth / 2) { idx++; if (idx < g.items.length) render(); else closeStory(); } else if (idx > 0) { idx--; render(); } };
  $('#storyClose').onclick = e => { e.stopPropagation(); closeStory(); };
  render();
}
function closeStory() { clearTimeout(state.storyTimer); $('#storyViewer').classList.add('hidden'); $('#storyMedia').innerHTML = ''; }

async function loadHome() {
  await loadStories();
  try {
    const { posts } = await api('GET', '/api/feed');
    state.feed = posts.filter(p => !state.hiddenPosts.has(p.id));
    const list = $('#feedList');
    list.innerHTML = state.feed.length ? state.feed.map(postCardHtml).join('') : `<div class="empty-note">${t('empty_feed')}</div>`;
    bindPostEvents(list);
  } catch { /* jim */ }
}

/* ================= izohlar ================= */
function commentHtml(c) {
  const chips = c.reactions && c.reactions.length
    ? `<div class="reaction-chips">${c.reactions.map(r => `<span class="reaction-chip ${c.myReaction === r.emoji ? 'mine' : ''}">${r.emoji} ${fmt(r.c)}</span>`).join('')}</div>` : '';
  return `<div class="comment-row" data-comment-id="${c.id}">
    ${avatarHtml(c.author)}
    <div class="c-body">
      <div class="c-text"><b>${esc(c.author.username)}</b>${esc(c.text)}</div>
      ${chips}
      <div class="c-meta">
        <button data-creply="${c.id}">${t('reply')}</button>
        <button data-creact="${c.id}">😊</button>
      </div>
      ${c.replies && c.replies.length ? `<div class="comment-replies">${c.replies.map(commentHtml).join('')}</div>` : ''}
    </div>
  </div>`;
}
async function openComments(postId) {
  const post = findPost(postId); state.currentPost = post || { id: postId };
  state.commentReplyTo = null;
  $('#commentInput').placeholder = t('comment_ph');
  openSheet('#commentsSheet');
  await refreshComments();
}
async function refreshComments() {
  if (!state.currentPost) return;
  try {
    const { comments } = await api('GET', `/api/posts/${state.currentPost.id}/comments`);
    const list = $('#commentsList');
    list.innerHTML = comments.length ? comments.map(commentHtml).join('') : `<div class="empty-note">${t('comments')}</div>`;
    list.querySelectorAll('[data-creply]').forEach(b => b.onclick = () => {
      state.commentReplyTo = +b.dataset.creply;
      $('#commentInput').placeholder = t('reply') + '...';
      $('#commentInput').focus();
    });
    list.querySelectorAll('[data-creact]').forEach(b => b.onclick = () => showEmojiBar({ kind: 'comment', commentId: +b.dataset.creact }));
  } catch { /* jim */ }
}
async function reactComment(commentId, emoji) {
  try { await api('POST', `/api/comments/${commentId}/react`, { emoji }); await refreshComments(); } catch { toast(t('err_generic')); }
}
async function sendComment() {
  const text = $('#commentInput').value.trim();
  if (!text || !state.currentPost) return;
  try {
    await api('POST', `/api/posts/${state.currentPost.id}/comments`, { text, parentId: state.commentReplyTo });
    $('#commentInput').value = ''; state.commentReplyTo = null;
    $('#commentInput').placeholder = t('comment_ph');
    await refreshComments();
    const { posts } = await api('GET', '/api/feed');
    const upd = posts.find(p => p.id === state.currentPost.id);
    if (upd) replacePost(upd);
  } catch { toast(t('err_generic')); }
}

/* ================= reels ================= */
async function loadReels() {
  try {
    const { posts } = await api('GET', '/api/reels');
    state.reels = posts.filter(p => !state.hiddenPosts.has(p.id));
    renderReels();
  } catch { /* jim */ }
}
function renderReels() {
  const view = $('#view-reels');
  if (state.view !== 'reels') return;
  if (!state.reels.length) { view.innerHTML = `<div class="empty-note" style="color:#fff;padding-top:120px">${t('no_posts')}</div>`; return; }
  view.innerHTML = state.reels.map(post => {
    const a = post.author; const isMe = a.id === state.me.id;
    return `<div class="reel" data-reel-id="${post.id}">
      <video src="${esc(post.mediaUrl)}" poster="${esc(post.posterUrl || '')}" loop playsinline preload="metadata"></video>
      <div class="reel-rail">
        <div class="rail-avatar">${avatarHtml(a)}${!isMe && !post.following ? '<span class="rail-plus">+</span>' : ''}</div>
        <button class="rail-btn" data-rlike="${post.id}">${heartSvg(post.myLike)}<span>${fmt(post.likeCount)}</span></button>
        <button class="rail-btn" data-rcomments="${post.id}"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20l.8-4.1A8 8 0 1 1 21 12z" fill="none" stroke="#fff" stroke-width="1.8"/></svg><span>${fmt(post.commentCount)}</span></button>
        <button class="rail-btn" data-rreact="${post.id}"><span style="font-size:26px">😊</span><span>${fmt(post.reactions.reduce((s, r) => s + r.c, 0))}</span></button>
        <button class="rail-btn" data-rshare="${post.id}"><svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><span></span></button>
        <button class="rail-btn" data-rsave="${post.id}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z" fill="${post.saved ? '#fff' : 'none'}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><span></span></button>
        <button class="rail-btn" data-rmenu="${post.id}"><span style="font-size:22px">•••</span></button>
        <div class="music-disc">♪</div>
      </div>
      <div class="reel-shade">
        <div class="reel-author">${esc(a.username)} ${!isMe ? `<button class="reel-follow ${post.following ? 'on' : ''}" data-rfollow="${a.id}">${post.following ? t('following_btn') : t('follow')}</button>` : ''}</div>
        <div class="reel-caption">${esc(post.caption)}</div>
        ${post.music ? `<div class="reel-music">♪ ${esc(post.music)}</div>` : ''}
      </div>
    </div>`;
  }).join('');
  view.querySelectorAll('[data-rlike]').forEach(b => b.onclick = () => toggleLike(+b.dataset.rlike));
  view.querySelectorAll('[data-rsave]').forEach(b => b.onclick = () => toggleSave(+b.dataset.rsave));
  view.querySelectorAll('[data-rcomments]').forEach(b => b.onclick = () => openComments(+b.dataset.rcomments));
  view.querySelectorAll('[data-rshare]').forEach(b => b.onclick = () => sharePost(+b.dataset.rshare));
  view.querySelectorAll('[data-rmenu]').forEach(b => b.onclick = () => openPostMenu(+b.dataset.rmenu));
  view.querySelectorAll('[data-rfollow]').forEach(b => b.onclick = () => toggleFollow(+b.dataset.rfollow));
  view.querySelectorAll('[data-rreact]').forEach(b => b.onclick = () => {
    const post = findPost(+b.dataset.rreact); if (post) showEmojiBar({ kind: 'post', post });
  });
  view.querySelectorAll('.reel video').forEach(v => {
    v.addEventListener('click', () => { if (v.paused) v.play(); else v.pause(); });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const v = en.target.querySelector('video'); if (!v) return;
      if (en.intersectionRatio > 0.6) { v.play().catch(() => {}); } else { v.pause(); }
    });
  }, { root: view, threshold: [0.6] });
  view.querySelectorAll('.reel').forEach(r => io.observe(r));
}

/* ================= qidiruv ================= */
let searchTimer = null;
async function doSearch(q) {
  if (!q.trim()) { $('#searchUsers').innerHTML = ''; $('#searchPosts').innerHTML = ''; $('#searchEmpty').classList.remove('hidden'); return; }
  try {
    const { users, posts } = await api('GET', '/api/search?q=' + encodeURIComponent(q));
    $('#searchEmpty').classList.add('hidden');
    $('#searchUsers').innerHTML = users.map(u => `
      <button class="user-row" data-user="${u.id}">${avatarHtml(u)}
        <span class="u-names"><span class="u-user">${esc(u.username)}</span><br><span class="u-name">${esc(u.name)}</span></span>
      </button>`).join('');
    $('#searchUsers').querySelectorAll('[data-user]').forEach(b => b.onclick = () => openProfile(+b.dataset.user));
    state.searchPosts = posts;
    $('#searchPosts').innerHTML = posts.map(p => `
      <div class="grid-item" data-gpost="${p.id}">${p.type === 'video' && p.posterUrl ? `<img src="${esc(p.posterUrl)}">` : (p.type === 'video' ? `<video src="${esc(p.mediaUrl)}" muted preload="metadata"></video>` : `<img src="${esc(p.mediaUrl)}">`)}${p.type === 'video' ? '<span class="gi-type">▶</span>' : ''}</div>`).join('');
    $('#searchPosts').querySelectorAll('[data-gpost]').forEach(b => b.onclick = () => {
      const p = (state.searchPosts || []).find(x => x.id === +b.dataset.gpost);
      if (p) { state.feed = [p, ...state.feed.filter(x => x.id !== p.id)]; showView('home', true); $('#feedList').innerHTML = state.feed.map(postCardHtml).join(''); bindPostEvents($('#feedList')); }
    });
  } catch { /* jim */ }
}

/* ================= bildirishnomalar ================= */
async function updateNotifBadge() {
  if (!state.me) return;
  try {
    const { unread } = await api('GET', '/api/notifications');
    const b = $('#notifBadge');
    b.textContent = fmt(unread); b.classList.toggle('hidden', !unread);
  } catch { /* jim */ }
}
async function loadNotifications() {
  try {
    const { notifications } = await api('GET', '/api/notifications');
    const key = { like: 'notif_like', reaction: 'notif_reaction', comment: 'notif_comment', reply: 'notif_reply', follow: 'notif_follow' };
    $('#notifList').innerHTML = notifications.length ? notifications.map(n => `
      <div class="notif-row">${avatarHtml(n.actor)}
        <div class="n-text"><b>${esc(n.actor.username)}</b> ${t(key[n.type] || 'notif_like')} <span>· ${esc(String(n.createdAt).slice(5, 16))}</span>${n.text ? `<br><span>“${esc(n.text)}”</span>` : ''}</div>
      </div>`).join('') : `<div class="empty-note">${t('no_notifications')}</div>`;
    await api('POST', '/api/notifications/read');
    updateNotifBadge();
  } catch { /* jim */ }
}

/* ================= chat ================= */
async function loadConversations() {
  try {
    const { conversations } = await api('GET', '/api/conversations');
    $('#convList').innerHTML = conversations.length ? conversations.map(c => `
      <button class="conv-row" data-conv="${c.partner.id}">${avatarHtml(c.partner)}
        <span class="c-text"><span class="c-name">${esc(c.partner.username)}</span><br>
        <span class="c-last">${c.last.mediaType === 'image' ? t('photo') : c.last.mediaType === 'video' ? t('video') : esc(c.last.text)}</span></span>
      </button>`).join('') : `<div class="empty-note">${t('no_conversations')}</div>`;
    $('#convList').querySelectorAll('[data-conv]').forEach(b => b.onclick = () => openChat(+b.dataset.conv));
  } catch { /* jim */ }
}
async function openChat(userId) {
  try {
    const { partner, messages } = await api('GET', '/api/messages/' + userId);
    state.chatPartner = partner; state.replyTo = null;
    $('#replyBar').classList.add('hidden');
    $('#chatPartner').innerHTML = `${avatarHtml(partner)} <span>${esc(partner.username)}</span>`;
    renderMessages(messages);
    showView('chat', true);
  } catch { toast(t('err_generic')); }
}
function renderMessages(messages) {
  const box = $('#chatMessages');
  box.innerHTML = messages.map(m => `
    <div class="msg-row ${m.mine ? 'mine' : 'theirs'}" data-msg="${m.id}">
      <div class="msg-bubble">
        ${m.replyTo ? `<div class="msg-quote">${m.replyTo.mediaType === 'image' ? t('photo') : m.replyTo.mediaType === 'video' ? t('video') : esc(m.replyTo.text)}</div>` : ''}
        ${m.mediaUrl ? (m.mediaType === 'video' ? `<video src="${esc(m.mediaUrl)}" controls playsinline></video>` : `<img src="${esc(m.mediaUrl)}">`) : ''}
        ${m.text ? `<div>${esc(m.text)}</div>` : ''}
      </div>
      <div class="msg-time">${esc(String(m.createdAt).slice(11, 16))}</div>
    </div>`).join('');
  box.scrollTop = box.scrollHeight;
  box.querySelectorAll('[data-msg]').forEach(row => {
    let startX = null;
    row.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    row.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX; startX = null;
      if (Math.abs(dx) > 55) setReplyTo(+row.dataset.msg);
    }, { passive: true });
    row.addEventListener('dblclick', () => setReplyTo(+row.dataset.msg));
  });
}
function setReplyTo(msgId) {
  state.replyTo = msgId;
  const row = document.querySelector(`[data-msg="${msgId}"] .msg-bubble`);
  $('#replyBarText').textContent = row ? row.textContent.trim().slice(0, 60) : '';
  $('#replyBar').classList.remove('hidden');
  $('#chatInput').focus();
}
async function refreshChat() {
  if (!state.chatPartner) return;
  const { messages } = await api('GET', '/api/messages/' + state.chatPartner.id);
  renderMessages(messages);
}
async function sendChatMessage(mediaUrl, mediaType) {
  const text = $('#chatInput').value.trim();
  if (!text && !mediaUrl) return;
  try {
    await api('POST', '/api/messages/' + state.chatPartner.id, { text, mediaUrl: mediaUrl || null, mediaType: mediaType || null, replyToId: state.replyTo });
    $('#chatInput').value = ''; state.replyTo = null; $('#replyBar').classList.add('hidden');
    await refreshChat();
  } catch { toast(t('err_generic')); }
}

/* ================= profil ================= */
async function openProfile(userId) {
  try {
    const { user, posts } = await api('GET', '/api/users/' + userId);
    state.profileUser = user; state.profilePosts = posts;
    renderProfileHead(); renderProfilePosts();
    if (state.view !== 'profile') showView('profile', true);
    else { ['home', 'reels', 'search', 'notifications', 'messages', 'chat', 'settings', 'live'].forEach(v => $('#view-' + v).classList.add('hidden')); $('#view-profile').classList.remove('hidden'); state.view = 'profile'; }
  } catch { toast(t('err_generic')); }
}
function renderProfileHead() {
  const u = state.profileUser; if (!u) return;
  $('#profileHead').innerHTML = `
    <div class="profile-head">
      <div class="profile-top">${avatarHtml(u)}
        <div class="profile-stats">
          <div><b>${fmt(u.postsCount)}</b><span>${t('posts_w')}</span></div>
          <div><b>${fmt(u.followers)}</b><span>${t('followers_w')}</span></div>
          <div><b>${fmt(u.following)}</b><span>${t('following_w')}</span></div>
        </div>
        ${u.isMe ? '<button class="icon-btn" id="btnSettings">⚙️</button>' : ''}
      </div>
      <div class="profile-name">${esc(u.name)}</div>
      <div class="profile-bio">${esc(u.bio || '')}</div>
    </div>`;
  const st = $('#btnSettings'); if (st) st.onclick = () => showView('settings', true);
  const act = $('#profileActions');
  if (u.isMe) {
    act.innerHTML = `<button id="paEdit">${t('edit_profile')}</button><button id="paShare">${t('copy_link')}</button>`;
    $('#paEdit').onclick = openEditProfile;
    $('#paShare').onclick = () => { if (navigator.clipboard) navigator.clipboard.writeText(location.origin + '/#user-' + u.id); toast(t('toast_copied')); };
  } else {
    act.innerHTML = `<button class="${u.isFollowing ? 'btn-follow on' : 'btn-follow'}" id="paFollow">${u.isFollowing ? t('following_btn') : t('follow')}</button><button id="paMsg">${t('message_btn')}</button>`;
    $('#paFollow').onclick = () => toggleFollow(u.id);
    $('#paMsg').onclick = () => openChat(u.id);
  }
  $('#profileTabs').style.display = u.isMe ? 'flex' : 'none';
}
async function renderProfilePosts() {
  const u = state.profileUser; if (!u) return;
  let posts = state.profilePosts || [];
  if (u.isMe && state.profileTab === 'saved') {
    try { const { posts: saved } = await api('GET', '/api/saved'); posts = saved; } catch { posts = []; }
    if (!posts.length) { $('#profilePosts').innerHTML = `<div class="empty-note" style="grid-column:1/-1">${t('saved_empty')}</div>`; return; }
  }
  $('#profilePosts').innerHTML = posts.length ? posts.map(p => `
    <div class="grid-item" data-gpost="${p.id}">${p.type === 'video' && p.posterUrl ? `<img src="${esc(p.posterUrl)}">` : (p.type === 'video' ? `<video src="${esc(p.mediaUrl)}" muted preload="metadata"></video>` : `<img src="${esc(p.mediaUrl)}">`)}${p.type === 'video' ? '<span class="gi-type">▶</span>' : ''}</div>`).join('')
    : `<div class="empty-note" style="grid-column:1/-1">${t('no_posts')}</div>`;
  $('#profilePosts').querySelectorAll('[data-gpost]').forEach(b => b.onclick = () => openComments(+b.dataset.gpost));
}
function openEditProfile() {
  const u = state.me;
  $('#editName').value = u.name || ''; $('#editBio').value = u.bio || '';
  $('#editEmail').value = u.email || ''; $('#editPhone').value = u.phone || '';
  $('#editColor').value = u.avatarColor || '#7b2ff7';
  openModal('#editProfileModal');
}
async function saveEditProfile() {
  try {
    const { user } = await api('PUT', '/api/profile', {
      name: $('#editName').value.trim(), bio: $('#editBio').value.trim(),
      email: $('#editEmail').value.trim(), phone: $('#editPhone').value.trim(),
      avatarColor: $('#editColor').value,
    });
    state.me = user;
    $('#settingsContact').textContent = user.email || user.phone || '';
    $('#navAvatar').textContent = user.name.charAt(0).toUpperCase();
    $('#navAvatar').style.background = user.avatarColor;
    closeModal('#editProfileModal'); toast(t('toast_saved'));
    openProfile(user.id);
  } catch (e) { toast(errText(e)); }
}

/* ================= yaratish (post/story) ================= */
function startCreate(mode) {
  state.createMode = mode; state.createFile = null; state.createUrl = null;
  const f = $('#createFile');
  f.accept = mode === 'story' ? 'image/*,video/*' : mode === 'reel' ? 'video/*' : 'image/*,video/*';
  f.value = ''; f.click();
}
async function onCreateFile(file) {
  if (!file) return;
  state.createFile = file;
  toast('⏳');
  try {
    state.createUrl = await uploadFile(file);
    if (state.createMode === 'story') {
      await api('POST', '/api/stories', { mediaUrl: state.createUrl, type: file.type.startsWith('video') ? 'video' : 'image' });
      toast(t('toast_published')); loadStories();
    } else {
      $('#createCaptionBox').classList.remove('hidden');
    }
  } catch { toast(t('err_generic')); }
}
async function publishCreate() {
  if (!state.createUrl) return;
  const isVideo = state.createFile && state.createFile.type.startsWith('video');
  try {
    await api('POST', '/api/posts', {
      mediaUrl: state.createUrl, type: isVideo ? 'video' : 'image',
      caption: $('#createCaption').value.trim(),
      music: isVideo ? 'original audio · ' + state.me.username : '',
    });
    $('#createCaption').value = ''; $('#createCaptionBox').classList.add('hidden');
    closeSheets(); toast(t('toast_published'));
    showView(isVideo ? 'reels' : 'home');
  } catch { toast(t('err_generic')); }
}

/* ================= o'rnatish (PWA) ================= */
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function maybeShowInstallBanner() {
  const dismissed = localStorage.getItem('pz_install_dismissed');
  $('#installBanner').classList.toggle('hidden', isStandalone() || !!dismissed);
}
function openInstallGuide() {
  if (state.deferredInstall) {
    state.deferredInstall.prompt();
    state.deferredInstall.userChoice.finally(() => { state.deferredInstall = null; });
    return;
  }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  $('#installSteps').textContent = isStandalone() ? t('install_done') : (ios ? t('install_ios') : t('install_android'));
  openModal('#installModal');
}

/* ================= init ================= */
function init() {
  fillLangSelects(); setTheme(state.theme); applyI18n();
  initAuth();
  $('#authLangSelect').onchange = e => setLang(e.target.value);
  $('#langSelect').onchange = e => setLang(e.target.value);
  $('#themeToggle').onchange = e => setTheme(e.target.checked ? 'dark' : 'light');

  $$('.nav-btn').forEach(b => b.onclick = () => showView(b.dataset.nav));
  $('#btnNotifications').onclick = () => showView('notifications');
  $('#btnCreate').onclick = () => { $('#createCaptionBox').classList.add('hidden'); openSheet('#createSheet'); };
  $('#sheetBackdrop').onclick = closeSheets;
  $('#createPost').onclick = () => startCreate('post');
  $('#createReel').onclick = () => startCreate('reel');
  $('#createStory').onclick = () => startCreate('story');
  $('#createLive').onclick = () => { closeSheets(); showView('live', true); };
  $('#btnLiveBack').onclick = () => showView('home');
  $('#createFile').onchange = e => onCreateFile(e.target.files[0]);
  $('#createPublish').onclick = publishCreate;

  $('#btnCommentSend').onclick = sendComment;
  $('#commentInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendComment(); });
  $('#btnCommentEmoji').onclick = () => showEmojiBar({ kind: 'input', selector: '#commentInput' });

  $('#menuSave').onclick = () => { if (state.menuPost) toggleSave(state.menuPost.id); closeSheets(); };
  $('#menuCopy').onclick = () => { if (state.menuPost) sharePost(state.menuPost.id); closeSheets(); };
  $('#menuHide').onclick = () => {
    if (state.menuPost) { state.hiddenPosts.add(state.menuPost.id); document.querySelectorAll(`[data-post-id="${state.menuPost.id}"]`).forEach(el => el.remove()); }
    closeSheets(); toast(t('toast_hidden'));
  };
  $('#menuReport').onclick = () => { closeSheets(); toast(t('toast_reported')); };

  $('#searchInput').addEventListener('input', e => { clearTimeout(searchTimer); searchTimer = setTimeout(() => doSearch(e.target.value), 300); });

  $('#btnChatBack').onclick = () => showView('messages');
  $('#btnChatSend').onclick = () => sendChatMessage();
  $('#chatInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });
  $('#btnChatAttach').onclick = () => $('#chatFile').click();
  $('#chatFile').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    try { const url = await uploadFile(file); await sendChatMessage(url, file.type.startsWith('video') ? 'video' : 'image'); }
    catch { toast(t('err_generic')); }
    e.target.value = '';
  };
  $('#btnChatEmoji').onclick = () => showEmojiBar({ kind: 'input', selector: '#chatInput' });
  $('#replyBarClose').onclick = () => { state.replyTo = null; $('#replyBar').classList.add('hidden'); };

  $('#profileTabs').querySelectorAll('button').forEach(b => b.onclick = () => {
    state.profileTab = b.dataset.ptab;
    $('#profileTabs').querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    renderProfilePosts();
  });
  $('#btnSettingsBack').onclick = () => openProfile(state.me.id);
  $('#btnEditProfile').onclick = openEditProfile;
  $('#editClose').onclick = () => closeModal('#editProfileModal');
  $('#editSave').onclick = saveEditProfile;
  $('#btnAbout').onclick = () => { $('#docTitle').textContent = 'PandZon'; $('#docBody').textContent = t('about_text'); openModal('#docModal'); };
  $('#btnLogout').onclick = async () => { try { await api('POST', '/api/auth/logout'); } catch {} toast(t('toast_logged_out')); leaveApp(); };
  $('#btnInstall').onclick = openInstallGuide;
  $('#btnInstall2').onclick = openInstallGuide;
  $('#installClose').onclick = () => closeModal('#installModal');
  $('#btnInstallClose').onclick = () => { localStorage.setItem('pz_install_dismissed', '1'); $('#installBanner').classList.add('hidden'); };

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); state.deferredInstall = e; });
  document.addEventListener('click', e => {
    if (!e.target.closest('#emojiBar') && !e.target.closest('[data-react]') && !e.target.closest('[data-creact]') && !e.target.closest('#btnChatEmoji') && !e.target.closest('#btnCommentEmoji')) hideEmojiBar();
  });
  setInterval(() => { if (state.me && state.view === 'chat') refreshChat(); if (state.me) updateNotifBadge(); }, 15000);

  tryRestoreSession();
}
document.addEventListener('DOMContentLoaded', init);
