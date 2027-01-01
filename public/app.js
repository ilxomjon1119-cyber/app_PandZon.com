'use strict';
/* ================= i18n =================
   Yangi til qo'shish: LANGS ga yozuv va I18N ga lug'at qo'shish kifoya. */
const LANGS = [
  { code: 'uz', label: '🇺🇿 O\'zbekcha' },
  { code: 'en', label: '🇬🇧 English' },
  { code: 'ru', label: '🇷🇺 Русский' },
  { code: 'tr', label: '🇹🇷 Türkçe' },
  { code: 'kk', label: '🇰🇿 Қазақша' },
  { code: 'ky', label: '🇰🇬 Кыргызча' },
  { code: 'tg', label: '🇹🇯 Тоҷикӣ' },
  { code: 'az', label: '🇦🇿 Azərbaycan' },
  { code: 'tk', label: '🇹🇲 Türkmençe' },
  { code: 'ar', label: '🇸🇦 العربية' },
  { code: 'fa', label: '🇮🇷 فارسی' },
  { code: 'ur', label: '🇵🇰 اردو' },
  { code: 'hi', label: '🇮🇳 हिन्दी' },
  { code: 'de', label: '🇩🇪 Deutsch' },
  { code: 'fr', label: '🇫🇷 Français' },
  { code: 'es', label: '🇪🇸 Español' },
  { code: 'pt', label: '🇵🇹 Português' },
  { code: 'it', label: '🇮🇹 Italiano' },
  { code: 'zh', label: '🇨🇳 中文' },
  { code: 'ja', label: '🇯🇵 日本語' },
  { code: 'ko', label: '🇰🇷 한국어' },
  { code: 'id', label: '🇮🇩 Bahasa Indonesia' },
  { code: 'uk', label: '🇺🇦 Українська' },
  { code: 'bg', label: '🇧🇬 Български' },
  { code: 'af', label: '🇿🇦 Afrikaans' },
  { code: 'sq', label: '🇦🇱 Shqip' },
  { code: 'am', label: '🇪🇹 አማርኛ' },
  { code: 'hy', label: '🇦🇲 Հայերեն' },
  { code: 'be', label: '🇧🇾 Беларуская' },
  { code: 'bn', label: '🇧🇩 বাংলা' },
  { code: 'bs', label: '🇧🇦 Bosanski' },
  { code: 'hr', label: '🇭🇷 Hrvatski' },
  { code: 'cs', label: '🇨🇿 Čeština' },
  { code: 'da', label: '🇩🇰 Dansk' },
  { code: 'nl', label: '🇳🇱 Nederlands' },
  { code: 'et', label: '🇪🇪 Eesti' },
  { code: 'fi', label: '🇫🇮 Suomi' },
  { code: 'ka', label: '🇬🇪 ქართული' },
  { code: 'el', label: '🇬🇷 Ελληνικά' },
  { code: 'ha', label: '🇳🇬 Hausa' },
  { code: 'he', label: '🇮🇱 עברית' },
  { code: 'hu', label: '🇭🇺 Magyar' },
  { code: 'kn', label: '🇮🇳 ಕನ್ನಡ' },
  { code: 'ku', label: '🇮🇶 Kurdî' },
  { code: 'lv', label: '🇱🇻 Latviešu' },
  { code: 'lt', label: '🇱🇹 Lietuvių' },
  { code: 'mk', label: '🇲🇰 Македонски' },
  { code: 'ms', label: '🇲🇾 Bahasa Melayu' },
  { code: 'ml', label: '🇮🇳 മലയാളം' },
  { code: 'mr', label: '🇮🇳 मराठी' },
  { code: 'mn', label: '🇲🇳 Монгол' },
  { code: 'my', label: '🇲🇲 မြန်မာ' },
  { code: 'ne', label: '🇳🇵 नेपाली' },
  { code: 'no', label: '🇳🇴 Norsk' },
  { code: 'ps', label: '🇦🇫 پښتو' },
  { code: 'pl', label: '🇵🇱 Polski' },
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
tr: {
  tagline: 'Kısa videolar, gönderiler ve arkadaşlar — hepsi tek bir yerde. Hesap oluşturun, video yükleyin ve tüm dünyayla paylaşın.', register: 'Kaydol',
  login: 'Giriş yap', your_name: 'Adınız', contact_ph: 'E-posta veya telefon numarası', username: 'Kullanıcı adı', password: 'Şifre',
  terms_name: 'Kullanım Şartları', and: 've', privacy_name: 'Gizlilik Politikası', terms_tail: '\'nı kabul ediyorum', create_account: 'Hesap oluştur',
  auth_note: 'Hesabınız sunucuda saklanır: gönderileriniz, beğenileriniz ve mesajlarınız tüm cihazlarda görünür.', install_title: 'PandZon uygulamasını yükleyin',
  install_sub: 'Ana ekrandan hızlı erişim için', install_btn: 'Yükle', your_story: 'Hikayeniz', notifications: 'Bildirimler', messages: 'Mesajlar',
  messages_hint: 'Yeni sohbet başlatmak için profilinden bir kullanıcı seçin', message_ph: 'Mesaj yazın...', search_ph: 'Ara...',
  search_hint: 'Kullanıcı adı veya #etiket yazın', settings: 'Ayarlar', account: 'Hesap bilgileri', edit_profile: 'Profili düzenle', dark_mode: 'Karanlık mod',
  language: 'Dil', install_app: 'Uygulamayı yükle', about: 'Hakkında', logout: 'Çıkış yap', live_title: 'Canlı yayın yakında',
  live_text: 'Canlı yayın bir sonraki aşamada gelecek. Şimdilik video ve hikaye paylaşın!', back: 'Geri', create: 'Oluştur', upload_post: 'Gönderi yükle',
  upload_reel: 'Video yükle (Reels)', add_story: 'Hikaye ekle', go_live: 'Canlı yayına geç', soon: 'Yakında', caption_ph: 'Açıklama yazın... #etiket',
  publish: 'Paylaş', comments: 'Yorumlar', comment_ph: 'Yorum yazın...', save: 'Kaydet', copy_link: 'Bağlantıyı kopyala', not_interested: 'İlgilenmiyorum',
  report: 'Şikayet et', bio: 'Bio', phone: 'Telefon numarası', avatar_color: 'Avatar rengi', save_btn: 'Kaydet', likes_word: 'beğeni',
  view_comments: 'Yorumları gör', follow: 'Takip et', following_btn: 'Takip ediliyor', message_btn: 'Mesaj', posts_w: 'gönderi', followers_w: 'takipçi',
  following_w: 'takip', reply: 'Yanıtla', photo: '📷 Fotoğraf', video: '🎥 Video', online: 'çevrimiçi', notif_like: 'gönderinizi beğendi',
  notif_reaction: 'gönderinize tepki verdi', notif_comment: 'gönderinize yorum yaptı', notif_reply: 'yorumunuza yanıt verdi',
  notif_follow: 'sizi takip etmeye başladı', err_missing: 'Tüm alanları doldurun', err_terms: 'Devam etmek için şartları kabul edin',
  err_invalid_contact: 'Geçerli bir e-posta veya telefon numarası girin.', err_username_taken: 'Bu kullanıcı adı alınmış',
  err_email_taken: 'Bu e-posta zaten kayıtlı', err_phone_taken: 'Bu telefon numarası zaten kayıtlı',
  err_invalid_username: 'Kullanıcı adı: 3-30 karakter, harf/rakam/nokta', err_weak_password: 'Şifre en az 6 karakter olmalı',
  err_invalid_credentials: 'Kullanıcı adı veya şifre hatalı', err_generic: 'Bir şeyler ters gitti, tekrar deneyin', toast_copied: 'Bağlantı kopyalandı',
  toast_saved: 'Kaydedildi', toast_published: 'Paylaşıldı', toast_reported: 'Şikayet gönderildi, teşekkürler', toast_hidden: 'Gönderi gizlendi',
  toast_logged_out: 'Çıkış yaptınız', install_ios: '1) Aşağıdaki Paylaş (□↑) düğmesine dokunun\n2) «Ana Ekrana Ekle»yi seçin\n3) «Ekle»ye dokunun',
  install_android: '1) Tarayıcı menüsünü (⋮) açın\n2) «Uygulamayı yükle»yi seçin\n3) «Yükle»yi onaylayın', install_done: 'Uygulama zaten yüklü modda çalışıyor',
  about_text: 'PandZon 1.0 — Jony Studio tarafından oluşturulan yeni nesil video sosyal ağı.', empty_feed: 'Henüz gönderi yok. İlk paylaşan siz olun!',
  no_notifications: 'Bildirim yok', no_conversations: 'Sohbet yok', saved_empty: 'Kaydedilen gönderi yok', no_posts: 'Gönderi yok',
  terms_text: 'Kullanım Şartları\n\nPandZon\'u kullanarak diğer kullanıcılara saygı göstermeyi ve yasa dışı veya başkalarının haklarını ihlal eden içerik paylaşmamayı kabul edersiniz.\n\nKuralları ihlal eden içerik ve hesaplar uyarı yapılmadan kaldırılabilir. Uygulama özellikleri adım adım genişletilmektedir.',
  privacy_text: 'Gizlilik Politikası\n\nPandZon, kullanıcılarının kişisel verilerine saygı duyar. Kayıt sırasında girilen bilgiler yalnızca hizmeti sunmak için kullanılır ve üçüncü taraflara satılmaz.\n\nKullanıcılar profillerini, paylaştıkları videoları ve kişisel verilerini istedikleri zaman düzenleyebilir veya silebilir.',
},
kk: {
  tagline: 'Қысқа бейнелер, жазбалар және достар — бәрі бір жерде. Аккаунт ашыңыз, бейне жүктеңіз және бүкіл әлеммен бөлісіңіз.', register: 'Тіркелу',
  login: 'Кіру', your_name: 'Атыңыз', contact_ph: 'Email немесе телефон нөмірі', username: 'Пайдаланушы аты', password: 'Құпия сөз',
  terms_name: 'Пайдалану шарттары', and: 'және', privacy_name: 'Құпиялылық саясаты', terms_tail: 'на келісемін', create_account: 'Аккаунт ашу',
  auth_note: 'Аккаунтыңыз серверде сақталады: жазбаларыңыз, лайктарыңыз және хабарламаларыңыз барлық құрылғыда көрінеді.',
  install_title: 'PandZon қолданбасын орнатыңыз', install_sub: 'Басты экраннан жылдам ашу үшін', install_btn: 'Орнату', your_story: 'Сіздің тарихыңыз',
  notifications: 'Хабарландырулар', messages: 'Хабарламалар', messages_hint: 'Жаңа сөйлесуді бастау үшін профильден пайдаланушыны таңдаңыз',
  message_ph: 'Хабарлама жазыңыз...', search_ph: 'Іздеу...', search_hint: 'Пайдаланушы атын немесе #хэштег жазыңыз', settings: 'Баптаулар',
  account: 'Аккаунт деректері', edit_profile: 'Профильді өңдеу', dark_mode: 'Қараңғы режим', language: 'Тіл', install_app: 'Қолданбаны орнату',
  about: 'Қолданба туралы', logout: 'Шығу', live_title: 'Тікелей эфир жақында',
  live_text: 'Тікелей эфир келесі кезеңде қосылады. Әзірге бейне мен тарихтар жариялаңыз!', back: 'Артқа', create: 'Жасау', upload_post: 'Жазба жүктеу',
  upload_reel: 'Бейне жүктеу (Reels)', add_story: 'Тарих қосу', go_live: 'Тікелей эфир', soon: 'Жақында', caption_ph: 'Сипаттама жазыңыз... #хэштег',
  publish: 'Жариялау', comments: 'Пікірлер', comment_ph: 'Пікір жазыңыз...', save: 'Сақтау', copy_link: 'Сілтемені көшіру', not_interested: 'Қызық емес',
  report: 'Шағымдану', bio: 'Био', phone: 'Телефон нөмірі', avatar_color: 'Аватар түсі', save_btn: 'Сақтау', likes_word: 'лайк', view_comments: 'Пікірлерді көру',
  follow: 'Жазылу', following_btn: 'Жазылғансыз', message_btn: 'Хабарлама', posts_w: 'жазба', followers_w: 'жазылушы', following_w: 'жазылым', reply: 'Жауап беру',
  photo: '📷 Фото', video: '🎥 Бейне', online: 'желіде', notif_like: 'жазбаңызға лайк басты', notif_reaction: 'жазбаңызға реакция қалдырды',
  notif_comment: 'жазбаңызға пікір жазды', notif_reply: 'пікіріңізге жауап берді', notif_follow: 'сізге жазыла бастады', err_missing: 'Барлық өрістерді толтырыңыз',
  err_terms: 'Жалғастыру үшін шарттарға келісіміңізді белгілеңіз', err_invalid_contact: 'Дұрыс email немесе телефон нөмірін енгізіңіз.',
  err_username_taken: 'Бұл пайдаланушы аты бос емес', err_email_taken: 'Бұл email тіркеліп қойған', err_phone_taken: 'Бұл телефон нөмірі тіркеліп қойған',
  err_invalid_username: 'Пайдаланушы аты: 3-30 таңба, әріп/сан/нүкте', err_weak_password: 'Құпия сөз кемінде 6 таңба болсын',
  err_invalid_credentials: 'Пайдаланушы аты немесе құпия сөз қате', err_generic: 'Қате шықты, қайта көріңіз', toast_copied: 'Сілтеме көшірілді',
  toast_saved: 'Сақталды', toast_published: 'Жарияланды', toast_reported: 'Шағым жіберілді, рахмет', toast_hidden: 'Жазба жасырылды', toast_logged_out: 'Шықтыңыз',
  install_ios: '1) Төмендегі Бөлісу (□↑) батырмасын басыңыз\n2) «Басты экранға қосу» таңдаңыз\n3) «Қосу» басыңыз',
  install_android: '1) Браузер мәзірін (⋮) ашыңыз\n2) «Қолданбаны орнату» таңдаңыз\n3) «Орнату» растаңыз', install_done: 'Қолданба орнатылған режимде ашылып тұр',
  about_text: 'PandZon 1.0 — Jony Studio жасаған жаңа буын бейне әлеуметтік желісі.', empty_feed: 'Әзірге жазбалар жоқ. Бірінші болып сіз жариялаңыз!',
  no_notifications: 'Хабарландырулар жоқ', no_conversations: 'Сөйлесулер жоқ', saved_empty: 'Сақталған жазбалар жоқ', no_posts: 'Жазбалар жоқ',
  terms_text: 'Пайдалану шарттары\n\nPandZon-ды пайдалана отырып, сіз басқа пайдаланушыларды құрметтеуге және заңға қайшы немесе басқалардың құқықтарын бұзатын контент жарияламауға келісесіз.\n\nЕрежелерді бұзатын контент пен аккаунттар ескертусіз жойылуы мүмкін. Қолданба мүмкіндіктері кезең-кезеңімен кеңейтіледі.',
  privacy_text: 'Құпиялылық саясаты\n\nPandZon пайдаланушыларының жеке деректерін құрметтейді. Тіркелу кезінде енгізілген ақпарат тек қызмет көрсету үшін пайдаланылады және үшінші тұлғаларға сатылмайды.\n\nПайдаланушы өз профилін, жариялаған бейнелерін және жеке деректерін кез келген уақытта өңдей немесе жоя алады.',
},
ky: {
  tagline: 'Кыска видеолор, посттор жана достор — баары бир жерде. Аккаунт ачыңыз, видео жүктөңүз жана бүткүл дүйнө менен бөлүшүңүз.', register: 'Катталуу',
  login: 'Кирүү', your_name: 'Атыңыз', contact_ph: 'Email же телефон номери', username: 'Колдонуучу аты', password: 'Сырсөз', terms_name: 'Колдонуу шарттары',
  and: 'жана', privacy_name: 'Купуялык саясаты', terms_tail: 'на макулмун', create_account: 'Аккаунт ачуу',
  auth_note: 'Аккаунтуңуз серверде сакталат: постторуңуз, лайктарыңыз жана билдирүүлөрүңүз бардык түзмөктө көрүнөт.',
  install_title: 'PandZon колдонмосун орнотуңуз', install_sub: 'Башкы экрандан тез ачуу үчүн', install_btn: 'Орнотуу', your_story: 'Сиздин тарыхыңыз',
  notifications: 'Билдирмелер', messages: 'Билдирүүлөр', messages_hint: 'Жаңы маек баштоо үчүн профилден колдонуучуну тандаңыз', message_ph: 'Билдирүү жазыңыз...',
  search_ph: 'Издөө...', search_hint: 'Колдонуучу атын же #хэштег жазыңыз', settings: 'Орнотуулар', account: 'Аккаунт маалыматтары',
  edit_profile: 'Профилди түзөтүү', dark_mode: 'Караңгы режим', language: 'Тил', install_app: 'Колдонмону орнотуу', about: 'Колдонмо жөнүндө', logout: 'Чыгуу',
  live_title: 'Түз эфир жакында', live_text: 'Түз эфир кийинки этапта кошулат. Азырынча видео жана тарыхтарды жарыялаңыз!', back: 'Артка', create: 'Түзүү',
  upload_post: 'Пост жүктөө', upload_reel: 'Видео жүктөө (Reels)', add_story: 'Тарых кошуу', go_live: 'Түз эфир', soon: 'Жакында',
  caption_ph: 'Сүрөттөмө жазыңыз... #хэштег', publish: 'Жарыялоо', comments: 'Комментарийлер', comment_ph: 'Комментарий жазыңыз...', save: 'Сактоо',
  copy_link: 'Шилтемени көчүрүү', not_interested: 'Кызык эмес', report: 'Арыздануу', bio: 'Био', phone: 'Телефон номери', avatar_color: 'Аватар түсү',
  save_btn: 'Сактоо', likes_word: 'лайк', view_comments: 'Комментарийлерди көрүү', follow: 'Жазылуу', following_btn: 'Жазылгансыз', message_btn: 'Билдирүү',
  posts_w: 'пост', followers_w: 'жазылуучу', following_w: 'жазылуу', reply: 'Жооп берүү', photo: '📷 Сүрөт', video: '🎥 Видео', online: 'онлайн',
  notif_like: 'постуңузга лайк басты', notif_reaction: 'постуңузга реакция калтырды', notif_comment: 'постуңузга комментарий жазды',
  notif_reply: 'комментарийиңизге жооп берди', notif_follow: 'сизге жазыла баштады', err_missing: 'Бардык талааларды толтуруңуз',
  err_terms: 'Улантуу үчүн шарттарга макулдугуңузду белгилеңиз', err_invalid_contact: 'Туура email же телефон номерин киргизиңиз.',
  err_username_taken: 'Бул колдонуучу аты бош эмес', err_email_taken: 'Бул email катталып койгон', err_phone_taken: 'Бул телефон номери катталып койгон',
  err_invalid_username: 'Колдонуучу аты: 3-30 белги, тамга/сан/чекит', err_weak_password: 'Сырсөз кеминде 6 белги болсун',
  err_invalid_credentials: 'Колдонуучу аты же сырсөз туура эмес', err_generic: 'Ката чыкты, кайра аракет кылыңыз', toast_copied: 'Шилтеме көчүрүлдү',
  toast_saved: 'Сакталды', toast_published: 'Жарыяланды', toast_reported: 'Арыз жөнөтүлдү, рахмат', toast_hidden: 'Пост жашырылды', toast_logged_out: 'Чыктыңыз',
  install_ios: '1) Төмөндөгү Бөлүшүү (□↑) баскычын басыңыз\n2) «Башкы экранга кошуу» тандаңыз\n3) «Кошуу» басыңыз',
  install_android: '1) Браузер менюсун (⋮) ачыңыз\n2) «Колдонмону орнотуу» тандаңыз\n3) «Орнотуу» ырастаңыз',
  install_done: 'Колдонмо орнотулган режимде ачылып турат', about_text: 'PandZon 1.0 — Jony Studio тарабынан түзүлгөн жаңы муундагы видео социалдык тармагы.',
  empty_feed: 'Азырынча посттор жок. Биринчи болуп сиз жарыялаңыз!', no_notifications: 'Билдирмелер жок', no_conversations: 'Маектер жок',
  saved_empty: 'Сакталган посттор жок', no_posts: 'Посттор жок',
  terms_text: 'Колдонуу шарттары\n\nPandZonду колдонуу менен сиз башка колдонуучуларды урматтоого жана мыйзамга каршы же башкалардын укуктарын бузган контент жарыялабоого макул болосуз.\n\nЭрежелерди бузган контент жана аккаунттар эскертүүсүз алынып салынышы мүмкүн. Колдонмонун мүмкүнчүлүктөрү этап-этабы менен кеңейтилет.',
  privacy_text: 'Купуялык саясаты\n\nPandZon колдонуучуларынын жеке маалыматтарын урматтайт. Катталуу учурунда киргизилген маалымат кызматты көрсөтүү үчүн гана колдонулат жана үчүнчү тараптарга сатылбайт.\n\nКолдонуучу өзүнүн профилин, жарыялаган видеолорун жана жеке маалыматтарын каалаган убакта түзөтө же өчүрө алат.',
},
tg: {
  tagline: 'Видеоҳои кӯтоҳ, постҳо ва дӯстон — ҳама дар як ҷо. Ҳисоб кушоед, видео бор кунед ва бо тамоми ҷаҳон мубодила кунед.', register: 'Бақайдгирӣ',
  login: 'Воридшавӣ', your_name: 'Номи шумо', contact_ph: 'Email ё рақами телефон', username: 'Номи корбар', password: 'Рамз', terms_name: 'Шартҳои истифода',
  and: 'ва', privacy_name: 'Сиёсати махфият', terms_tail: ' — розӣ ҳастам', create_account: 'Кушодани ҳисоб',
  auth_note: 'Ҳисоби шумо дар сервер нигоҳ дошта мешавад: постҳо, лайкҳо ва паёмҳои шумо дар ҳама дастгоҳҳо намоёнанд.',
  install_title: 'Барномаи PandZon-ро насб кунед', install_sub: 'Барои дастрасии зуд аз экрани асосӣ', install_btn: 'Насб', your_story: 'Таърихи шумо',
  notifications: 'Огоҳиномаҳо', messages: 'Паёмҳо', messages_hint: 'Барои оғози сӯҳбати нав аз профил корбарро интихоб кунед', message_ph: 'Паём нависед...',
  search_ph: 'Ҷустуҷӯ...', search_hint: 'Номи корбар ё #ҳаштег нависед', settings: 'Танзимот', account: 'Маълумоти ҳисоб', edit_profile: 'Таҳрири профил',
  dark_mode: 'Ҳолати торик', language: 'Забон', install_app: 'Насби барнома', about: 'Дар бораи барнома', logout: 'Баромад', live_title: 'Пахши зинда ба зудӣ',
  live_text: 'Пахши зинда дар марҳилаи оянда илова мешавад. Филҳол видео ва таърихҳо нашр кунед!', back: 'Бозгашт', create: 'Эҷод', upload_post: 'Бор кардани пост',
  upload_reel: 'Бор кардани видео (Reels)', add_story: 'Иловаи таърих', go_live: 'Пахши зинда', soon: 'Ба зудӣ', caption_ph: 'Шарҳ нависед... #ҳаштег',
  publish: 'Нашр', comments: 'Шарҳҳо', comment_ph: 'Шарҳ нависед...', save: 'Захира', copy_link: 'Нусхаи пайванд', not_interested: 'Ҷолиб нест', report: 'Шикоят',
  bio: 'Био', phone: 'Рақами телефон', avatar_color: 'Ранги аватар', save_btn: 'Захира', likes_word: 'лайк', view_comments: 'Дидани шарҳҳо', follow: 'Обуна шудан',
  following_btn: 'Обунаед', message_btn: 'Паём', posts_w: 'пост', followers_w: 'обуначӣ', following_w: 'обуна', reply: 'Ҷавоб', photo: '📷 Акс', video: '🎥 Видео',
  online: 'онлайн', notif_like: 'ба пости шумо лайк гузошт', notif_reaction: 'ба пости шумо аксуламал гузошт', notif_comment: 'ба пости шумо шарҳ навишт',
  notif_reply: 'ба шарҳи шумо ҷавоб дод', notif_follow: 'ба шумо обуна шуданро оғоз кард', err_missing: 'Ҳамаи майдонҳоро пур кунед',
  err_terms: 'Барои давом додан розигии шартҳоро қайд кунед', err_invalid_contact: 'Email ё рақами телефони дурустро ворид кунед.',
  err_username_taken: 'Ин номи корбар банд аст', err_email_taken: 'Ин email аллакай ба қайд гирифта шудааст',
  err_phone_taken: 'Ин рақами телефон аллакай ба қайд гирифта шудааст', err_invalid_username: 'Номи корбар: 3-30 аломат, ҳарф/рақам/нуқта',
  err_weak_password: 'Рамз камаш 6 аломат бошад', err_invalid_credentials: 'Номи корбар ё рамз нодуруст', err_generic: 'Хатогӣ рӯй дод, боз кӯшиш кунед',
  toast_copied: 'Пайванд нусха шуд', toast_saved: 'Захира шуд', toast_published: 'Нашр шуд', toast_reported: 'Шикоят фиристода шуд, ташаккур',
  toast_hidden: 'Пост пинҳон шуд', toast_logged_out: 'Шумо баромадед',
  install_ios: '1) Тугмаи Мубодила (□↑)-ро дар поён зер кунед\n2) «Ба экрани асосӣ илова кунед»-ро интихоб кунед\n3) «Илова»-ро зер кунед',
  install_android: '1) Менюи браузерро (⋮) кушоед\n2) «Насби барнома»-ро интихоб кунед\n3) «Насб»-ро тасдиқ кунед',
  install_done: 'Барнома аллакай дар ҳолати насбшуда кушода шудааст', about_text: 'PandZon 1.0 — шабакаи иҷтимоии видеоии насли нав аз Jony Studio.',
  empty_feed: 'Ҳанӯз постҳо нестанд. Аввалин шуда шумо нашр кунед!', no_notifications: 'Огоҳиномаҳо нестанд', no_conversations: 'Сӯҳбатҳо нестанд',
  saved_empty: 'Постҳои захирашуда нестанд', no_posts: 'Постҳо нестанд',
  terms_text: 'Шартҳои истифода\n\nБо истифодаи PandZon шумо розӣ мешавед, ки корбарони дигарро эҳтиром кунед ва мӯҳтавои ғайриқонунӣ ё вайронкунандаи ҳуқуқҳои дигаронро нашр накунед.\n\nМӯҳтаво ва ҳисобҳое, ки қоидаҳоро вайрон мекунанд, бе огоҳӣ хориҷ карда мешаванд. Имкониятҳои барнома зина ба зина васеъ карда мешаванд.',
  privacy_text: 'Сиёсати махфият\n\nPandZon маълумоти шахсии корбаронашро эҳтиром мекунад. Маълумоте, ки ҳангоми бақайдгирӣ ворид мешавад, танҳо барои пешниҳоди хидмат истифода мешавад ва ба шахсони сеюм фурӯхта намешавад.\n\nКорбар метавонад профил, видеоҳои нашркарда ва маълумоти шахсии худро дар ҳар вақт таҳрир ё нест кунад.',
},
az: {
  tagline: 'Qısa videolar, postlar və dostlar — hamısı bir yerdə. Hesab yaradın, video yükləyin və bütün dünya ilə paylaşın.', register: 'Qeydiyyat',
  login: 'Daxil ol', your_name: 'Adınız', contact_ph: 'Email və ya telefon nömrəsi', username: 'İstifadəçi adı', password: 'Şifrə', terms_name: 'İstifadə şərtləri',
  and: 'və', privacy_name: 'Məxfilik siyasəti', terms_tail: ' ilə razıyam', create_account: 'Hesab yarat',
  auth_note: 'Hesabınız serverdə saxlanılır: postlarınız, bəyənmələriniz və mesajlarınız bütün cihazlarda görünür.', install_title: 'PandZon tətbiqini quraşdırın',
  install_sub: 'Əsas ekrandan tez açmaq üçün', install_btn: 'Quraşdır', your_story: 'Sizin hekayəniz', notifications: 'Bildirişlər', messages: 'Mesajlar',
  messages_hint: 'Yeni söhbətə başlamaq üçün profildən istifadəçi seçin', message_ph: 'Mesaj yazın...', search_ph: 'Axtarış...',
  search_hint: 'İstifadəçi adı və ya #heşteq yazın', settings: 'Parametrlər', account: 'Hesab məlumatları', edit_profile: 'Profili redaktə et',
  dark_mode: 'Qaranlıq rejim', language: 'Dil', install_app: 'Tətbiqi quraşdır', about: 'Tətbiq haqqında', logout: 'Çıxış', live_title: 'Canlı efir tezliklə',
  live_text: 'Canlı efir növbəti mərhələdə əlavə olunacaq. Hələlik video və hekayələr paylaşın!', back: 'Geri', create: 'Yarat', upload_post: 'Post yüklə',
  upload_reel: 'Video yüklə (Reels)', add_story: 'Hekayə əlavə et', go_live: 'Canlı efir', soon: 'Tezliklə', caption_ph: 'Açıqlama yazın... #heşteq',
  publish: 'Paylaş', comments: 'Şərhlər', comment_ph: 'Şərh yazın...', save: 'Saxla', copy_link: 'Keçidi kopyala', not_interested: 'Maraqlı deyil',
  report: 'Şikayət et', bio: 'Bio', phone: 'Telefon nömrəsi', avatar_color: 'Avatar rəngi', save_btn: 'Saxla', likes_word: 'bəyənmə', view_comments: 'Şərhlərə bax',
  follow: 'İzlə', following_btn: 'İzlənilir', message_btn: 'Mesaj', posts_w: 'post', followers_w: 'izləyici', following_w: 'izləmə', reply: 'Cavabla',
  photo: '📷 Şəkil', video: '🎥 Video', online: 'onlayn', notif_like: 'postunuzu bəyəndi', notif_reaction: 'postunuza reaksiya verdi',
  notif_comment: 'postunuza şərh yazdı', notif_reply: 'şərhinizə cavab verdi', notif_follow: 'sizi izləməyə başladı', err_missing: 'Bütün xanaları doldurun',
  err_terms: 'Davam etmək üçün şərtlərlə razılaşın', err_invalid_contact: 'Düzgün email və ya telefon nömrəsi daxil edin.',
  err_username_taken: 'Bu istifadəçi adı tutulub', err_email_taken: 'Bu email artıq qeydiyyatdan keçib',
  err_phone_taken: 'Bu telefon nömrəsi artıq qeydiyyatdan keçib', err_invalid_username: 'İstifadəçi adı: 3-30 simvol, hərf/rəqəm/nöqtə',
  err_weak_password: 'Şifrə ən azı 6 simvol olsun', err_invalid_credentials: 'İstifadəçi adı və ya şifrə yanlışdır',
  err_generic: 'Xəta baş verdi, yenidən cəhd edin', toast_copied: 'Keçid kopyalandı', toast_saved: 'Saxlanıldı', toast_published: 'Paylaşıldı',
  toast_reported: 'Şikayət göndərildi, təşəkkürlər', toast_hidden: 'Post gizlədildi', toast_logged_out: 'Çıxış etdiniz',
  install_ios: '1) Aşağıdakı Paylaş (□↑) düyməsini vurun\n2) «Əsas ekrana əlavə et» seçin\n3) «Əlavə et» vurun',
  install_android: '1) Brauzer menyusunu (⋮) açın\n2) «Tətbiqi quraşdır» seçin\n3) «Quraşdır»ı təsdiqləyin',
  install_done: 'Tətbiq artıq quraşdırılmış rejimdə açılıb', about_text: 'PandZon 1.0 — Jony Studio tərəfindən yaradılmış yeni nəsil video sosial şəbəkəsi.',
  empty_feed: 'Hələ post yoxdur. İlk paylaşan siz olun!', no_notifications: 'Bildiriş yoxdur', no_conversations: 'Söhbət yoxdur',
  saved_empty: 'Saxlanılmış post yoxdur', no_posts: 'Post yoxdur',
  terms_text: 'İstifadə şərtləri\n\nPandZon-dan istifadə etməklə digər istifadəçilərə hörmət etməyə və qanunsuz və ya başqalarının hüquqlarını pozan məzmun paylaşmamağa razılaşırsınız.\n\nQaydaları pozan məzmun və hesablar xəbərdarlıq edilmədən silinə bilər. Tətbiqin imkanları mərhələli şəkildə genişləndirilir.',
  privacy_text: 'Məxfilik siyasəti\n\nPandZon istifadəçilərinin şəxsi məlumatlarına hörmət edir. Qeydiyyat zamanı daxil edilən məlumatlar yalnız xidmətin göstərilməsi üçün istifadə olunur və üçüncü şəxslərə satılmır.\n\nİstifadəçi profilini, paylaşdığı videoları və şəxsi məlumatlarını istənilən vaxt redaktə edə və ya silə bilər.',
},
tk: {
  tagline: 'Gysga wideolar, postlar we dostlar — hemmesi bir ýerde. Hasap açyň, wideo ýükläň we tutuş dünýä bilen paýlaşyň.', register: 'Hasaba alynmak',
  login: 'Girmek', your_name: 'Adyňyz', contact_ph: 'Email ýa-da telefon belgisi', username: 'Ulanyjy ady', password: 'Parol', terms_name: 'Ulanyş şertleri',
  and: 'we', privacy_name: 'Gizlinlik syýasaty', terms_tail: ' bilen razy bolýaryn', create_account: 'Hasap açmak',
  auth_note: 'Hasabyňyz serwerde saklanýar: postlaryňyz, halanlaryňyz we habarlaryňyz ähli enjamlarda görünýär.', install_title: 'PandZon programmasyny guruň',
  install_sub: 'Baş ekrandan çalt açmak üçin', install_btn: 'Guruň', your_story: 'Siziň taryhyňyz', notifications: 'Bildirişler', messages: 'Habarlar',
  messages_hint: 'Täze söhbetdeşlik başlamak üçin profilden ulanyjyny saýlaň', message_ph: 'Habar ýazyň...', search_ph: 'Gözleg...',
  search_hint: 'Ulanyjy adyny ýa-da #heşteg ýazyň', settings: 'Sazlamalar', account: 'Hasap maglumatlary', edit_profile: 'Profili redaktirlemek',
  dark_mode: 'Garaňky tertip', language: 'Dil', install_app: 'Programmany gurmak', about: 'Programma hakda', logout: 'Çykmak', live_title: 'Göni efir ýakyn wagtda',
  live_text: 'Göni efir indiki tapgyrda goşular. Häzirlikçe wideo we taryhlar ýerleşdiriň!', back: 'Yza', create: 'Döretmek', upload_post: 'Post ýüklemek',
  upload_reel: 'Wideo ýüklemek (Reels)', add_story: 'Taryh goşmak', go_live: 'Göni efir', soon: 'Ýakyn wagtda', caption_ph: 'Düşündiriş ýazyň... #heşteg',
  publish: 'Ýerleşdirmek', comments: 'Teswirler', comment_ph: 'Teswir ýazyň...', save: 'Saklamak', copy_link: 'Salgyny göçürmek', not_interested: 'Gyzyklanmaýaryn',
  report: 'Şikaýat etmek', bio: 'Bio', phone: 'Telefon belgisi', avatar_color: 'Awatar reňki', save_btn: 'Saklamak', likes_word: 'halanma',
  view_comments: 'Teswirleri görmek', follow: 'Yzarlamak', following_btn: 'Yzarlanýar', message_btn: 'Habar', posts_w: 'post', followers_w: 'yzarlaýjy',
  following_w: 'yzarlanýan', reply: 'Jogap bermek', photo: '📷 Surat', video: '🎥 Wideo', online: 'onlaýn', notif_like: 'postuňyzy halady',
  notif_reaction: 'postuňyza reaksiýa goýdy', notif_comment: 'postuňyza teswir ýazdy', notif_reply: 'teswiriňize jogap berdi', notif_follow: 'sizi yzarlap başlady',
  err_missing: 'Ähli meýdançalary dolduryň', err_terms: 'Dowam etmek üçin şertlere razylygyňyzy belläň',
  err_invalid_contact: 'Dogry email ýa-da telefon belgisi giriziň.', err_username_taken: 'Bu ulanyjy ady eýelenen', err_email_taken: 'Bu email hasaba alnan',
  err_phone_taken: 'Bu telefon belgisi hasaba alnan', err_invalid_username: 'Ulanyjy ady: 3-30 nyşan, harp/san/nokat',
  err_weak_password: 'Parol azyndan 6 nyşan bolsun', err_invalid_credentials: 'Ulanyjy ady ýa-da parol ýalňyş', err_generic: 'Ýalňyşlyk boldy, gaýtadan synanyşyň',
  toast_copied: 'Salgy göçürildi', toast_saved: 'Saklandy', toast_published: 'Ýerleşdirildi', toast_reported: 'Şikaýat iberildi, sag boluň',
  toast_hidden: 'Post gizlenildi', toast_logged_out: 'Çykdyňyz', install_ios: '1) Aşakdaky Paýlaş (□↑) düwmesine basyň\n2) «Baş ekrana goş» saýlaň\n3) «Goş» basyň',
  install_android: '1) Brauzer menýusyny (⋮) açyň\n2) «Programmany gur» saýlaň\n3) «Gur» düwmesini basyň', install_done: 'Programma eýýäm gurlan tertipde açylan',
  about_text: 'PandZon 1.0 — Jony Studio tarapyndan döredilen täze nesil wideo sosial ulgamy.', empty_feed: 'Heniz postlar ýok. Ilkinji bolup siz ýerleşdiriň!',
  no_notifications: 'Bildirişler ýok', no_conversations: 'Söhbetdeşlikler ýok', saved_empty: 'Saklanan postlar ýok', no_posts: 'Postlar ýok',
  terms_text: 'Ulanyş şertleri\n\nPandZon-y ulanmak bilen siz beýleki ulanyjlara hormat goýmaga we kanuna garşy ýa-da başgalaryň hukuklaryny bozýan mazmun ýerleşdirmäge razy bolýarsyňyz.\n\nDüzgünleri bozýan mazmun we hasaplar duýdurylman aýrylyp bilner. Programmanyň mümkinçilikleri tapgyrma-tapgyr giňeldilýär.',
  privacy_text: 'Gizlinlik syýasaty\n\nPandZon ulanyjlarynyň şahsy maglumatlaryna hormat goýýar. Hasaba alynanda girizilen maglumat diňe hyzmaty bermek üçin ulanylýar we üçünji taraplara satylmaýar.\n\nUlanyjy öz profilini, ýerleşdiren wideolaryny we şahsy maglumatlaryny islendik wagt redaktirläp ýa-da aýryp biler.',
},
ar: {
  tagline: 'مقاطع فيديو قصيرة ومنشورات وأصدقاء — كل ذلك في مكان واحد. أنشئ حسابًا وارفع مقاطع الفيديو وشاركها مع العالم.', register: 'إنشاء حساب',
  login: 'تسجيل الدخول', your_name: 'اسمك', contact_ph: 'البريد الإلكتروني أو رقم الهاتف', username: 'اسم المستخدم', password: 'كلمة المرور',
  terms_name: 'شروط الاستخدام', and: 'و', privacy_name: 'سياسة الخصوصية', terms_tail: ' — أوافق عليهما', create_account: 'إنشاء الحساب',
  auth_note: 'يُحفظ حسابك على الخادم: تظهر منشوراتك وإعجاباتك ورسائلك على جميع الأجهزة.', install_title: 'ثبّت تطبيق PandZon',
  install_sub: 'للوصول السريع من الشاشة الرئيسية', install_btn: 'تثبيت', your_story: 'قصتك', notifications: 'الإشعارات', messages: 'الرسائل',
  messages_hint: 'لبدء محادثة جديدة، اختر مستخدمًا من ملفه الشخصي', message_ph: 'اكتب رسالة...', search_ph: 'بحث...', search_hint: 'اكتب اسم مستخدم أو #وسم',
  settings: 'الإعدادات', account: 'بيانات الحساب', edit_profile: 'تعديل الملف الشخصي', dark_mode: 'الوضع الداكن', language: 'اللغة', install_app: 'تثبيت التطبيق',
  about: 'حول التطبيق', logout: 'تسجيل الخروج', live_title: 'البث المباشر قريبًا',
  live_text: 'سيصل البث المباشر في المرحلة التالية. في الوقت الحالي، انشر مقاطع الفيديو والقصص!', back: 'رجوع', create: 'إنشاء', upload_post: 'رفع منشور',
  upload_reel: 'رفع فيديو (Reels)', add_story: 'إضافة قصة', go_live: 'بدء البث المباشر', soon: 'قريبًا', caption_ph: 'اكتب وصفًا... #وسم', publish: 'نشر',
  comments: 'التعليقات', comment_ph: 'اكتب تعليقًا...', save: 'حفظ', copy_link: 'نسخ الرابط', not_interested: 'غير مهتم', report: 'إبلاغ', bio: 'السيرة',
  phone: 'رقم الهاتف', avatar_color: 'لون الصورة الرمزية', save_btn: 'حفظ', likes_word: 'إعجاب', view_comments: 'عرض التعليقات', follow: 'متابعة',
  following_btn: 'تتابعه', message_btn: 'رسالة', posts_w: 'منشورات', followers_w: 'متابِعون', following_w: 'يتابع', reply: 'رد', photo: '📷 صورة',
  video: '🎥 فيديو', online: 'متصل', notif_like: 'أعجب بمنشورك', notif_reaction: 'تفاعل مع منشورك', notif_comment: 'علّق على منشورك', notif_reply: 'ردّ على تعليقك',
  notif_follow: 'بدأ بمتابعتك', err_missing: 'املأ جميع الحقول', err_terms: 'يرجى قبول الشروط للمتابعة',
  err_invalid_contact: 'أدخل بريدًا إلكترونيًا أو رقم هاتف صحيحًا.', err_username_taken: 'اسم المستخدم هذا مأخوذ',
  err_email_taken: 'هذا البريد الإلكتروني مسجل بالفعل', err_phone_taken: 'رقم الهاتف هذا مسجل بالفعل',
  err_invalid_username: 'اسم المستخدم: 3-30 حرفًا، أحرف/أرقام/نقاط', err_weak_password: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
  err_invalid_credentials: 'اسم المستخدم أو كلمة المرور غير صحيحة', err_generic: 'حدث خطأ ما، حاول مرة أخرى', toast_copied: 'تم نسخ الرابط',
  toast_saved: 'تم الحفظ', toast_published: 'تم النشر', toast_reported: 'تم إرسال البلاغ، شكرًا', toast_hidden: 'تم إخفاء المنشور',
  toast_logged_out: 'تم تسجيل الخروج', install_ios: '1) اضغط زر المشاركة (□↑) في الأسفل\n2) اختر «إضافة إلى الشاشة الرئيسية»\n3) اضغط «إضافة»',
  install_android: '1) افتح قائمة المتصفح (⋮)\n2) اختر «تثبيت التطبيق»\n3) أكّد «تثبيت»', install_done: 'التطبيق يعمل بالفعل في وضع التثبيت',
  about_text: 'PandZon 1.0 — شبكة اجتماعية للفيديو من الجيل الجديد من Jony Studio.', empty_feed: 'لا توجد منشورات بعد. كن أول من ينشر!',
  no_notifications: 'لا توجد إشعارات', no_conversations: 'لا توجد محادثات', saved_empty: 'لا توجد منشورات محفوظة', no_posts: 'لا توجد منشورات',
  terms_text: 'شروط الاستخدام\n\nباستخدامك PandZon فأنت توافق على احترام المستخدمين الآخرين وعدم نشر محتوى غير قانوني أو ينتهك حقوق الآخرين.\n\nقد يُحذف المحتوى والحسابات التي تخالف القواعد دون إشعار. تُوسَّع ميزات التطبيق خطوة بخطوة.',
  privacy_text: 'سياسة الخصوصية\n\nيحترم PandZon البيانات الشخصية لمستخدميه. تُستخدم المعلومات المدخلة عند التسجيل فقط لتقديم الخدمة ولا تُباع لأطراف ثالثة.\n\nيمكن للمستخدمين تعديل أو حذف ملفهم الشخصي ومقاطع الفيديو المنشورة وبياناتهم الشخصية في أي وقت.',
},
fa: {
  tagline: 'ویدیوهای کوتاه، پست‌ها و دوستان — همه در یک جا. حساب بسازید، ویدیو بارگذاری کنید و با تمام دنیا به اشتراک بگذارید.', register: 'ثبت‌نام', login: 'ورود',
  your_name: 'نام شما', contact_ph: 'ایمیل یا شماره تلفن', username: 'نام کاربری', password: 'گذرواژه', terms_name: 'شرایط استفاده', and: 'و',
  privacy_name: 'سیاست حفظ حریم خصوصی', terms_tail: ' را می‌پذیرم', create_account: 'ساخت حساب',
  auth_note: 'حساب شما روی سرور ذخیره می‌شود: پست‌ها، پسندها و پیام‌هایتان در همه دستگاه‌ها دیده می‌شوند.', install_title: 'نصب برنامه PandZon',
  install_sub: 'برای دسترسی سریع از صفحه اصلی', install_btn: 'نصب', your_story: 'داستان شما', notifications: 'اعلان‌ها', messages: 'پیام‌ها',
  messages_hint: 'برای شروع گفتگوی جدید، از نمایه کاربر را انتخاب کنید', message_ph: 'پیام بنویسید...', search_ph: 'جستجو...',
  search_hint: 'نام کاربری یا #هشتگ بنویسید', settings: 'تنظیمات', account: 'اطلاعات حساب', edit_profile: 'ویرایش نمایه', dark_mode: 'حالت تاریک', language: 'زبان',
  install_app: 'نصب برنامه', about: 'درباره برنامه', logout: 'خروج', live_title: 'پخش زنده به‌زودی',
  live_text: 'پخش زنده در مرحله بعدی اضافه می‌شود. فعلاً ویدیو و داستان منتشر کنید!', back: 'بازگشت', create: 'ایجاد', upload_post: 'بارگذاری پست',
  upload_reel: 'بارگذاری ویدیو (Reels)', add_story: 'افزودن داستان', go_live: 'پخش زنده', soon: 'به‌زودی', caption_ph: 'توضیح بنویسید... #هشتگ', publish: 'انتشار',
  comments: 'دیدگاه‌ها', comment_ph: 'دیدگاه بنویسید...', save: 'ذخیره', copy_link: 'کپی پیوند', not_interested: 'علاقه‌ای ندارم', report: 'گزارش', bio: 'بیو',
  phone: 'شماره تلفن', avatar_color: 'رنگ آواتار', save_btn: 'ذخیره', likes_word: 'پسند', view_comments: 'دیدن دیدگاه‌ها', follow: 'دنبال کردن',
  following_btn: 'دنبال می‌کنید', message_btn: 'پیام', posts_w: 'پست', followers_w: 'دنبال‌کننده', following_w: 'دنبال‌شونده', reply: 'پاسخ', photo: '📷 عکس',
  video: '🎥 ویدیو', online: 'آنلاین', notif_like: 'پست شما را پسندید', notif_reaction: 'به پست شما واکنش نشان داد', notif_comment: 'روی پست شما دیدگاه گذاشت',
  notif_reply: 'به دیدگاه شما پاسخ داد', notif_follow: 'دنبال کردن شما را آغاز کرد', err_missing: 'همه کادرها را پر کنید',
  err_terms: 'برای ادامه، پذیرش شرایط را علامت بزنید', err_invalid_contact: 'ایمیل یا شماره تلفن درست وارد کنید.',
  err_username_taken: 'این نام کاربری گرفته شده است', err_email_taken: 'این ایمیل قبلاً ثبت شده است', err_phone_taken: 'این شماره تلفن قبلاً ثبت شده است',
  err_invalid_username: 'نام کاربری: ۳ تا ۳۰ نویسه، حرف/عدد/نقطه', err_weak_password: 'گذرواژه باید دست‌کم ۶ نویسه باشد',
  err_invalid_credentials: 'نام کاربری یا گذرواژه اشتباه است', err_generic: 'خطایی رخ داد، دوباره تلاش کنید', toast_copied: 'پیوند کپی شد', toast_saved: 'ذخیره شد',
  toast_published: 'منتشر شد', toast_reported: 'گزارش ارسال شد، سپاس', toast_hidden: 'پست پنهان شد', toast_logged_out: 'خارج شدید',
  install_ios: '1) دکمه اشتراک‌گذاری (□↑) در پایین را بزنید\n2) «افزودن به صفحه اصلی» را انتخاب کنید\n3) «افزودن» را بزنید',
  install_android: '1) منوی مرورگر (⋮) را باز کنید\n2) «نصب برنامه» را انتخاب کنید\n3) «نصب» را تأیید کنید',
  install_done: 'برنامه همین حالا در حالت نصب‌شده باز است', about_text: 'PandZon 1.0 — شبکه اجتماعی ویدیویی نسل نو از Jony Studio.',
  empty_feed: 'هنوز پستی نیست. نخستین منتشرکننده شما باشید!', no_notifications: 'اعلانی نیست', no_conversations: 'گفتگویی نیست',
  saved_empty: 'پست ذخیره‌شده‌ای نیست', no_posts: 'پستی نیست',
  terms_text: 'شرایط استفاده\n\nبا استفاده از PandZon موافقت می‌کنید که به کاربران دیگر احترام بگذارید و محتوای غیرقانونی یا ناقض حقوق دیگران منتشر نکنید.\n\nمحتوا و حساب‌هایی که قوانین را نقض کنند ممکن است بدون هشدار حذف شوند. امکانات برنامه گام‌به‌گام گسترش می‌یابد.',
  privacy_text: 'سیاست حفظ حریم خصوصی\n\nPandZon به داده‌های شخصی کاربرانش احترام می‌گذارد. اطلاعات واردشده هنگام ثبت‌نام فقط برای ارائه خدمت به کار می‌رود و به اشخاص ثالث فروخته نمی‌شود.\n\nکاربران می‌توانند در هر زمان نمایه، ویدیوهای منتشرشده و داده‌های شخصی خود را ویرایش یا حذف کنند.',
},
ur: {
  tagline: 'مختصر ویڈیوز، پوسٹس اور دوست — سب ایک ہی جگہ۔ اکاؤنٹ بنائیں، ویڈیوز اپ لوڈ کریں اور دنیا بھر کے ساتھ شیئر کریں۔', register: 'سائن اپ', login: 'لاگ ان',
  your_name: 'آپ کا نام', contact_ph: 'ای میل یا فون نمبر', username: 'صارف نام', password: 'پاس ورڈ', terms_name: 'استعمال کی شرائط', and: 'اور',
  privacy_name: 'رازداری کی پالیسی', terms_tail: ' سے اتفاق کرتا ہوں', create_account: 'اکاؤنٹ بنائیں',
  auth_note: 'آپ کا اکاؤنٹ سرور پر محفوظ ہوتا ہے: آپ کی پوسٹس، لائکس اور پیغامات ہر ڈیوائس پر نظر آتے ہیں۔', install_title: 'PandZon ایپ انسٹال کریں',
  install_sub: 'ہوم اسکرین سے تیز رسائی کے لیے', install_btn: 'انسٹال', your_story: 'آپ کی کہانی', notifications: 'اطلاعات', messages: 'پیغامات',
  messages_hint: 'نئی گفتگو شروع کرنے کے لیے پروفائل سے صارف منتخب کریں', message_ph: 'پیغام لکھیں...', search_ph: 'تلاش کریں...',
  search_hint: 'صارف نام یا #ہیش ٹیگ لکھیں', settings: 'ترتیبات', account: 'اکاؤنٹ کی تفصیلات', edit_profile: 'پروفائل میں ترمیم', dark_mode: 'ڈارک موڈ',
  language: 'زبان', install_app: 'ایپ انسٹال کریں', about: 'ایپ کے بارے میں', logout: 'لاگ آؤٹ', live_title: 'لائیو جلد آ رہا ہے',
  live_text: 'لائیو اسٹریمنگ اگلے مرحلے میں آئے گی۔ فی الحال ویڈیوز اور کہانیاں پوسٹ کریں!', back: 'واپس', create: 'بنائیں', upload_post: 'پوسٹ اپ لوڈ کریں',
  upload_reel: 'ویڈیو اپ لوڈ کریں (Reels)', add_story: 'کہانی شامل کریں', go_live: 'لائیو جائیں', soon: 'جلد', caption_ph: 'کیپشن لکھیں... #ہیش ٹیگ',
  publish: 'شائع کریں', comments: 'تبصرے', comment_ph: 'تبصرہ لکھیں...', save: 'محفوظ کریں', copy_link: 'لنک کاپی کریں', not_interested: 'دلچسپی نہیں',
  report: 'رپورٹ کریں', bio: 'بایو', phone: 'فون نمبر', avatar_color: 'اوتار کا رنگ', save_btn: 'محفوظ کریں', likes_word: 'لائکس', view_comments: 'تبصرے دیکھیں',
  follow: 'فالو کریں', following_btn: 'فالو کر رہے ہیں', message_btn: 'پیغام', posts_w: 'پوسٹس', followers_w: 'فالوورز', following_w: 'فالوونگ', reply: 'جواب دیں',
  photo: '📷 تصویر', video: '🎥 ویڈیو', online: 'آن لائن', notif_like: 'نے آپ کی پوسٹ کو لائک کیا', notif_reaction: 'نے آپ کی پوسٹ پر ردعمل دیا',
  notif_comment: 'نے آپ کی پوسٹ پر تبصرہ کیا', notif_reply: 'نے آپ کے تبصرے کا جواب دیا', notif_follow: 'نے آپ کو فالو کرنا شروع کیا',
  err_missing: 'تمام خانے بھریں', err_terms: 'جاری رکھنے کے لیے شرائط قبول کریں', err_invalid_contact: 'درست ای میل یا فون نمبر درج کریں۔',
  err_username_taken: 'یہ صارف نام لیا جا چکا ہے', err_email_taken: 'یہ ای میل پہلے سے رجسٹرڈ ہے', err_phone_taken: 'یہ فون نمبر پہلے سے رجسٹرڈ ہے',
  err_invalid_username: 'صارف نام: 3-30 حروف، حروف/اعداد/نقطے', err_weak_password: 'پاس ورڈ کم از کم 6 حروف کا ہو',
  err_invalid_credentials: 'صارف نام یا پاس ورڈ غلط ہے', err_generic: 'کچھ غلط ہو گیا، دوبارہ کوشش کریں', toast_copied: 'لنک کاپی ہو گیا',
  toast_saved: 'محفوظ ہو گیا', toast_published: 'شائع ہو گیا', toast_reported: 'رپورٹ بھیج دی گئی، شکریہ', toast_hidden: 'پوسٹ چھپا دی گئی',
  toast_logged_out: 'لاگ آؤٹ ہو گیا', install_ios: '1) نیچے شیئر بٹن (□↑) دبائیں\n2) «ہوم اسکرین میں شامل کریں» منتخب کریں\n3) «شامل کریں» دبائیں',
  install_android: '1) براؤزر مینو (⋮) کھولیں\n2) «ایپ انسٹال کریں» منتخب کریں\n3) «انسٹال» کی تصدیق کریں', install_done: 'ایپ پہلے ہی انسٹال شدہ موڈ میں کھلی ہے',
  about_text: 'PandZon 1.0 — Jony Studio کی نئی نسل کی ویڈیو سوشل نیٹ ورک۔', empty_feed: 'ابھی کوئی پوسٹ نہیں۔ سب سے پہلے آپ شائع کریں!',
  no_notifications: 'کوئی اطلاعات نہیں', no_conversations: 'کوئی گفتگو نہیں', saved_empty: 'کوئی محفوظ پوسٹس نہیں', no_posts: 'کوئی پوسٹس نہیں',
  terms_text: 'استعمال کی شرائط\n\nPandZon استعمال کر کے آپ اتفاق کرتے ہیں کہ دوسرے صارفین کا احترام کریں گے اور ایسا مواد شائع نہیں کریں گے جو غیر قانونی ہو یا دوسروں کے حقوق کی خلاف ورزی کرے۔\n\nقواعد توڑنے والا مواد اور اکاؤنٹس بغیر اطلاع ہٹائے جا سکتے ہیں۔ ایپ کی خصوصیات مرحلہ وار بڑھائی جاتی ہیں۔',
  privacy_text: 'رازداری کی پالیسی\n\nPandZon اپنے صارفین کے ذاتی ڈیٹا کا احترام کرتا ہے۔ رجسٹریشن کے وقت درج معلومات صرف خدمت فراہم کرنے کے لیے استعمال ہوتی ہے اور تیسرے فریق کو فروخت نہیں کی جاتی۔\n\nصارفین کسی بھی وقت اپنا پروفائل، شائع کردہ ویڈیوز اور ذاتی ڈیٹا میں ترمیم یا انہیں حذف کر سکتے ہیں۔',
},
hi: {
  tagline: 'छोटे वीडियो, पोस्ट और दोस्त — सब एक ही जगह। खाता बनाएं, वीडियो अपलोड करें और पूरी दुनिया के साथ साझा करें।', register: 'साइन अप', login: 'लॉग इन',
  your_name: 'आपका नाम', contact_ph: 'ईमेल या फ़ोन नंबर', username: 'उपयोगकर्ता नाम', password: 'पासवर्ड', terms_name: 'उपयोग की शर्तें', and: 'और',
  privacy_name: 'गोपनीयता नीति', terms_tail: ' से मैं सहमत हूँ', create_account: 'खाता बनाएं',
  auth_note: 'आपका खाता सर्वर पर सहेजा जाता है: आपकी पोस्ट, लाइक और संदेश हर डिवाइस पर दिखाई देते हैं।', install_title: 'PandZon ऐप इंस्टॉल करें',
  install_sub: 'होम स्क्रीन से त्वरित पहुँच के लिए', install_btn: 'इंस्टॉल', your_story: 'आपकी कहानी', notifications: 'सूचनाएं', messages: 'संदेश',
  messages_hint: 'नई बातचीत शुरू करने के लिए प्रोफ़ाइल से कोई उपयोगकर्ता चुनें', message_ph: 'संदेश लिखें...', search_ph: 'खोजें...',
  search_hint: 'उपयोगकर्ता नाम या #हैशटैग लिखें', settings: 'सेटिंग्स', account: 'खाता विवरण', edit_profile: 'प्रोफ़ाइल संपादित करें', dark_mode: 'डार्क मोड',
  language: 'भाषा', install_app: 'ऐप इंस्टॉल करें', about: 'ऐप के बारे में', logout: 'लॉग आउट', live_title: 'लाइव जल्द आ रहा है',
  live_text: 'लाइव स्ट्रीमिंग अगले चरण में आएगी। अभी वीडियो और कहानियाँ पोस्ट करें!', back: 'वापस', create: 'बनाएं', upload_post: 'पोस्ट अपलोड करें',
  upload_reel: 'वीडियो अपलोड करें (Reels)', add_story: 'कहानी जोड़ें', go_live: 'लाइव जाएं', soon: 'जल्द', caption_ph: 'कैप्शन लिखें... #हैशटैग',
  publish: 'प्रकाशित करें', comments: 'टिप्पणियाँ', comment_ph: 'टिप्पणी लिखें...', save: 'सहेजें', copy_link: 'लिंक कॉपी करें', not_interested: 'रुचि नहीं है',
  report: 'रिपोर्ट करें', bio: 'बायो', phone: 'फ़ोन नंबर', avatar_color: 'अवतार का रंग', save_btn: 'सहेजें', likes_word: 'लाइक', view_comments: 'टिप्पणियाँ देखें',
  follow: 'फ़ॉलो करें', following_btn: 'फ़ॉलो किया गया', message_btn: 'संदेश', posts_w: 'पोस्ट', followers_w: 'फ़ॉलोअर्स', following_w: 'फ़ॉलोइंग',
  reply: 'जवाब दें', photo: '📷 फ़ोटो', video: '🎥 वीडियो', online: 'ऑनलाइन', notif_like: 'ने आपकी पोस्ट को लाइक किया',
  notif_reaction: 'ने आपकी पोस्ट पर प्रतिक्रिया दी', notif_comment: 'ने आपकी पोस्ट पर टिप्पणी की', notif_reply: 'ने आपकी टिप्पणी का जवाब दिया',
  notif_follow: 'ने आपको फ़ॉलो करना शुरू किया', err_missing: 'सभी फ़ील्ड भरें', err_terms: 'जारी रखने के लिए शर्तें स्वीकार करें',
  err_invalid_contact: 'सही ईमेल या फ़ोन नंबर दर्ज करें।', err_username_taken: 'यह उपयोगकर्ता नाम लिया जा चुका है', err_email_taken: 'यह ईमेल पहले से पंजीकृत है',
  err_phone_taken: 'यह फ़ोन नंबर पहले से पंजीकृत है', err_invalid_username: 'उपयोगकर्ता नाम: 3-30 अक्षर, अक्षर/अंक/बिंदु',
  err_weak_password: 'पासवर्ड कम से कम 6 अक्षरों का हो', err_invalid_credentials: 'उपयोगकर्ता नाम या पासवर्ड गलत है',
  err_generic: 'कुछ गलत हो गया, फिर से प्रयास करें', toast_copied: 'लिंक कॉपी हुआ', toast_saved: 'सहेजा गया', toast_published: 'प्रकाशित हुआ',
  toast_reported: 'रिपोर्ट भेजी गई, धन्यवाद', toast_hidden: 'पोस्ट छिपाई गई', toast_logged_out: 'लॉग आउट हो गया',
  install_ios: '1) नीचे शेयर बटन (□↑) दबाएं\n2) «होम स्क्रीन में जोड़ें» चुनें\n3) «जोड़ें» दबाएं',
  install_android: '1) ब्राउज़र मेनू (⋮) खोलें\n2) «ऐप इंस्टॉल करें» चुनें\n3) «इंस्टॉल» की पुष्टि करें', install_done: 'ऐप पहले से इंस्टॉल मोड में चल रहा है',
  about_text: 'PandZon 1.0 — Jony Studio द्वारा नई पीढ़ी का वीडियो सोशल नेटवर्क।', empty_feed: 'अभी कोई पोस्ट नहीं है। सबसे पहले आप प्रकाशित करें!',
  no_notifications: 'कोई सूचना नहीं', no_conversations: 'कोई बातचीत नहीं', saved_empty: 'कोई सहेजी पोस्ट नहीं', no_posts: 'कोई पोस्ट नहीं',
  terms_text: 'उपयोग की शर्तें\n\nPandZon का उपयोग करके आप अन्य उपयोगकर्ताओं का सम्मान करने और अवैध या दूसरों के अधिकारों का उल्लंघन करने वाली सामग्री पोस्ट न करने पर सहमत होते हैं।\n\nनियम तोड़ने वाली सामग्री और खाते बिना चेतावनी हटाए जा सकते हैं। ऐप की सुविधाएँ चरणबद्ध रूप से बढ़ाई जाती हैं।',
  privacy_text: 'गोपनीयता नीति\n\nPandZon अपने उपयोगकर्ताओं के व्यक्तिगत डेटा का सम्मान करता है। पंजीकरण के समय दर्ज जानकारी केवल सेवा प्रदान करने के लिए उपयोग की जाती है और तीसरे पक्षों को नहीं बेची जाती।\n\nउपयोगकर्ता किसी भी समय अपनी प्रोफ़ाइल, पोस्ट किए गए वीडियो और व्यक्तिगत डेटा को संपादित या हटा सकते हैं।',
},
de: {
  tagline: 'Kurze Videos, Beiträge und Freunde — alles an einem Ort. Erstelle ein Konto, lade Videos hoch und teile sie mit der ganzen Welt.',
  register: 'Registrieren', login: 'Anmelden', your_name: 'Dein Name', contact_ph: 'E-Mail oder Telefonnummer', username: 'Benutzername', password: 'Passwort',
  terms_name: 'Nutzungsbedingungen', and: 'und', privacy_name: 'Datenschutzerklärung', terms_tail: ' stimme ich zu', create_account: 'Konto erstellen',
  auth_note: 'Dein Konto wird auf dem Server gespeichert: Deine Beiträge, Likes und Nachrichten erscheinen auf jedem Gerät.',
  install_title: 'PandZon-App installieren', install_sub: 'Für schnellen Zugriff vom Startbildschirm', install_btn: 'Installieren', your_story: 'Deine Story',
  notifications: 'Benachrichtigungen', messages: 'Nachrichten', messages_hint: 'Um einen neuen Chat zu starten, wähle eine Person in ihrem Profil',
  message_ph: 'Nachricht schreiben...', search_ph: 'Suchen...', search_hint: 'Benutzername oder #Hashtag eingeben', settings: 'Einstellungen',
  account: 'Kontodaten', edit_profile: 'Profil bearbeiten', dark_mode: 'Dunkler Modus', language: 'Sprache', install_app: 'App installieren', about: 'Über die App',
  logout: 'Abmelden', live_title: 'Live kommt bald', live_text: 'Live-Streaming kommt im nächsten Schritt. Poste vorerst Videos und Stories!', back: 'Zurück',
  create: 'Erstellen', upload_post: 'Beitrag hochladen', upload_reel: 'Video hochladen (Reels)', add_story: 'Story hinzufügen', go_live: 'Live gehen', soon: 'Bald',
  caption_ph: 'Beschreibung schreiben... #Hashtag', publish: 'Veröffentlichen', comments: 'Kommentare', comment_ph: 'Kommentar schreiben...', save: 'Speichern',
  copy_link: 'Link kopieren', not_interested: 'Nicht interessiert', report: 'Melden', bio: 'Bio', phone: 'Telefonnummer', avatar_color: 'Avatar-Farbe',
  save_btn: 'Speichern', likes_word: 'Likes', view_comments: 'Kommentare ansehen', follow: 'Folgen', following_btn: 'Gefolgt', message_btn: 'Nachricht',
  posts_w: 'Beiträge', followers_w: 'Follower', following_w: 'Gefolgt', reply: 'Antworten', photo: '📷 Foto', video: '🎥 Video', online: 'online',
  notif_like: 'hat deinen Beitrag geliked', notif_reaction: 'hat auf deinen Beitrag reagiert', notif_comment: 'hat deinen Beitrag kommentiert',
  notif_reply: 'hat auf deinen Kommentar geantwortet', notif_follow: 'folgt dir jetzt', err_missing: 'Fülle alle Felder aus',
  err_terms: 'Bitte akzeptiere die Bedingungen, um fortzufahren', err_invalid_contact: 'Gib eine gültige E-Mail oder Telefonnummer ein.',
  err_username_taken: 'Dieser Benutzername ist vergeben', err_email_taken: 'Diese E-Mail ist bereits registriert',
  err_phone_taken: 'Diese Telefonnummer ist bereits registriert', err_invalid_username: 'Benutzername: 3-30 Zeichen, Buchstaben/Ziffern/Punkte',
  err_weak_password: 'Das Passwort muss mindestens 6 Zeichen lang sein', err_invalid_credentials: 'Benutzername oder Passwort falsch',
  err_generic: 'Etwas ist schiefgelaufen, versuche es erneut', toast_copied: 'Link kopiert', toast_saved: 'Gespeichert', toast_published: 'Veröffentlicht',
  toast_reported: 'Meldung gesendet, danke', toast_hidden: 'Beitrag ausgeblendet', toast_logged_out: 'Abgemeldet',
  install_ios: '1) Tippe unten auf Teilen (□↑)\n2) Wähle «Zum Home-Bildschirm»\n3) Tippe auf «Hinzufügen»',
  install_android: '1) Öffne das Browsermenü (⋮)\n2) Wähle «App installieren»\n3) Bestätige «Installieren»',
  install_done: 'Die App läuft bereits im installierten Modus', about_text: 'PandZon 1.0 — ein Video-Netzwerk der neuen Generation von Jony Studio.',
  empty_feed: 'Noch keine Beiträge. Veröffentliche den ersten!', no_notifications: 'Keine Benachrichtigungen', no_conversations: 'Keine Chats',
  saved_empty: 'Keine gespeicherten Beiträge', no_posts: 'Keine Beiträge',
  terms_text: 'Nutzungsbedingungen\n\nMit der Nutzung von PandZon stimmst du zu, andere Nutzer zu respektieren und keine Inhalte zu posten, die illegal sind oder die Rechte anderer verletzen.\n\nInhalte und Konten, die gegen die Regeln verstoßen, können ohne Vorwarnung entfernt werden. Die App-Funktionen werden Schritt für Schritt erweitert.',
  privacy_text: 'Datenschutzerklärung\n\nPandZon respektiert die persönlichen Daten seiner Nutzer. Die bei der Registrierung eingegebenen Informationen werden nur zur Bereitstellung des Dienstes verwendet und nicht an Dritte verkauft.\n\nNutzer können ihr Profil, ihre geposteten Videos und ihre persönlichen Daten jederzeit bearbeiten oder löschen.',
},
fr: {
  tagline: 'Vidéos courtes, publications et amis — tout au même endroit. Créez un compte, publiez des vidéos et partagez-les avec le monde entier.',
  register: 'S\'inscrire', login: 'Se connecter', your_name: 'Votre nom', contact_ph: 'E-mail ou numéro de téléphone', username: 'Nom d\'utilisateur',
  password: 'Mot de passe', terms_name: 'Conditions d\'utilisation', and: 'et', privacy_name: 'Politique de confidentialité', terms_tail: ', j\'accepte',
  create_account: 'Créer un compte',
  auth_note: 'Votre compte est enregistré sur le serveur : vos publications, mentions J’aime et messages apparaissent sur tous vos appareils.',
  install_title: 'Installer l\'application PandZon', install_sub: 'Pour un accès rapide depuis l\'écran d\'accueil', install_btn: 'Installer',
  your_story: 'Votre story', notifications: 'Notifications', messages: 'Messages',
  messages_hint: 'Pour démarrer une conversation, choisissez un utilisateur depuis son profil', message_ph: 'Écrivez un message...', search_ph: 'Rechercher...',
  search_hint: 'Saisissez un nom d\'utilisateur ou un #hashtag', settings: 'Paramètres', account: 'Informations du compte', edit_profile: 'Modifier le profil',
  dark_mode: 'Mode sombre', language: 'Langue', install_app: 'Installer l\'application', about: 'À propos', logout: 'Se déconnecter',
  live_title: 'Le direct arrive bientôt', live_text: 'La diffusion en direct arrivera à la prochaine étape. Pour le moment, publiez des vidéos et des stories !',
  back: 'Retour', create: 'Créer', upload_post: 'Publier un post', upload_reel: 'Publier une vidéo (Reels)', add_story: 'Ajouter une story',
  go_live: 'Passer en direct', soon: 'Bientôt', caption_ph: 'Écrivez une légende... #hashtag', publish: 'Publier', comments: 'Commentaires',
  comment_ph: 'Écrivez un commentaire...', save: 'Enregistrer', copy_link: 'Copier le lien', not_interested: 'Pas intéressé', report: 'Signaler', bio: 'Bio',
  phone: 'Numéro de téléphone', avatar_color: 'Couleur de l\'avatar', save_btn: 'Enregistrer', likes_word: 'mentions J\'aime',
  view_comments: 'Voir les commentaires', follow: 'Suivre', following_btn: 'Suivi', message_btn: 'Message', posts_w: 'publications', followers_w: 'abonnés',
  following_w: 'abonnements', reply: 'Répondre', photo: '📷 Photo', video: '🎥 Vidéo', online: 'en ligne', notif_like: 'a aimé votre publication',
  notif_reaction: 'a réagi à votre publication', notif_comment: 'a commenté votre publication', notif_reply: 'a répondu à votre commentaire',
  notif_follow: 'a commencé à vous suivre', err_missing: 'Remplissez tous les champs', err_terms: 'Veuillez accepter les conditions pour continuer',
  err_invalid_contact: 'Saisissez un e-mail ou un numéro de téléphone valide.', err_username_taken: 'Ce nom d\'utilisateur est déjà pris',
  err_email_taken: 'Cet e-mail est déjà enregistré', err_phone_taken: 'Ce numéro de téléphone est déjà enregistré',
  err_invalid_username: 'Nom d\'utilisateur : 3 à 30 caractères, lettres/chiffres/points', err_weak_password: 'Le mot de passe doit contenir au moins 6 caractères',
  err_invalid_credentials: 'Nom d\'utilisateur ou mot de passe incorrect', err_generic: 'Une erreur s\'est produite, réessayez', toast_copied: 'Lien copié',
  toast_saved: 'Enregistré', toast_published: 'Publié', toast_reported: 'Signalement envoyé, merci', toast_hidden: 'Publication masquée',
  toast_logged_out: 'Déconnecté', install_ios: '1) Touchez le bouton Partager (□↑) en bas\n2) Choisissez « Sur l\'écran d\'accueil »\n3) Touchez « Ajouter »',
  install_android: '1) Ouvrez le menu du navigateur (⋮)\n2) Choisissez « Installer l\'application »\n3) Confirmez « Installer »',
  install_done: 'L\'application fonctionne déjà en mode installé', about_text: 'PandZon 1.0 — un réseau social vidéo nouvelle génération par Jony Studio.',
  empty_feed: 'Aucune publication pour le moment. Soyez le premier à publier !', no_notifications: 'Aucune notification', no_conversations: 'Aucune conversation',
  saved_empty: 'Aucune publication enregistrée', no_posts: 'Aucune publication',
  terms_text: 'Conditions d\'utilisation\n\nEn utilisant PandZon, vous acceptez de respecter les autres utilisateurs et de ne pas publier de contenu illégal ou portant atteinte aux droits d\'autrui.\n\nLes contenus et comptes qui enfreignent les règles peuvent être supprimés sans préavis. Les fonctionnalités de l\'application sont étendues progressivement.',
  privacy_text: 'Politique de confidentialité\n\nPandZon respecte les données personnelles de ses utilisateurs. Les informations saisies lors de l\'inscription ne sont utilisées que pour fournir le service et ne sont pas vendues à des tiers.\n\nLes utilisateurs peuvent modifier ou supprimer leur profil, leurs vidéos publiées et leurs données personnelles à tout moment.',
},
es: {
  tagline: 'Videos cortos, publicaciones y amigos, todo en un solo lugar. Crea una cuenta, sube videos y compártelos con todo el mundo.', register: 'Registrarse',
  login: 'Iniciar sesión', your_name: 'Tu nombre', contact_ph: 'Correo electrónico o número de teléfono', username: 'Nombre de usuario', password: 'Contraseña',
  terms_name: 'Términos de uso', and: 'y', privacy_name: 'Política de privacidad', terms_tail: ', acepto', create_account: 'Crear cuenta',
  auth_note: 'Tu cuenta se guarda en el servidor: tus publicaciones, «me gusta» y mensajes aparecen en todos tus dispositivos.',
  install_title: 'Instala la aplicación PandZon', install_sub: 'Para acceder rápidamente desde la pantalla de inicio', install_btn: 'Instalar',
  your_story: 'Tu historia', notifications: 'Notificaciones', messages: 'Mensajes',
  messages_hint: 'Para iniciar una conversación, elige un usuario desde su perfil', message_ph: 'Escribe un mensaje...', search_ph: 'Buscar...',
  search_hint: 'Escribe un nombre de usuario o un #hashtag', settings: 'Ajustes', account: 'Datos de la cuenta', edit_profile: 'Editar perfil',
  dark_mode: 'Modo oscuro', language: 'Idioma', install_app: 'Instalar la aplicación', about: 'Acerca de', logout: 'Cerrar sesión',
  live_title: 'El directo llega pronto', live_text: 'La transmisión en directo llegará en la siguiente etapa. ¡Por ahora publica videos e historias!',
  back: 'Atrás', create: 'Crear', upload_post: 'Subir publicación', upload_reel: 'Subir video (Reels)', add_story: 'Añadir historia',
  go_live: 'Transmitir en directo', soon: 'Pronto', caption_ph: 'Escribe un texto... #hashtag', publish: 'Publicar', comments: 'Comentarios',
  comment_ph: 'Escribe un comentario...', save: 'Guardar', copy_link: 'Copiar enlace', not_interested: 'No me interesa', report: 'Denunciar', bio: 'Biografía',
  phone: 'Número de teléfono', avatar_color: 'Color del avatar', save_btn: 'Guardar', likes_word: 'me gusta', view_comments: 'Ver comentarios', follow: 'Seguir',
  following_btn: 'Siguiendo', message_btn: 'Mensaje', posts_w: 'publicaciones', followers_w: 'seguidores', following_w: 'seguidos', reply: 'Responder',
  photo: '📷 Foto', video: '🎥 Video', online: 'en línea', notif_like: 'le gustó tu publicación', notif_reaction: 'reaccionó a tu publicación',
  notif_comment: 'comentó tu publicación', notif_reply: 'respondió a tu comentario', notif_follow: 'empezó a seguirte', err_missing: 'Completa todos los campos',
  err_terms: 'Acepta los términos para continuar', err_invalid_contact: 'Introduce un correo electrónico o número de teléfono válido.',
  err_username_taken: 'Este nombre de usuario ya está en uso', err_email_taken: 'Este correo ya está registrado',
  err_phone_taken: 'Este número de teléfono ya está registrado', err_invalid_username: 'Nombre de usuario: 3-30 caracteres, letras/números/puntos',
  err_weak_password: 'La contraseña debe tener al menos 6 caracteres', err_invalid_credentials: 'Nombre de usuario o contraseña incorrectos',
  err_generic: 'Algo salió mal, inténtalo de nuevo', toast_copied: 'Enlace copiado', toast_saved: 'Guardado', toast_published: 'Publicado',
  toast_reported: 'Denuncia enviada, gracias', toast_hidden: 'Publicación oculta', toast_logged_out: 'Sesión cerrada',
  install_ios: '1) Toca el botón Compartir (□↑) de abajo\n2) Elige «Añadir a pantalla de inicio»\n3) Toca «Añadir»',
  install_android: '1) Abre el menú del navegador (⋮)\n2) Elige «Instalar aplicación»\n3) Confirma «Instalar»',
  install_done: 'La aplicación ya se está ejecutando en modo instalado', about_text: 'PandZon 1.0 — una red social de video de nueva generación de Jony Studio.',
  empty_feed: 'Aún no hay publicaciones. ¡Sé el primero en publicar!', no_notifications: 'Sin notificaciones', no_conversations: 'Sin conversaciones',
  saved_empty: 'Sin publicaciones guardadas', no_posts: 'Sin publicaciones',
  terms_text: 'Términos de uso\n\nAl usar PandZon aceptas respetar a los demás usuarios y no publicar contenido ilegal o que vulnere los derechos de otros.\n\nEl contenido y las cuentas que infrinjan las normas podrán eliminarse sin previo aviso. Las funciones de la aplicación se amplían paso a paso.',
  privacy_text: 'Política de privacidad\n\nPandZon respeta los datos personales de sus usuarios. La información introducida al registrarse se usa solo para prestar el servicio y no se vende a terceros.\n\nLos usuarios pueden editar o eliminar su perfil, los videos publicados y sus datos personales en cualquier momento.',
},
pt: {
  tagline: 'Vídeos curtos, publicações e amigos — tudo num só lugar. Crie uma conta, carregue vídeos e partilhe com o mundo inteiro.', register: 'Registar',
  login: 'Entrar', your_name: 'O seu nome', contact_ph: 'E-mail ou número de telefone', username: 'Nome de utilizador', password: 'Palavra-passe',
  terms_name: 'Termos de Utilização', and: 'e', privacy_name: 'Política de Privacidade', terms_tail: ', concordo', create_account: 'Criar conta',
  auth_note: 'A sua conta é guardada no servidor: as suas publicações, gostos e mensagens aparecem em todos os dispositivos.',
  install_title: 'Instale a aplicação PandZon', install_sub: 'Para acesso rápido a partir do ecrã principal', install_btn: 'Instalar', your_story: 'A sua história',
  notifications: 'Notificações', messages: 'Mensagens', messages_hint: 'Para iniciar uma conversa, escolha um utilizador no perfil dele',
  message_ph: 'Escreva uma mensagem...', search_ph: 'Pesquisar...', search_hint: 'Escreva um nome de utilizador ou #hashtag', settings: 'Definições',
  account: 'Dados da conta', edit_profile: 'Editar perfil', dark_mode: 'Modo escuro', language: 'Idioma', install_app: 'Instalar a aplicação', about: 'Sobre',
  logout: 'Terminar sessão', live_title: 'O direto chega em breve',
  live_text: 'A transmissão em direto chega na próxima etapa. Por agora, publique vídeos e histórias!', back: 'Voltar', create: 'Criar',
  upload_post: 'Carregar publicação', upload_reel: 'Carregar vídeo (Reels)', add_story: 'Adicionar história', go_live: 'Entrar em direto', soon: 'Em breve',
  caption_ph: 'Escreva uma legenda... #hashtag', publish: 'Publicar', comments: 'Comentários', comment_ph: 'Escreva um comentário...', save: 'Guardar',
  copy_link: 'Copiar ligação', not_interested: 'Sem interesse', report: 'Denunciar', bio: 'Bio', phone: 'Número de telefone', avatar_color: 'Cor do avatar',
  save_btn: 'Guardar', likes_word: 'gostos', view_comments: 'Ver comentários', follow: 'Seguir', following_btn: 'A seguir', message_btn: 'Mensagem',
  posts_w: 'publicações', followers_w: 'seguidores', following_w: 'a seguir', reply: 'Responder', photo: '📷 Foto', video: '🎥 Vídeo', online: 'online',
  notif_like: 'gostou da sua publicação', notif_reaction: 'reagiu à sua publicação', notif_comment: 'comentou a sua publicação',
  notif_reply: 'respondeu ao seu comentário', notif_follow: 'começou a segui-lo', err_missing: 'Preencha todos os campos',
  err_terms: 'Aceite os termos para continuar', err_invalid_contact: 'Introduza um e-mail ou número de telefone válido.',
  err_username_taken: 'Este nome de utilizador já está ocupado', err_email_taken: 'Este e-mail já está registado',
  err_phone_taken: 'Este número de telefone já está registado', err_invalid_username: 'Nome de utilizador: 3-30 caracteres, letras/números/pontos',
  err_weak_password: 'A palavra-passe deve ter pelo menos 6 caracteres', err_invalid_credentials: 'Nome de utilizador ou palavra-passe errados',
  err_generic: 'Algo correu mal, tente novamente', toast_copied: 'Ligação copiada', toast_saved: 'Guardado', toast_published: 'Publicado',
  toast_reported: 'Denúncia enviada, obrigado', toast_hidden: 'Publicação ocultada', toast_logged_out: 'Sessão terminada',
  install_ios: '1) Toque no botão Partilhar (□↑) em baixo\n2) Escolha «Adicionar ao ecrã principal»\n3) Toque em «Adicionar»',
  install_android: '1) Abra o menu do navegador (⋮)\n2) Escolha «Instalar aplicação»\n3) Confirme «Instalar»',
  install_done: 'A aplicação já está a funcionar em modo instalado', about_text: 'PandZon 1.0 — uma rede social de vídeo de nova geração da Jony Studio.',
  empty_feed: 'Ainda não há publicações. Seja o primeiro a publicar!', no_notifications: 'Sem notificações', no_conversations: 'Sem conversas',
  saved_empty: 'Sem publicações guardadas', no_posts: 'Sem publicações',
  terms_text: 'Termos de Utilização\n\nAo utilizar o PandZon, concorda em respeitar os outros utilizadores e em não publicar conteúdo ilegal ou que viole os direitos de terceiros.\n\nConteúdos e contas que violem as regras podem ser removidos sem aviso. As funcionalidades da aplicação são expandidas passo a passo.',
  privacy_text: 'Política de Privacidade\n\nO PandZon respeita os dados pessoais dos seus utilizadores. As informações introduzidas no registo são utilizadas apenas para prestar o serviço e não são vendidas a terceiros.\n\nOs utilizadores podem editar ou eliminar o seu perfil, os vídeos publicados e os seus dados pessoais a qualquer momento.',
},
it: {
  tagline: 'Video brevi, post e amici — tutto in un unico posto. Crea un account, carica video e condividili con tutto il mondo.', register: 'Registrati',
  login: 'Accedi', your_name: 'Il tuo nome', contact_ph: 'E-mail o numero di telefono', username: 'Nome utente', password: 'Password',
  terms_name: 'Termini di utilizzo', and: 'e', privacy_name: 'Informativa sulla privacy', terms_tail: ', accetto', create_account: 'Crea account',
  auth_note: 'Il tuo account è salvato sul server: i tuoi post, i Mi piace e i messaggi compaiono su ogni dispositivo.', install_title: 'Installa l\'app PandZon',
  install_sub: 'Per un accesso rapido dalla schermata Home', install_btn: 'Installa', your_story: 'La tua storia', notifications: 'Notifiche', messages: 'Messaggi',
  messages_hint: 'Per iniziare una nuova chat, scegli un utente dal suo profilo', message_ph: 'Scrivi un messaggio...', search_ph: 'Cerca...',
  search_hint: 'Scrivi un nome utente o un #hashtag', settings: 'Impostazioni', account: 'Dati account', edit_profile: 'Modifica profilo',
  dark_mode: 'Modalità scura', language: 'Lingua', install_app: 'Installa l\'app', about: 'Informazioni', logout: 'Esci', live_title: 'La diretta arriva presto',
  live_text: 'La diretta arriverà nella fase successiva. Per ora pubblica video e storie!', back: 'Indietro', create: 'Crea', upload_post: 'Carica post',
  upload_reel: 'Carica video (Reels)', add_story: 'Aggiungi storia', go_live: 'Vai in diretta', soon: 'Presto', caption_ph: 'Scrivi una didascalia... #hashtag',
  publish: 'Pubblica', comments: 'Commenti', comment_ph: 'Scrivi un commento...', save: 'Salva', copy_link: 'Copia link', not_interested: 'Non mi interessa',
  report: 'Segnala', bio: 'Bio', phone: 'Numero di telefono', avatar_color: 'Colore avatar', save_btn: 'Salva', likes_word: 'Mi piace',
  view_comments: 'Vedi i commenti', follow: 'Segui', following_btn: 'Seguito', message_btn: 'Messaggio', posts_w: 'post', followers_w: 'follower',
  following_w: 'seguiti', reply: 'Rispondi', photo: '📷 Foto', video: '🎥 Video', online: 'online', notif_like: 'ha messo Mi piace al tuo post',
  notif_reaction: 'ha reagito al tuo post', notif_comment: 'ha commentato il tuo post', notif_reply: 'ha risposto al tuo commento',
  notif_follow: 'ha iniziato a seguirti', err_missing: 'Compila tutti i campi', err_terms: 'Accetta i termini per continuare',
  err_invalid_contact: 'Inserisci un’e-mail o un numero di telefono valido.', err_username_taken: 'Questo nome utente è già in uso',
  err_email_taken: 'Questa e-mail è già registrata', err_phone_taken: 'Questo numero di telefono è già registrato',
  err_invalid_username: 'Nome utente: 3-30 caratteri, lettere/numeri/punti', err_weak_password: 'La password deve avere almeno 6 caratteri',
  err_invalid_credentials: 'Nome utente o password errati', err_generic: 'Qualcosa è andato storto, riprova', toast_copied: 'Link copiato', toast_saved: 'Salvato',
  toast_published: 'Pubblicato', toast_reported: 'Segnalazione inviata, grazie', toast_hidden: 'Post nascosto', toast_logged_out: 'Disconnesso',
  install_ios: '1) Tocca il pulsante Condividi (□↑) in basso\n2) Scegli «Aggiungi alla schermata Home»\n3) Tocca «Aggiungi»',
  install_android: '1) Apri il menu del browser (⋮)\n2) Scegli «Installa app»\n3) Conferma «Installa»',
  install_done: 'L\'app è già in esecuzione in modalità installata', about_text: 'PandZon 1.0 — un social network video di nuova generazione di Jony Studio.',
  empty_feed: 'Ancora nessun post. Pubblica tu il primo!', no_notifications: 'Nessuna notifica', no_conversations: 'Nessuna conversazione',
  saved_empty: 'Nessun post salvato', no_posts: 'Nessun post',
  terms_text: 'Termini di utilizzo\n\nUtilizzando PandZon accetti di rispettare gli altri utenti e di non pubblicare contenuti illegali o che violano i diritti di altri.\n\nContenuti e account che violano le regole possono essere rimossi senza preavviso. Le funzionalità dell\'app vengono ampliate passo dopo passo.',
  privacy_text: 'Informativa sulla privacy\n\nPandZon rispetta i dati personali dei suoi utenti. Le informazioni inserite durante la registrazione vengono utilizzate solo per fornire il servizio e non vengono vendute a terzi.\n\nGli utenti possono modificare o eliminare in qualsiasi momento il proprio profilo, i video pubblicati e i dati personali.',
},
zh: {
  tagline: '短视频、帖子和朋友——尽在一处。创建账户，上传视频，与全世界分享。', register: '注册', login: '登录', your_name: '您的名字', contact_ph: '电子邮箱或手机号码', username: '用户名', password: '密码',
  terms_name: '使用条款', and: '和', privacy_name: '隐私政策', terms_tail: '，我同意', create_account: '创建账户', auth_note: '您的账户保存在服务器上：您的帖子、点赞和消息会显示在所有设备上。',
  install_title: '安装 PandZon 应用', install_sub: '从主屏幕快速打开', install_btn: '安装', your_story: '您的快拍', notifications: '通知', messages: '消息',
  messages_hint: '要开始新对话，请从用户主页选择用户', message_ph: '输入消息...', search_ph: '搜索...', search_hint: '输入用户名或 #话题标签', settings: '设置', account: '账户信息', edit_profile: '编辑主页',
  dark_mode: '深色模式', language: '语言', install_app: '安装应用', about: '关于', logout: '退出登录', live_title: '直播即将推出', live_text: '直播功能将在下一阶段推出。目前先发布视频和快拍吧！', back: '返回',
  create: '创建', upload_post: '上传帖子', upload_reel: '上传视频 (Reels)', add_story: '添加快拍', go_live: '开始直播', soon: '即将推出', caption_ph: '写说明... #话题标签', publish: '发布',
  comments: '评论', comment_ph: '写评论...', save: '保存', copy_link: '复制链接', not_interested: '不感兴趣', report: '举报', bio: '简介', phone: '手机号码', avatar_color: '头像颜色',
  save_btn: '保存', likes_word: '个赞', view_comments: '查看评论', follow: '关注', following_btn: '已关注', message_btn: '消息', posts_w: '帖子', followers_w: '粉丝',
  following_w: '关注', reply: '回复', photo: '📷 照片', video: '🎥 视频', online: '在线', notif_like: '赞了您的帖子', notif_reaction: '对您的帖子作出了反应', notif_comment: '评论了您的帖子',
  notif_reply: '回复了您的评论', notif_follow: '开始关注您', err_missing: '请填写所有字段', err_terms: '请勾选同意条款以继续', err_invalid_contact: '请输入有效的电子邮箱或手机号码。',
  err_username_taken: '该用户名已被占用', err_email_taken: '该电子邮箱已注册', err_phone_taken: '该手机号码已注册', err_invalid_username: '用户名：3-30 个字符，字母/数字/点',
  err_weak_password: '密码至少 6 个字符', err_invalid_credentials: '用户名或密码错误', err_generic: '出错了，请重试', toast_copied: '链接已复制', toast_saved: '已保存', toast_published: '已发布',
  toast_reported: '举报已发送，谢谢', toast_hidden: '帖子已隐藏', toast_logged_out: '已退出登录', install_ios: '1) 点按底部的分享按钮 (□↑)\n2) 选择「添加到主屏幕」\n3) 点按「添加」',
  install_android: '1) 打开浏览器菜单 (⋮)\n2) 选择「安装应用」\n3) 确认「安装」', install_done: '应用已在安装模式下运行', about_text: 'PandZon 1.0 — 由 Jony Studio 打造的新一代视频社交网络。',
  empty_feed: '暂无帖子。来发布第一个吧！', no_notifications: '暂无通知', no_conversations: '暂无对话', saved_empty: '暂无保存的帖子', no_posts: '暂无帖子',
  terms_text: '使用条款\n\n使用 PandZon 即表示您同意尊重其他用户，不发布违法或侵犯他人权利的内容。\n\n违反规则的内容和账户可能会在不另行通知的情况下被删除。应用功能将逐步扩展。',
  privacy_text: '隐私政策\n\nPandZon 尊重用户的个人数据。注册时输入的信息仅用于提供服务，不会出售给第三方。\n\n用户可随时编辑或删除其个人主页、发布的视频和个人数据。',
},
ja: {
  tagline: 'ショート動画、投稿、友達がすべてここに。アカウントを作成して動画をアップロードし、世界中と共有しましょう。', register: '登録', login: 'ログイン', your_name: 'お名前', contact_ph: 'メールアドレスまたは電話番号',
  username: 'ユーザーネーム', password: 'パスワード', terms_name: '利用規約', and: 'と', privacy_name: 'プライバシーポリシー', terms_tail: 'に同意します', create_account: 'アカウントを作成',
  auth_note: 'アカウントはサーバーに保存されます。投稿、いいね、メッセージはすべてのデバイスに表示されます。', install_title: 'PandZon アプリをインストール', install_sub: 'ホーム画面からすばやく開くために', install_btn: 'インストール',
  your_story: 'あなたのストーリー', notifications: '通知', messages: 'メッセージ', messages_hint: '新しいチャットを始めるには、プロフィールからユーザーを選んでください', message_ph: 'メッセージを入力...',
  search_ph: '検索...', search_hint: 'ユーザーネームまたは #ハッシュタグ を入力', settings: '設定', account: 'アカウント情報', edit_profile: 'プロフィールを編集', dark_mode: 'ダークモード', language: '言語',
  install_app: 'アプリをインストール', about: 'このアプリについて', logout: 'ログアウト', live_title: 'ライブ配信は近日公開', live_text: 'ライブ配信は次の段階で登場します。今は動画とストーリーを投稿しましょう！', back: '戻る',
  create: '作成', upload_post: '投稿をアップロード', upload_reel: '動画をアップロード (Reels)', add_story: 'ストーリーを追加', go_live: 'ライブ配信', soon: '近日公開',
  caption_ph: 'キャプションを書く... #ハッシュタグ', publish: '投稿する', comments: 'コメント', comment_ph: 'コメントを書く...', save: '保存', copy_link: 'リンクをコピー', not_interested: '興味がない',
  report: '報告', bio: '自己紹介', phone: '電話番号', avatar_color: 'アバターの色', save_btn: '保存', likes_word: '件のいいね', view_comments: 'コメントを見る', follow: 'フォロー',
  following_btn: 'フォロー中', message_btn: 'メッセージ', posts_w: '投稿', followers_w: 'フォロワー', following_w: 'フォロー中', reply: '返信', photo: '📷 写真', video: '🎥 動画',
  online: 'オンライン', notif_like: 'あなたの投稿にいいねしました', notif_reaction: 'あなたの投稿にリアクションしました', notif_comment: 'あなたの投稿にコメントしました', notif_reply: 'あなたのコメントに返信しました',
  notif_follow: 'あなたをフォローし始めました', err_missing: 'すべての項目を入力してください', err_terms: '続けるには規約への同意にチェックを入れてください', err_invalid_contact: '有効なメールアドレスまたは電話番号を入力してください。',
  err_username_taken: 'このユーザーネームは使用されています', err_email_taken: 'このメールアドレスは登録済みです', err_phone_taken: 'この電話番号は登録済みです', err_invalid_username: 'ユーザーネーム：3〜30文字、英字/数字/ドット',
  err_weak_password: 'パスワードは6文字以上にしてください', err_invalid_credentials: 'ユーザーネームまたはパスワードが違います', err_generic: '問題が発生しました。もう一度お試しください', toast_copied: 'リンクをコピーしました',
  toast_saved: '保存しました', toast_published: '投稿しました', toast_reported: '報告を送信しました。ありがとうございます', toast_hidden: '投稿を非表示にしました', toast_logged_out: 'ログアウトしました',
  install_ios: '1) 下部の共有ボタン (□↑) をタップ\n2) 「ホーム画面に追加」を選択\n3) 「追加」をタップ', install_android: '1) ブラウザのメニュー (⋮) を開く\n2) 「アプリをインストール」を選択\n3) 「インストール」を確定',
  install_done: 'アプリはすでにインストールモードで開いています', about_text: 'PandZon 1.0 — Jony Studio による新世代の動画ソーシャルネットワーク。', empty_feed: 'まだ投稿がありません。最初の投稿をしましょう！',
  no_notifications: '通知はありません', no_conversations: 'チャットはありません', saved_empty: '保存した投稿はありません', no_posts: '投稿はありません',
  terms_text: '利用規約\n\nPandZon を利用することで、他のユーザーを尊重し、違法なコンテンツや他者の権利を侵害するコンテンツを投稿しないことに同意したものとみなされます。\n\n規則に違反するコンテンツやアカウントは、予告なく削除される場合があります。アプリの機能は段階的に拡張されます。',
  privacy_text: 'プライバシーポリシー\n\nPandZon はユーザーの個人データを尊重します。登録時に入力された情報は、サービスの提供のみに使用され、第三者に販売されることはありません。\n\nユーザーはいつでもプロフィール、投稿した動画、個人データを編集または削除できます。',
},
ko: {
  tagline: '짧은 동영상, 게시물, 친구가 모두 한곳에. 계정을 만들고 동영상을 올려 전 세계와 공유하세요.', register: '가입하기', login: '로그인', your_name: '이름', contact_ph: '이메일 또는 전화번호', username: '사용자 이름',
  password: '비밀번호', terms_name: '이용약관', and: '및', privacy_name: '개인정보 처리방침', terms_tail: '에 동의합니다', create_account: '계정 만들기',
  auth_note: '계정은 서버에 저장됩니다. 게시물, 좋아요, 메시지가 모든 기기에 표시됩니다.', install_title: 'PandZon 앱 설치', install_sub: '홈 화면에서 빠르게 열기 위해', install_btn: '설치', your_story: '내 스토리',
  notifications: '알림', messages: '메시지', messages_hint: '새 대화를 시작하려면 프로필에서 사용자를 선택하세요', message_ph: '메시지 입력...', search_ph: '검색...',
  search_hint: '사용자 이름이나 #해시태그를 입력하세요', settings: '설정', account: '계정 정보', edit_profile: '프로필 편집', dark_mode: '다크 모드', language: '언어', install_app: '앱 설치',
  about: '앱 정보', logout: '로그아웃', live_title: '라이브는 곧 출시', live_text: '라이브 방송은 다음 단계에서 제공됩니다. 지금은 동영상과 스토리를 올려 보세요!', back: '뒤로', create: '만들기',
  upload_post: '게시물 업로드', upload_reel: '동영상 업로드 (Reels)', add_story: '스토리 추가', go_live: '라이브 시작', soon: '곧 출시', caption_ph: '캡션 쓰기... #해시태그', publish: '게시',
  comments: '댓글', comment_ph: '댓글 쓰기...', save: '저장', copy_link: '링크 복사', not_interested: '관심 없음', report: '신고', bio: '소개', phone: '전화번호', avatar_color: '아바타 색상',
  save_btn: '저장', likes_word: '좋아요', view_comments: '댓글 보기', follow: '팔로우', following_btn: '팔로잉', message_btn: '메시지', posts_w: '게시물', followers_w: '팔로워',
  following_w: '팔로잉', reply: '답글', photo: '📷 사진', video: '🎥 동영상', online: '온라인', notif_like: '님이 회원님의 게시물을 좋아합니다', notif_reaction: '님이 회원님의 게시물에 반응했습니다',
  notif_comment: '님이 회원님의 게시물에 댓글을 남겼습니다', notif_reply: '님이 회원님의 댓글에 답글을 남겼습니다', notif_follow: '님이 회원님을 팔로우하기 시작했습니다', err_missing: '모든 항목을 입력하세요',
  err_terms: '계속하려면 약관에 동의해 주세요', err_invalid_contact: '올바른 이메일이나 전화번호를 입력하세요.', err_username_taken: '이미 사용 중인 사용자 이름입니다', err_email_taken: '이미 등록된 이메일입니다',
  err_phone_taken: '이미 등록된 전화번호입니다', err_invalid_username: '사용자 이름: 3-30자, 문자/숫자/점', err_weak_password: '비밀번호는 6자 이상이어야 합니다',
  err_invalid_credentials: '사용자 이름 또는 비밀번호가 틀렸습니다', err_generic: '문제가 발생했습니다. 다시 시도하세요', toast_copied: '링크가 복사되었습니다', toast_saved: '저장되었습니다',
  toast_published: '게시되었습니다', toast_reported: '신고가 접수되었습니다. 감사합니다', toast_hidden: '게시물이 숨겨졌습니다', toast_logged_out: '로그아웃되었습니다',
  install_ios: '1) 아래 공유 버튼 (□↑)을 탭하세요\n2) «홈 화면에 추가»를 선택하세요\n3) «추가»를 탭하세요', install_android: '1) 브라우저 메뉴 (⋮)를 여세요\n2) «앱 설치»를 선택하세요\n3) «설치»를 확인하세요',
  install_done: '앱이 이미 설치 모드로 실행 중입니다', about_text: 'PandZon 1.0 — Jony Studio가 만든 새로운 세대의 동영상 소셜 네트워크.', empty_feed: '아직 게시물이 없습니다. 첫 게시물을 올려 보세요!',
  no_notifications: '알림이 없습니다', no_conversations: '대화가 없습니다', saved_empty: '저장된 게시물이 없습니다', no_posts: '게시물이 없습니다',
  terms_text: '이용약관\n\nPandZon을 이용하면 다른 사용자를 존중하고 불법적이거나 타인의 권리를 침해하는 콘텐츠를 게시하지 않을 것에 동의하게 됩니다.\n\n규칙을 위반한 콘텐츠와 계정은 경고 없이 삭제될 수 있습니다. 앱 기능은 단계적으로 확장됩니다.',
  privacy_text: '개인정보 처리방침\n\nPandZon은 사용자의 개인 데이터를 존중합니다. 가입 시 입력한 정보는 서비스 제공 목적으로만 사용되며 제3자에게 판매되지 않습니다.\n\n사용자는 언제든지 프로필, 게시한 동영상, 개인 데이터를 수정하거나 삭제할 수 있습니다.',
},
id: {
  tagline: 'Video pendek, postingan, dan teman — semua dalam satu tempat. Buat akun, unggah video, dan bagikan ke seluruh dunia.', register: 'Daftar',
  login: 'Masuk', your_name: 'Nama Anda', contact_ph: 'Email atau nomor telepon', username: 'Nama pengguna', password: 'Kata sandi',
  terms_name: 'Ketentuan Penggunaan', and: 'dan', privacy_name: 'Kebijakan Privasi', terms_tail: ', saya setuju', create_account: 'Buat akun',
  auth_note: 'Akun Anda disimpan di server: postingan, suka, dan pesan Anda muncul di semua perangkat.', install_title: 'Instal aplikasi PandZon',
  install_sub: 'Untuk akses cepat dari layar utama', install_btn: 'Instal', your_story: 'Cerita Anda', notifications: 'Notifikasi', messages: 'Pesan',
  messages_hint: 'Untuk memulai obrolan baru, pilih pengguna dari profilnya', message_ph: 'Tulis pesan...', search_ph: 'Cari...',
  search_hint: 'Ketik nama pengguna atau #hashtag', settings: 'Pengaturan', account: 'Detail akun', edit_profile: 'Edit profil', dark_mode: 'Mode gelap',
  language: 'Bahasa', install_app: 'Instal aplikasi', about: 'Tentang', logout: 'Keluar', live_title: 'Live segera hadir',
  live_text: 'Siaran langsung akan hadir pada tahap berikutnya. Untuk sekarang, posting video dan cerita!', back: 'Kembali', create: 'Buat',
  upload_post: 'Unggah postingan', upload_reel: 'Unggah video (Reels)', add_story: 'Tambah cerita', go_live: 'Mulai live', soon: 'Segera',
  caption_ph: 'Tulis keterangan... #hashtag', publish: 'Posting', comments: 'Komentar', comment_ph: 'Tulis komentar...', save: 'Simpan', copy_link: 'Salin tautan',
  not_interested: 'Tidak tertarik', report: 'Laporkan', bio: 'Bio', phone: 'Nomor telepon', avatar_color: 'Warna avatar', save_btn: 'Simpan', likes_word: 'suka',
  view_comments: 'Lihat komentar', follow: 'Ikuti', following_btn: 'Mengikuti', message_btn: 'Pesan', posts_w: 'postingan', followers_w: 'pengikut',
  following_w: 'mengikuti', reply: 'Balas', photo: '📷 Foto', video: '🎥 Video', online: 'online', notif_like: 'menyukai postingan Anda',
  notif_reaction: 'memberi reaksi pada postingan Anda', notif_comment: 'mengomentari postingan Anda', notif_reply: 'membalas komentar Anda',
  notif_follow: 'mulai mengikuti Anda', err_missing: 'Isi semua kolom', err_terms: 'Centang persetujuan ketentuan untuk melanjutkan',
  err_invalid_contact: 'Masukkan email atau nomor telepon yang benar.', err_username_taken: 'Nama pengguna ini sudah dipakai',
  err_email_taken: 'Email ini sudah terdaftar', err_phone_taken: 'Nomor telepon ini sudah terdaftar',
  err_invalid_username: 'Nama pengguna: 3-30 karakter, huruf/angka/titik', err_weak_password: 'Kata sandi minimal 6 karakter',
  err_invalid_credentials: 'Nama pengguna atau kata sandi salah', err_generic: 'Terjadi kesalahan, coba lagi', toast_copied: 'Tautan disalin',
  toast_saved: 'Tersimpan', toast_published: 'Terposting', toast_reported: 'Laporan terkirim, terima kasih', toast_hidden: 'Postingan disembunyikan',
  toast_logged_out: 'Sudah keluar', install_ios: '1) Ketuk tombol Bagikan (□↑) di bawah\n2) Pilih «Tambahkan ke Layar Utama»\n3) Ketuk «Tambah»',
  install_android: '1) Buka menu browser (⋮)\n2) Pilih «Instal aplikasi»\n3) Konfirmasi «Instal»', install_done: 'Aplikasi sudah berjalan dalam mode terinstal',
  about_text: 'PandZon 1.0 — jejaring sosial video generasi baru oleh Jony Studio.', empty_feed: 'Belum ada postingan. Jadilah yang pertama memposting!',
  no_notifications: 'Tidak ada notifikasi', no_conversations: 'Tidak ada obrolan', saved_empty: 'Tidak ada postingan tersimpan', no_posts: 'Tidak ada postingan',
  terms_text: 'Ketentuan Penggunaan\n\nDengan menggunakan PandZon, Anda setuju untuk menghormati pengguna lain dan tidak memposting konten yang melanggar hukum atau hak orang lain.\n\nKonten dan akun yang melanggar aturan dapat dihapus tanpa pemberitahuan. Fitur aplikasi diperluas secara bertahap.',
  privacy_text: 'Kebijakan Privasi\n\nPandZon menghormati data pribadi penggunanya. Informasi yang dimasukkan saat pendaftaran hanya digunakan untuk menyediakan layanan dan tidak dijual kepada pihak ketiga.\n\nPengguna dapat mengedit atau menghapus profil, video yang diposting, dan data pribadi mereka kapan saja.',
},
uk: {
  tagline: 'Короткі відео, пости та друзі — все в одному місці. Створіть акаунт, завантажуйте відео та діліться з усім світом.', register: 'Реєстрація',
  login: 'Увійти', your_name: 'Ваше ім\'я', contact_ph: 'Email або номер телефону', username: 'Ім\'я користувача', password: 'Пароль',
  terms_name: 'Умови використання', and: 'та', privacy_name: 'Політику конфіденційності', terms_tail: ' — я погоджуюся', create_account: 'Створити акаунт',
  auth_note: 'Ваш акаунт зберігається на сервері: пости, лайки та повідомлення видно на всіх пристроях.', install_title: 'Встановіть застосунок PandZon',
  install_sub: 'Для швидкого доступу з головного екрана', install_btn: 'Встановити', your_story: 'Ваша історія', notifications: 'Сповіщення',
  messages: 'Повідомлення', messages_hint: 'Щоб почати нову розмову, виберіть користувача в його профілі', message_ph: 'Напишіть повідомлення...',
  search_ph: 'Пошук...', search_hint: 'Введіть ім\'я користувача або #хештег', settings: 'Налаштування', account: 'Дані акаунта',
  edit_profile: 'Редагувати профіль', dark_mode: 'Темна тема', language: 'Мова', install_app: 'Встановити застосунок', about: 'Про застосунок', logout: 'Вийти',
  live_title: 'Ефір уже скоро', live_text: 'Прямі ефіри з’являться на наступному етапі. Поки публікуйте відео та історії!', back: 'Назад', create: 'Створити',
  upload_post: 'Завантажити пост', upload_reel: 'Завантажити відео (Reels)', add_story: 'Додати історію', go_live: 'Прямий ефір', soon: 'Скоро',
  caption_ph: 'Підпис... #хештег', publish: 'Опублікувати', comments: 'Коментарі', comment_ph: 'Напишіть коментар...', save: 'Зберегти',
  copy_link: 'Копіювати посилання', not_interested: 'Не цікаво', report: 'Поскаржитися', bio: 'Про себе', phone: 'Номер телефону', avatar_color: 'Колір аватара',
  save_btn: 'Зберегти', likes_word: 'лайків', view_comments: 'Дивитися коментарі', follow: 'Підписатися', following_btn: 'Ви підписані',
  message_btn: 'Повідомлення', posts_w: 'постів', followers_w: 'підписників', following_w: 'підписок', reply: 'Відповісти', photo: '📷 Фото', video: '🎥 Відео',
  online: 'у мережі', notif_like: 'оцінив(ла) ваш пост', notif_reaction: 'відреагував(ла) на ваш пост', notif_comment: 'прокоментував(ла) ваш пост',
  notif_reply: 'відповів(ла) на ваш коментар', notif_follow: 'підписався(лась) на вас', err_missing: 'Заповніть усі поля',
  err_terms: 'Позначте згоду з умовами, щоб продовжити', err_invalid_contact: 'Введіть коректний email або номер телефону.',
  err_username_taken: 'Це ім\'я користувача зайняте', err_email_taken: 'Цей email уже зареєстровано', err_phone_taken: 'Цей номер телефону вже зареєстровано',
  err_invalid_username: 'Ім\'я користувача: 3-30 символів, літери/цифри/крапки', err_weak_password: 'Пароль — мінімум 6 символів',
  err_invalid_credentials: 'Неправильне ім\'я користувача або пароль', err_generic: 'Щось пішло не так, спробуйте ще раз', toast_copied: 'Посилання скопійовано',
  toast_saved: 'Збережено', toast_published: 'Опубліковано', toast_reported: 'Скаргу надіслано, дякуємо', toast_hidden: 'Пост приховано',
  toast_logged_out: 'Ви вийшли', install_ios: '1) Натисніть кнопку «Поділитися» (□↑) внизу\n2) Виберіть «На екран Домівки»\n3) Натисніть «Додати»',
  install_android: '1) Відкрийте меню браузера (⋮)\n2) Виберіть «Встановити застосунок»\n3) Підтвердіть «Встановити»',
  install_done: 'Застосунок уже запущено у встановленому режимі', about_text: 'PandZon 1.0 — відеосоціальна мережа нового покоління від Jony Studio.',
  empty_feed: 'Постів поки немає. Опублікуйте першим!', no_notifications: 'Немає сповіщень', no_conversations: 'Немає розмов',
  saved_empty: 'Немає збережених постів', no_posts: 'Немає постів',
  terms_text: 'Умови використання\n\nВикористовуючи PandZon, ви погоджуєтеся поважати інших користувачів і не публікувати контент, що порушує закон або права інших людей.\n\nКонтент і акаунти, що порушують правила, можуть бути видалені без попередження. Можливості застосунку розширюються поетапно.',
  privacy_text: 'Політика конфіденційності\n\nPandZon поважає особисті дані користувачів. Інформація, введена під час реєстрації, використовується лише для надання послуги і не продається третім особам.\n\nКористувач може будь-коли змінити або видалити свій профіль, опубліковані відео та особисті дані.',
},
bg: {
  tagline: 'Кратки видеоклипове, публикации и приятели — всичко на едно място. Създайте акаунт, качвайте видеоклипове и споделяйте с целия свят.',
  register: 'Регистрация', login: 'Вход', your_name: 'Вашето име', contact_ph: 'Имейл или телефонен номер', username: 'Потребителско име', password: 'Парола',
  terms_name: 'Условия за ползване', and: 'и', privacy_name: 'Политиката за поверителност', terms_tail: ' — съгласен съм', create_account: 'Създай акаунт',
  auth_note: 'Акаунтът ви се съхранява на сървъра: публикациите, харесванията и съобщенията ви се виждат на всички устройства.',
  install_title: 'Инсталирайте приложението PandZon', install_sub: 'За бърз достъп от началния екран', install_btn: 'Инсталирай', your_story: 'Вашата история',
  notifications: 'Известия', messages: 'Съобщения', messages_hint: 'За да започнете нов разговор, изберете потребител от профила му',
  message_ph: 'Напишете съобщение...', search_ph: 'Търсене...', search_hint: 'Въведете потребителско име или #хаштаг', settings: 'Настройки',
  account: 'Данни за акаунта', edit_profile: 'Редактирай профила', dark_mode: 'Тъмен режим', language: 'Език', install_app: 'Инсталирай приложението',
  about: 'За приложението', logout: 'Изход', live_title: 'На живо — скоро',
  live_text: 'Излъчването на живо идва в следващия етап. Засега публикувайте видеоклипове и истории!', back: 'Назад', create: 'Създай',
  upload_post: 'Качи публикация', upload_reel: 'Качи видеоклип (Reels)', add_story: 'Добави история', go_live: 'На живо', soon: 'Скоро',
  caption_ph: 'Напишете описание... #хаштаг', publish: 'Публикувай', comments: 'Коментари', comment_ph: 'Напишете коментар...', save: 'Запази',
  copy_link: 'Копирай връзката', not_interested: 'Не ме интересува', report: 'Докладвай', bio: 'Био', phone: 'Телефонен номер', avatar_color: 'Цвят на аватара',
  save_btn: 'Запази', likes_word: 'харесвания', view_comments: 'Виж коментарите', follow: 'Последвай', following_btn: 'Последван', message_btn: 'Съобщение',
  posts_w: 'публикации', followers_w: 'последователи', following_w: 'последвани', reply: 'Отговори', photo: '📷 Снимка', video: '🎥 Видеоклип', online: 'на линия',
  notif_like: 'хареса вашата публикация', notif_reaction: 'реагира на вашата публикация', notif_comment: 'коментира вашата публикация',
  notif_reply: 'отговори на вашия коментар', notif_follow: 'започна да ви следва', err_missing: 'Попълнете всички полета',
  err_terms: 'Отметнете съгласието с условията, за да продължите', err_invalid_contact: 'Въведете валиден имейл или телефонен номер.',
  err_username_taken: 'Това потребителско име е заето', err_email_taken: 'Този имейл вече е регистриран',
  err_phone_taken: 'Този телефонен номер вече е регистриран', err_invalid_username: 'Потребителско име: 3-30 знака, букви/цифри/точки',
  err_weak_password: 'Паролата трябва да е поне 6 знака', err_invalid_credentials: 'Грешно потребителско име или парола',
  err_generic: 'Нещо се обърка, опитайте отново', toast_copied: 'Връзката е копирана', toast_saved: 'Запазено', toast_published: 'Публикувано',
  toast_reported: 'Сигналът е изпратен, благодарим', toast_hidden: 'Публикацията е скрита', toast_logged_out: 'Излязохте',
  install_ios: '1) Натиснете бутона Споделяне (□↑) долу\n2) Изберете «Към началния екран»\n3) Натиснете «Добави»',
  install_android: '1) Отворете менюто на браузъра (⋮)\n2) Изберете «Инсталиране на приложението»\n3) Потвърдете «Инсталиране»',
  install_done: 'Приложението вече работи в инсталиран режим', about_text: 'PandZon 1.0 — видеосоциална мрежа от ново поколение от Jony Studio.',
  empty_feed: 'Все още няма публикации. Публикувайте първи!', no_notifications: 'Няма известия', no_conversations: 'Няма разговори',
  saved_empty: 'Няма запазени публикации', no_posts: 'Няма публикации',
  terms_text: 'Условия за ползване\n\nС използването на PandZon се съгласявате да уважавате другите потребители и да не публикувате съдържание, което е незаконно или нарушава правата на други хора.\n\nСъдържание и акаунти, които нарушават правилата, могат да бъдат премахнати без предупреждение. Функциите на приложението се разширяват поетапно.',
  privacy_text: 'Политика за поверителност\n\nPandZon уважава личните данни на своите потребители. Информацията, въведена при регистрация, се използва само за предоставяне на услугата и не се продава на трети страни.\n\nПотребителите могат по всяко време да редактират или изтрият своя профил, публикуваните видеоклипове и личните си данни.',
},
af: {
  tagline: 'Kort video\'s, plasings en vriende — alles op een plek. Skep \'n rekening, laai video\'s op en deel dit met die hele wêreld.', register: 'Registreer',
  login: 'Meld aan', your_name: 'Jou naam', contact_ph: 'E-pos of telefoonnommer', username: 'Gebruikersnaam', password: 'Wagwoord',
  terms_name: 'Gebruiksvoorwaardes', and: 'en', privacy_name: 'Privaatheidsbeleid', terms_tail: ', ek stem in', create_account: 'Skep rekening',
  auth_note: 'Jou rekening word op die bediener gestoor: jou plasings, laaiks en boodskappe verskyn op elke toestel.', install_title: 'Installeer die PandZon-app',
  install_sub: 'Vir vinnige toegang vanaf jou tuisskerm', install_btn: 'Installeer', your_story: 'Jou storie', notifications: 'Kennisgewings',
  messages: 'Boodskappe', messages_hint: 'Om \'n nuwe klets te begin, kies \'n gebruiker uit hul profiel', message_ph: 'Skryf ’n boodskap...', search_ph: 'Soek...',
  search_hint: 'Tik \'n gebruikersnaam of #hutsmerk', settings: 'Instellings', account: 'Rekeningbesonderhede', edit_profile: 'Wysig profiel',
  dark_mode: 'Donker modus', language: 'Taal', install_app: 'Installeer die app', about: 'Oor die app', logout: 'Meld af', live_title: 'Regstreeks kom binnekort',
  live_text: 'Regstreekse stroming kom in die volgende fase. Plaas vir eers video’s en stories!', back: 'Terug', create: 'Skep', upload_post: 'Laai plasing op',
  upload_reel: 'Laai video op (Reels)', add_story: 'Voeg storie by', go_live: 'Gaan regstreeks', soon: 'Binnekort', caption_ph: 'Skryf ’n byskrif... #hutsmerk',
  publish: 'Publiseer', comments: 'Kommentaar', comment_ph: 'Skryf kommentaar...', save: 'Stoor', copy_link: 'Kopieer skakel',
  not_interested: 'Nie geïnteresseerd nie', report: 'Rapporteer', bio: 'Bio', phone: 'Telefoonnommer', avatar_color: 'Avatarkleur', save_btn: 'Stoor',
  likes_word: 'laaiks', view_comments: 'Bekyk kommentaar', follow: 'Volg', following_btn: 'Volg reeds', message_btn: 'Boodskap', posts_w: 'plasings',
  followers_w: 'volgers', following_w: 'volgend', reply: 'Antwoord', photo: '📷 Foto', video: '🎥 Video', online: 'aanlyn', notif_like: 'het jou plasing gelaaik',
  notif_reaction: 'het op jou plasing gereageer', notif_comment: 'het op jou plasing kommentaar gelewer', notif_reply: 'het op jou kommentaar geantwoord',
  notif_follow: 'het jou begin volg', err_missing: 'Vul alle velde in', err_terms: 'Merk die instemming met die voorwaardes om voort te gaan',
  err_invalid_contact: 'Voer \'n geldige e-pos of telefoonnommer in.', err_username_taken: 'Hierdie gebruikersnaam is reeds geneem',
  err_email_taken: 'Hierdie e-pos is reeds geregistreer', err_phone_taken: 'Hierdie telefoonnommer is reeds geregistreer',
  err_invalid_username: 'Gebruikersnaam: 3-30 karakters, letters/syfers/punte', err_weak_password: 'Wagwoord moet minstens 6 karakters wees',
  err_invalid_credentials: 'Verkeerde gebruikersnaam of wagwoord', err_generic: 'Iets het verkeerd gegaan, probeer weer', toast_copied: 'Skakel gekopieer',
  toast_saved: 'Gestoor', toast_published: 'Gepubliseer', toast_reported: 'Verslag gestuur, dankie', toast_hidden: 'Plasing versteek', toast_logged_out: 'Afgemeld',
  install_ios: '1) Tik die Deel-knoppie (□↑) onderaan\n2) Kies «Voeg by tuisskerm»\n3) Tik «Voeg by»',
  install_android: '1) Maak die blaaierkieslys (⋮) oop\n2) Kies «Installeer app»\n3) Bevestig «Installeer»',
  install_done: 'Die app loop reeds in geïnstalleerde modus', about_text: 'PandZon 1.0 — ’n nuwe-generasie video-sosiale netwerk deur Jony Studio.',
  empty_feed: 'Nog geen plasings nie. Wees die eerste om te publiseer!', no_notifications: 'Geen kennisgewings nie', no_conversations: 'Geen gesprekke nie',
  saved_empty: 'Geen gestoorde plasings nie', no_posts: 'Geen plasings nie',
  terms_text: 'Gebruiksvoorwaardes\n\nDeur PandZon te gebruik, stem jy in om ander gebruikers te respekteer en nie inhoud te plaas wat onwettig is of ander se regte skend nie.\n\nInhoud en rekeninge wat die reëls oortree, kan sonder waarskuwing verwyder word. Die app se funksies word stap vir stap uitgebrei.',
  privacy_text: 'Privaatheidsbeleid\n\nPandZon respekteer die persoonlike data van sy gebruikers. Die inligting wat by registrasie ingevoer word, word slegs gebruik om die diens te lewer en word nie aan derde partye verkoop nie.\n\nGebruikers kan hul profiel, geplaaste video\'s en persoonlike data enige tyd wysig of uitvee.',
},
sq: {
  tagline: 'Video të shkurtra, postime dhe miq — të gjitha në një vend. Krijoni një llogari, ngarkoni video dhe ndajini me gjithë botën.', register: 'Regjistrohu',
  login: 'Hyr', your_name: 'Emri juaj', contact_ph: 'Email ose numër telefoni', username: 'Emri i përdoruesit', password: 'Fjalëkalimi',
  terms_name: 'Kushtet e përdorimit', and: 'dhe', privacy_name: 'Politikën e privatësisë', terms_tail: ' — jam dakord', create_account: 'Krijo llogari',
  auth_note: 'Llogaria juaj ruhet në server: postimet, pëlqimet dhe mesazhet tuaja shfaqen në çdo pajisje.', install_title: 'Instaloni aplikacionin PandZon',
  install_sub: 'Për qasje të shpejtë nga ekrani kryesor', install_btn: 'Instalo', your_story: 'Historia juaj', notifications: 'Njoftimet', messages: 'Mesazhet',
  messages_hint: 'Për të nisur një bisedë të re, zgjidhni një përdorues nga profili i tij', message_ph: 'Shkruani një mesazh...', search_ph: 'Kërko...',
  search_hint: 'Shkruani një emër përdoruesi ose #hashtag', settings: 'Cilësimet', account: 'Detajet e llogarisë', edit_profile: 'Redakto profilin',
  dark_mode: 'Modaliteti i errët', language: 'Gjuha', install_app: 'Instalo aplikacionin', about: 'Rreth aplikacionit', logout: 'Dil',
  live_title: 'Transmetimi i drejtpërdrejtë së shpejti', live_text: 'Transmetimi i drejtpërdrejtë vjen në fazën tjetër. Tani publikoni video dhe histori!',
  back: 'Kthehu', create: 'Krijo', upload_post: 'Ngarko postim', upload_reel: 'Ngarko video (Reels)', add_story: 'Shto histori', go_live: 'Transmeto drejtpërdrejt',
  soon: 'Së shpejti', caption_ph: 'Shkruani një përshkrim... #hashtag', publish: 'Publiko', comments: 'Komentet', comment_ph: 'Shkruani një koment...',
  save: 'Ruaj', copy_link: 'Kopjo lidhjen', not_interested: 'Nuk më intereson', report: 'Raporto', bio: 'Bio', phone: 'Numri i telefonit',
  avatar_color: 'Ngjyra e avatarit', save_btn: 'Ruaj', likes_word: 'pëlqime', view_comments: 'Shiko komentet', follow: 'Ndiq', following_btn: 'Po ndjek',
  message_btn: 'Mesazh', posts_w: 'postime', followers_w: 'ndjekës', following_w: 'në ndjekje', reply: 'Përgjigju', photo: '📷 Foto', video: '🎥 Video',
  online: 'në linjë', notif_like: 'pëlqeu postimin tuaj', notif_reaction: 'reagoi ndaj postimit tuaj', notif_comment: 'komentoi postimin tuaj',
  notif_reply: 'iu përgjigj komentit tuaj', notif_follow: 'filloi t’ju ndjekë', err_missing: 'Plotësoni të gjitha fushat',
  err_terms: 'Shënoni pranimin e kushteve për të vazhduar', err_invalid_contact: 'Vendosni një email ose numër telefoni të vlefshëm.',
  err_username_taken: 'Ky emër përdoruesi është i zënë', err_email_taken: 'Ky email është tashmë i regjistruar',
  err_phone_taken: 'Ky numër telefoni është tashmë i regjistruar', err_invalid_username: 'Emri i përdoruesit: 3-30 karaktere, shkronja/shifra/pika',
  err_weak_password: 'Fjalëkalimi duhet të ketë të paktën 6 karaktere', err_invalid_credentials: 'Emër përdoruesi ose fjalëkalim i gabuar',
  err_generic: 'Diçka shkoi keq, provoni përsëri', toast_copied: 'Lidhja u kopjua', toast_saved: 'U ruajt', toast_published: 'U publikua',
  toast_reported: 'Raporti u dërgua, faleminderit', toast_hidden: 'Postimi u fsheh', toast_logged_out: 'Dolët',
  install_ios: '1) Prekni butonin Ndaj (□↑) poshtë\n2) Zgjidhni «Shto në ekranin kryesor»\n3) Prekni «Shto»',
  install_android: '1) Hapni menynë e shfletuesit (⋮)\n2) Zgjidhni «Instalo aplikacionin»\n3) Konfirmoni «Instalo»',
  install_done: 'Aplikacioni po funksionon tashmë në modalitetin e instaluar',
  about_text: 'PandZon 1.0 — një rrjet social videosh i gjeneratës së re nga Jony Studio.', empty_feed: 'Ende nuk ka postime. Jini i pari që publikoni!',
  no_notifications: 'Nuk ka njoftime', no_conversations: 'Nuk ka biseda', saved_empty: 'Nuk ka postime të ruajtura', no_posts: 'Nuk ka postime',
  terms_text: 'Kushtet e përdorimit\n\nDuke përdorur PandZon, pranoni të respektoni përdoruesit e tjerë dhe të mos publikoni përmbajtje të paligjshme ose që shkel të drejtat e të tjerëve.\n\nPërmbajtja dhe llogaritë që shkelin rregullat mund të hiqen pa paralajmërim. Funksionet e aplikacionit zgjerohen hap pas hapi.',
  privacy_text: 'Politika e privatësisë\n\nPandZon respekton të dhënat personale të përdoruesve të tij. Informacioni i vendosur gjatë regjistrimit përdoret vetëm për ofrimin e shërbimit dhe nuk u shitet palëve të treta.\n\nPërdoruesit mund të redaktojnë ose fshijnë në çdo kohë profilin, videot e publikuara dhe të dhënat e tyre personale.',
},
am: {
  tagline: 'አጫጭር ቪዲዮዎች፣ ልጥፎች እና ጓደኞች — ሁሉም በአንድ ቦታ። መለያ ይፍጠሩ፣ ቪዲዮ ይስቀሉ እና ለዓለም ያጋሩ።', register: 'ይመዝገቡ', login: 'ይግቡ', your_name: 'ስምዎ',
  contact_ph: 'ኢሜይል ወይም የስልክ ቁጥር', username: 'የተጠቃሚ ስም', password: 'የይለፍ ቃል', terms_name: 'የአጠቃቀም ውል', and: 'እና', privacy_name: 'የግላዊነት ፖሊሲ',
  terms_tail: ' — እስማማለሁ', create_account: 'መለያ ፍጠር', auth_note: 'መለያዎ በአገልጋዩ ላይ ይቀመጣል፦ ልጥፎችዎ፣ ወድዶዎችዎ እና መልእክቶችዎ በሁሉም መሣሪያዎች ላይ ይታያሉ።',
  install_title: 'የPandZon መተግበሪያን ይጫኑ', install_sub: 'ከዋናው ማያ ገጽ ፈጣን መዳረሻ ለማግኘት', install_btn: 'ጫን', your_story: 'የእርስዎ ታሪክ', notifications: 'ማሳወቂያዎች',
  messages: 'መልእክቶች', messages_hint: 'አዲስ ውይይት ለመጀመር ከመገለጫው ተጠቃሚ ይምረጡ', message_ph: 'መልእክት ይጻፉ...', search_ph: 'ይፈልጉ...', search_hint: 'የተጠቃሚ ስም ወይም #ሃሽታግ ይጻፉ',
  settings: 'ቅንብሮች', account: 'የመለያ ዝርዝሮች', edit_profile: 'መገለጫ አርትዕ', dark_mode: 'ጨለማ ሁነታ', language: 'ቋንቋ', install_app: 'መተግበሪያውን ጫን', about: 'ስለ መተግበሪያው',
  logout: 'ውጣ', live_title: 'ቀጥታ ስርጭት በቅርቡ', live_text: 'ቀጥታ ስርጭት በሚቀጥለው ምዕራፍ ይመጣል። ለአሁን ቪዲዮዎችን እና ታሪኮችን ይልጥፉ!', back: 'ተመለስ', create: 'ፍጠር',
  upload_post: 'ልጥፍ ስቀል', upload_reel: 'ቪዲዮ ስቀል (Reels)', add_story: 'ታሪክ ጨምር', go_live: 'ቀጥታ ጀምር', soon: 'በቅርቡ', caption_ph: 'መግለጫ ይጻፉ... #ሃሽታግ', publish: 'አትም',
  comments: 'አስተያየቶች', comment_ph: 'አስተያየት ይጻፉ...', save: 'አስቀምጥ', copy_link: 'አገናኝ ቅዳ', not_interested: 'አልፈልግም', report: 'ሪፖርት አድርግ', bio: 'ባዮ',
  phone: 'የስልክ ቁጥር', avatar_color: 'የአቫታር ቀለም', save_btn: 'አስቀምጥ', likes_word: 'ወድዶዎች', view_comments: 'አስተያየቶችን ይመልከቱ', follow: 'ተከተል', following_btn: 'እየተከተሉ ነው',
  message_btn: 'መልእክት', posts_w: 'ልጥፎች', followers_w: 'ተከታዮች', following_w: 'የሚከተሉ', reply: 'መልስ', photo: '📷 ፎቶ', video: '🎥 ቪዲዮ', online: 'በመስመር ላይ',
  notif_like: 'ልጥፍዎን ወድዷል', notif_reaction: 'በልጥፍዎ ላይ ምላሽ ሰጥቷል', notif_comment: 'በልጥፍዎ ላይ አስተያየት ሰጥቷል', notif_reply: 'ለአስተያየትዎ መልስ ሰጥቷል',
  notif_follow: 'እርስዎን መከተል ጀምሯል', err_missing: 'ሁሉንም መስኮች ይሙሉ', err_terms: 'ለመቀጠል የውል ስምምነቱን ምልክት ያድርጉ', err_invalid_contact: 'ትክክለኛ ኢሜይል ወይም የስልክ ቁጥር ያስገቡ።',
  err_username_taken: 'ይህ የተጠቃሚ ስም ተይዟል', err_email_taken: 'ይህ ኢሜይል አስቀድሞ ተመዝግቧል', err_phone_taken: 'ይህ የስልክ ቁጥር አስቀድሞ ተመዝግቧል',
  err_invalid_username: 'የተጠቃሚ ስም፦ 3-30 ቁምፊዎች፣ ፊደሎች/ቁጥሮች/ነጥቦች', err_weak_password: 'የይለፍ ቃል ቢያንስ 6 ቁምፊዎች መሆን አለበት',
  err_invalid_credentials: 'የተጠቃሚ ስም ወይም የይለፍ ቃል ስህተት ነው', err_generic: 'ስህተት ተከስቷል፣ እንደገና ይሞክሩ', toast_copied: 'አገናኝ ተቀድቷል', toast_saved: 'ተቀምጧል',
  toast_published: 'ታትሟል', toast_reported: 'ሪፖርቱ ተልኳል፣ እናመሰግናለን', toast_hidden: 'ልጥፉ ተደብቋል', toast_logged_out: 'ወጥተዋል',
  install_ios: '1) ከታች ያለውን የአጋራ (□↑) አዝራር ይንኩ\n2) «ወደ ዋና ማያ ገጽ ጨምር» ይምረጡ\n3) «ጨምር» ይንኩ',
  install_android: '1) የአሳሽ ምናሌውን (⋮) ይክፈቱ\n2) «መተግበሪያ ጫን» ይምረጡ\n3) «ጫን» ያረጋግጡ', install_done: 'መተግበሪያው አስቀድሞ በተጫነ ሁነታ እየሰራ ነው',
  about_text: 'PandZon 1.0 — በJony Studio የተፈጠረ አዲስ ትውልድ የቪዲዮ ማኅበራዊ አውታረ መረብ።', empty_feed: 'እስካሁን ምንም ልጥፎች የሉም። የመጀመሪያው አታሚ ይሁኑ!',
  no_notifications: 'ምንም ማሳወቂያዎች የሉም', no_conversations: 'ምንም ውይይቶች የሉም', saved_empty: 'ምንም የተቀመጡ ልጥፎች የሉም', no_posts: 'ምንም ልጥፎች የሉም',
  terms_text: 'የአጠቃቀም ውል\n\nPandZonን በመጠቀም ሌሎች ተጠቃሚዎችን ለማክበር እና ሕገወጥ ወይም የሌሎችን መብቶች የሚጥስ ይዘት ላለመለጠፍ ተስማምተዋል።\n\nደንቦቹን የሚጥስ ይዘት እና መለያዎች ያለ ማስጠንቅቂያ ሊወገዱ ይችላሉ። የመተግበሪያው ባህሪያት ደረጃ በደረጃ ይሰፋሉ።',
  privacy_text: 'የግላዊነት ፖሊሲ\n\nPandZon የተጠቃሚዎቹን የግል ውሂብ ያከብራል። በምዝገባ ወቅት የገባ መረጃ አገልግሎቱን ለመስጠት ብቻ ይጠቅማል እና ለሦስተኛ ወገኖች አይሸጥም።\n\nተጠቃሚዎች መገለጫቸውን፣ የለጠፉ ቪዲዮዎችን እና የግል ውሂባቸውን በማንኛውም ጊዜ ማርትዕ ወይም መሰረዝ ይችላሉ።',
},
hy: {
  tagline: 'Կարճ տեսանյութեր, գրառումներ և ընկերներ՝ ամեն ինչ մեկ տեղում։ Ստեղծեք հաշիվ, վերբեռնեք տեսանյութեր և կիսվեք ամբողջ աշխարհի հետ։', register: 'Գրանցվել',
  login: 'Մուտք', your_name: 'Ձեր անունը', contact_ph: 'Էլ. փոստ կամ հեռախոսահամար', username: 'Օգտանուն', password: 'Գաղտնաբառ',
  terms_name: 'Օգտագործման պայմաններ', and: 'և', privacy_name: 'Գաղտնիության քաղաքականություն', terms_tail: ' — համաձայն եմ', create_account: 'Ստեղծել հաշիվ',
  auth_note: 'Ձեր հաշիվը պահվում է սերվերի վրա՝ ձեր գրառումները, հավանումները և հաղորդագրությունները երևում են բոլոր սարքերում։',
  install_title: 'Տեղադրեք PandZon հավելվածը', install_sub: 'Գլխավոր էկրանից արագ մուտքի համար', install_btn: 'Տեղադրել', your_story: 'Ձեր պատմությունը',
  notifications: 'Ծանուցումներ', messages: 'Հաղորդագրություններ', messages_hint: 'Նոր զրույց սկսելու համար ընտրեք օգտատիրոջը նրա պրոֆիլից',
  message_ph: 'Գրեք հաղորդագրություն...', search_ph: 'Որոնել...', search_hint: 'Մուտքագրեք օգտանուն կամ #հեշթեգ', settings: 'Կարգավորումներ',
  account: 'Հաշվի տվյալներ', edit_profile: 'Խմբագրել պրոֆիլը', dark_mode: 'Մուգ ռեժիմ', language: 'Լեզու', install_app: 'Տեղադրել հավելվածը',
  about: 'Հավելվածի մասին', logout: 'Դուրս գալ', live_title: 'Ուղիղ եթերը շուտով',
  live_text: 'Ուղիղ հեռարձակումը կհայտնվի հաջորդ փուլում։ Առայժմ հրապարակեք տեսանյութեր և պատմություններ։', back: 'Հետ', create: 'Ստեղծել',
  upload_post: 'Վերբեռնել գրառում', upload_reel: 'Վերբեռնել տեսանյութ (Reels)', add_story: 'Ավելացնել պատմություն', go_live: 'Ուղիղ եթեր', soon: 'Շուտով',
  caption_ph: 'Գրեք մակագրություն... #հեշթեգ', publish: 'Հրապարակել', comments: 'Մեկնաբանություններ', comment_ph: 'Գրեք մեկնաբանություն...', save: 'Պահպանել',
  copy_link: 'Պատճենել հղումը', not_interested: 'Չի հետաքրքրում', report: 'Բողոքել', bio: 'Կենսագրություն', phone: 'Հեռախոսահամար', avatar_color: 'Ավատարի գույն',
  save_btn: 'Պահպանել', likes_word: 'հավանում', view_comments: 'Տեսնել մեկնաբանությունները', follow: 'Հետևել', following_btn: 'Հետևում եք',
  message_btn: 'Հաղորդագրություն', posts_w: 'գրառում', followers_w: 'հետևորդ', following_w: 'հետևում', reply: 'Պատասխանել', photo: '📷 Լուսանկար',
  video: '🎥 Տեսանյութ', online: 'առցանց', notif_like: 'հավանեց ձեր գրառումը', notif_reaction: 'արձագանքեց ձեր գրառմանը', notif_comment: 'մեկնաբանեց ձեր գրառումը',
  notif_reply: 'պատասխանեց ձեր մեկնաբանությանը', notif_follow: 'սկսեց հետևել ձեզ', err_missing: 'Լրացրեք բոլոր դաշտերը',
  err_terms: 'Շարունակելու համար նշեք համաձայնությունը պայմանների հետ', err_invalid_contact: 'Մուտքագրեք վավեր էլ. փոստ կամ հեռախոսահամար։',
  err_username_taken: 'Այս օգտանունը զբաղված է', err_email_taken: 'Այս էլ. փոստն արդեն գրանցված է', err_phone_taken: 'Այս հեռախոսահամարն արդեն գրանցված է',
  err_invalid_username: 'Օգտանուն՝ 3-30 նիշ, տառեր/թվեր/կետեր', err_weak_password: 'Գաղտնաբառը պետք է լինի առնվազն 6 նիշ',
  err_invalid_credentials: 'Սխալ օգտանուն կամ գաղտնաբառ', err_generic: 'Ինչ-որ բան սխալ գնաց, փորձեք կրկին', toast_copied: 'Հղումը պատճենվեց',
  toast_saved: 'Պահպանվեց', toast_published: 'Հրապարակվեց', toast_reported: 'Բողոքն ուղարկվեց, շնորհակալություն', toast_hidden: 'Գրառումը թաքցվեց',
  toast_logged_out: 'Դուրս եկաք', install_ios: '1) Սեղմեք «Կիսվել» (□↑) կոճակը ներքևում\n2) Ընտրեք «Ավելացնել գլխավոր էկրանին»\n3) Սեղմեք «Ավելացնել»',
  install_android: '1) Բացեք դիտարկիչի ընտրացանկը (⋮)\n2) Ընտրեք «Տեղադրել հավելվածը»\n3) Հաստատեք «Տեղադրել»',
  install_done: 'Հավելվածն արդեն աշխատում է տեղադրված ռեժիմով', about_text: 'PandZon 1.0 — նոր սերնդի տեսասոցիալական ցանց Jony Studio-ից։',
  empty_feed: 'Դեռ գրառումներ չկան։ Եղեք առաջինը, ով կհրապարակի։', no_notifications: 'Ծանուցումներ չկան', no_conversations: 'Զրույցներ չկան',
  saved_empty: 'Պահպանված գրառումներ չկան', no_posts: 'Գրառումներ չկան',
  terms_text: 'Օգտագործման պայմաններ\n\nՕգտագործելով PandZon-ը՝ դուք համաձայնում եք հարգել այլ օգտատերերին և չհրապարակել անօրինական կամ այլոց իրավունքները խախտող բովանդակություն։\n\nԿանոնները խախտող բովանդակությունն ու հաշիվները կարող են հեռացվել առանց նախազգուշացման։ Հավելվածի հնարավորություններն ընդլայնվում են փուլ առ փուլ։',
  privacy_text: 'Գաղտնիության քաղաքականություն\n\nPandZon-ը հարգում է իր օգտատերերի անձնական տվյալները։ Գրանցման ժամանակ մուտքագրված տեղեկատվությունը օգտագործվում է միայն ծառայությունը մատուցելու համար և չի վաճառվում երրորդ անձանց։\n\nՕգտատերերը կարող են ցանկացած պահի խմբագրել կամ ջնջել իրենց պրոֆիլը, հրապարակված տեսանյութերը և անձնական տվյալները։',
},
be: {
  tagline: 'Кароткія відэа, пасты і сябры — усё ў адным месцы. Стварыце акаўнт, загружайце відэа і дзяліцеся з усім светам.', register: 'Рэгістрацыя',
  login: 'Увайсці', your_name: 'Ваша імя', contact_ph: 'Email або нумар тэлефона', username: 'Імя карыстальніка', password: 'Пароль',
  terms_name: 'Умовы выкарыстання', and: 'і', privacy_name: 'Палітыку прыватнасці', terms_tail: ' — я згодны', create_account: 'Стварыць акаўнт',
  auth_note: 'Ваш акаўнт захоўваецца на серверы: пасты, лайкі і паведамленні бачныя на ўсіх прыладах.', install_title: 'Усталюйце дадатак PandZon',
  install_sub: 'Для хуткага доступу з галоўнага экрана', install_btn: 'Усталяваць', your_story: 'Ваша гісторыя', notifications: 'Апавяшчэнні',
  messages: 'Паведамленні', messages_hint: 'Каб пачаць новую размову, выберыце карыстальніка ў яго профілі', message_ph: 'Напішыце паведамленне...',
  search_ph: 'Пошук...', search_hint: 'Увядзіце імя карыстальніка або #хештэг', settings: 'Налады', account: 'Дадзеныя акаўнта', edit_profile: 'Рэдагаваць профіль',
  dark_mode: 'Цёмная тэма', language: 'Мова', install_app: 'Усталяваць дадатак', about: 'Пра дадатак', logout: 'Выйсці', live_title: 'Эфір ужо хутка',
  live_text: 'Прамыя эфіры з’явяцца на наступным этапе. Пакуль публікуйце відэа і гісторыі!', back: 'Назад', create: 'Стварыць', upload_post: 'Загрузіць пост',
  upload_reel: 'Загрузіць відэа (Reels)', add_story: 'Дадаць гісторыю', go_live: 'Прамы эфір', soon: 'Хутка', caption_ph: 'Подпіс... #хештэг',
  publish: 'Апублікаваць', comments: 'Каментарыі', comment_ph: 'Напішыце каментарый...', save: 'Захаваць', copy_link: 'Капіяваць спасылку',
  not_interested: 'Не цікава', report: 'Паскардзіцца', bio: 'Пра сябе', phone: 'Нумар тэлефона', avatar_color: 'Колер аватара', save_btn: 'Захаваць',
  likes_word: 'лайкаў', view_comments: 'Глядзець каментарыі', follow: 'Падпісацца', following_btn: 'Вы падпісаны', message_btn: 'Паведамленне', posts_w: 'пастоў',
  followers_w: 'падпісчыкаў', following_w: 'падпісак', reply: 'Адказаць', photo: '📷 Фота', video: '🎥 Відэа', online: 'у сетцы', notif_like: 'ацаніў(ла) ваш пост',
  notif_reaction: 'адрэагаваў(ла) на ваш пост', notif_comment: 'пракаментаваў(ла) ваш пост', notif_reply: 'адказаў(ла) на ваш каментарый',
  notif_follow: 'падпісаўся(лася) на вас', err_missing: 'Запоўніце ўсе палі', err_terms: 'Адзначце згоду з умовамі, каб працягнуць',
  err_invalid_contact: 'Увядзіце карэктны email або нумар тэлефона.', err_username_taken: 'Гэта імя карыстальніка занятае',
  err_email_taken: 'Гэты email ужо зарэгістраваны', err_phone_taken: 'Гэты нумар тэлефона ўжо зарэгістраваны',
  err_invalid_username: 'Імя карыстальніка: 3-30 сімвалаў, літары/лічбы/кропкі', err_weak_password: 'Пароль — мінімум 6 сімвалаў',
  err_invalid_credentials: 'Няправільнае імя карыстальніка або пароль', err_generic: 'Нешта пайшло не так, паспрабуйце яшчэ раз',
  toast_copied: 'Спасылка скапіяваная', toast_saved: 'Захавана', toast_published: 'Апублікавана', toast_reported: 'Скарга адпраўлена, дзякуй',
  toast_hidden: 'Пост схаваны', toast_logged_out: 'Вы выйшлі',
  install_ios: '1) Націсніце кнопку «Падзяліцца» (□↑) унізе\n2) Выберыце «На экран Дамоў»\n3) Націсніце «Дадаць»',
  install_android: '1) Адкрыйце меню браўзера (⋮)\n2) Выберыце «Усталяваць дадатак»\n3) Пацвердзіце «Усталяваць»',
  install_done: 'Дадатак ужо запушчаны ва ўсталяваным рэжыме', about_text: 'PandZon 1.0 — відэасацыяльная сетка новага пакалення ад Jony Studio.',
  empty_feed: 'Пастоў пакуль няма. Апублікуйце першым!', no_notifications: 'Няма апавяшчэнняў', no_conversations: 'Няма размоў',
  saved_empty: 'Няма захаваных пастоў', no_posts: 'Няма пастоў',
  terms_text: 'Умовы выкарыстання\n\nВыкарыстоўваючы PandZon, вы пагаджаецеся паважаць іншых карыстальнікаў і не публікаваць кантэнт, які парушае закон або правы іншых людзей.\n\nКантэнт і акаўнты, якія парушаюць правілы, могуць быць выдалены без папярэджання. Магчымасці дадатку пашыраюцца паэтапна.',
  privacy_text: 'Палітыка прыватнасці\n\nPandZon паважае асабістыя дадзеныя карыстальнікаў. Інфармацыя, уведзеная пры рэгістрацыі, выкарыстоўваецца толькі для надання паслугі і не прадаецца трэцім асобам.\n\nКарыстальнік можа ў любы час змяніць або выдаліць свой профіль, апублікаваныя відэа і асабістыя дадзеныя.',
},
bn: {
  tagline: 'ছোট ভিডিও, পোস্ট এবং বন্ধুরা — সব এক জায়গায়। অ্যাকাউন্ট তৈরি করুন, ভিডিও আপলোড করুন এবং সারা বিশ্বের সাথে শেয়ার করুন।', register: 'সাইন আপ',
  login: 'লগ ইন', your_name: 'আপনার নাম', contact_ph: 'ইমেইল বা ফোন নম্বর', username: 'ব্যবহারকারীর নাম', password: 'পাসওয়ার্ড', terms_name: 'ব্যবহারের শর্তাবলী',
  and: 'এবং', privacy_name: 'গোপনীয়তা নীতি', terms_tail: ' — আমি সম্মত', create_account: 'অ্যাকাউন্ট তৈরি করুন',
  auth_note: 'আপনার অ্যাকাউন্ট সার্ভারে সংরক্ষিত থাকে: আপনার পোস্ট, লাইক এবং বার্তা সব ডিভাইসে দেখা যায়।', install_title: 'PandZon অ্যাপ ইনস্টল করুন',
  install_sub: 'হোম স্ক্রিন থেকে দ্রুত অ্যাক্সেসের জন্য', install_btn: 'ইনস্টল', your_story: 'আপনার গল্প', notifications: 'বিজ্ঞপ্তি', messages: 'বার্তা',
  messages_hint: 'নতুন কথোপকথন শুরু করতে প্রোফাইল থেকে একজন ব্যবহারকারী বেছে নিন', message_ph: 'বার্তা লিখুন...', search_ph: 'খুঁজুন...',
  search_hint: 'ব্যবহারকারীর নাম বা #হ্যাশট্যাগ লিখুন', settings: 'সেটিংস', account: 'অ্যাকাউন্টের বিবরণ', edit_profile: 'প্রোফাইল সম্পাদনা',
  dark_mode: 'ডার্ক মোড', language: 'ভাষা', install_app: 'অ্যাপ ইনস্টল করুন', about: 'অ্যাপ সম্পর্কে', logout: 'লগ আউট', live_title: 'লাইভ শীঘ্রই আসছে',
  live_text: 'লাইভ স্ট্রিমিং পরবর্তী ধাপে আসবে। আপাতত ভিডিও এবং গল্প পোস্ট করুন!', back: 'পিছনে', create: 'তৈরি করুন', upload_post: 'পোস্ট আপলোড',
  upload_reel: 'ভিডিও আপলোড (Reels)', add_story: 'গল্প যোগ করুন', go_live: 'লাইভ যান', soon: 'শীঘ্রই', caption_ph: 'ক্যাপশন লিখুন... #হ্যাশট্যাগ',
  publish: 'প্রকাশ করুন', comments: 'মন্তব্য', comment_ph: 'মন্তব্য লিখুন...', save: 'সংরক্ষণ', copy_link: 'লিঙ্ক কপি করুন', not_interested: 'আগ্রহী নই',
  report: 'রিপোর্ট', bio: 'বায়ো', phone: 'ফোন নম্বর', avatar_color: 'অবতারের রঙ', save_btn: 'সংরক্ষণ', likes_word: 'লাইক', view_comments: 'মন্তব্য দেখুন',
  follow: 'ফলো করুন', following_btn: 'ফলো করছেন', message_btn: 'বার্তা', posts_w: 'পোস্ট', followers_w: 'ফলোয়ার', following_w: 'ফলোইং', reply: 'উত্তর',
  photo: '📷 ছবি', video: '🎥 ভিডিও', online: 'অনলাইন', notif_like: 'আপনার পোস্টে লাইক দিয়েছেন', notif_reaction: 'আপনার পোস্টে প্রতিক্রিয়া দিয়েছেন',
  notif_comment: 'আপনার পোস্টে মন্তব্য করেছেন', notif_reply: 'আপনার মন্তব্যের উত্তর দিয়েছেন', notif_follow: 'আপনাকে ফলো করা শুরু করেছেন',
  err_missing: 'সব ঘর পূরণ করুন', err_terms: 'চালিয়ে যেতে শর্তাবলীতে সম্মতি চিহ্নিত করুন', err_invalid_contact: 'সঠিক ইমেইল বা ফোন নম্বর দিন।',
  err_username_taken: 'এই ব্যবহারকারীর নাম নেওয়া হয়েছে', err_email_taken: 'এই ইমেইল ইতিমধ্যে নিবন্ধিত', err_phone_taken: 'এই ফোন নম্বর ইতিমধ্যে নিবন্ধিত',
  err_invalid_username: 'ব্যবহারকারীর নাম: 3-30 অক্ষর, অক্ষর/সংখ্যা/বিন্দু', err_weak_password: 'পাসওয়ার্ড কমপক্ষে 6 অক্ষরের হতে হবে',
  err_invalid_credentials: 'ব্যবহারকারীর নাম বা পাসওয়ার্ড ভুল', err_generic: 'কিছু ভুল হয়েছে, আবার চেষ্টা করুন', toast_copied: 'লিঙ্ক কপি হয়েছে',
  toast_saved: 'সংরক্ষিত', toast_published: 'প্রকাশিত', toast_reported: 'রিপোর্ট পাঠানো হয়েছে, ধন্যবাদ', toast_hidden: 'পোস্ট লুকানো হয়েছে',
  toast_logged_out: 'লগ আউট হয়েছে', install_ios: '1) নিচের শেয়ার বোতাম (□↑) চাপুন\n2) «হোম স্ক্রিনে যোগ করুন» বেছে নিন\n3) «যোগ করুন» চাপুন',
  install_android: '1) ব্রাউজার মেনু (⋮) খুলুন\n2) «অ্যাপ ইনস্টল করুন» বেছে নিন\n3) «ইনস্টল» নিশ্চিত করুন', install_done: 'অ্যাপটি ইতিমধ্যে ইনস্টল মোডে চলছে',
  about_text: 'PandZon 1.0 — Jony Studio-এর নতুন প্রজন্মের ভিডিও সোশ্যাল নেটওয়ার্ক।', empty_feed: 'এখনও কোনো পোস্ট নেই। প্রথম প্রকাশক হোন!',
  no_notifications: 'কোনো বিজ্ঞপ্তি নেই', no_conversations: 'কোনো কথোপকথন নেই', saved_empty: 'কোনো সংরক্ষিত পোস্ট নেই', no_posts: 'কোনো পোস্ট নেই',
  terms_text: 'ব্যবহারের শর্তাবলী\n\nPandZon ব্যবহার করে আপনি অন্য ব্যবহারকারীদের সম্মান করতে এবং অবৈধ বা অন্যের অধিকার লঙ্ঘন করে এমন বিষয়বস্তু পোস্ট না করতে সম্মত হন।\n\nনিয়ম ভঙ্গকারী বিষয়বস্তু এবং অ্যাকাউন্ট সতর্কতা ছাড়াই সরানো হতে পারে। অ্যাপের বৈশিষ্ট্য ধাপে ধাপে বাড়ানো হয়।',
  privacy_text: 'গোপনীয়তা নীতি\n\nPandZon তার ব্যবহারকারীদের ব্যক্তিগত তথ্যের সম্মান করে। নিবন্ধনের সময় দেওয়া তথ্য শুধুমাত্র সেবা প্রদানের জন্য ব্যবহৃত হয় এবং তৃতীয় পক্ষের কাছে বিক্রি করা হয় না।\n\nব্যবহারকারীরা যেকোনো সময় তাদের প্রোফাইল, পোস্ট করা ভিডিও এবং ব্যক্তিগত তথ্য সম্পাদনা বা মুছে ফেলতে পারেন।',
},
bs: {
  tagline: 'Kratki videi, objave i prijatelji — sve na jednom mjestu. Napravite račun, otpremajte videe i dijelite ih s cijelim svijetom.',
  register: 'Registracija', login: 'Prijava', your_name: 'Vaše ime', contact_ph: 'Email ili broj telefona', username: 'Korisničko ime', password: 'Lozinka',
  terms_name: 'Uslovi korištenja', and: 'i', privacy_name: 'Politiku privatnosti', terms_tail: ' — slažem se', create_account: 'Napravi račun',
  auth_note: 'Vaš račun se čuva na serveru: vaše objave, lajkovi i poruke vide se na svim uređajima.', install_title: 'Instalirajte aplikaciju PandZon',
  install_sub: 'Za brzi pristup s početnog ekrana', install_btn: 'Instaliraj', your_story: 'Vaša priča', notifications: 'Obavještenja', messages: 'Poruke',
  messages_hint: 'Da započnete novi razgovor, izaberite korisnika iz njegovog profila', message_ph: 'Napišite poruku...', search_ph: 'Pretraga...',
  search_hint: 'Upišite korisničko ime ili #hashtag', settings: 'Postavke', account: 'Podaci računa', edit_profile: 'Uredi profil', dark_mode: 'Tamni režim',
  language: 'Jezik', install_app: 'Instaliraj aplikaciju', about: 'O aplikaciji', logout: 'Odjava', live_title: 'Uživo uskoro',
  live_text: 'Prenos uživo dolazi u sljedećoj fazi. Za sada objavljujte videe i priče!', back: 'Nazad', create: 'Kreiraj', upload_post: 'Otpremi objavu',
  upload_reel: 'Otpremi video (Reels)', add_story: 'Dodaj priču', go_live: 'Idi uživo', soon: 'Uskoro', caption_ph: 'Napišite opis... #hashtag', publish: 'Objavi',
  comments: 'Komentari', comment_ph: 'Napišite komentar...', save: 'Sačuvaj', copy_link: 'Kopiraj link', not_interested: 'Ne zanima me', report: 'Prijavi',
  bio: 'Bio', phone: 'Broj telefona', avatar_color: 'Boja avatara', save_btn: 'Sačuvaj', likes_word: 'lajkova', view_comments: 'Pogledaj komentare',
  follow: 'Zaprati', following_btn: 'Pratiš', message_btn: 'Poruka', posts_w: 'objava', followers_w: 'pratilaca', following_w: 'praćenja', reply: 'Odgovori',
  photo: '📷 Fotografija', video: '🎥 Video', online: 'na mreži', notif_like: 'je lajkovao vašu objavu', notif_reaction: 'je reagovao na vašu objavu',
  notif_comment: 'je komentarisao vašu objavu', notif_reply: 'je odgovorio na vaš komentar', notif_follow: 'vas je počeo pratiti',
  err_missing: 'Popunite sva polja', err_terms: 'Označite saglasnost s uslovima da nastavite', err_invalid_contact: 'Unesite ispravan email ili broj telefona.',
  err_username_taken: 'Ovo korisničko ime je zauzeto', err_email_taken: 'Ovaj email je već registrovan', err_phone_taken: 'Ovaj broj telefona je već registrovan',
  err_invalid_username: 'Korisničko ime: 3-30 znakova, slova/cifre/tačke', err_weak_password: 'Lozinka mora imati najmanje 6 znakova',
  err_invalid_credentials: 'Pogrešno korisničko ime ili lozinka', err_generic: 'Nešto je pošlo po zlu, pokušajte ponovo', toast_copied: 'Link kopiran',
  toast_saved: 'Sačuvano', toast_published: 'Objavljeno', toast_reported: 'Prijava poslata, hvala', toast_hidden: 'Objava sakrivena',
  toast_logged_out: 'Odjavljeni ste', install_ios: '1) Dodirnite dugme Dijeli (□↑) na dnu\n2) Izaberite «Dodaj na početni ekran»\n3) Dodirnite «Dodaj»',
  install_android: '1) Otvorite meni preglednika (⋮)\n2) Izaberite «Instaliraj aplikaciju»\n3) Potvrdite «Instaliraj»',
  install_done: 'Aplikacija već radi u instaliranom režimu', about_text: 'PandZon 1.0 — video društvena mreža nove generacije od Jony Studija.',
  empty_feed: 'Još nema objava. Budite prvi koji objavljuje!', no_notifications: 'Nema obavještenja', no_conversations: 'Nema razgovora',
  saved_empty: 'Nema sačuvanih objava', no_posts: 'Nema objava',
  terms_text: 'Uslovi korištenja\n\nKorištenjem PandZon-a pristajete da poštujete druge korisnike i da ne objavljujete sadržaj koji je nezakonit ili krši prava drugih.\n\nSadržaj i računi koji krše pravila mogu biti uklonjeni bez upozorenja. Funkcije aplikacije se proširuju korak po korak.',
  privacy_text: 'Politika privatnosti\n\nPandZon poštuje lične podatke svojih korisnika. Informacije unesene pri registraciji koriste se samo za pružanje usluge i ne prodaju se trećim stranama.\n\nKorisnici mogu u bilo kom trenutku urediti ili izbrisati svoj profil, objavljene videe i lične podatke.',
},
hr: {
  tagline: 'Kratki videozapisi, objave i prijatelji — sve na jednom mjestu. Izradite račun, prenesite videozapise i dijelite ih s cijelim svijetom.',
  register: 'Registracija', login: 'Prijava', your_name: 'Vaše ime', contact_ph: 'E-pošta ili broj telefona', username: 'Korisničko ime', password: 'Lozinka',
  terms_name: 'Uvjeti korištenja', and: 'i', privacy_name: 'Pravila privatnosti', terms_tail: ' — slažem se', create_account: 'Izradi račun',
  auth_note: 'Vaš račun pohranjen je na poslužitelju: vaše objave, oznake „sviđa mi se” i poruke vide se na svim uređajima.',
  install_title: 'Instalirajte aplikaciju PandZon', install_sub: 'Za brzi pristup s početnog zaslona', install_btn: 'Instaliraj', your_story: 'Vaša priča',
  notifications: 'Obavijesti', messages: 'Poruke', messages_hint: 'Za početak novog razgovora odaberite korisnika iz njegova profila',
  message_ph: 'Napišite poruku...', search_ph: 'Pretraži...', search_hint: 'Upišite korisničko ime ili #hashtag', settings: 'Postavke', account: 'Podaci o računu',
  edit_profile: 'Uredi profil', dark_mode: 'Tamni način', language: 'Jezik', install_app: 'Instaliraj aplikaciju', about: 'O aplikaciji', logout: 'Odjava',
  live_title: 'Uživo uskoro stiže', live_text: 'Prijenos uživo stiže u sljedećoj fazi. Za sada objavljujte videozapise i priče!', back: 'Natrag', create: 'Izradi',
  upload_post: 'Prenesi objavu', upload_reel: 'Prenesi videozapis (Reels)', add_story: 'Dodaj priču', go_live: 'Idi uživo', soon: 'Uskoro',
  caption_ph: 'Napišite opis... #hashtag', publish: 'Objavi', comments: 'Komentari', comment_ph: 'Napišite komentar...', save: 'Spremi',
  copy_link: 'Kopiraj poveznicu', not_interested: 'Ne zanima me', report: 'Prijavi', bio: 'Bio', phone: 'Broj telefona', avatar_color: 'Boja avatara',
  save_btn: 'Spremi', likes_word: 'oznaka „sviđa mi se”', view_comments: 'Pogledaj komentare', follow: 'Prati', following_btn: 'Pratiš', message_btn: 'Poruka',
  posts_w: 'objava', followers_w: 'pratitelja', following_w: 'praćenja', reply: 'Odgovori', photo: '📷 Fotografija', video: '🎥 Videozapis', online: 'na mreži',
  notif_like: 'označio je vaš post sa „sviđa mi se”', notif_reaction: 'reagirao je na vašu objavu', notif_comment: 'komentirao je vašu objavu',
  notif_reply: 'odgovorio je na vaš komentar', notif_follow: 'počeo vas je pratiti', err_missing: 'Ispunite sva polja',
  err_terms: 'Označite pristanak na uvjete za nastavak', err_invalid_contact: 'Unesite ispravnu e-poštu ili broj telefona.',
  err_username_taken: 'Ovo korisničko ime je zauzeto', err_email_taken: 'Ova e-pošta već je registrirana', err_phone_taken: 'Ovaj broj telefona već je registriran',
  err_invalid_username: 'Korisničko ime: 3-30 znakova, slova/brojevi/točke', err_weak_password: 'Lozinka mora imati najmanje 6 znakova',
  err_invalid_credentials: 'Pogrešno korisničko ime ili lozinka', err_generic: 'Nešto je pošlo po zlu, pokušajte ponovno', toast_copied: 'Poveznica kopirana',
  toast_saved: 'Spremljeno', toast_published: 'Objavljeno', toast_reported: 'Prijava poslana, hvala', toast_hidden: 'Objava skrivena',
  toast_logged_out: 'Odjavljeni ste', install_ios: '1) Dodirnite gumb Dijeli (□↑) pri dnu\n2) Odaberite «Dodaj na početni zaslon»\n3) Dodirnite «Dodaj»',
  install_android: '1) Otvorite izbornik preglednika (⋮)\n2) Odaberite «Instaliraj aplikaciju»\n3) Potvrdite «Instaliraj»',
  install_done: 'Aplikacija već radi u instaliranom načinu', about_text: 'PandZon 1.0 — video društvena mreža nove generacije tvrtke Jony Studio.',
  empty_feed: 'Još nema objava. Budite prvi koji objavljuje!', no_notifications: 'Nema obavijesti', no_conversations: 'Nema razgovora',
  saved_empty: 'Nema spremljenih objava', no_posts: 'Nema objava',
  terms_text: 'Uvjeti korištenja\n\nKorištenjem PandZon-a pristajete poštovati druge korisnike i ne objavljivati sadržaj koji je nezakonit ili krši prava drugih.\n\nSadržaj i računi koji krše pravila mogu se ukloniti bez upozorenja. Značajke aplikacije proširuju se korak po korak.',
  privacy_text: 'Pravila privatnosti\n\nPandZon poštuje osobne podatke svojih korisnika. Informacije unesene pri registraciji koriste se samo za pružanje usluge i ne prodaju se trećim stranama.\n\nKorisnici mogu u bilo kojem trenutku urediti ili izbrisati svoj profil, objavljene videozapise i osobne podatke.',
},
cs: {
  tagline: 'Krátká videa, příspěvky a přátelé — vše na jednom místě. Vytvořte si účet, nahrávejte videa a sdílejte je s celým světem.', register: 'Registrovat se',
  login: 'Přihlásit se', your_name: 'Vaše jméno', contact_ph: 'E-mail nebo telefonní číslo', username: 'Uživatelské jméno', password: 'Heslo',
  terms_name: 'Podmínky použití', and: 'a', privacy_name: 'Zásady ochrany osobních údajů', terms_tail: ' — souhlasím', create_account: 'Vytvořit účet',
  auth_note: 'Váš účet je uložen na serveru: vaše příspěvky, lajky a zprávy se zobrazují na všech zařízeních.', install_title: 'Nainstalujte si aplikaci PandZon',
  install_sub: 'Pro rychlý přístup z plochy', install_btn: 'Instalovat', your_story: 'Váš příběh', notifications: 'Oznámení', messages: 'Zprávy',
  messages_hint: 'Chcete-li zahájit nový chat, vyberte uživatele z jeho profilu', message_ph: 'Napište zprávu...', search_ph: 'Hledat...',
  search_hint: 'Zadejte uživatelské jméno nebo #hashtag', settings: 'Nastavení', account: 'Údaje o účtu', edit_profile: 'Upravit profil', dark_mode: 'Tmavý režim',
  language: 'Jazyk', install_app: 'Instalovat aplikaci', about: 'O aplikaci', logout: 'Odhlásit se', live_title: 'Živé vysílání již brzy',
  live_text: 'Živé vysílání přijde v další fázi. Zatím publikujte videa a příběhy!', back: 'Zpět', create: 'Vytvořit', upload_post: 'Nahrát příspěvek',
  upload_reel: 'Nahrát video (Reels)', add_story: 'Přidat příběh', go_live: 'Vysílat živě', soon: 'Brzy', caption_ph: 'Napište popisek... #hashtag',
  publish: 'Publikovat', comments: 'Komentáře', comment_ph: 'Napište komentář...', save: 'Uložit', copy_link: 'Kopírovat odkaz', not_interested: 'Nemám zájem',
  report: 'Nahlásit', bio: 'Bio', phone: 'Telefonní číslo', avatar_color: 'Barva avataru', save_btn: 'Uložit', likes_word: 'lajků',
  view_comments: 'Zobrazit komentáře', follow: 'Sledovat', following_btn: 'Sledujete', message_btn: 'Zpráva', posts_w: 'příspěvků', followers_w: 'sledujících',
  following_w: 'sledovaných', reply: 'Odpovědět', photo: '📷 Fotka', video: '🎥 Video', online: 'online', notif_like: 'dal(a) lajk vašemu příspěvku',
  notif_reaction: 'reagoval(a) na váš příspěvek', notif_comment: 'okomentoval(a) váš příspěvek', notif_reply: 'odpověděl(a) na váš komentář',
  notif_follow: 'vás začal(a) sledovat', err_missing: 'Vyplňte všechna pole', err_terms: 'Pro pokračování označte souhlas s podmínkami',
  err_invalid_contact: 'Zadejte platný e-mail nebo telefonní číslo.', err_username_taken: 'Toto uživatelské jméno je obsazeno',
  err_email_taken: 'Tento e-mail je již registrován', err_phone_taken: 'Toto telefonní číslo je již registrováno',
  err_invalid_username: 'Uživatelské jméno: 3-30 znaků, písmena/číslice/tečky', err_weak_password: 'Heslo musí mít alespoň 6 znaků',
  err_invalid_credentials: 'Nesprávné uživatelské jméno nebo heslo', err_generic: 'Něco se pokazilo, zkuste to znovu', toast_copied: 'Odkaz zkopírován',
  toast_saved: 'Uloženo', toast_published: 'Publikováno', toast_reported: 'Hlášení odesláno, děkujeme', toast_hidden: 'Příspěvek skryt',
  toast_logged_out: 'Odhlášeni', install_ios: '1) Klepněte na tlačítko Sdílet (□↑) dole\n2) Vyberte «Přidat na plochu»\n3) Klepněte na «Přidat»',
  install_android: '1) Otevřete nabídku prohlížeče (⋮)\n2) Vyberte «Instalovat aplikaci»\n3) Potvrďte «Instalovat»',
  install_done: 'Aplikace již běží v nainstalovaném režimu', about_text: 'PandZon 1.0 — videosociální síť nové generace od Jony Studio.',
  empty_feed: 'Zatím žádné příspěvky. Publikujte jako první!', no_notifications: 'Žádná oznámení', no_conversations: 'Žádné konverzace',
  saved_empty: 'Žádné uložené příspěvky', no_posts: 'Žádné příspěvky',
  terms_text: 'Podmínky použití\n\nPoužíváním PandZon souhlasíte s tím, že budete respektovat ostatní uživatele a nebudete publikovat obsah, který je nezákonný nebo porušuje práva ostatních.\n\nObsah a účty porušující pravidla mohou být odstraněny bez varování. Funkce aplikace se rozšiřují krok za krokem.',
  privacy_text: 'Zásady ochrany osobních údajů\n\nPandZon respektuje osobní údaje svých uživatelů. Informace zadané při registraci jsou používány pouze k poskytování služby a nejsou prodávány třetím stranám.\n\nUživatelé mohou kdykoli upravit nebo smazat svůj profil, publikovaná videa a osobní údaje.',
},
da: {
  tagline: 'Korte videoer, opslag og venner — alt samlet ét sted. Opret en konto, upload videoer og del dem med hele verden.', register: 'Tilmeld',
  login: 'Log ind', your_name: 'Dit navn', contact_ph: 'E-mail eller telefonnummer', username: 'Brugernavn', password: 'Adgangskode', terms_name: 'Brugsvilkår',
  and: 'og', privacy_name: 'Privatlivspolitik', terms_tail: ' — jeg accepterer', create_account: 'Opret konto',
  auth_note: 'Din konto gemmes på serveren: dine opslag, likes og beskeder vises på alle enheder.', install_title: 'Installer PandZon-appen',
  install_sub: 'For hurtig adgang fra startskærmen', install_btn: 'Installer', your_story: 'Din historie', notifications: 'Notifikationer', messages: 'Beskeder',
  messages_hint: 'For at starte en ny chat skal du vælge en bruger fra vedkommendes profil', message_ph: 'Skriv en besked...', search_ph: 'Søg...',
  search_hint: 'Skriv et brugernavn eller #hashtag', settings: 'Indstillinger', account: 'Kontooplysninger', edit_profile: 'Rediger profil',
  dark_mode: 'Mørk tilstand', language: 'Sprog', install_app: 'Installer appen', about: 'Om appen', logout: 'Log ud', live_title: 'Live kommer snart',
  live_text: 'Livestreaming kommer i næste fase. Læg indtil videre videoer og historier op!', back: 'Tilbage', create: 'Opret', upload_post: 'Upload opslag',
  upload_reel: 'Upload video (Reels)', add_story: 'Tilføj historie', go_live: 'Gå live', soon: 'Snart', caption_ph: 'Skriv en billedtekst... #hashtag',
  publish: 'Offentliggør', comments: 'Kommentarer', comment_ph: 'Skriv en kommentar...', save: 'Gem', copy_link: 'Kopiér link', not_interested: 'Ikke interesseret',
  report: 'Rapportér', bio: 'Bio', phone: 'Telefonnummer', avatar_color: 'Avatarfarve', save_btn: 'Gem', likes_word: 'likes', view_comments: 'Se kommentarer',
  follow: 'Følg', following_btn: 'Følger', message_btn: 'Besked', posts_w: 'opslag', followers_w: 'følgere', following_w: 'følger', reply: 'Svar', photo: '📷 Foto',
  video: '🎥 Video', online: 'online', notif_like: 'kunne lide dit opslag', notif_reaction: 'reagerede på dit opslag', notif_comment: 'kommenterede dit opslag',
  notif_reply: 'svarede på din kommentar', notif_follow: 'begyndte at følge dig', err_missing: 'Udfyld alle felter',
  err_terms: 'Markér accept af vilkårene for at fortsætte', err_invalid_contact: 'Indtast en gyldig e-mail eller et gyldigt telefonnummer.',
  err_username_taken: 'Dette brugernavn er optaget', err_email_taken: 'Denne e-mail er allerede registreret',
  err_phone_taken: 'Dette telefonnummer er allerede registreret', err_invalid_username: 'Brugernavn: 3-30 tegn, bogstaver/tal/punktummer',
  err_weak_password: 'Adgangskoden skal være mindst 6 tegn', err_invalid_credentials: 'Forkert brugernavn eller adgangskode',
  err_generic: 'Noget gik galt, prøv igen', toast_copied: 'Link kopieret', toast_saved: 'Gemt', toast_published: 'Offentliggjort',
  toast_reported: 'Rapport sendt, tak', toast_hidden: 'Opslag skjult', toast_logged_out: 'Logget ud',
  install_ios: '1) Tryk på Del-knappen (□↑) nederst\n2) Vælg «Føj til hjemmeskærm»\n3) Tryk på «Tilføj»',
  install_android: '1) Åbn browsermenuen (⋮)\n2) Vælg «Installer app»\n3) Bekræft «Installer»', install_done: 'Appen kører allerede i installeret tilstand',
  about_text: 'PandZon 1.0 — et nyt generations videonetværk fra Jony Studio.', empty_feed: 'Ingen opslag endnu. Vær den første til at offentliggøre!',
  no_notifications: 'Ingen notifikationer', no_conversations: 'Ingen samtaler', saved_empty: 'Ingen gemte opslag', no_posts: 'Ingen opslag',
  terms_text: 'Brugsvilkår\n\nVed at bruge PandZon accepterer du at respektere andre brugere og ikke at offentliggøre indhold, der er ulovligt eller krænker andres rettigheder.\n\nIndhold og konti, der bryder reglerne, kan fjernes uden varsel. Appens funktioner udvides trin for trin.',
  privacy_text: 'Privatlivspolitik\n\nPandZon respekterer sine brugeres personoplysninger. Oplysninger, der indtastes ved registrering, bruges kun til at levere tjenesten og sælges ikke til tredjeparter.\n\nBrugere kan til enhver tid redigere eller slette deres profil, offentliggjorte videoer og personoplysninger.',
},
nl: {
  tagline: 'Korte video\'s, berichten en vrienden — alles op één plek. Maak een account aan, upload video\'s en deel ze met de hele wereld.',
  register: 'Registreren', login: 'Inloggen', your_name: 'Je naam', contact_ph: 'E-mail of telefoonnummer', username: 'Gebruikersnaam', password: 'Wachtwoord',
  terms_name: 'Gebruiksvoorwaarden', and: 'en', privacy_name: 'Privacybeleid', terms_tail: ', ik ga akkoord', create_account: 'Account aanmaken',
  auth_note: 'Je account wordt op de server opgeslagen: je berichten, likes en chats verschijnen op elk apparaat.', install_title: 'Installeer de PandZon-app',
  install_sub: 'Voor snelle toegang vanaf je startscherm', install_btn: 'Installeren', your_story: 'Jouw verhaal', notifications: 'Meldingen',
  messages: 'Berichten', messages_hint: 'Kies een gebruiker uit diens profiel om een nieuwe chat te starten', message_ph: 'Typ een bericht...',
  search_ph: 'Zoeken...', search_hint: 'Typ een gebruikersnaam of #hashtag', settings: 'Instellingen', account: 'Accountgegevens', edit_profile: 'Profiel bewerken',
  dark_mode: 'Donkere modus', language: 'Taal', install_app: 'App installeren', about: 'Over de app', logout: 'Uitloggen', live_title: 'Live komt binnenkort',
  live_text: 'Livestreaming komt in de volgende fase. Plaats voorlopig video’s en verhalen!', back: 'Terug', create: 'Maken', upload_post: 'Bericht uploaden',
  upload_reel: 'Video uploaden (Reels)', add_story: 'Verhaal toevoegen', go_live: 'Live gaan', soon: 'Binnenkort', caption_ph: 'Schrijf een bijschrift... #hashtag',
  publish: 'Publiceren', comments: 'Reacties', comment_ph: 'Schrijf een reactie...', save: 'Opslaan', copy_link: 'Link kopiëren',
  not_interested: 'Niet geïnteresseerd', report: 'Rapporteren', bio: 'Bio', phone: 'Telefoonnummer', avatar_color: 'Avatarkleur', save_btn: 'Opslaan',
  likes_word: 'likes', view_comments: 'Reacties bekijken', follow: 'Volgen', following_btn: 'Volgend', message_btn: 'Bericht', posts_w: 'berichten',
  followers_w: 'volgers', following_w: 'volgend', reply: 'Reageren', photo: '📷 Foto', video: '🎥 Video', online: 'online', notif_like: 'vond je bericht leuk',
  notif_reaction: 'reageerde op je bericht', notif_comment: 'reageerde op je bericht', notif_reply: 'reageerde op jouw reactie', notif_follow: 'is je gaan volgen',
  err_missing: 'Vul alle velden in', err_terms: 'Vink akkoord met de voorwaarden aan om door te gaan',
  err_invalid_contact: 'Voer een geldig e-mailadres of telefoonnummer in.', err_username_taken: 'Deze gebruikersnaam is bezet',
  err_email_taken: 'Dit e-mailadres is al geregistreerd', err_phone_taken: 'Dit telefoonnummer is al geregistreerd',
  err_invalid_username: 'Gebruikersnaam: 3-30 tekens, letters/cijfers/punten', err_weak_password: 'Wachtwoord moet minstens 6 tekens zijn',
  err_invalid_credentials: 'Verkeerde gebruikersnaam of wachtwoord', err_generic: 'Er ging iets mis, probeer het opnieuw', toast_copied: 'Link gekopieerd',
  toast_saved: 'Opgeslagen', toast_published: 'Gepubliceerd', toast_reported: 'Melding verzonden, bedankt', toast_hidden: 'Bericht verborgen',
  toast_logged_out: 'Uitgelogd', install_ios: '1) Tik onderaan op Delen (□↑)\n2) Kies «Zet op beginscherm»\n3) Tik op «Voeg toe»',
  install_android: '1) Open het browsermenu (⋮)\n2) Kies «App installeren»\n3) Bevestig «Installeren»', install_done: 'De app draait al in geïnstalleerde modus',
  about_text: 'PandZon 1.0 — een videosociaal netwerk van de nieuwe generatie door Jony Studio.', empty_feed: 'Nog geen berichten. Wees de eerste die publiceert!',
  no_notifications: 'Geen meldingen', no_conversations: 'Geen gesprekken', saved_empty: 'Geen opgeslagen berichten', no_posts: 'Geen berichten',
  terms_text: 'Gebruiksvoorwaarden\n\nDoor PandZon te gebruiken ga je ermee akkoord andere gebruikers te respecteren en geen inhoud te plaatsen die illegaal is of de rechten van anderen schendt.\n\nInhoud en accounts die de regels overtreden, kunnen zonder waarschuwing worden verwijderd. De functies van de app worden stap voor stap uitgebreid.',
  privacy_text: 'Privacybeleid\n\nPandZon respecteert de persoonsgegevens van zijn gebruikers. De bij registratie ingevoerde informatie wordt alleen gebruikt om de dienst te leveren en wordt niet aan derden verkocht.\n\nGebruikers kunnen hun profiel, geplaatste video\'s en persoonsgegevens op elk moment bewerken of verwijderen.',
},
et: {
  tagline: 'Lühivideod, postitused ja sõbrad — kõik ühes kohas. Looge konto, laadige videoid üles ja jagage neid kogu maailmaga.', register: 'Registreeru',
  login: 'Logi sisse', your_name: 'Teie nimi', contact_ph: 'E-post või telefoninumber', username: 'Kasutajanimi', password: 'Parool',
  terms_name: 'Kasutustingimused', and: 'ja', privacy_name: 'Privaatsuspoliitika', terms_tail: ' — nõustun', create_account: 'Loo konto',
  auth_note: 'Teie konto salvestatakse serverisse: teie postitused, meeldimised ja sõnumid kuvatakse kõigis seadmetes.',
  install_title: 'Installige rakendus PandZon', install_sub: 'Kiireks juurdepääsuks avaekraanilt', install_btn: 'Installi', your_story: 'Teie lugu',
  notifications: 'Teavitused', messages: 'Sõnumid', messages_hint: 'Uue vestluse alustamiseks valige kasutaja tema profiililt', message_ph: 'Kirjutage sõnum...',
  search_ph: 'Otsi...', search_hint: 'Sisestage kasutajanimi või #räsimärk', settings: 'Seaded', account: 'Konto andmed', edit_profile: 'Muuda profiili',
  dark_mode: 'Tume režiim', language: 'Keel', install_app: 'Installi rakendus', about: 'Rakendusest', logout: 'Logi välja', live_title: 'Otseülekanne tuleb peagi',
  live_text: 'Otseülekanne tuleb järgmises etapis. Avaldage praegu videoid ja lugusid!', back: 'Tagasi', create: 'Loo', upload_post: 'Laadi postitus üles',
  upload_reel: 'Laadi video üles (Reels)', add_story: 'Lisa lugu', go_live: 'Alusta otseülekannet', soon: 'Peagi', caption_ph: 'Kirjutage pealkiri... #räsimärk',
  publish: 'Avalda', comments: 'Kommentaarid', comment_ph: 'Kirjutage kommentaar...', save: 'Salvesta', copy_link: 'Kopeeri link', not_interested: 'Ei huvita',
  report: 'Teata', bio: 'Bio', phone: 'Telefoninumber', avatar_color: 'Avatari värv', save_btn: 'Salvesta', likes_word: 'meeldimist',
  view_comments: 'Vaata kommentaare', follow: 'Jälgi', following_btn: 'Jälgite', message_btn: 'Sõnum', posts_w: 'postitust', followers_w: 'jälgijat',
  following_w: 'jälgitavat', reply: 'Vasta', photo: '📷 Foto', video: '🎥 Video', online: 'võrgus', notif_like: 'märkis teie postituse meeldivaks',
  notif_reaction: 'reageeris teie postitusele', notif_comment: 'kommenteeris teie postitust', notif_reply: 'vastas teie kommentaarile',
  notif_follow: 'hakkas teid jälgima', err_missing: 'Täitke kõik väljad', err_terms: 'Jätkamiseks märkige nõusolek tingimustega',
  err_invalid_contact: 'Sisestage korrektne e-post või telefoninumber.', err_username_taken: 'See kasutajanimi on hõivatud',
  err_email_taken: 'See e-post on juba registreeritud', err_phone_taken: 'See telefoninumber on juba registreeritud',
  err_invalid_username: 'Kasutajanimi: 3-30 märki, tähed/numbrid/punktid', err_weak_password: 'Parool peab olema vähemalt 6 märki',
  err_invalid_credentials: 'Vale kasutajanimi või parool', err_generic: 'Midagi läks valesti, proovige uuesti', toast_copied: 'Link kopeeritud',
  toast_saved: 'Salvestatud', toast_published: 'Avaldatud', toast_reported: 'Teade saadetud, aitäh', toast_hidden: 'Postitus peidetud',
  toast_logged_out: 'Välja logitud', install_ios: '1) Puudutage allosas nuppu Jaga (□↑)\n2) Valige «Lisa avaekraanile»\n3) Puudutage «Lisa»',
  install_android: '1) Avage brauseri menüü (⋮)\n2) Valige «Installi rakendus»\n3) Kinnitage «Installi»', install_done: 'Rakendus töötab juba installitud režiimis',
  about_text: 'PandZon 1.0 — uue põlvkonna videosotsiaalvõrgustik ettevõttelt Jony Studio.', empty_feed: 'Postitusi veel pole. Avaldage esimesena!',
  no_notifications: 'Teavitusi pole', no_conversations: 'Vestlusi pole', saved_empty: 'Salvestatud postitusi pole', no_posts: 'Postitusi pole',
  terms_text: 'Kasutustingimused\n\nPandZon-i kasutades nõustute austama teisi kasutajaid ja mitte avaldama sisu, mis on ebaseaduslik või rikub teiste õigusi.\n\nReegleid rikkuv sisu ja kontod võidakse eemaldada ilma hoiatuseta. Rakenduse funktsioone laiendatakse samm-sammult.',
  privacy_text: 'Privaatsuspoliitika\n\nPandZon austab oma kasutajate isikuandmeid. Registreerimisel sisestatud teavet kasutatakse ainult teenuse osutamiseks ja seda ei müüda kolmandatele osapooltele.\n\nKasutajad saavad igal ajal muuta või kustutada oma profiili, avaldatud videoid ja isikuandmeid.',
},
fi: {
  tagline: 'Lyhyet videot, julkaisut ja ystävät — kaikki yhdessä paikassa. Luo tili, lataa videoita ja jaa ne koko maailmalle.', register: 'Rekisteröidy',
  login: 'Kirjaudu sisään', your_name: 'Nimesi', contact_ph: 'Sähköposti tai puhelinnumero', username: 'Käyttäjätunnus', password: 'Salasana',
  terms_name: 'Käyttöehdot', and: 'ja', privacy_name: 'Tietosuojakäytäntö', terms_tail: ' — hyväksyn', create_account: 'Luo tili',
  auth_note: 'Tilisi tallennetaan palvelimelle: julkaisusi, tykkäyksesi ja viestisi näkyvät kaikilla laitteilla.', install_title: 'Asenna PandZon-sovellus',
  install_sub: 'Nopeaan käyttöön aloitusnäytöltä', install_btn: 'Asenna', your_story: 'Sinun tarinasi', notifications: 'Ilmoitukset', messages: 'Viestit',
  messages_hint: 'Aloita uusi keskustelu valitsemalla käyttäjä hänen profiilistaan', message_ph: 'Kirjoita viesti...', search_ph: 'Hae...',
  search_hint: 'Kirjoita käyttäjätunnus tai #aihetunniste', settings: 'Asetukset', account: 'Tilin tiedot', edit_profile: 'Muokkaa profiilia',
  dark_mode: 'Tumma tila', language: 'Kieli', install_app: 'Asenna sovellus', about: 'Tietoa sovelluksesta', logout: 'Kirjaudu ulos',
  live_title: 'Live tulossa pian', live_text: 'Suoratoisto tulee seuraavassa vaiheessa. Julkaise toistaiseksi videoita ja tarinoita!', back: 'Takaisin',
  create: 'Luo', upload_post: 'Lataa julkaisu', upload_reel: 'Lataa video (Reels)', add_story: 'Lisää tarina', go_live: 'Aloita live', soon: 'Pian',
  caption_ph: 'Kirjoita kuvateksti... #aihetunniste', publish: 'Julkaise', comments: 'Kommentit', comment_ph: 'Kirjoita kommentti...', save: 'Tallenna',
  copy_link: 'Kopioi linkki', not_interested: 'Ei kiinnosta', report: 'Ilmianna', bio: 'Bio', phone: 'Puhelinnumero', avatar_color: 'Avatarin väri',
  save_btn: 'Tallenna', likes_word: 'tykkäystä', view_comments: 'Katso kommentit', follow: 'Seuraa', following_btn: 'Seurataan', message_btn: 'Viesti',
  posts_w: 'julkaisua', followers_w: 'seuraajaa', following_w: 'seurattavaa', reply: 'Vastaa', photo: '📷 Kuva', video: '🎥 Video', online: 'paikalla',
  notif_like: 'tykkäsi julkaisustasi', notif_reaction: 'reagoi julkaisuusi', notif_comment: 'kommentoi julkaisuasi', notif_reply: 'vastasi kommenttiisi',
  notif_follow: 'alkoi seurata sinua', err_missing: 'Täytä kaikki kentät', err_terms: 'Hyväksy ehdot jatkaaksesi',
  err_invalid_contact: 'Anna kelvollinen sähköposti tai puhelinnumero.', err_username_taken: 'Tämä käyttäjätunnus on varattu',
  err_email_taken: 'Tämä sähköposti on jo rekisteröity', err_phone_taken: 'Tämä puhelinnumero on jo rekisteröity',
  err_invalid_username: 'Käyttäjätunnus: 3-30 merkkiä, kirjaimia/numeroita/pisteitä', err_weak_password: 'Salasanan on oltava vähintään 6 merkkiä',
  err_invalid_credentials: 'Väärä käyttäjätunnus tai salasana', err_generic: 'Jotain meni pieleen, yritä uudelleen', toast_copied: 'Linkki kopioitu',
  toast_saved: 'Tallennettu', toast_published: 'Julkaistu', toast_reported: 'Ilmoitus lähetetty, kiitos', toast_hidden: 'Julkaisu piilotettu',
  toast_logged_out: 'Kirjauduit ulos', install_ios: '1) Napauta alareunan Jaa-painiketta (□↑)\n2) Valitse «Lisää aloitusnäyttöön»\n3) Napauta «Lisää»',
  install_android: '1) Avaa selaimen valikko (⋮)\n2) Valitse «Asenna sovellus»\n3) Vahvista «Asenna»', install_done: 'Sovellus toimii jo asennetussa tilassa',
  about_text: 'PandZon 1.0 — uuden sukupolven videososiaalinen verkosto, tekijä Jony Studio.', empty_feed: 'Ei julkaisuja vielä. Julkaise ensimmäisenä!',
  no_notifications: 'Ei ilmoituksia', no_conversations: 'Ei keskusteluja', saved_empty: 'Ei tallennettuja julkaisuja', no_posts: 'Ei julkaisuja',
  terms_text: 'Käyttöehdot\n\nKäyttämällä PandZon-palvelua sitoudut kunnioittamaan muita käyttäjiä etkä julkaise sisältöä, joka on laitonta tai loukkaa muiden oikeuksia.\n\nSääntöjä rikkova sisältö ja tilit voidaan poistaa ilman varoitusta. Sovelluksen ominaisuuksia laajennetaan vaiheittain.',
  privacy_text: 'Tietosuojakäytäntö\n\nPandZon kunnioittaa käyttäjiensä henkilötietoja. Rekisteröinnin yhteydessä annettuja tietoja käytetään vain palvelun tarjoamiseen eikä niitä myydä kolmansille osapuolille.\n\nKäyttäjät voivat milloin tahansa muokata tai poistaa profiilinsa, julkaisemansa videot ja henkilötietonsa.',
},
ka: {
  tagline: 'მოკლე ვიდეოები, პოსტები და მეგობრები — ყველაფერი ერთ ადგილას. შექმენით ანგარიში, ატვირთეთ ვიდეოები და გაუზიარეთ მთელ მსოფლიოს.',
  register: 'რეგისტრაცია', login: 'შესვლა', your_name: 'თქვენი სახელი', contact_ph: 'ელფოსტა ან ტელეფონის ნომერი', username: 'მომხმარებლის სახელი',
  password: 'პაროლი', terms_name: 'გამოყენების პირობები', and: 'და', privacy_name: 'კონფიდენციალურობის პოლიტიკა', terms_tail: ' — ვეთანხმები',
  create_account: 'ანგარიშის შექმნა', auth_note: 'თქვენი ანგარიში ინახება სერვერზე: თქვენი პოსტები, მოწონებები და შეტყობინებები ჩანს ყველა მოწყობილობაზე.',
  install_title: 'დააინსტალირეთ PandZon აპი', install_sub: 'მთავარი ეკრანიდან სწრაფი წვდომისთვის', install_btn: 'დააინსტალირე', your_story: 'თქვენი ისტორია',
  notifications: 'შეტყობინებები', messages: 'წერილები', messages_hint: 'ახალი საუბრის დასაწყებად აირჩიეთ მომხმარებელი მისი პროფილიდან',
  message_ph: 'დაწერეთ წერილი...', search_ph: 'ძიება...', search_hint: 'ჩაწერეთ მომხმარებლის სახელი ან #ჰეშთეგი', settings: 'პარამეტრები',
  account: 'ანგარიშის მონაცემები', edit_profile: 'პროფილის რედაქტირება', dark_mode: 'მუქი რეჟიმი', language: 'ენა', install_app: 'აპის დაინსტალირება',
  about: 'აპის შესახებ', logout: 'გასვლა', live_title: 'პირდაპირი ეთერი მალე',
  live_text: 'პირდაპირი ტრანსლაცია შემდეგ ეტაპზე დაემატება. ჯერჯერობით გამოაქვეყნეთ ვიდეოები და ისტორიები!', back: 'უკან', create: 'შექმნა',
  upload_post: 'პოსტის ატვირთვა', upload_reel: 'ვიდეოს ატვირთვა (Reels)', add_story: 'ისტორიის დამატება', go_live: 'პირდაპირ ეთერში', soon: 'მალე',
  caption_ph: 'დაწერეთ წარწერა... #ჰეშთეგი', publish: 'გამოქვეყნება', comments: 'კომენტარები', comment_ph: 'დაწერეთ კომენტარი...', save: 'შენახვა',
  copy_link: 'ბმულის კოპირება', not_interested: 'არ მაინტერესებს', report: 'ჩივილი', bio: 'ბიო', phone: 'ტელეფონის ნომერი', avatar_color: 'ავატარის ფერი',
  save_btn: 'შენახვა', likes_word: 'მოწონება', view_comments: 'კომენტარების ნახვა', follow: 'გამოწერა', following_btn: 'გამოწერილი ხართ', message_btn: 'წერილი',
  posts_w: 'პოსტი', followers_w: 'გამომწერი', following_w: 'გამოწერა', reply: 'პასუხი', photo: '📷 ფოტო', video: '🎥 ვიდეო', online: 'ონლაინ',
  notif_like: 'მოიწონა თქვენი პოსტი', notif_reaction: 'რეაქცია დატოვა თქვენს პოსტზე', notif_comment: 'კომენტარი დაწერა თქვენს პოსტზე',
  notif_reply: 'უპასუხა თქვენს კომენტარს', notif_follow: 'დაიწყო თქვენი გამოწერა', err_missing: 'შეავსეთ ყველა ველი',
  err_terms: 'გასაგრძელებლად მონიშნეთ პირობებთან თანხმობა', err_invalid_contact: 'შეიყვანეთ სწორი ელფოსტა ან ტელეფონის ნომერი.',
  err_username_taken: 'ეს მომხმარებლის სახელი დაკავებულია', err_email_taken: 'ეს ელფოსტა უკვე რეგისტრირებულია',
  err_phone_taken: 'ეს ტელეფონის ნომერი უკვე რეგისტრირებულია', err_invalid_username: 'მომხმარებლის სახელი: 3-30 სიმბოლო, ასოები/ციფრები/წერტილები',
  err_weak_password: 'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო', err_invalid_credentials: 'მომხმარებლის სახელი ან პაროლი არასწორია',
  err_generic: 'რაღაც შეცდომა მოხდა, სცადეთ ხელახლა', toast_copied: 'ბმული დაკოპირდა', toast_saved: 'შენახულია', toast_published: 'გამოქვეყნდა',
  toast_reported: 'ჩივილი გაიგზავნა, გმადლობთ', toast_hidden: 'პოსტი დაიმალა', toast_logged_out: 'გახვედით',
  install_ios: '1) შეეხეთ გაზიარების ღილაკს (□↑) ქვემოთ\n2) აირჩიეთ «მთავარ ეკრანზე დამატება»\n3) შეეხეთ «დამატება»',
  install_android: '1) გახსენით ბრაუზერის მენიუ (⋮)\n2) აირჩიეთ «აპის დაინსტალირება»\n3) დაადასტურეთ «დააინსტალირე»',
  install_done: 'აპი უკვე დაინსტალირებულ რეჟიმში მუშაობს', about_text: 'PandZon 1.0 — ახალი თაობის ვიდეო სოციალური ქსელი Jony Studio-სგან.',
  empty_feed: 'ჯერ პოსტები არ არის. გამოაქვეყნეთ პირველმა!', no_notifications: 'შეტყობინებები არ არის', no_conversations: 'საუბრები არ არის',
  saved_empty: 'შენახული პოსტები არ არის', no_posts: 'პოსტები არ არის',
  terms_text: 'გამოყენების პირობები\n\nPandZon-ის გამოყენებით თქვენ თანხმდებით, პატივი სცეთ სხვა მომხმარებლებს და არ გამოაქვეყნოთ უკანონო ან სხვების უფლებების დამრღვევი კონტენტი.\n\nწესების დამრღვევი კონტენტი და ანგარიშები შეიძლება წაიშალოს გაფრთხილების გარეშე. აპის შესაძლებლობები ეტაპობრივად ფართოვდება.',
  privacy_text: 'კონფიდენციალურობის პოლიტიკა\n\nPandZon პატივს სცემს თავისი მომხმარებლების პერსონალურ მონაცემებს. რეგისტრაციისას შეყვანილი ინფორმაცია გამოიყენება მხოლოდ სერვისის მისაწოდებლად და არ იყიდება მესამე მხარეებზე.\n\nმომხმარებლებს შეუძლიათ ნებისმიერ დროს შეცვალონ ან წაშალონ თავიანთი პროფილი, გამოქვეყნებული ვიდეოები და პერსონალური მონაცემები.',
},
el: {
  tagline: 'Σύντομα βίντεο, αναρτήσεις και φίλοι — όλα σε ένα μέρος. Δημιουργήστε λογαριασμό, ανεβάστε βίντεο και μοιραστείτε τα με όλο τον κόσμο.',
  register: 'Εγγραφή', login: 'Σύνδεση', your_name: 'Το όνομά σας', contact_ph: 'E-mail ή αριθμός τηλεφώνου', username: 'Όνομα χρήστη', password: 'Κωδικός',
  terms_name: 'Όροι χρήσης', and: 'και', privacy_name: 'Πολιτική απορρήτου', terms_tail: ' — συμφωνώ', create_account: 'Δημιουργία λογαριασμού',
  auth_note: 'Ο λογαριασμός σας αποθηκεύεται στον διακομιστή: οι αναρτήσεις, τα like και τα μηνύματά σας εμφανίζονται σε όλες τις συσκευές.',
  install_title: 'Εγκαταστήστε την εφαρμογή PandZon', install_sub: 'Για γρήγορη πρόσβαση από την αρχική οθόνη', install_btn: 'Εγκατάσταση',
  your_story: 'Η ιστορία σας', notifications: 'Ειδοποιήσεις', messages: 'Μηνύματα',
  messages_hint: 'Για να ξεκινήσετε νέα συνομιλία, επιλέξτε έναν χρήστη από το προφίλ του', message_ph: 'Γράψτε μήνυμα...', search_ph: 'Αναζήτηση...',
  search_hint: 'Πληκτρολογήστε όνομα χρήστη ή #hashtag', settings: 'Ρυθμίσεις', account: 'Στοιχεία λογαριασμού', edit_profile: 'Επεξεργασία προφίλ',
  dark_mode: 'Σκοτεινή λειτουργία', language: 'Γλώσσα', install_app: 'Εγκατάσταση εφαρμογής', about: 'Σχετικά', logout: 'Αποσύνδεση',
  live_title: 'Το live έρχεται σύντομα', live_text: 'Η ζωντανή μετάδοση έρχεται στο επόμενο στάδιο. Προς το παρόν δημοσιεύστε βίντεο και ιστορίες!', back: 'Πίσω',
  create: 'Δημιουργία', upload_post: 'Μεταφόρτωση ανάρτησης', upload_reel: 'Μεταφόρτωση βίντεο (Reels)', add_story: 'Προσθήκη ιστορίας', go_live: 'Ζωντανά',
  soon: 'Σύντομα', caption_ph: 'Γράψτε λεζάντα... #hashtag', publish: 'Δημοσίευση', comments: 'Σχόλια', comment_ph: 'Γράψτε σχόλιο...', save: 'Αποθήκευση',
  copy_link: 'Αντιγραφή συνδέσμου', not_interested: 'Δεν με ενδιαφέρει', report: 'Αναφορά', bio: 'Βιογραφικό', phone: 'Αριθμός τηλεφώνου',
  avatar_color: 'Χρώμα άβαταρ', save_btn: 'Αποθήκευση', likes_word: 'like', view_comments: 'Προβολή σχολίων', follow: 'Ακολουθήστε', following_btn: 'Ακολουθείτε',
  message_btn: 'Μήνυμα', posts_w: 'αναρτήσεις', followers_w: 'ακόλουθοι', following_w: 'ακολουθεί', reply: 'Απάντηση', photo: '📷 Φωτογραφία', video: '🎥 Βίντεο',
  online: 'συνδεδεμένος', notif_like: 'έκανε like στην ανάρτησή σας', notif_reaction: 'αντέδρασε στην ανάρτησή σας', notif_comment: 'σχολίασε την ανάρτησή σας',
  notif_reply: 'απάντησε στο σχόλιό σας', notif_follow: 'άρχισε να σας ακολουθεί', err_missing: 'Συμπληρώστε όλα τα πεδία',
  err_terms: 'Επιλέξτε αποδοχή των όρων για να συνεχίσετε', err_invalid_contact: 'Εισαγάγετε έγκυρο e-mail ή αριθμό τηλεφώνου.',
  err_username_taken: 'Αυτό το όνομα χρήστη χρησιμοποιείται ήδη', err_email_taken: 'Αυτό το e-mail είναι ήδη καταχωρισμένο',
  err_phone_taken: 'Αυτός ο αριθμός τηλεφώνου είναι ήδη καταχωρισμένος', err_invalid_username: 'Όνομα χρήστη: 3-30 χαρακτήρες, γράμματα/αριθμοί/τελείες',
  err_weak_password: 'Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες', err_invalid_credentials: 'Λάθος όνομα χρήστη ή κωδικός',
  err_generic: 'Κάτι πήγε στραβά, δοκιμάστε ξανά', toast_copied: 'Ο σύνδεσμος αντιγράφηκε', toast_saved: 'Αποθηκεύτηκε', toast_published: 'Δημοσιεύτηκε',
  toast_reported: 'Η αναφορά στάλθηκε, ευχαριστούμε', toast_hidden: 'Η ανάρτηση κρύφτηκε', toast_logged_out: 'Αποσυνδεθήκατε',
  install_ios: '1) Πατήστε το κουμπί Κοινή χρήση (□↑) κάτω\n2) Επιλέξτε «Προσθήκη στην οθόνη αφετηρίας»\n3) Πατήστε «Προσθήκη»',
  install_android: '1) Ανοίξτε το μενού του προγράμματος περιήγησης (⋮)\n2) Επιλέξτε «Εγκατάσταση εφαρμογής»\n3) Επιβεβαιώστε «Εγκατάσταση»',
  install_done: 'Η εφαρμογή εκτελείται ήδη σε εγκατεστημένη λειτουργία', about_text: 'PandZon 1.0 — ένα κοινωνικό δίκτυο βίντεο νέας γενιάς από το Jony Studio.',
  empty_feed: 'Δεν υπάρχουν αναρτήσεις ακόμη. Δημοσιεύστε πρώτοι!', no_notifications: 'Δεν υπάρχουν ειδοποιήσεις', no_conversations: 'Δεν υπάρχουν συνομιλίες',
  saved_empty: 'Δεν υπάρχουν αποθηκευμένες αναρτήσεις', no_posts: 'Δεν υπάρχουν αναρτήσεις',
  terms_text: 'Όροι χρήσης\n\nΧρησιμοποιώντας το PandZon συμφωνείτε να σέβεστε τους άλλους χρήστες και να μην δημοσιεύετε περιεχόμενο που είναι παράνομο ή παραβιάζει τα δικαιώματα άλλων.\n\nΠεριεχόμενο και λογαριασμοί που παραβιάζουν τους κανόνες ενδέχεται να αφαιρεθούν χωρίς προειδοποίηση. Οι δυνατότητες της εφαρμογής επεκτείνονται βήμα προς βήμα.',
  privacy_text: 'Πολιτική απορρήτου\n\nΤο PandZon σέβεται τα προσωπικά δεδομένα των χρηστών του. Οι πληροφορίες που εισάγονται κατά την εγγραφή χρησιμοποιούνται μόνο για την παροχή της υπηρεσίας και δεν πωλούνται σε τρίτους.\n\nΟι χρήστες μπορούν ανά πάσα στιγμή να επεξεργαστούν ή να διαγράψουν το προφίλ, τα δημοσιευμένα βίντεο και τα προσωπικά τους δεδομένα.',
},
ha: {
  tagline: 'Gajerun bidiyoyi, wallafe-wallafe da abokai — duk a wuri ɗaya. Ƙirƙiri asusu, ɗora bidiyoyi kuma raba su da duniya baki ɗaya.', register: 'Yi rajista',
  login: 'Shiga', your_name: 'Sunanka', contact_ph: 'Imel ko lambar waya', username: 'Sunan mai amfani', password: 'Kalmar sirri', terms_name: 'Sharuɗɗan amfani',
  and: 'da', privacy_name: 'Manufar sirri', terms_tail: ' — na yarda', create_account: 'Ƙirƙiri asusu',
  auth_note: 'Ana ajiye asusunka a kan sabar: wallafe-wallafenka, so da saƙonninka suna bayyana a kowace na’ura.', install_title: 'Sanya manhajar PandZon',
  install_sub: 'Don samun damar shiga cikin sauri daga babban allo', install_btn: 'Sanya', your_story: 'Labarinka', notifications: 'Sanarwa', messages: 'Saƙonni',
  messages_hint: 'Don fara sabuwar tattaunawa, zaɓi mai amfani daga bayanansa', message_ph: 'Rubuta saƙo...', search_ph: 'Nema...',
  search_hint: 'Rubuta sunan mai amfani ko #hashtag', settings: 'Saituna', account: 'Bayanan asusu', edit_profile: 'Gyara bayanan martaba',
  dark_mode: 'Yanayin duhu', language: 'Harshe', install_app: 'Sanya manhajar', about: 'Game da manhajar', logout: 'Fita', live_title: 'Kai tsaye na nan tafe',
  live_text: 'Watsa shirye-shirye kai tsaye zai zo a mataki na gaba. A yanzu ku wallafa bidiyoyi da labarai!', back: 'Baya', create: 'Ƙirƙira',
  upload_post: 'Ɗora wallafi', upload_reel: 'Ɗora bidiyo (Reels)', add_story: 'Ƙara labari', go_live: 'Je kai tsaye', soon: 'Nan ba da daɗewa ba',
  caption_ph: 'Rubuta bayanin hoto... #hashtag', publish: 'Wallafa', comments: 'Sharhi', comment_ph: 'Rubuta sharhi...', save: 'Ajiye',
  copy_link: 'Kwafi hanyar haɗi', not_interested: 'Ba na sha’awa', report: 'Kai rahoto', bio: 'Bayani', phone: 'Lambar waya', avatar_color: 'Launin avatar',
  save_btn: 'Ajiye', likes_word: 'so', view_comments: 'Duba sharhi', follow: 'Bi', following_btn: 'Ana bi', message_btn: 'Saƙo', posts_w: 'wallafe-wallafe',
  followers_w: 'masu bi', following_w: 'da ake bi', reply: 'Amsa', photo: '📷 Hoto', video: '🎥 Bidiyo', online: 'a kan layi', notif_like: 'ya so wallafinka',
  notif_reaction: 'ya yi martani ga wallafinka', notif_comment: 'ya yi sharhi ga wallafinka', notif_reply: 'ya amsa sharhinka', notif_follow: 'ya fara binka',
  err_missing: 'Cika duk filaye', err_terms: 'Yi alamar yarda da sharuɗɗan don ci gaba', err_invalid_contact: 'Shigar da imel ko lambar waya mai inganci.',
  err_username_taken: 'An riga an ɗauki wannan sunan mai amfani', err_email_taken: 'An riga an yi rajistar wannan imel ɗin',
  err_phone_taken: 'An riga an yi rajistar wannan lambar wayar', err_invalid_username: 'Sunan mai amfani: haruffa 3-30, haruffa/lambobi/digo',
  err_weak_password: 'Kalmar sirri ta kasance aƙalla haruffa 6', err_invalid_credentials: 'Sunan mai amfani ko kalmar sirri ba daidai ba',
  err_generic: 'Wani abu ya faru, sake gwadawa', toast_copied: 'An kwafi hanyar haɗin', toast_saved: 'An ajiye', toast_published: 'An wallafa',
  toast_reported: 'An aika rahoton, na gode', toast_hidden: 'An ɓoye wallafin', toast_logged_out: 'Kun fita',
  install_ios: '1) Taɓa maɓallin Raba (□↑) a ƙasa\n2) Zaɓi «Ƙara zuwa babban allo»\n3) Taɓa «Ƙara»',
  install_android: '1) Buɗe menu na mai bincike (⋮)\n2) Zaɓi «Sanya manhaja»\n3) Tabbatar da «Sanya»', install_done: 'Manhajar na aiki a yanayin da aka sanya ta',
  about_text: 'PandZon 1.0 — sabon zamani na hanyar sadarwar bidiyo daga Jony Studio.',
  empty_feed: 'Babu wallafe-wallafe tukuna. Ku zama na farko da za ku wallafa!', no_notifications: 'Babu sanarwa', no_conversations: 'Babu tattaunawa',
  saved_empty: 'Babu wallafe-wallafen da aka ajiye', no_posts: 'Babu wallafe-wallafe',
  terms_text: 'Sharuɗɗan amfani\n\nTa hanyar amfani da PandZon, kun yarda ku girmama sauran masu amfani kuma kada ku wallafa abubuwan da suka saɓa doka ko suka keta haƙƙin wasu.\n\nAbubuwan ciki da asusun da suka keta dokoki za a iya cire su ba tare da gargaɗi ba. Ana faɗaɗa fasalolin manhajar mataki-mataki.',
  privacy_text: 'Manufar sirri\n\nPandZon na girmama bayanan sirri na masu amfaninsa. Bayanan da aka shigar lokacin rajista ana amfani da su ne kawai don samar da sabis ɗin, kuma ba a sayar da su ga wasu ɓangarori.\n\nMasu amfani za su iya gyara ko goge bayanansu, bidiyoyin da suka wallafa da bayanan sirrinsu a kowane lokaci.',
},
he: {
  tagline: 'סרטונים קצרים, פוסטים וחברים — הכול במקום אחד. צרו חשבון, העלו סרטונים ושתפו עם כל העולם.', register: 'הרשמה', login: 'התחברות', your_name: 'השם שלך',
  contact_ph: 'דוא"ל או מספר טלפון', username: 'שם משתמש', password: 'סיסמה', terms_name: 'תנאי השימוש', and: 'ו', privacy_name: 'מדיניות הפרטיות',
  terms_tail: ' — אני מסכים', create_account: 'יצירת חשבון', auth_note: 'החשבון שלכם נשמר בשרת: הפוסטים, הלייקים וההודעות שלכם מופיעים בכל המכשירים.',
  install_title: 'התקינו את אפליקציית PandZon', install_sub: 'לגישה מהירה ממסך הבית', install_btn: 'התקנה', your_story: 'הסטורי שלכם', notifications: 'התראות',
  messages: 'הודעות', messages_hint: 'כדי להתחיל צ’אט חדש, בחרו משתמש מהפרופיל שלו', message_ph: 'כתבו הודעה...', search_ph: 'חיפוש...',
  search_hint: 'הקלידו שם משתמש או #האשטאג', settings: 'הגדרות', account: 'פרטי החשבון', edit_profile: 'עריכת פרופיל', dark_mode: 'מצב כהה', language: 'שפה',
  install_app: 'התקנת האפליקציה', about: 'אודות', logout: 'התנתקות', live_title: 'שידור חי בקרוב',
  live_text: 'שידור חי יגיע בשלב הבא. בינתיים פרסמו סרטונים וסטוריז!', back: 'חזרה', create: 'יצירה', upload_post: 'העלאת פוסט', upload_reel: 'העלאת סרטון (Reels)',
  add_story: 'הוספת סטורי', go_live: 'שידור חי', soon: 'בקרוב', caption_ph: 'כתבו כיתוב... #האשטאג', publish: 'פרסום', comments: 'תגובות',
  comment_ph: 'כתבו תגובה...', save: 'שמירה', copy_link: 'העתקת קישור', not_interested: 'לא מעניין', report: 'דיווח', bio: 'ביו', phone: 'מספר טלפון',
  avatar_color: 'צבע אווטאר', save_btn: 'שמירה', likes_word: 'לייקים', view_comments: 'צפייה בתגובות', follow: 'מעקב', following_btn: 'במעקב', message_btn: 'הודעה',
  posts_w: 'פוסטים', followers_w: 'עוקבים', following_w: 'במעקב', reply: 'תגובה', photo: '📷 תמונה', video: '🎥 סרטון', online: 'מחובר',
  notif_like: 'אהב את הפוסט שלכם', notif_reaction: 'הגיב לפוסט שלכם', notif_comment: 'הגיב על הפוסט שלכם', notif_reply: 'השיב לתגובה שלכם',
  notif_follow: 'התחיל לעקוב אחריכם', err_missing: 'מלאו את כל השדות', err_terms: 'סמנו הסכמה לתנאים כדי להמשיך',
  err_invalid_contact: 'הזינו דוא"ל או מספר טלפון תקין.', err_username_taken: 'שם המשתמש הזה תפוס', err_email_taken: 'הדוא"ל הזה כבר רשום',
  err_phone_taken: 'מספר הטלפון הזה כבר רשום', err_invalid_username: 'שם משתמש: 3-30 תווים, אותיות/ספרות/נקודות',
  err_weak_password: 'הסיסמה חייבת להכיל לפחות 6 תווים', err_invalid_credentials: 'שם משתמש או סיסמה שגויים', err_generic: 'משהו השתבש, נסו שוב',
  toast_copied: 'הקישור הועתק', toast_saved: 'נשמר', toast_published: 'פורסם', toast_reported: 'הדיווח נשלח, תודה', toast_hidden: 'הפוסט הוסתר',
  toast_logged_out: 'התנתקתם', install_ios: '1) הקישו על כפתור השיתוף (□↑) למטה\n2) בחרו «הוספה למסך הבית»\n3) הקישו על «הוספה»',
  install_android: '1) פתחו את תפריט הדפדפן (⋮)\n2) בחרו «התקנת האפליקציה»\n3) אשרו «התקנה»', install_done: 'האפליקציה כבר פועלת במצב מותקן',
  about_text: 'PandZon 1.0 — רשת חברתית לווידאו מהדור החדש מבית Jony Studio.', empty_feed: 'אין עדיין פוסטים. היו הראשונים לפרסם!', no_notifications: 'אין התראות',
  no_conversations: 'אין שיחות', saved_empty: 'אין פוסטים שמורים', no_posts: 'אין פוסטים',
  terms_text: 'תנאי השימוש\n\nבשימוש ב-PandZon אתם מסכימים לכבד משתמשים אחרים ולא לפרסם תוכן בלתי חוקי או כזה הפוגע בזכויות של אחרים.\n\nתוכן וחשבונות שמפרים את הכללים עלולים להימחק ללא אזהרה. תכונות האפליקציה מתרחבות צעד אחר צעד.',
  privacy_text: 'מדיניות הפרטיות\n\nPandZon מכבדת את הנתונים האישיים של משתמשיה. המידע שמוזן בעת ההרשמה משמש רק למתן השירות ואינו נמכר לצדדים שלישיים.\n\nמשתמשים יכולים בכל עת לערוך או למחוק את הפרופיל, הסרטונים שפרסמו והנתונים האישיים שלהם.',
},
hu: {
  tagline: 'Rövid videók, bejegyzések és barátok — minden egy helyen. Hozz létre fiókot, tölts fel videókat, és oszd meg az egész világgal.',
  register: 'Regisztráció', login: 'Bejelentkezés', your_name: 'A neved', contact_ph: 'E-mail vagy telefonszám', username: 'Felhasználónév', password: 'Jelszó',
  terms_name: 'Felhasználási feltételek', and: 'és', privacy_name: 'Adatvédelmi szabályzat', terms_tail: ' — elfogadom', create_account: 'Fiók létrehozása',
  auth_note: 'A fiókod a szerveren tárolódik: bejegyzéseid, kedveléseid és üzeneteid minden eszközön megjelennek.',
  install_title: 'Telepítsd a PandZon alkalmazást', install_sub: 'Gyors eléréshez a kezdőképernyőről', install_btn: 'Telepítés', your_story: 'A te történeted',
  notifications: 'Értesítések', messages: 'Üzenetek', messages_hint: 'Új csevegés indításához válassz egy felhasználót a profiljáról',
  message_ph: 'Írj üzenetet...', search_ph: 'Keresés...', search_hint: 'Írj be egy felhasználónevet vagy #hashtaget', settings: 'Beállítások',
  account: 'Fiókadatok', edit_profile: 'Profil szerkesztése', dark_mode: 'Sötét mód', language: 'Nyelv', install_app: 'Alkalmazás telepítése',
  about: 'Az alkalmazásról', logout: 'Kijelentkezés', live_title: 'Az élő adás hamarosan érkezik',
  live_text: 'Az élő közvetítés a következő szakaszban érkezik. Addig tegyél közzé videókat és történeteket!', back: 'Vissza', create: 'Létrehozás',
  upload_post: 'Bejegyzés feltöltése', upload_reel: 'Videó feltöltése (Reels)', add_story: 'Történet hozzáadása', go_live: 'Élő adás', soon: 'Hamarosan',
  caption_ph: 'Írj feliratot... #hashtag', publish: 'Közzététel', comments: 'Hozzászólások', comment_ph: 'Írj hozzászólást...', save: 'Mentés',
  copy_link: 'Hivatkozás másolása', not_interested: 'Nem érdekel', report: 'Jelentés', bio: 'Bemutatkozás', phone: 'Telefonszám', avatar_color: 'Avatar színe',
  save_btn: 'Mentés', likes_word: 'kedvelés', view_comments: 'Hozzászólások megtekintése', follow: 'Követés', following_btn: 'Követve', message_btn: 'Üzenet',
  posts_w: 'bejegyzés', followers_w: 'követő', following_w: 'követés', reply: 'Válasz', photo: '📷 Fotó', video: '🎥 Videó', online: 'online',
  notif_like: 'kedvelte a bejegyzésedet', notif_reaction: 'reagált a bejegyzésedre', notif_comment: 'hozzászólt a bejegyzésedhez',
  notif_reply: 'válaszolt a hozzászólásodra', notif_follow: 'követni kezdett téged', err_missing: 'Tölts ki minden mezőt',
  err_terms: 'A folytatáshoz jelöld be a feltételek elfogadását', err_invalid_contact: 'Adj meg érvényes e-mailt vagy telefonszámot.',
  err_username_taken: 'Ez a felhasználónév már foglalt', err_email_taken: 'Ez az e-mail már regisztrálva van',
  err_phone_taken: 'Ez a telefonszám már regisztrálva van', err_invalid_username: 'Felhasználónév: 3-30 karakter, betűk/számok/pontok',
  err_weak_password: 'A jelszónak legalább 6 karakterből kell állnia', err_invalid_credentials: 'Hibás felhasználónév vagy jelszó',
  err_generic: 'Valami hiba történt, próbáld újra', toast_copied: 'Hivatkozás másolva', toast_saved: 'Mentve', toast_published: 'Közzétéve',
  toast_reported: 'Jelentés elküldve, köszönjük', toast_hidden: 'Bejegyzés elrejtve', toast_logged_out: 'Kijelentkeztél',
  install_ios: '1) Koppints az alábbi Megosztás (□↑) gombra\n2) Válaszd a «Hozzáadás a főképernyőhöz» lehetőséget\n3) Koppints a «Hozzáadás» gombra',
  install_android: '1) Nyisd meg a böngésző menüjét (⋮)\n2) Válaszd az «Alkalmazás telepítése» lehetőséget\n3) Erősítsd meg a «Telepítés» gombbal',
  install_done: 'Az alkalmazás már telepített módban fut', about_text: 'PandZon 1.0 — a Jony Studio új generációs videós közösségi hálózata.',
  empty_feed: 'Még nincsenek bejegyzések. Legyél te az első, aki közzétesz!', no_notifications: 'Nincsenek értesítések',
  no_conversations: 'Nincsenek beszélgetések', saved_empty: 'Nincsenek mentett bejegyzések', no_posts: 'Nincsenek bejegyzések',
  terms_text: 'Felhasználási feltételek\n\nA PandZon használatával elfogadod, hogy tiszteletben tartod a többi felhasználót, és nem teszel közzé jogellenes vagy mások jogait sértő tartalmat.\n\nA szabályokat megsértő tartalmak és fiókok figyelmeztetés nélkül eltávolíthatók. Az alkalmazás funkciói lépésről lépésre bővülnek.',
  privacy_text: 'Adatvédelmi szabályzat\n\nA PandZon tiszteletben tartja felhasználói személyes adatait. A regisztrációkor megadott információkat kizárólag a szolgáltatás nyújtására használjuk, és nem adjuk el harmadik feleknek.\n\nA felhasználók bármikor szerkeszthetik vagy törölhetik profiljukat, közzétett videóikat és személyes adataikat.',
},
kn: {
  tagline: 'ಚಿಕ್ಕ ವೀಡಿಯೊಗಳು, ಪೋಸ್ಟ್‌ಗಳು ಮತ್ತು ಸ್ನೇಹಿತರು — ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ. ಖಾತೆಯನ್ನು ರಚಿಸಿ, ವೀಡಿಯೊಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಇಡೀ ಪ್ರಪಂಚದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ.',
  register: 'ಸೈನ್ ಅಪ್', login: 'ಲಾಗ್ ಇನ್', your_name: 'ನಿಮ್ಮ ಹೆಸರು', contact_ph: 'ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ', username: 'ಬಳಕೆದಾರ ಹೆಸರು', password: 'ಪಾಸ್‌ವರ್ಡ್',
  terms_name: 'ಬಳಕೆಯ ನಿಯಮಗಳು', and: 'ಮತ್ತು', privacy_name: 'ಗೌಪ್ಯತಾ ನೀತಿ', terms_tail: ' — ನಾನು ಒಪ್ಪುತ್ತೇನೆ', create_account: 'ಖಾತೆ ರಚಿಸಿ',
  auth_note: 'ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ: ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗಳು, ಲೈಕ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳು ಎಲ್ಲಾ ಸಾಧನಗಳಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ.',
  install_title: 'PandZon ಅಪ್ಲಿಕೇಶನ್ ಸ್ಥಾಪಿಸಿ', install_sub: 'ಮುಖಪುಟ ಪರದೆಯಿಂದ ತ್ವರಿತ ಪ್ರವೇಶಕ್ಕಾಗಿ', install_btn: 'ಸ್ಥಾಪಿಸಿ', your_story: 'ನಿಮ್ಮ ಕಥೆ',
  notifications: 'ಅಧಿಸೂಚನೆಗಳು', messages: 'ಸಂದೇಶಗಳು', messages_hint: 'ಹೊಸ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಲು, ಪ್ರೊಫೈಲ್‌ನಿಂದ ಬಳಕೆದಾರರನ್ನು ಆಯ್ಕೆಮಾಡಿ', message_ph: 'ಸಂದೇಶ ಬರೆಯಿರಿ...',
  search_ph: 'ಹುಡುಕಿ...', search_hint: 'ಬಳಕೆದಾರ ಹೆಸರು ಅಥವಾ #ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಬರೆಯಿರಿ', settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', account: 'ಖಾತೆ ವಿವರಗಳು',
  edit_profile: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ', dark_mode: 'ಡಾರ್ಕ್ ಮೋಡ್', language: 'ಭಾಷೆ', install_app: 'ಅಪ್ಲಿಕೇಶನ್ ಸ್ಥಾಪಿಸಿ', about: 'ಅಪ್ಲಿಕೇಶನ್ ಬಗ್ಗೆ', logout: 'ಲಾಗ್ ಔಟ್',
  live_title: 'ಲೈವ್ ಶೀಘ್ರದಲ್ಲೇ ಬರುತ್ತದೆ', live_text: 'ಲೈವ್ ಸ್ಟ್ರೀಮಿಂಗ್ ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ. ಸದ್ಯಕ್ಕೆ ವೀಡಿಯೊಗಳು ಮತ್ತು ಕಥೆಗಳನ್ನು ಪೋಸ್ಟ್ ಮಾಡಿ!', back: 'ಹಿಂದೆ',
  create: 'ರಚಿಸಿ', upload_post: 'ಪೋಸ್ಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', upload_reel: 'ವೀಡಿಯೊ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (Reels)', add_story: 'ಕಥೆ ಸೇರಿಸಿ', go_live: 'ಲೈವ್‌ಗೆ ಹೋಗಿ',
  soon: 'ಶೀಘ್ರದಲ್ಲೇ', caption_ph: 'ಶೀರ್ಷಿಕೆ ಬರೆಯಿರಿ... #ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್', publish: 'ಪ್ರಕಟಿಸಿ', comments: 'ಕಾಮೆಂಟ್‌ಗಳು', comment_ph: 'ಕಾಮೆಂಟ್ ಬರೆಯಿರಿ...',
  save: 'ಉಳಿಸಿ', copy_link: 'ಲಿಂಕ್ ನಕಲಿಸಿ', not_interested: 'ಆಸಕ್ತಿ ಇಲ್ಲ', report: 'ವರದಿ ಮಾಡಿ', bio: 'ಬಯೋ', phone: 'ಫೋನ್ ಸಂಖ್ಯೆ', avatar_color: 'ಅವತಾರ್ ಬಣ್ಣ',
  save_btn: 'ಉಳಿಸಿ', likes_word: 'ಲೈಕ್‌ಗಳು', view_comments: 'ಕಾಮೆಂಟ್‌ಗಳನ್ನು ನೋಡಿ', follow: 'ಅನುಸರಿಸಿ', following_btn: 'ಅನುಸರಿಸುತ್ತಿದ್ದೀರಿ', message_btn: 'ಸಂದೇಶ',
  posts_w: 'ಪೋಸ್ಟ್‌ಗಳು', followers_w: 'ಅನುಯಾಯಿಗಳು', following_w: 'ಅನುಸರಿಸುತ್ತಿರುವುದು', reply: 'ಉತ್ತರಿಸಿ', photo: '📷 ಫೋಟೋ', video: '🎥 ವೀಡಿಯೊ', online: 'ಆನ್‌ಲೈನ್',
  notif_like: 'ನಿಮ್ಮ ಪೋಸ್ಟ್ ಅನ್ನು ಲೈಕ್ ಮಾಡಿದ್ದಾರೆ', notif_reaction: 'ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿದ್ದಾರೆ', notif_comment: 'ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗೆ ಕಾಮೆಂಟ್ ಮಾಡಿದ್ದಾರೆ',
  notif_reply: 'ನಿಮ್ಮ ಕಾಮೆಂಟ್‌ಗೆ ಉತ್ತರಿಸಿದ್ದಾರೆ', notif_follow: 'ನಿಮ್ಮನ್ನು ಅನುಸರಿಸಲು ಪ್ರಾರಂಭಿಸಿದ್ದಾರೆ', err_missing: 'ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ',
  err_terms: 'ಮುಂದುವರಿಯಲು ನಿಯಮಗಳ ಒಪ್ಪಿಗೆಯನ್ನು ಗುರುತಿಸಿ', err_invalid_contact: 'ಸರಿಯಾದ ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
  err_username_taken: 'ಈ ಬಳಕೆದಾರ ಹೆಸರು ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ', err_email_taken: 'ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ', err_phone_taken: 'ಈ ಫೋನ್ ಸಂಖ್ಯೆ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ',
  err_invalid_username: 'ಬಳಕೆದಾರ ಹೆಸರು: 3-30 ಅಕ್ಷರಗಳು, ಅಕ್ಷರಗಳು/ಅಂಕಿಗಳು/ಬಿಂದುಗಳು', err_weak_password: 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು',
  err_invalid_credentials: 'ಬಳಕೆದಾರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ', err_generic: 'ಏನೋ ತಪ್ಪಾಗಿದೆ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ', toast_copied: 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
  toast_saved: 'ಉಳಿಸಲಾಗಿದೆ', toast_published: 'ಪ್ರಕಟಿಸಲಾಗಿದೆ', toast_reported: 'ವರದಿ ಕಳುಹಿಸಲಾಗಿದೆ, ಧನ್ಯವಾದಗಳು', toast_hidden: 'ಪೋಸ್ಟ್ ಮರೆಮಾಡಲಾಗಿದೆ',
  toast_logged_out: 'ಲಾಗ್ ಔಟ್ ಆಗಿದ್ದೀರಿ', install_ios: '1) ಕೆಳಗಿನ ಹಂಚಿಕೆ ಗುಂಡಿಯನ್ನು (□↑) ಒತ್ತಿರಿ\n2) «ಮುಖಪುಟ ಪರದೆಗೆ ಸೇರಿಸಿ» ಆಯ್ಕೆಮಾಡಿ\n3) «ಸೇರಿಸಿ» ಒತ್ತಿರಿ',
  install_android: '1) ಬ್ರೌಸರ್ ಮೆನು (⋮) ತೆರೆಯಿರಿ\n2) «ಅಪ್ಲಿಕೇಶನ್ ಸ್ಥಾಪಿಸಿ» ಆಯ್ಕೆಮಾಡಿ\n3) «ಸ್ಥಾಪಿಸಿ» ದೃಢೀಕರಿಸಿ',
  install_done: 'ಅಪ್ಲಿಕೇಶನ್ ಈಗಾಗಲೇ ಸ್ಥಾಪಿತ ಮೋಡ್‌ನಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿದೆ', about_text: 'PandZon 1.0 — Jony Studio ಅವರ ಹೊಸ ತಲೆಮಾರಿನ ವೀಡಿಯೊ ಸಾಮಾಜಿಕ ಜಾಲ.',
  empty_feed: 'ಇನ್ನೂ ಪೋಸ್ಟ್‌ಗಳಿಲ್ಲ. ಮೊದಲಿಗರಾಗಿ ಪ್ರಕಟಿಸಿ!', no_notifications: 'ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ', no_conversations: 'ಸಂಭಾಷಣೆಗಳಿಲ್ಲ',
  saved_empty: 'ಉಳಿಸಿದ ಪೋಸ್ಟ್‌ಗಳಿಲ್ಲ', no_posts: 'ಪೋಸ್ಟ್‌ಗಳಿಲ್ಲ',
  terms_text: 'ಬಳಕೆಯ ನಿಯಮಗಳು\n\nPandZon ಬಳಸುವ ಮೂಲಕ ನೀವು ಇತರ ಬಳಕೆದಾರರನ್ನು ಗೌರವಿಸಲು ಮತ್ತು ಕಾನೂನುಬಾಹಿರ ಅಥವಾ ಇತರರ ಹಕ್ಕುಗಳನ್ನು ಉಲ್ಲಂಘಿಸುವ ವಿಷಯವನ್ನು ಪೋಸ್ಟ್ ಮಾಡದಿರಲು ಒಪ್ಪುತ್ತೀರಿ.\n\nನಿಯಮಗಳನ್ನು ಉಲ್ಲಂಘಿಸುವ ವಿಷಯ ಮತ್ತು ಖಾತೆಗಳನ್ನು ಎಚ್ಚರಿಕೆ ಇಲ್ಲದೆ ತೆಗೆದುಹಾಕಬಹುದು. ಅಪ್ಲಿಕೇಶನ್ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಹಂತ ಹಂತವಾಗಿ ವಿಸ್ತರಿಸಲಾಗುತ್ತದೆ.',
  privacy_text: 'ಗೌಪ್ಯತಾ ನೀತಿ\n\nPandZon ತನ್ನ ಬಳಕೆದಾರರ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಗೌರವಿಸುತ್ತದೆ. ನೋಂದಣಿ ಸಮಯದಲ್ಲಿ ನಮೂದಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಸೇವೆಯನ್ನು ಒದಗಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ ಮತ್ತು ಮೂರನೇ ಪಕ್ಷಗಳಿಗೆ ಮಾರಾಟ ಮಾಡಲಾಗುವುದಿಲ್ಲ.\n\nಬಳಕೆದಾರರು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ತಮ್ಮ ಪ್ರೊಫೈಲ್, ಪೋಸ್ಟ್ ಮಾಡಿದ ವೀಡಿಯೊಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಸಂಪಾದಿಸಬಹುದು ಅಥವಾ ಅಳಿಸಬಹುದು.',
},
ku: {
  tagline: 'Vîdeoyên kurt, post û heval — hemû li cihekî. Hesabekî çêbikin, vîdeoyan bar bikin û bi tevahiya cîhanê re parve bikin.', register: 'Tomar bibe',
  login: 'Têkeve', your_name: 'Navê te', contact_ph: 'E-name an jimara telefonê', username: 'Navê bikarhêner', password: 'Şîfre', terms_name: 'Mercên bikaranînê',
  and: 'û', privacy_name: 'Polîtîkaya nepenîtiyê', terms_tail: ' qebûl dikim', create_account: 'Hesab çêbike',
  auth_note: 'Hesabê te li ser serverê tê hilanîn: postên te, ecibandinên te û peyamên te li ser hemû cîhazan xuya dibin.',
  install_title: 'Sepana PandZon saz bike', install_sub: 'Ji bo gihîştina bilez ji ekrana malê', install_btn: 'Saz bike', your_story: 'Çîroka te',
  notifications: 'Agahdarî', messages: 'Peyam', messages_hint: 'Ji bo destpêkirina sohbeteke nû, ji profîla wî bikarhênerekî hilbijêre',
  message_ph: 'Peyamek binivîse...', search_ph: 'Lêbigere...', search_hint: 'Navê bikarhêner an #hashtag binivîse', settings: 'Mîheng',
  account: 'Hûrguliyên hesabê', edit_profile: 'Profîlê sererast bike', dark_mode: 'Moda tarî', language: 'Ziman', install_app: 'Sepanê saz bike',
  about: 'Derbarê sepanê', logout: 'Derkeve', live_title: 'Weşana zindî di nêzîk de tê',
  live_text: 'Weşana zindî di qonaxa din de tê. Niha vîdeo û çîrokan parve bike!', back: 'Vegere', create: 'Çêbike', upload_post: 'Postê bar bike',
  upload_reel: 'Vîdeoyê bar bike (Reels)', add_story: 'Çîrokê zêde bike', go_live: 'Here weşana zindî', soon: 'Di nêzîk de', caption_ph: 'Binivîse... #hashtag',
  publish: 'Parve bike', comments: 'Şîrove', comment_ph: 'Şîroveyek binivîse...', save: 'Hilîne', copy_link: 'Girêdanê kopî bike', not_interested: 'Ne eleqedar im',
  report: 'Rapor bike', bio: 'Biyo', phone: 'Jimara telefonê', avatar_color: 'Rengê avatarê', save_btn: 'Hilîne', likes_word: 'ecibandin',
  view_comments: 'Şîroveyan bibîne', follow: 'Bişopîne', following_btn: 'Tê şopandin', message_btn: 'Peyam', posts_w: 'post', followers_w: 'şopîner',
  following_w: 'şopandin', reply: 'Bersiv bide', photo: '📷 Wêne', video: '🎥 Vîdeo', online: 'serhêl', notif_like: 'posta te eciband',
  notif_reaction: 'li posta te bertek nîşan da', notif_comment: 'li posta te şîrove kir', notif_reply: 'bersiva şîrova te da',
  notif_follow: 'dest bi şopandina te kir', err_missing: 'Hemû qadan dagire', err_terms: 'Ji bo berdewamiyê qebûlkirina mercan nîşan bike',
  err_invalid_contact: 'E-nameyek an jimara telefoneke rast binivîse.', err_username_taken: 'Ev navê bikarhêner hatiye girtin',
  err_email_taken: 'Ev e-name berê hatiye tomarkirin', err_phone_taken: 'Ev jimara telefonê berê hatiye tomarkirin',
  err_invalid_username: 'Navê bikarhêner: 3-30 tîp, tîp/reqem/xal', err_weak_password: 'Şîfre divê herî kêm 6 tîp be',
  err_invalid_credentials: 'Navê bikarhêner an şîfre çewt e', err_generic: 'Tiştek çewt çû, dîsa biceribîne', toast_copied: 'Girêdan hat kopîkirin',
  toast_saved: 'Hat hilanîn', toast_published: 'Hat parvekirin', toast_reported: 'Rapor hat şandin, spas', toast_hidden: 'Post hat veşartin',
  toast_logged_out: 'Tu derketî', install_ios: '1) Bişkoja Parvekirinê (□↑) ya li jêr bitikîne\n2) «Li ekrana malê zêde bike» hilbijêre\n3) «Zêde bike» bitikîne',
  install_android: '1) Menuya gerokê (⋮) veke\n2) «Sepanê saz bike» hilbijêre\n3) «Saz bike» piştrast bike',
  install_done: 'Sepan jixwe di moda sazkirî de dixebite', about_text: 'PandZon 1.0 — tora civakî ya vîdeoyê ya nifşê nû ji Jony Studio.',
  empty_feed: 'Hîn post tune ne. Bibe yê yekem ku parve dike!', no_notifications: 'Agahdarî tune ne', no_conversations: 'Sohbet tune ne',
  saved_empty: 'Postên hilanîn tune ne', no_posts: 'Post tune ne',
  terms_text: 'Mercên bikaranînê\n\nBi bikaranîna PandZon tu qebûl dikî ku rêz li bikarhênerên din bigirî û naveroka neqanûnî an ku mafên yên din binpê dike parve nekî.\n\nNaverok û hesabên ku qaîdeyan binpê dikin dibe ku bê hişyarî werin rakirin. Taybetmendiyên sepanê gav bi gav tên firehkirin.',
  privacy_text: 'Polîtîkaya nepenîtiyê\n\nPandZon rêz li daneyên şexsî yên bikarhênerên xwe digire. Agahiyên ku di dema tomarkirinê de tên nivîsandin tenê ji bo pêşkêşkirina xizmetê tên bikaranîn û ji aliyên sêyemîn re nayên firotin.\n\nBikarhêner dikarin her dem profîla xwe, vîdeoyên ku parve kirine û daneyên xwe yên şexsî sererast bikin an jê bibin.',
},
lv: {
  tagline: 'Īsi video, ieraksti un draugi — viss vienuviet. Izveidojiet kontu, augšupielādējiet video un kopīgojiet tos ar visu pasauli.', register: 'Reģistrēties',
  login: 'Pieteikties', your_name: 'Jūsu vārds', contact_ph: 'E-pasts vai tālruņa numurs', username: 'Lietotājvārds', password: 'Parole',
  terms_name: 'Lietošanas noteikumi', and: 'un', privacy_name: 'Privātuma politika', terms_tail: ' — piekrītu', create_account: 'Izveidot kontu',
  auth_note: 'Jūsu konts tiek glabāts serverī: jūsu ieraksti, atzīmes “patīk” un ziņojumi ir redzami visās ierīcēs.', install_title: 'Instalējiet lietotni PandZon',
  install_sub: 'Ātrai piekļuvei no sākuma ekrāna', install_btn: 'Instalēt', your_story: 'Jūsu stāsts', notifications: 'Paziņojumi', messages: 'Ziņojumi',
  messages_hint: 'Lai sāktu jaunu tērzēšanu, izvēlieties lietotāju no viņa profila', message_ph: 'Rakstiet ziņojumu...', search_ph: 'Meklēt...',
  search_hint: 'Ierakstiet lietotājvārdu vai #atslēgvārdu', settings: 'Iestatījumi', account: 'Konta informācija', edit_profile: 'Rediģēt profilu',
  dark_mode: 'Tumšais režīms', language: 'Valoda', install_app: 'Instalēt lietotni', about: 'Par lietotni', logout: 'Iziet', live_title: 'Tiešraide drīzumā',
  live_text: 'Tiešraides straumēšana būs pieejama nākamajā posmā. Pagaidām publicējiet video un stāstus!', back: 'Atpakaļ', create: 'Izveidot',
  upload_post: 'Augšupielādēt ierakstu', upload_reel: 'Augšupielādēt video (Reels)', add_story: 'Pievienot stāstu', go_live: 'Sākt tiešraidi', soon: 'Drīzumā',
  caption_ph: 'Rakstiet parakstu... #atslēgvārds', publish: 'Publicēt', comments: 'Komentāri', comment_ph: 'Rakstiet komentāru...', save: 'Saglabāt',
  copy_link: 'Kopēt saiti', not_interested: 'Neinteresē', report: 'Ziņot', bio: 'Bio', phone: 'Tālruņa numurs', avatar_color: 'Avatara krāsa', save_btn: 'Saglabāt',
  likes_word: 'atzīmes “patīk”', view_comments: 'Skatīt komentārus', follow: 'Sekot', following_btn: 'Sekojat', message_btn: 'Ziņojums', posts_w: 'ieraksti',
  followers_w: 'sekotāji', following_w: 'sekošana', reply: 'Atbildēt', photo: '📷 Foto', video: '🎥 Video', online: 'tiešsaistē',
  notif_like: 'atzīmēja jūsu ierakstu ar “patīk”', notif_reaction: 'reaģēja uz jūsu ierakstu', notif_comment: 'komentēja jūsu ierakstu',
  notif_reply: 'atbildēja uz jūsu komentāru', notif_follow: 'sāka jums sekot', err_missing: 'Aizpildiet visus laukus',
  err_terms: 'Lai turpinātu, atzīmējiet piekrišanu noteikumiem', err_invalid_contact: 'Ievadiet derīgu e-pastu vai tālruņa numuru.',
  err_username_taken: 'Šis lietotājvārds ir aizņemts', err_email_taken: 'Šis e-pasts jau ir reģistrēts', err_phone_taken: 'Šis tālruņa numurs jau ir reģistrēts',
  err_invalid_username: 'Lietotājvārds: 3-30 rakstzīmes, burti/cipari/punkti', err_weak_password: 'Parolei jābūt vismaz 6 rakstzīmēm',
  err_invalid_credentials: 'Nepareizs lietotājvārds vai parole', err_generic: 'Kaut kas nogāja greizi, mēģiniet vēlreiz', toast_copied: 'Saite nokopēta',
  toast_saved: 'Saglabāts', toast_published: 'Publicēts', toast_reported: 'Ziņojums nosūtīts, paldies', toast_hidden: 'Ieraksts paslēpts',
  toast_logged_out: 'Jūs izgājāt',
  install_ios: '1) Pieskarieties pogai Kopīgot (□↑) apakšā\n2) Izvēlieties «Pievienot sākuma ekrānam»\n3) Pieskarieties «Pievienot»',
  install_android: '1) Atveriet pārlūka izvēlni (⋮)\n2) Izvēlieties «Instalēt lietotni»\n3) Apstipriniet «Instalēt»',
  install_done: 'Lietotne jau darbojas instalētajā režīmā', about_text: 'PandZon 1.0 — jaunās paaudzes video sociālais tīkls no Jony Studio.',
  empty_feed: 'Vēl nav ierakstu. Publicējiet pirmais!', no_notifications: 'Nav paziņojumu', no_conversations: 'Nav sarunu', saved_empty: 'Nav saglabātu ierakstu',
  no_posts: 'Nav ierakstu',
  terms_text: 'Lietošanas noteikumi\n\nIzmantojot PandZon, jūs piekrītat cienīt citus lietotājus un nepublicēt saturu, kas ir nelikumīgs vai pārkāpj citu tiesības.\n\nSaturs un konti, kas pārkāpj noteikumus, var tikt noņemti bez brīdinājuma. Lietotnes funkcijas tiek paplašinātas soli pa solim.',
  privacy_text: 'Privātuma politika\n\nPandZon ciena savu lietotāju personas datus. Reģistrācijas laikā ievadītā informācija tiek izmantota tikai pakalpojuma sniegšanai un netiek pārdota trešajām personām.\n\nLietotāji jebkurā laikā var rediģēt vai dzēst savu profilu, publicētos video un personas datus.',
},
lt: {
  tagline: 'Trumpi vaizdo įrašai, įrašai ir draugai — viskas vienoje vietoje. Sukurkite paskyrą, įkelkite vaizdo įrašus ir dalykitės su visu pasauliu.',
  register: 'Registruotis', login: 'Prisijungti', your_name: 'Jūsų vardas', contact_ph: 'El. paštas arba telefono numeris', username: 'Naudotojo vardas',
  password: 'Slaptažodis', terms_name: 'Naudojimo sąlygos', and: 'ir', privacy_name: 'Privatumo politika', terms_tail: ' — sutinku',
  create_account: 'Sukurti paskyrą', auth_note: 'Jūsų paskyra saugoma serveryje: jūsų įrašai, patiktukai ir žinutės matomi visuose įrenginiuose.',
  install_title: 'Įdiekite „PandZon“ programėlę', install_sub: 'Greitai prieigai iš pagrindinio ekrano', install_btn: 'Įdiegti', your_story: 'Jūsų istorija',
  notifications: 'Pranešimai', messages: 'Žinutės', messages_hint: 'Norėdami pradėti naują pokalbį, pasirinkite naudotoją iš jo profilio',
  message_ph: 'Rašykite žinutę...', search_ph: 'Paieška...', search_hint: 'Įveskite naudotojo vardą arba #grotažymę', settings: 'Nustatymai',
  account: 'Paskyros duomenys', edit_profile: 'Redaguoti profilį', dark_mode: 'Tamsioji tema', language: 'Kalba', install_app: 'Įdiegti programėlę',
  about: 'Apie programėlę', logout: 'Atsijungti', live_title: 'Tiesioginė transliacija netrukus',
  live_text: 'Tiesioginė transliacija atsiras kitame etape. Kol kas skelbkite vaizdo įrašus ir istorijas!', back: 'Atgal', create: 'Kurti',
  upload_post: 'Įkelti įrašą', upload_reel: 'Įkelti vaizdo įrašą (Reels)', add_story: 'Pridėti istoriją', go_live: 'Transliuoti gyvai', soon: 'Netrukus',
  caption_ph: 'Rašykite aprašą... #grotažymė', publish: 'Skelbti', comments: 'Komentarai', comment_ph: 'Rašykite komentarą...', save: 'Išsaugoti',
  copy_link: 'Kopijuoti nuorodą', not_interested: 'Nedomina', report: 'Pranešti', bio: 'Aprašas', phone: 'Telefono numeris', avatar_color: 'Avataro spalva',
  save_btn: 'Išsaugoti', likes_word: 'patiktukų', view_comments: 'Žiūrėti komentarus', follow: 'Stebėti', following_btn: 'Stebima', message_btn: 'Žinutė',
  posts_w: 'įrašų', followers_w: 'stebėtojų', following_w: 'stebimų', reply: 'Atsakyti', photo: '📷 Nuotrauka', video: '🎥 Vaizdo įrašas', online: 'prisijungęs',
  notif_like: 'įvertino jūsų įrašą patiktuku', notif_reaction: 'sureagavo į jūsų įrašą', notif_comment: 'pakomentavo jūsų įrašą',
  notif_reply: 'atsakė į jūsų komentarą', notif_follow: 'pradėjo jus stebėti', err_missing: 'Užpildykite visus laukus',
  err_terms: 'Norėdami tęsti, pažymėkite sutikimą su sąlygomis', err_invalid_contact: 'Įveskite teisingą el. paštą arba telefono numerį.',
  err_username_taken: 'Šis naudotojo vardas užimtas', err_email_taken: 'Šis el. paštas jau užregistruotas',
  err_phone_taken: 'Šis telefono numeris jau užregistruotas', err_invalid_username: 'Naudotojo vardas: 3-30 simbolių, raidės/skaičiai/taškai',
  err_weak_password: 'Slaptažodis turi būti bent 6 simbolių', err_invalid_credentials: 'Neteisingas naudotojo vardas arba slaptažodis',
  err_generic: 'Kažkas nepavyko, bandykite dar kartą', toast_copied: 'Nuoroda nukopijuota', toast_saved: 'Išsaugota', toast_published: 'Paskelbta',
  toast_reported: 'Pranešimas išsiųstas, ačiū', toast_hidden: 'Įrašas paslėptas', toast_logged_out: 'Atsijungėte',
  install_ios: '1) Bakstelėkite bendrinimo mygtuką (□↑) apačioje\n2) Pasirinkite «Pridėti į pagrindinį ekraną»\n3) Bakstelėkite «Pridėti»',
  install_android: '1) Atidarykite naršyklės meniu (⋮)\n2) Pasirinkite «Įdiegti programėlę»\n3) Patvirtinkite «Įdiegti»',
  install_done: 'Programėlė jau veikia įdiegtu režimu', about_text: 'PandZon 1.0 — naujos kartos vaizdo įrašų socialinis tinklas iš „Jony Studio“.',
  empty_feed: 'Įrašų dar nėra. Paskelbkite pirmas!', no_notifications: 'Pranešimų nėra', no_conversations: 'Pokalbių nėra', saved_empty: 'Išsaugotų įrašų nėra',
  no_posts: 'Įrašų nėra',
  terms_text: 'Naudojimo sąlygos\n\nNaudodamiesi „PandZon“ sutinkate gerbti kitus naudotojus ir neskelbti turinio, kuris yra neteisėtas arba pažeidžia kitų teises.\n\nTaisykles pažeidžiantis turinys ir paskyros gali būti pašalinti be įspėjimo. Programėlės funkcijos plečiamos žingsnis po žingsnio.',
  privacy_text: 'Privatumo politika\n\n„PandZon“ gerbia savo naudotojų asmens duomenis. Registracijos metu įvesta informacija naudojama tik paslaugai teikti ir neparduodama trečiosioms šalims.\n\nNaudotojai bet kada gali redaguoti arba ištrinti savo profilį, paskelbtus vaizdo įrašus ir asmens duomenis.',
},
mk: {
  tagline: 'Кратки видеа, објави и пријатели — сè на едно место. Создајте сметка, прикачувајте видеа и споделувајте со целиот свет.', register: 'Регистрација',
  login: 'Најава', your_name: 'Вашето име', contact_ph: 'Е-пошта или телефонски број', username: 'Корисничко име', password: 'Лозинка',
  terms_name: 'Услови за користење', and: 'и', privacy_name: 'Политиката за приватност', terms_tail: ' — се согласувам', create_account: 'Создај сметка',
  auth_note: 'Вашата сметка се чува на серверот: вашите објави, допаѓања и пораки се видливи на сите уреди.', install_title: 'Инсталирајте ја апликацијата PandZon',
  install_sub: 'За брз пристап од почетниот екран', install_btn: 'Инсталирај', your_story: 'Вашата приказна', notifications: 'Известувања', messages: 'Пораки',
  messages_hint: 'За да започнете нов разговор, изберете корисник од неговиот профил', message_ph: 'Напишете порака...', search_ph: 'Пребарување...',
  search_hint: 'Внесете корисничко име или #хаштаг', settings: 'Поставки', account: 'Податоци за сметката', edit_profile: 'Уреди профил', dark_mode: 'Темен режим',
  language: 'Јазик', install_app: 'Инсталирај апликација', about: 'За апликацијата', logout: 'Одјава', live_title: 'Во живо наскоро',
  live_text: 'Емитувањето во живо доаѓа во следната фаза. Засега објавувајте видеа и приказни!', back: 'Назад', create: 'Создај', upload_post: 'Прикачи објава',
  upload_reel: 'Прикачи видео (Reels)', add_story: 'Додај приказна', go_live: 'Оди во живо', soon: 'Наскоро', caption_ph: 'Напишете опис... #хаштаг',
  publish: 'Објави', comments: 'Коментари', comment_ph: 'Напишете коментар...', save: 'Зачувај', copy_link: 'Копирај врска', not_interested: 'Не ме интересира',
  report: 'Пријави', bio: 'Био', phone: 'Телефонски број', avatar_color: 'Боја на аватар', save_btn: 'Зачувај', likes_word: 'допаѓања',
  view_comments: 'Погледни коментари', follow: 'Заследи', following_btn: 'Следиш', message_btn: 'Порака', posts_w: 'објави', followers_w: 'следбеници',
  following_w: 'следења', reply: 'Одговори', photo: '📷 Фотографија', video: '🎥 Видео', online: 'на мрежа', notif_like: 'ја допадна вашата објава',
  notif_reaction: 'реагираше на вашата објава', notif_comment: 'коментираше на вашата објава', notif_reply: 'одговори на вашиот коментар',
  notif_follow: 'почна да ве следи', err_missing: 'Пополнете ги сите полиња', err_terms: 'Обележете согласност со условите за да продолжите',
  err_invalid_contact: 'Внесете валидна е-пошта или телефонски број.', err_username_taken: 'Ова корисничко име е зафатено',
  err_email_taken: 'Оваа е-пошта е веќе регистрирана', err_phone_taken: 'Овој телефонски број е веќе регистриран',
  err_invalid_username: 'Корисничко име: 3-30 знаци, букви/бројки/точки', err_weak_password: 'Лозинката мора да има најмалку 6 знаци',
  err_invalid_credentials: 'Погрешно корисничко име или лозинка', err_generic: 'Нешто тргна наопаку, обидете се повторно', toast_copied: 'Врската е копирана',
  toast_saved: 'Зачувано', toast_published: 'Објавено', toast_reported: 'Пријавата е испратена, благодариме', toast_hidden: 'Објавата е скриена',
  toast_logged_out: 'Се одјавивте', install_ios: '1) Допрете го копчето Сподели (□↑) долу\n2) Изберете «Додај на почетен екран»\n3) Допрете «Додај»',
  install_android: '1) Отворете го менито на прелистувачот (⋮)\n2) Изберете «Инсталирај апликација»\n3) Потврдете «Инсталирај»',
  install_done: 'Апликацијата веќе работи во инсталиран режим', about_text: 'PandZon 1.0 — видеосоцијална мрежа од нова генерација од Jony Studio.',
  empty_feed: 'Сè уште нема објави. Бидете први што ќе објавите!', no_notifications: 'Нема известувања', no_conversations: 'Нема разговори',
  saved_empty: 'Нема зачувани објави', no_posts: 'Нема објави',
  terms_text: 'Услови за користење\n\nСо користењето на PandZon се согласувате да ги почитувате другите корисници и да не објавувате содржина што е незаконска или ги крши правата на другите.\n\nСодржината и сметките што ги кршат правилата може да бидат отстранети без предупредување. Функциите на апликацијата се прошируваат чекор по чекор.',
  privacy_text: 'Политика за приватност\n\nPandZon ги почитува личните податоци на своите корисници. Информациите внесени при регистрацијата се користат само за обезбедување на услугата и не се продаваат на трети страни.\n\nКорисниците можат во секое време да го уредат или избришат својот профил, објавените видеа и личните податоци.',
},
ms: {
  tagline: 'Video pendek, siaran dan rakan — semuanya di satu tempat. Buat akaun, muat naik video dan kongsikannya dengan seluruh dunia.', register: 'Daftar',
  login: 'Log masuk', your_name: 'Nama anda', contact_ph: 'E-mel atau nombor telefon', username: 'Nama pengguna', password: 'Kata laluan',
  terms_name: 'Terma Penggunaan', and: 'dan', privacy_name: 'Polisi Privasi', terms_tail: ', saya setuju', create_account: 'Buat akaun',
  auth_note: 'Akaun anda disimpan di pelayan: siaran, suka dan mesej anda muncul pada semua peranti.', install_title: 'Pasang aplikasi PandZon',
  install_sub: 'Untuk akses pantas dari skrin utama', install_btn: 'Pasang', your_story: 'Cerita anda', notifications: 'Pemberitahuan', messages: 'Mesej',
  messages_hint: 'Untuk memulakan sembang baharu, pilih pengguna daripada profilnya', message_ph: 'Tulis mesej...', search_ph: 'Cari...',
  search_hint: 'Taip nama pengguna atau #hashtag', settings: 'Tetapan', account: 'Butiran akaun', edit_profile: 'Edit profil', dark_mode: 'Mod gelap',
  language: 'Bahasa', install_app: 'Pasang aplikasi', about: 'Perihal', logout: 'Log keluar', live_title: 'Siaran langsung akan datang',
  live_text: 'Penstriman langsung akan tiba pada peringkat seterusnya. Buat masa ini, siarkan video dan cerita!', back: 'Kembali', create: 'Buat',
  upload_post: 'Muat naik siaran', upload_reel: 'Muat naik video (Reels)', add_story: 'Tambah cerita', go_live: 'Siaran langsung', soon: 'Tidak lama lagi',
  caption_ph: 'Tulis kapsyen... #hashtag', publish: 'Siarkan', comments: 'Komen', comment_ph: 'Tulis komen...', save: 'Simpan', copy_link: 'Salin pautan',
  not_interested: 'Tidak berminat', report: 'Laporkan', bio: 'Bio', phone: 'Nombor telefon', avatar_color: 'Warna avatar', save_btn: 'Simpan', likes_word: 'suka',
  view_comments: 'Lihat komen', follow: 'Ikuti', following_btn: 'Mengikuti', message_btn: 'Mesej', posts_w: 'siaran', followers_w: 'pengikut',
  following_w: 'mengikuti', reply: 'Balas', photo: '📷 Foto', video: '🎥 Video', online: 'dalam talian', notif_like: 'menyukai siaran anda',
  notif_reaction: 'memberi reaksi pada siaran anda', notif_comment: 'mengulas siaran anda', notif_reply: 'membalas komen anda', notif_follow: 'mula mengikuti anda',
  err_missing: 'Isi semua medan', err_terms: 'Tandakan persetujuan terma untuk meneruskan', err_invalid_contact: 'Masukkan e-mel atau nombor telefon yang sah.',
  err_username_taken: 'Nama pengguna ini telah diambil', err_email_taken: 'E-mel ini telah didaftarkan', err_phone_taken: 'Nombor telefon ini telah didaftarkan',
  err_invalid_username: 'Nama pengguna: 3-30 aksara, huruf/angka/titik', err_weak_password: 'Kata laluan mesti sekurang-kurangnya 6 aksara',
  err_invalid_credentials: 'Nama pengguna atau kata laluan salah', err_generic: 'Sesuatu tidak kena, cuba lagi', toast_copied: 'Pautan disalin',
  toast_saved: 'Disimpan', toast_published: 'Disiarkan', toast_reported: 'Laporan dihantar, terima kasih', toast_hidden: 'Siaran disembunyikan',
  toast_logged_out: 'Telah log keluar', install_ios: '1) Ketik butang Kongsi (□↑) di bawah\n2) Pilih «Tambah ke Skrin Utama»\n3) Ketik «Tambah»',
  install_android: '1) Buka menu penyemak imbas (⋮)\n2) Pilih «Pasang aplikasi»\n3) Sahkan «Pasang»', install_done: 'Aplikasi sudah berjalan dalam mod terpasang',
  about_text: 'PandZon 1.0 — rangkaian sosial video generasi baharu oleh Jony Studio.', empty_feed: 'Belum ada siaran. Jadilah yang pertama menyiarkan!',
  no_notifications: 'Tiada pemberitahuan', no_conversations: 'Tiada perbualan', saved_empty: 'Tiada siaran disimpan', no_posts: 'Tiada siaran',
  terms_text: 'Terma Penggunaan\n\nDengan menggunakan PandZon, anda bersetuju untuk menghormati pengguna lain dan tidak menyiarkan kandungan yang menyalahi undang-undang atau melanggar hak orang lain.\n\nKandungan dan akaun yang melanggar peraturan boleh dialih keluar tanpa notis. Ciri aplikasi diperluas langkah demi langkah.',
  privacy_text: 'Polisi Privasi\n\nPandZon menghormati data peribadi penggunanya. Maklumat yang dimasukkan semasa pendaftaran hanya digunakan untuk menyediakan perkhidmatan dan tidak dijual kepada pihak ketiga.\n\nPengguna boleh mengedit atau memadam profil, video yang disiarkan dan data peribadi mereka pada bila-bila masa.',
},
ml: {
  tagline: 'ഹ്രസ്വ വീഡിയോകൾ, പോസ്റ്റുകൾ, സുഹൃത്തുക്കൾ — എല്ലാം ഒരിടത്ത്. ഒരു അക്കൗണ്ട് സൃഷ്ടിക്കുക, വീഡിയോകൾ അപ്‌ലോഡ് ചെയ്യുക, ലോകമെമ്പാടും പങ്കിടുക.',
  register: 'സൈൻ അപ്പ്', login: 'ലോഗിൻ', your_name: 'നിങ്ങളുടെ പേര്', contact_ph: 'ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ നമ്പർ', username: 'ഉപയോക്തൃനാമം', password: 'പാസ്‌വേഡ്',
  terms_name: 'ഉപയോഗ നിബന്ധനകൾ', and: 'കൂടാതെ', privacy_name: 'സ്വകാര്യതാ നയം', terms_tail: ' — ഞാൻ സമ്മതിക്കുന്നു', create_account: 'അക്കൗണ്ട് സൃഷ്ടിക്കുക',
  auth_note: 'നിങ്ങളുടെ അക്കൗണ്ട് സെർവറിൽ സംരക്ഷിച്ചിരിക്കുന്നു: നിങ്ങളുടെ പോസ്റ്റുകൾ, ലൈക്കുകൾ, സന്ദേശങ്ങൾ എന്നിവ എല്ലാ ഉപകരണങ്ങളിലും ദൃശ്യമാകും.',
  install_title: 'PandZon ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക', install_sub: 'ഹോം സ്ക്രീനിൽ നിന്ന് വേഗത്തിലുള്ള ആക്സസിനായി', install_btn: 'ഇൻസ്റ്റാൾ',
  your_story: 'നിങ്ങളുടെ സ്റ്റോറി', notifications: 'അറിയിപ്പുകൾ', messages: 'സന്ദേശങ്ങൾ',
  messages_hint: 'പുതിയ ചാറ്റ് ആരംഭിക്കാൻ, പ്രൊഫൈലിൽ നിന്ന് ഒരു ഉപയോക്താവിനെ തിരഞ്ഞെടുക്കുക', message_ph: 'സന്ദേശം എഴുതുക...', search_ph: 'തിരയുക...',
  search_hint: 'ഉപയോക്തൃനാമം അല്ലെങ്കിൽ #ഹാഷ്‌ടാഗ് എഴുതുക', settings: 'ക്രമീകരണങ്ങൾ', account: 'അക്കൗണ്ട് വിവരങ്ങൾ', edit_profile: 'പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക',
  dark_mode: 'ഡാർക്ക് മോഡ്', language: 'ഭാഷ', install_app: 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക', about: 'ആപ്പിനെക്കുറിച്ച്', logout: 'ലോഗ് ഔട്ട്',
  live_title: 'ലൈവ് ഉടൻ വരുന്നു', live_text: 'ലൈവ് സ്ട്രീമിംഗ് അടുത്ത ഘട്ടത്തിൽ വരും. ഇപ്പോൾ വീഡിയോകളും സ്റ്റോറികളും പോസ്റ്റ് ചെയ്യുക!', back: 'തിരികെ',
  create: 'സൃഷ്ടിക്കുക', upload_post: 'പോസ്റ്റ് അപ്‌ലോഡ് ചെയ്യുക', upload_reel: 'വീഡിയോ അപ്‌ലോഡ് ചെയ്യുക (Reels)', add_story: 'സ്റ്റോറി ചേർക്കുക',
  go_live: 'ലൈവിലേക്ക് പോകുക', soon: 'ഉടൻ', caption_ph: 'അടിക്കുറിപ്പ് എഴുതുക... #ഹാഷ്‌ടാഗ്', publish: 'പ്രസിദ്ധീകരിക്കുക', comments: 'അഭിപ്രായങ്ങൾ',
  comment_ph: 'അഭിപ്രായം എഴുതുക...', save: 'സംരക്ഷിക്കുക', copy_link: 'ലിങ്ക് പകർത്തുക', not_interested: 'താൽപ്പര്യമില്ല', report: 'റിപ്പോർട്ട് ചെയ്യുക',
  bio: 'ബയോ', phone: 'ഫോൺ നമ്പർ', avatar_color: 'അവതാർ നിറം', save_btn: 'സംരക്ഷിക്കുക', likes_word: 'ലൈക്കുകൾ', view_comments: 'അഭിപ്രായങ്ങൾ കാണുക',
  follow: 'ഫോളോ ചെയ്യുക', following_btn: 'ഫോളോ ചെയ്യുന്നു', message_btn: 'സന്ദേശം', posts_w: 'പോസ്റ്റുകൾ', followers_w: 'ഫോളോവേഴ്‌സ്', following_w: 'ഫോളോയിംഗ്',
  reply: 'മറുപടി', photo: '📷 ഫോട്ടോ', video: '🎥 വീഡിയോ', online: 'ഓൺലൈൻ', notif_like: 'നിങ്ങളുടെ പോസ്റ്റ് ലൈക്ക് ചെയ്തു',
  notif_reaction: 'നിങ്ങളുടെ പോസ്റ്റിനോട് പ്രതികരിച്ചു', notif_comment: 'നിങ്ങളുടെ പോസ്റ്റിൽ അഭിപ്രായം പറഞ്ഞു', notif_reply: 'നിങ്ങളുടെ അഭിപ്രായത്തിന് മറുപടി നൽകി',
  notif_follow: 'നിങ്ങളെ ഫോളോ ചെയ്യാൻ തുടങ്ങി', err_missing: 'എല്ലാ ഫീൽഡുകളും പൂരിപ്പിക്കുക', err_terms: 'തുടരാൻ നിബന്ധനകളോടുള്ള സമ്മതം അടയാളപ്പെടുത്തുക',
  err_invalid_contact: 'സാധുവായ ഇമെയിൽ അല്ലെങ്കിൽ ഫോൺ നമ്പർ നൽകുക.', err_username_taken: 'ഈ ഉപയോക്തൃനാമം എടുത്തിരിക്കുന്നു',
  err_email_taken: 'ഈ ഇമെയിൽ ഇതിനകം രജിസ്റ്റർ ചെയ്തിട്ടുണ്ട്', err_phone_taken: 'ഈ ഫോൺ നമ്പർ ഇതിനകം രജിസ്റ്റർ ചെയ്തിട്ടുണ്ട്',
  err_invalid_username: 'ഉപയോക്തൃനാമം: 3-30 അക്ഷരങ്ങൾ, അക്ഷരങ്ങൾ/അക്കങ്ങൾ/ഡോട്ടുകൾ', err_weak_password: 'പാസ്‌വേഡ് കുറഞ്ഞത് 6 അക്ഷരങ്ങൾ ഉണ്ടായിരിക്കണം',
  err_invalid_credentials: 'ഉപയോക്തൃനാമം അല്ലെങ്കിൽ പാസ്‌വേഡ് തെറ്റാണ്', err_generic: 'എന്തോ കുഴപ്പം സംഭവിച്ചു, വീണ്ടും ശ്രമിക്കുക', toast_copied: 'ലിങ്ക് പകർത്തി',
  toast_saved: 'സംരക്ഷിച്ചു', toast_published: 'പ്രസിദ്ധീകരിച്ചു', toast_reported: 'റിപ്പോർട്ട് അയച്ചു, നന്ദി', toast_hidden: 'പോസ്റ്റ് മറച്ചു',
  toast_logged_out: 'ലോഗ് ഔട്ട് ചെയ്തു',
  install_ios: '1) താഴെയുള്ള പങ്കിടൽ ബട്ടൺ (□↑) അമർത്തുക\n2) «ഹോം സ്ക്രീനിലേക്ക് ചേർക്കുക» തിരഞ്ഞെടുക്കുക\n3) «ചേർക്കുക» അമർത്തുക',
  install_android: '1) ബ്രൗസർ മെനു (⋮) തുറക്കുക\n2) «ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക» തിരഞ്ഞെടുക്കുക\n3) «ഇൻസ്റ്റാൾ» സ്ഥിരീകരിക്കുക',
  install_done: 'ആപ്പ് ഇതിനകം ഇൻസ്റ്റാൾ ചെയ്ത മോഡിൽ പ്രവർത്തിക്കുന്നു', about_text: 'PandZon 1.0 — Jony Studio-യുടെ പുതുതലമുറ വീഡിയോ സോഷ്യൽ നെറ്റ്‌വർക്ക്.',
  empty_feed: 'ഇതുവരെ പോസ്റ്റുകളില്ല. ആദ്യം പ്രസിദ്ധീകരിക്കുന്നയാളാകൂ!', no_notifications: 'അറിയിപ്പുകളില്ല', no_conversations: 'സംഭാഷണങ്ങളില്ല',
  saved_empty: 'സംരക്ഷിച്ച പോസ്റ്റുകളില്ല', no_posts: 'പോസ്റ്റുകളില്ല',
  terms_text: 'ഉപയോഗ നിബന്ധനകൾ\n\nPandZon ഉപയോഗിക്കുന്നതിലൂടെ നിങ്ങൾ മറ്റ് ഉപയോക്താക്കളെ ബഹുമാനിക്കാനും നിയമവിരുദ്ധമായതോ മറ്റുള്ളവരുടെ അവകാശങ്ങൾ ലംഘിക്കുന്നതോ ആയ ഉള്ളടക്കം പോസ്റ്റ് ചെയ്യാതിരിക്കാനും സമ്മതിക്കുന്നു.\n\nനിയമങ്ങൾ ലംഘിക്കുന്ന ഉള്ളടക്കവും അക്കൗണ്ടുകളും മുന്നറിയിപ്പില്ലാതെ നീക്കം ചെയ്യപ്പെടാം. ആപ്പ് സവിശേഷതകൾ ഘട്ടം ഘട്ടമായി വികസിപ്പിക്കുന്നു.',
  privacy_text: 'സ്വകാര്യതാ നയം\n\nPandZon അതിന്റെ ഉപയോക്താക്കളുടെ വ്യക്തിഗത ഡാറ്റയെ ബഹുമാനിക്കുന്നു. രജിസ്ട്രേഷൻ സമയത്ത് നൽകുന്ന വിവരങ്ങൾ സേവനം നൽകാൻ മാത്രം ഉപയോഗിക്കുകയും മൂന്നാം കക്ഷികൾക്ക് വിൽക്കാതിരിക്കുകയും ചെയ്യുന്നു.\n\nഉപയോക്താക്കൾക്ക് എപ്പോൾ വേണമെങ്കിലും അവരുടെ പ്രൊഫൈൽ, പോസ്റ്റ് ചെയ്ത വീഡിയോകൾ, വ്യക്തിഗത ഡാറ്റ എന്നിവ എഡിറ്റ് ചെയ്യാനോ ഇല്ലാതാക്കാനോ കഴിയും.',
},
mr: {
  tagline: 'लहान व्हिडिओ, पोस्ट आणि मित्र — सर्व एकाच ठिकाणी. खाते तयार करा, व्हिडिओ अपलोड करा आणि संपूर्ण जगाशी शेअर करा.', register: 'साइन अप', login: 'लॉग इन',
  your_name: 'तुमचे नाव', contact_ph: 'ईमेल किंवा फोन नंबर', username: 'वापरकर्तानाव', password: 'पासवर्ड', terms_name: 'वापराच्या अटी', and: 'आणि',
  privacy_name: 'गोपनीयता धोरण', terms_tail: ' — मी सहमत आहे', create_account: 'खाते तयार करा',
  auth_note: 'तुमचे खाते सर्व्हरवर जतन केले जाते: तुमच्या पोस्ट, लाइक्स आणि संदेश सर्व डिव्हाइसवर दिसतात.', install_title: 'PandZon अ‍ॅप इंस्टॉल करा',
  install_sub: 'होम स्क्रीनवरून जलद प्रवेशासाठी', install_btn: 'इंस्टॉल', your_story: 'तुमची गोष्ट', notifications: 'सूचना', messages: 'संदेश',
  messages_hint: 'नवीन चॅट सुरू करण्यासाठी प्रोफाइलमधून वापरकर्ता निवडा', message_ph: 'संदेश लिहा...', search_ph: 'शोधा...',
  search_hint: 'वापरकर्तानाव किंवा #हॅशटॅग लिहा', settings: 'सेटिंग्ज', account: 'खात्याचा तपशील', edit_profile: 'प्रोफाइल संपादित करा', dark_mode: 'डार्क मोड',
  language: 'भाषा', install_app: 'अ‍ॅप इंस्टॉल करा', about: 'अ‍ॅपबद्दल', logout: 'लॉग आउट', live_title: 'लाइव्ह लवकरच येत आहे',
  live_text: 'लाइव्ह स्ट्रीमिंग पुढील टप्प्यात येईल. सध्या व्हिडिओ आणि गोष्टी पोस्ट करा!', back: 'मागे', create: 'तयार करा', upload_post: 'पोस्ट अपलोड करा',
  upload_reel: 'व्हिडिओ अपलोड करा (Reels)', add_story: 'गोष्ट जोडा', go_live: 'लाइव्ह जा', soon: 'लवकरच', caption_ph: 'मथळा लिहा... #हॅशटॅग',
  publish: 'प्रकाशित करा', comments: 'टिप्पण्या', comment_ph: 'टिप्पणी लिहा...', save: 'जतन करा', copy_link: 'लिंक कॉपी करा', not_interested: 'रस नाही',
  report: 'तक्रार करा', bio: 'बायो', phone: 'फोन नंबर', avatar_color: 'अवताराचा रंग', save_btn: 'जतन करा', likes_word: 'लाइक्स', view_comments: 'टिप्पण्या पहा',
  follow: 'फॉलो करा', following_btn: 'फॉलो करत आहात', message_btn: 'संदेश', posts_w: 'पोस्ट', followers_w: 'फॉलोअर्स', following_w: 'फॉलोइंग', reply: 'उत्तर द्या',
  photo: '📷 फोटो', video: '🎥 व्हिडिओ', online: 'ऑनलाइन', notif_like: 'तुमची पोस्ट लाइक केली', notif_reaction: 'तुमच्या पोस्टवर प्रतिक्रिया दिली',
  notif_comment: 'तुमच्या पोस्टवर टिप्पणी केली', notif_reply: 'तुमच्या टिप्पणीला उत्तर दिले', notif_follow: 'तुम्हाला फॉलो करू लागले',
  err_missing: 'सर्व फील्ड भरा', err_terms: 'पुढे जाण्यासाठी अटींना संमती चिन्हांकित करा', err_invalid_contact: 'बरोबर ईमेल किंवा फोन नंबर टाका.',
  err_username_taken: 'हे वापरकर्तानाव घेतले गेले आहे', err_email_taken: 'हा ईमेल आधीच नोंदणीकृत आहे', err_phone_taken: 'हा फोन नंबर आधीच नोंदणीकृत आहे',
  err_invalid_username: 'वापरकर्तानाव: 3-30 अक्षरे, अक्षरे/अंक/बिंदू', err_weak_password: 'पासवर्ड किमान 6 अक्षरांचा असावा',
  err_invalid_credentials: 'वापरकर्तानाव किंवा पासवर्ड चुकीचा आहे', err_generic: 'काहीतरी चुकले, पुन्हा प्रयत्न करा', toast_copied: 'लिंक कॉपी झाली',
  toast_saved: 'जतन झाले', toast_published: 'प्रकाशित झाले', toast_reported: 'तक्रार पाठवली, धन्यवाद', toast_hidden: 'पोस्ट लपवली',
  toast_logged_out: 'लॉग आउट झाले', install_ios: '1) खालील शेअर बटण (□↑) दाबा\n2) «होम स्क्रीनवर जोडा» निवडा\n3) «जोडा» दाबा',
  install_android: '1) ब्राउझर मेनू (⋮) उघडा\n2) «अ‍ॅप इंस्टॉल करा» निवडा\n3) «इंस्टॉल» निश्चित करा', install_done: 'अ‍ॅप आधीच इंस्टॉल मोडमध्ये चालू आहे',
  about_text: 'PandZon 1.0 — Jony Studio चे नवीन पिढीचे व्हिडिओ सोशल नेटवर्क.', empty_feed: 'अजून पोस्ट नाहीत. प्रथम प्रकाशित करणारे व्हा!',
  no_notifications: 'सूचना नाहीत', no_conversations: 'संभाषणे नाहीत', saved_empty: 'जतन केलेल्या पोस्ट नाहीत', no_posts: 'पोस्ट नाहीत',
  terms_text: 'वापराच्या अटी\n\nPandZon वापरून तुम्ही इतर वापरकर्त्यांचा आदर करण्यास आणि बेकायदेशीर किंवा इतरांच्या हक्कांचे उल्लंघन करणारी सामग्री पोस्ट न करण्यास सहमती देता.\n\nनियम तोडणारी सामग्री आणि खाती चेतावणीशिवाय काढली जाऊ शकतात. अ‍ॅपची वैशिष्ट्ये टप्प्याटप्प्याने वाढवली जातात.',
  privacy_text: 'गोपनीयता धोरण\n\nPandZon आपल्या वापरकर्त्यांच्या वैयक्तिक डेटाचा आदर करते. नोंदणीवेळी टाकलेली माहिती केवळ सेवा देण्यासाठी वापरली जाते आणि तृतीय पक्षांना विकली जात नाही.\n\nवापरकर्ते कधीही त्यांचे प्रोफाइल, पोस्ट केलेले व्हिडिओ आणि वैयक्तिक डेटा संपादित किंवा हटवू शकतात.',
},
mn: {
  tagline: 'Богино видео, нийтлэл, найзууд — бүгд нэг дор. Бүртгэл үүсгэж, видео байршуулж, дэлхий даяар хуваалцаарай.', register: 'Бүртгүүлэх', login: 'Нэвтрэх',
  your_name: 'Таны нэр', contact_ph: 'Имэйл эсвэл утасны дугаар', username: 'Хэрэглэгчийн нэр', password: 'Нууц үг', terms_name: 'Ашиглах нөхцөл', and: 'ба',
  privacy_name: 'Нууцлалын бодлого', terms_tail: ' — зөвшөөрч байна', create_account: 'Бүртгэл үүсгэх',
  auth_note: 'Таны бүртгэл сервер дээр хадгалагддаг: таны нийтлэл, лайк, зурвасууд бүх төхөөрөмж дээр харагдана.', install_title: 'PandZon аппыг суулгаарай',
  install_sub: 'Нүүр дэлгэцээс хурдан нээхийн тулд', install_btn: 'Суулгах', your_story: 'Таны түүх', notifications: 'Мэдэгдэл', messages: 'Зурвас',
  messages_hint: 'Шинэ чат эхлүүлэхийн тулд профайлаас нь хэрэглэгчийг сонгоорой', message_ph: 'Зурвас бичээрэй...', search_ph: 'Хайх...',
  search_hint: 'Хэрэглэгчийн нэр эсвэл #хаштаг бичээрэй', settings: 'Тохиргоо', account: 'Бүртгэлийн мэдээлэл', edit_profile: 'Профайл засах',
  dark_mode: 'Харанхуй горим', language: 'Хэл', install_app: 'Апп суулгах', about: 'Аппын тухай', logout: 'Гарах', live_title: 'Шууд дамжуулалт удахгүй',
  live_text: 'Шууд дамжуулалт дараагийн шатанд ирнэ. Одоогоор видео, түүх нийтлээрэй!', back: 'Буцах', create: 'Үүсгэх', upload_post: 'Нийтлэл байршуулах',
  upload_reel: 'Видео байршуулах (Reels)', add_story: 'Түүх нэмэх', go_live: 'Шууд гарах', soon: 'Удахгүй', caption_ph: 'Тайлбар бичээрэй... #хаштаг',
  publish: 'Нийтлэх', comments: 'Сэтгэгдэл', comment_ph: 'Сэтгэгдэл бичээрэй...', save: 'Хадгалах', copy_link: 'Холбоос хуулах', not_interested: 'Сонирхолгүй',
  report: 'Мэдээлэх', bio: 'Товч намтар', phone: 'Утасны дугаар', avatar_color: 'Аватарын өнгө', save_btn: 'Хадгалах', likes_word: 'лайк',
  view_comments: 'Сэтгэгдэл үзэх', follow: 'Дагах', following_btn: 'Дагаж байна', message_btn: 'Зурвас', posts_w: 'нийтлэл', followers_w: 'дагагч',
  following_w: 'дагасан', reply: 'Хариулах', photo: '📷 Зураг', video: '🎥 Видео', online: 'онлайн', notif_like: 'таны нийтлэлд лайк дарсан',
  notif_reaction: 'таны нийтлэлд хариу үйлдэл үзүүлсэн', notif_comment: 'таны нийтлэлд сэтгэгдэл бичсэн', notif_reply: 'таны сэтгэгдэлд хариулсан',
  notif_follow: 'таныг дагаж эхэлсэн', err_missing: 'Бүх талбарыг бөглөөрэй', err_terms: 'Үргэлжлүүлэхийн тулд нөхцөлийг зөвшөөрнө үү',
  err_invalid_contact: 'Зөв имэйл эсвэл утасны дугаар оруулаарай.', err_username_taken: 'Энэ хэрэглэгчийн нэр эзлэгдсэн байна',
  err_email_taken: 'Энэ имэйл аль хэдийн бүртгэгдсэн', err_phone_taken: 'Энэ утасны дугаар аль хэдийн бүртгэгдсэн',
  err_invalid_username: 'Хэрэглэгчийн нэр: 3-30 тэмдэгт, үсэг/тоо/цэг', err_weak_password: 'Нууц үг дор хаяж 6 тэмдэгт байх ёстой',
  err_invalid_credentials: 'Хэрэглэгчийн нэр эсвэл нууц үг буруу', err_generic: 'Алдаа гарлаа, дахин оролдоорой', toast_copied: 'Холбоос хуулагдсан',
  toast_saved: 'Хадгалагдсан', toast_published: 'Нийтлэгдсэн', toast_reported: 'Мэдээлэл илгээгдсэн, баярлалаа', toast_hidden: 'Нийтлэл нуугдсан',
  toast_logged_out: 'Гарсан', install_ios: '1) Доорх Хуваалцах (□↑) товчийг дараарай\n2) «Нүүр дэлгэцэнд нэмэх»-ийг сонгоорой\n3) «Нэмэх»-ийг дараарай',
  install_android: '1) Хөтчийн цэсийг (⋮) нээгээрэй\n2) «Апп суулгах»-ыг сонгоорой\n3) «Суулгах»-ыг баталгаажуулаарай',
  install_done: 'Апп аль хэдийн суулгасан горимоор ажиллаж байна', about_text: 'PandZon 1.0 — Jony Studio-гийн шинэ үеийн видео нийгмийн сүлжээ.',
  empty_feed: 'Одоогоор нийтлэл алга. Анхных нь болж нийтлээрэй!', no_notifications: 'Мэдэгдэл алга', no_conversations: 'Яриа алга',
  saved_empty: 'Хадгалсан нийтлэл алга', no_posts: 'Нийтлэл алга',
  terms_text: 'Ашиглах нөхцөл\n\nPandZon-г ашигласнаар та бусад хэрэглэгчдийг хүндэтгэж, хууль бус эсвэл бусдын эрхийг зөрчсөн агуулга нийтлэхгүй байхыг зөвшөөрч байна.\n\nДүрэм зөрчсөн агуулга, бүртгэлийг анхааруулгагүйгээр устгаж болно. Аппын боломжууд шат дараатайгаар өргөждөг.',
  privacy_text: 'Нууцлалын бодлого\n\nPandZon хэрэглэгчдийнхээ хувийн мэдээллийг хүндэтгэдэг. Бүртгүүлэх үед оруулсан мэдээллийг зөвхөн үйлчилгээ үзүүлэхэд ашигладаг бөгөөд гуравдагч этгээдэд зардаггүй.\n\nХэрэглэгчид профайл, нийтэлсэн видео, хувийн мэдээллээ хүссэн үедээ засах эсвэл устгах боломжтой.',
},
my: {
  tagline: 'ဗီဒီယိုအတိုများ၊ ပို့စ်များနှင့် သူငယ်ချင်းများ — အားလုံး တစ်နေရာတည်းမှာ။ အကောင့်တစ်ခု ဖန်တီးပါ၊ ဗီဒီယိုများ တင်ပြီး ကမ္ဘာတစ်ဝှမ်းနှင့် မျှဝေပါ။',
  register: 'စာရင်းသွင်းရန်', login: 'ဝင်ရောက်ရန်', your_name: 'သင့်အမည်', contact_ph: 'အီးမေးလ် သို့မဟုတ် ဖုန်းနံပါတ်', username: 'အသုံးပြုသူအမည်',
  password: 'စကားဝှက်', terms_name: 'အသုံးပြုမှု စည်းကမ်းချက်များ', and: 'နှင့်', privacy_name: 'ကိုယ်ရေးကိုယ်တာ မူဝါဒ', terms_tail: ' — သဘောတူပါသည်',
  create_account: 'အကောင့် ဖန်တီးရန်',
  auth_note: 'သင့်အကောင့်ကို ဆာဗာတွင် သိမ်းဆည်းထားသည်- သင့်ပို့စ်များ၊ လိုက်ခ်များနှင့် မက်ဆေ့ဂျ်များ စက်အားလုံးတွင် ပေါ်လာမည်။',
  install_title: 'PandZon အက်ပ်ကို ထည့်သွင်းပါ', install_sub: 'ပင်မမျက်နှာပြင်မှ အမြန်ဝင်ရောက်နိုင်ရန်', install_btn: 'ထည့်သွင်းရန်', your_story: 'သင့်စတိုရီ',
  notifications: 'အသိပေးချက်များ', messages: 'မက်ဆေ့ဂျ်များ', messages_hint: 'ချတ်အသစ်တစ်ခု စတင်ရန်၊ ၎င်း၏ပရိုဖိုင်မှ အသုံးပြုသူကို ရွေးချယ်ပါ',
  message_ph: 'မက်ဆေ့ဂျ် ရေးပါ...', search_ph: 'ရှာဖွေရန်...', search_hint: 'အသုံးပြုသူအမည် သို့မဟုတ် #ဟတ်ရှ်တဂ် ရေးပါ', settings: 'ဆက်တင်များ',
  account: 'အကောင့် အသေးစိတ်', edit_profile: 'ပရိုဖိုင် တည်းဖြတ်ရန်', dark_mode: 'အမှောင် မုဒ်', language: 'ဘာသာစကား', install_app: 'အက်ပ် ထည့်သွင်းရန်',
  about: 'အက်ပ်အကြောင်း', logout: 'ထွက်ရန်', live_title: 'တိုက်ရိုက်ထုတ်လွှင့်မှု မကြာမီ လာမည်',
  live_text: 'တိုက်ရိုက်ထုတ်လွှင့်မှုသည် နောက်အဆင့်တွင် ရောက်လာမည်။ လောလောဆယ် ဗီဒီယိုများနှင့် စတိုရီများ တင်ပါ!', back: 'နောက်သို့', create: 'ဖန်တီးရန်',
  upload_post: 'ပို့စ် တင်ရန်', upload_reel: 'ဗီဒီယို တင်ရန် (Reels)', add_story: 'စတိုရီ ထည့်ရန်', go_live: 'တိုက်ရိုက် သွားရန်', soon: 'မကြာမီ',
  caption_ph: 'စာတန်း ရေးပါ... #ဟတ်ရှ်တဂ်', publish: 'ထုတ်ဝေရန်', comments: 'မှတ်ချက်များ', comment_ph: 'မှတ်ချက် ရေးပါ...', save: 'သိမ်းရန်',
  copy_link: 'လင့်ခ် ကူးယူရန်', not_interested: 'စိတ်မဝင်စားပါ', report: 'တိုင်ကြားရန်', bio: 'ဘိုင်အို', phone: 'ဖုန်းနံပါတ်', avatar_color: 'အဗတာအရောင်',
  save_btn: 'သိမ်းရန်', likes_word: 'လိုက်ခ်', view_comments: 'မှတ်ချက်များ ကြည့်ရန်', follow: 'လိုက် Follow လုပ်ရန်', following_btn: 'လိုက် Follow လုပ်နေသည်',
  message_btn: 'မက်ဆေ့ဂျ်', posts_w: 'ပို့စ်များ', followers_w: 'ဖော်လိုဝါများ', following_w: 'ဖော်လိုဝင်း', reply: 'ပြန်စာ', photo: '📷 ဓာတ်ပုံ',
  video: '🎥 ဗီဒီယို', online: 'အွန်လိုင်း', notif_like: 'သင့်ပို့စ်ကို လိုက်ခ် လုပ်ခဲ့သည်', notif_reaction: 'သင့်ပို့စ်ကို တုံ့ပြန်ခဲ့သည်',
  notif_comment: 'သင့်ပို့စ်တွင် မှတ်ချက် ပေးခဲ့သည်', notif_reply: 'သင့်မှတ်ချက်ကို ပြန်စာ ပေးခဲ့သည်', notif_follow: 'သင့်ကို လိုက် Follow စတင် လုပ်ခဲ့သည်',
  err_missing: 'အကွက်အားလုံး ဖြည့်ပါ', err_terms: 'ဆက်လက်လုပ်ဆောင်ရန် စည်းကမ်းချက်များကို သဘောတူကြောင်း အမှတ်ခြစ်ပါ',
  err_invalid_contact: 'မှန်ကန်သော အီးမေးလ် သို့မဟုတ် ဖုန်းနံပါတ် ထည့်ပါ။', err_username_taken: 'ဤအသုံးပြုသူအမည်ကို ယူထားပြီးဖြစ်သည်',
  err_email_taken: 'ဤအီးမေးလ်ကို မှတ်ပုံတင်ထားပြီးဖြစ်သည်', err_phone_taken: 'ဤဖုန်းနံပါတ်ကို မှတ်ပုံတင်ထားပြီးဖြစ်သည်',
  err_invalid_username: 'အသုံးပြုသူအမည်- စာလုံး 3-30 လုံး၊ စာလုံး/ဂဏန်း/အစက်များ', err_weak_password: 'စကားဝှက်သည် အနည်းဆုံး စာလုံး 6 လုံး ရှိရမည်',
  err_invalid_credentials: 'အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေသည်', err_generic: 'တစ်ခုခု မှားသွားသည်၊ ထပ်စမ်းကြည့်ပါ', toast_copied: 'လင့်ခ် ကူးယူပြီး',
  toast_saved: 'သိမ်းပြီး', toast_published: 'ထုတ်ဝေပြီး', toast_reported: 'တိုင်ကြားချက် ပို့ပြီး၊ ကျေးဇူးတင်ပါသည်', toast_hidden: 'ပို့စ် ဖျောက်ထားပြီး',
  toast_logged_out: 'ထွက်ပြီးပါပြီ', install_ios: '1) အောက်ရှိ မျှဝေ (□↑) ခလုတ်ကို နှိပ်ပါ\n2) «ပင်မမျက်နှာပြင်သို့ ထည့်ရန်» ကို ရွေးပါ\n3) «ထည့်ရန်» ကို နှိပ်ပါ',
  install_android: '1) ဘရောက်ဆာ မီနူး (⋮) ကို ဖွင့်ပါ\n2) «အက်ပ် ထည့်သွင်းရန်» ကို ရွေးပါ\n3) «ထည့်သွင်းရန်» ကို အတည်ပြုပါ',
  install_done: 'အက်ပ်သည် ထည့်သွင်းထားသော မုဒ်တွင် လုပ်ဆောင်နေပြီးဖြစ်သည်', about_text: 'PandZon 1.0 — Jony Studio မှ မျိုးဆက်သစ် ဗီဒီယို လူမှုကွန်ရက်။',
  empty_feed: 'ပို့စ်များ မရှိသေးပါ။ ပထမဆုံး ထုတ်ဝေသူ ဖြစ်ပါ!', no_notifications: 'အသိပေးချက်များ မရှိပါ', no_conversations: 'စကားဝိုင်းများ မရှိပါ',
  saved_empty: 'သိမ်းထားသော ပို့စ်များ မရှိပါ', no_posts: 'ပို့စ်များ မရှိပါ',
  terms_text: 'အသုံးပြုမှု စည်းကမ်းချက်များ\n\nPandZon ကို အသုံးပြုခြင်းဖြင့် သင်သည် အခြားအသုံးပြုသူများကို လေးစားရန်နှင့် တရားမဝင်သော သို့မဟုတ် အခြားသူများ၏ အခွင့်အရေးများကို ချိုးဖောက်သော အကြောင်းအရာများကို မတင်ရန် သဘောတူပါသည်။\n\nစည်းကမ်းချက်များကို ချိုးဖောက်သော အကြောင်းအရာများနှင့် အကောင့်များကို သတိပေးခြင်းမရှိဘဲ ဖယ်ရှားနိုင်သည်။ အက်ပ်၏ လုပ်ဆောင်ချက်များကို အဆင့်ဆင့် တိုးချဲ့ထားသည်။',
  privacy_text: 'ကိုယ်ရေးကိုယ်တာ မူဝါဒ\n\nPandZon သည် ၎င်း၏အသုံးပြုသူများ၏ ကိုယ်ရေးကိုယ်တာအချက်အလက်များကို လေးစားပါသည်။ မှတ်ပုံတင်စဉ် ထည့်သွင်းသော အချက်အလက်များကို ဝန်ဆောင်မှုပေးရန်အတွက်သာ အသုံးပြုပြီး တတိယပုဂ္ဂိုလ်များထံ မရောင်းချပါ။\n\nအသုံးပြုသူများသည် ၎င်းတို့၏ ပရိုဖိုင်၊ တင်ထားသော ဗီဒီယိုများနှင့် ကိုယ်ရေးကိုယ်တာအချက်အလက်များကို အချိန်မရွေး တည်းဖြတ်နိုင်သည် သို့မဟုတ် ဖျက်နိုင်သည်။',
},
ne: {
  tagline: 'छोटा भिडियोहरू, पोस्टहरू र साथीहरू — सबै एकै ठाउँमा। खाता बनाउनुहोस्, भिडियोहरू अपलोड गर्नुहोस् र सारा संसारसँग साझा गर्नुहोस्।', register: 'साइन अप',
  login: 'लग इन', your_name: 'तपाईंको नाम', contact_ph: 'इमेल वा फोन नम्बर', username: 'प्रयोगकर्ता नाम', password: 'पासवर्ड', terms_name: 'प्रयोगका सर्तहरू',
  and: 'र', privacy_name: 'गोपनीयता नीति', terms_tail: ' — म सहमत छु', create_account: 'खाता बनाउनुहोस्',
  auth_note: 'तपाईंको खाता सर्भरमा सुरक्षित हुन्छ: तपाईंका पोस्ट, लाइक र सन्देशहरू सबै उपकरणमा देखिन्छन्।', install_title: 'PandZon एप स्थापना गर्नुहोस्',
  install_sub: 'गृह स्क्रिनबाट छिटो पहुँचका लागि', install_btn: 'स्थापना', your_story: 'तपाईंको कथा', notifications: 'सूचनाहरू', messages: 'सन्देशहरू',
  messages_hint: 'नयाँ कुराकानी सुरु गर्न, प्रोफाइलबाट प्रयोगकर्ता छान्नुहोस्', message_ph: 'सन्देश लेख्नुहोस्...', search_ph: 'खोज्नुहोस्...',
  search_hint: 'प्रयोगकर्ता नाम वा #ह्यासट्याग लेख्नुहोस्', settings: 'सेटिङहरू', account: 'खाता विवरण', edit_profile: 'प्रोफाइल सम्पादन', dark_mode: 'डार्क मोड',
  language: 'भाषा', install_app: 'एप स्थापना गर्नुहोस्', about: 'एपबारे', logout: 'लग आउट', live_title: 'लाइभ चाँडै आउँदैछ',
  live_text: 'लाइभ स्ट्रिमिङ अर्को चरणमा आउनेछ। अहिलेलाई भिडियो र कथाहरू पोस्ट गर्नुहोस्!', back: 'पछाडि', create: 'बनाउनुहोस्', upload_post: 'पोस्ट अपलोड',
  upload_reel: 'भिडियो अपलोड (Reels)', add_story: 'कथा थप्नुहोस्', go_live: 'लाइभ जानुहोस्', soon: 'चाँडै', caption_ph: 'क्याप्सन लेख्नुहोस्... #ह्यासट्याग',
  publish: 'प्रकाशित गर्नुहोस्', comments: 'टिप्पणीहरू', comment_ph: 'टिप्पणी लेख्नुहोस्...', save: 'बचत गर्नुहोस्', copy_link: 'लिङ्क प्रतिलिपि',
  not_interested: 'रुचि छैन', report: 'उजुरी गर्नुहोस्', bio: 'बायो', phone: 'फोन नम्बर', avatar_color: 'अवतारको रङ', save_btn: 'बचत गर्नुहोस्', likes_word: 'लाइक',
  view_comments: 'टिप्पणीहरू हेर्नुहोस्', follow: 'फलो गर्नुहोस्', following_btn: 'फलो गर्दै', message_btn: 'सन्देश', posts_w: 'पोस्ट', followers_w: 'फलोअरहरू',
  following_w: 'फलोइङ', reply: 'जवाफ दिनुहोस्', photo: '📷 तस्बिर', video: '🎥 भिडियो', online: 'अनलाइन', notif_like: 'तपाईंको पोस्ट लाइक गरे',
  notif_reaction: 'तपाईंको पोस्टमा प्रतिक्रिया दिए', notif_comment: 'तपाईंको पोस्टमा टिप्पणी गरे', notif_reply: 'तपाईंको टिप्पणीको जवाफ दिए',
  notif_follow: 'तपाईंलाई फलो गर्न थाले', err_missing: 'सबै क्षेत्रहरू भर्नुहोस्', err_terms: 'जारी राख्न सर्तहरूसँगको सहमति चिन्ह लगाउनुहोस्',
  err_invalid_contact: 'सही इमेल वा फोन नम्बर हाल्नुहोस्।', err_username_taken: 'यो प्रयोगकर्ता नाम लिइसकिएको छ',
  err_email_taken: 'यो इमेल पहिले नै दर्ता भइसकेको छ', err_phone_taken: 'यो फोन नम्बर पहिले नै दर्ता भइसकेको छ',
  err_invalid_username: 'प्रयोगकर्ता नाम: 3-30 अक्षर, अक्षर/अङ्क/थोप्ला', err_weak_password: 'पासवर्ड कम्तीमा 6 अक्षरको हुनुपर्छ',
  err_invalid_credentials: 'प्रयोगकर्ता नाम वा पासवर्ड गलत छ', err_generic: 'केही गलत भयो, फेरि प्रयास गर्नुहोस्', toast_copied: 'लिङ्क प्रतिलिपि भयो',
  toast_saved: 'बचत भयो', toast_published: 'प्रकाशित भयो', toast_reported: 'उजुरी पठाइयो, धन्यवाद', toast_hidden: 'पोस्ट लुकाइयो', toast_logged_out: 'लग आउट भयो',
  install_ios: '1) तलको साझा बटन (□↑) थिच्नुहोस्\n2) «गृह स्क्रिनमा थप्नुहोस्» छान्नुहोस्\n3) «थप्नुहोस्» थिच्नुहोस्',
  install_android: '1) ब्राउजर मेनु (⋮) खोल्नुहोस्\n2) «एप स्थापना गर्नुहोस्» छान्नुहोस्\n3) «स्थापना» पुष्टि गर्नुहोस्',
  install_done: 'एप पहिले नै स्थापना मोडमा चलिरहेको छ', about_text: 'PandZon 1.0 — Jony Studio द्वारा नयाँ पुस्ताको भिडियो सामाजिक सञ्जाल।',
  empty_feed: 'अहिलेसम्म कुनै पोस्ट छैन। पहिलो प्रकाशक बन्नुहोस्!', no_notifications: 'कुनै सूचना छैन', no_conversations: 'कुनै कुराकानी छैन',
  saved_empty: 'बचत गरिएका पोस्ट छैनन्', no_posts: 'कुनै पोस्ट छैन',
  terms_text: 'प्रयोगका सर्तहरू\n\nPandZon प्रयोग गरेर तपाईं अन्य प्रयोगकर्ताहरूको सम्मान गर्न र अवैध वा अरूको अधिकार उल्लङ्घन गर्ने सामग्री पोस्ट नगर्न सहमत हुनुहुन्छ।\n\nनियम तोड्ने सामग्री र खाताहरू चेतावनी बिना हटाउन सकिन्छ। एपका सुविधाहरू चरणबद्ध रूपमा विस्तार गरिन्छ।',
  privacy_text: 'गोपनीयता नीति\n\nPandZon ले आफ्ना प्रयोगकर्ताहरूको व्यक्तिगत डेटाको सम्मान गर्छ। दर्ताको समयमा हालिएको जानकारी सेवा प्रदान गर्नका लागि मात्र प्रयोग गरिन्छ र तेस्रो पक्षलाई बेचिँदैन।\n\nप्रयोगकर्ताहरूले जुनसुकै बेला आफ्नो प्रोफाइल, पोस्ट गरिएका भिडियोहरू र व्यक्तिगत डेटा सम्पादन वा मेटाउन सक्छन्।',
},
no: {
  tagline: 'Korte videoer, innlegg og venner — alt på ett sted. Opprett en konto, last opp videoer og del dem med hele verden.', register: 'Registrer deg',
  login: 'Logg inn', your_name: 'Navnet ditt', contact_ph: 'E-post eller telefonnummer', username: 'Brukernavn', password: 'Passord', terms_name: 'Bruksvilkår',
  and: 'og', privacy_name: 'Personvernerklæring', terms_tail: ' — jeg godtar', create_account: 'Opprett konto',
  auth_note: 'Kontoen din lagres på serveren: innleggene, likerklikkene og meldingene dine vises på alle enheter.', install_title: 'Installer PandZon-appen',
  install_sub: 'For rask tilgang fra startskjermen', install_btn: 'Installer', your_story: 'Din historie', notifications: 'Varsler', messages: 'Meldinger',
  messages_hint: 'For å starte en ny chat, velg en bruker fra profilen deres', message_ph: 'Skriv en melding...', search_ph: 'Søk...',
  search_hint: 'Skriv et brukernavn eller en #hashtag', settings: 'Innstillinger', account: 'Kontodetaljer', edit_profile: 'Rediger profil',
  dark_mode: 'Mørk modus', language: 'Språk', install_app: 'Installer appen', about: 'Om appen', logout: 'Logg ut', live_title: 'Live kommer snart',
  live_text: 'Direktestrømming kommer i neste fase. Legg ut videoer og historier i mellomtiden!', back: 'Tilbake', create: 'Opprett',
  upload_post: 'Last opp innlegg', upload_reel: 'Last opp video (Reels)', add_story: 'Legg til historie', go_live: 'Gå live', soon: 'Snart',
  caption_ph: 'Skriv en bildetekst... #hashtag', publish: 'Publiser', comments: 'Kommentarer', comment_ph: 'Skriv en kommentar...', save: 'Lagre',
  copy_link: 'Kopier lenke', not_interested: 'Ikke interessert', report: 'Rapporter', bio: 'Bio', phone: 'Telefonnummer', avatar_color: 'Avatarfarge',
  save_btn: 'Lagre', likes_word: 'likerklikk', view_comments: 'Se kommentarer', follow: 'Følg', following_btn: 'Følger', message_btn: 'Melding', posts_w: 'innlegg',
  followers_w: 'følgere', following_w: 'følger', reply: 'Svar', photo: '📷 Bilde', video: '🎥 Video', online: 'pålogget', notif_like: 'likte innlegget ditt',
  notif_reaction: 'reagerte på innlegget ditt', notif_comment: 'kommenterte innlegget ditt', notif_reply: 'svarte på kommentaren din',
  notif_follow: 'begynte å følge deg', err_missing: 'Fyll ut alle feltene', err_terms: 'Merk av for å godta vilkårene for å fortsette',
  err_invalid_contact: 'Skriv inn en gyldig e-post eller et gyldig telefonnummer.', err_username_taken: 'Dette brukernavnet er opptatt',
  err_email_taken: 'Denne e-posten er allerede registrert', err_phone_taken: 'Dette telefonnummeret er allerede registrert',
  err_invalid_username: 'Brukernavn: 3-30 tegn, bokstaver/tall/punktum', err_weak_password: 'Passordet må være minst 6 tegn',
  err_invalid_credentials: 'Feil brukernavn eller passord', err_generic: 'Noe gikk galt, prøv igjen', toast_copied: 'Lenke kopiert', toast_saved: 'Lagret',
  toast_published: 'Publisert', toast_reported: 'Rapport sendt, takk', toast_hidden: 'Innlegg skjult', toast_logged_out: 'Logget ut',
  install_ios: '1) Trykk på Del-knappen (□↑) nederst\n2) Velg «Legg til på Hjem-skjerm»\n3) Trykk på «Legg til»',
  install_android: '1) Åpne nettlesermenyen (⋮)\n2) Velg «Installer app»\n3) Bekreft «Installer»', install_done: 'Appen kjører allerede i installert modus',
  about_text: 'PandZon 1.0 — et nytt generasjons videofellesskap fra Jony Studio.', empty_feed: 'Ingen innlegg ennå. Bli den første til å publisere!',
  no_notifications: 'Ingen varsler', no_conversations: 'Ingen samtaler', saved_empty: 'Ingen lagrede innlegg', no_posts: 'Ingen innlegg',
  terms_text: 'Bruksvilkår\n\nVed å bruke PandZon godtar du å respektere andre brukere og ikke å publisere innhold som er ulovlig eller krenker andres rettigheter.\n\nInnhold og kontoer som bryter reglene, kan fjernes uten varsel. Appens funksjoner utvides trinnvis.',
  privacy_text: 'Personvernerklæring\n\nPandZon respekterer brukernes personopplysninger. Informasjonen som oppgis ved registrering, brukes kun til å levere tjenesten og selges ikke til tredjeparter.\n\nBrukere kan når som helst redigere eller slette profilen sin, publiserte videoer og personopplysninger.',
},
ps: {
  tagline: 'لنډې ویډیوګانې، پوسټونه او ملګري — ټول په یوه ځای کې. یو حساب جوړ کړئ، ویډیوګانې پورته کړئ او له ټولې نړۍ سره یې شریک کړئ.', register: 'نوم لیکنه',
  login: 'ننوتل', your_name: 'ستاسو نوم', contact_ph: 'بریښنالیک یا د تلیفون شمېره', username: 'کارن نوم', password: 'پټنوم', terms_name: 'د کارولو شرطونه',
  and: 'او', privacy_name: 'د محرمیت پالیسي', terms_tail: ' — زه یې منم', create_account: 'حساب جوړ کړئ',
  auth_note: 'ستاسو حساب په سرور کې خوندي کیږي: ستاسو پوسټونه، خوښونې او پیغامونه په ټولو وسایلو کې ښکاري.', install_title: 'د PandZon اپلیکیشن نصب کړئ',
  install_sub: 'د کور سکرین څخه د چټک لاسرسي لپاره', install_btn: 'نصب کړئ', your_story: 'ستاسو کیسه', notifications: 'خبرتیاوې', messages: 'پیغامونه',
  messages_hint: 'د نوې خبرې پیلولو لپاره، د هغه له پروفایل څخه یو کارن وټاکئ', message_ph: 'پیغام ولیکئ...', search_ph: 'لټون...',
  search_hint: 'کارن نوم یا #هشټاګ ولیکئ', settings: 'ترتیبات', account: 'د حساب جزئیات', edit_profile: 'پروفایل سم کړئ', dark_mode: 'تیاره حالت', language: 'ژبه',
  install_app: 'اپلیکیشن نصب کړئ', about: 'د اپلیکیشن په اړه', logout: 'وتل', live_title: 'ژوندۍ خپرونه ژر راځي',
  live_text: 'ژوندۍ خپرونه په راتلونکي پړاو کې راځي. اوس مهال ویډیوګانې او کیسې خپرې کړئ!', back: 'شاته', create: 'جوړ کړئ', upload_post: 'پوسټ پورته کړئ',
  upload_reel: 'ویډیو پورته کړئ (Reels)', add_story: 'کیسه زیاته کړئ', go_live: 'ژوندۍ خپرونې ته لاړ شئ', soon: 'ژر', caption_ph: 'تشریح ولیکئ... #هشټاګ',
  publish: 'خپور کړئ', comments: 'تبصرې', comment_ph: 'تبصره ولیکئ...', save: 'خوندي کړئ', copy_link: 'لینک کاپي کړئ', not_interested: 'علاقه نه لرم',
  report: 'راپور ورکړئ', bio: 'بایو', phone: 'د تلیفون شمېره', avatar_color: 'د اوتار رنګ', save_btn: 'خوندي کړئ', likes_word: 'خوښونې',
  view_comments: 'تبصرې وګورئ', follow: 'تعقیب کړئ', following_btn: 'تعقیبیږي', message_btn: 'پیغام', posts_w: 'پوسټونه', followers_w: 'تعقیبوونکي',
  following_w: 'تعقیب', reply: 'ځواب ورکړئ', photo: '📷 انځور', video: '🎥 ویډیو', online: 'آنلاین', notif_like: 'ستاسو پوسټ یې خوښ کړ',
  notif_reaction: 'ستاسو په پوسټ یې غبرګون وښود', notif_comment: 'ستاسو په پوسټ یې تبصره وکړه', notif_reply: 'ستاسو تبصرې ته یې ځواب ورکړ',
  notif_follow: 'تاسو یې تعقیبول پیل کړل', err_missing: 'ټولې برخې ډکې کړئ', err_terms: 'د دوام لپاره د شرطونو منل په نښه کړئ',
  err_invalid_contact: 'سم بریښنالیک یا د تلیفون شمېره ولیکئ.', err_username_taken: 'دا کارن نوم نیول شوی دی', err_email_taken: 'دا بریښنالیک لا دمخه ثبت شوی دی',
  err_phone_taken: 'دا د تلیفون شمېره لا دمخه ثبت شوې ده', err_invalid_username: 'کارن نوم: 3-30 توري، توري/عددونه/ټکي',
  err_weak_password: 'پټنوم باید لږ تر لږه 6 توري وي', err_invalid_credentials: 'کارن نوم یا پټنوم ناسم دی', err_generic: 'یو څه غلط شو، بیا هڅه وکړئ',
  toast_copied: 'لینک کاپي شو', toast_saved: 'خوندي شو', toast_published: 'خپور شو', toast_reported: 'راپور واستول شو، مننه', toast_hidden: 'پوسټ پټ شو',
  toast_logged_out: 'تاسو ووتئ', install_ios: '1) لاندې د شریکولو تڼۍ (□↑) ټایپ کړئ\n2) «کور سکرین ته یې زیات کړئ» وټاکئ\n3) «زیات کړئ» ټایپ کړئ',
  install_android: '1) د براوزر مینو (⋮) پرانیزئ\n2) «اپلیکیشن نصب کړئ» وټاکئ\n3) «نصب کړئ» تایید کړئ', install_done: 'اپلیکیشن لا دمخه په نصب شوي حالت کې روان دی',
  about_text: 'PandZon 1.0 — د Jony Studio لخوا د نوي نسل ویډیو ټولنیز شبکه.', empty_feed: 'تراوسه پوسټونه نشته. لومړی خپروونکی شئ!',
  no_notifications: 'خبرتیاوې نشته', no_conversations: 'خبرې نشته', saved_empty: 'خوندي شوي پوسټونه نشته', no_posts: 'پوسټونه نشته',
  terms_text: 'د کارولو شرطونه\n\nد PandZon په کارولو سره تاسو منئ چې نورو کاروونکو ته درناوی وکړئ او هغه محتوا خپره نه کړئ چې غیرقانوني وي یا د نورو حقونه تر پښو لاندې کوي.\n\nهغه محتوا او حسابونه چې قواعد ماتوي، ښايي پرته له خبرتیا لرې شي. د اپلیکیشن ځانګړتیاوې ګام په ګام پراخیږي.',
  privacy_text: 'د محرمیت پالیسي\n\nPandZon د خپلو کاروونکو شخصي معلوماتو ته درناوی کوي. د نوم لیکنې پر مهال ورکړل شوي معلومات یوازې د خدمت وړاندې کولو لپاره کارول کیږي او درېیمو اړخونو ته نه پلورل کیږي.\n\nکاروونکي کولی شي هر وخت خپل پروفایل، خپرې شوې ویډیوګانې او شخصي معلومات سم یا حذف کړي.',
},
pl: {
  tagline: 'Krótkie filmy, posty i znajomi — wszystko w jednym miejscu. Załóż konto, przesyłaj filmy i dziel się nimi z całym światem.',
  register: 'Zarejestruj się', login: 'Zaloguj się', your_name: 'Twoje imię', contact_ph: 'E-mail lub numer telefonu', username: 'Nazwa użytkownika',
  password: 'Hasło', terms_name: 'Regulamin', and: 'i', privacy_name: 'Politykę prywatności', terms_tail: ' — akceptuję', create_account: 'Załóż konto',
  auth_note: 'Twoje konto jest zapisywane na serwerze: Twoje posty, polubienia i wiadomości pojawiają się na wszystkich urządzeniach.',
  install_title: 'Zainstaluj aplikację PandZon', install_sub: 'Aby szybko otwierać z ekranu głównego', install_btn: 'Zainstaluj', your_story: 'Twoja relacja',
  notifications: 'Powiadomienia', messages: 'Wiadomości', messages_hint: 'Aby rozpocząć nowy czat, wybierz użytkownika z jego profilu',
  message_ph: 'Napisz wiadomość...', search_ph: 'Szukaj...', search_hint: 'Wpisz nazwę użytkownika lub #hashtag', settings: 'Ustawienia', account: 'Dane konta',
  edit_profile: 'Edytuj profil', dark_mode: 'Tryb ciemny', language: 'Język', install_app: 'Zainstaluj aplikację', about: 'O aplikacji', logout: 'Wyloguj się',
  live_title: 'Transmisja na żywo już wkrótce', live_text: 'Transmisja na żywo pojawi się w kolejnym etapie. Na razie publikuj filmy i relacje!', back: 'Wstecz',
  create: 'Utwórz', upload_post: 'Prześlij post', upload_reel: 'Prześlij film (Reels)', add_story: 'Dodaj relację', go_live: 'Na żywo', soon: 'Wkrótce',
  caption_ph: 'Napisz podpis... #hashtag', publish: 'Opublikuj', comments: 'Komentarze', comment_ph: 'Napisz komentarz...', save: 'Zapisz',
  copy_link: 'Kopiuj link', not_interested: 'Nie interesuje mnie', report: 'Zgłoś', bio: 'Bio', phone: 'Numer telefonu', avatar_color: 'Kolor awatara',
  save_btn: 'Zapisz', likes_word: 'polubień', view_comments: 'Zobacz komentarze', follow: 'Obserwuj', following_btn: 'Obserwujesz', message_btn: 'Wiadomość',
  posts_w: 'postów', followers_w: 'obserwujących', following_w: 'obserwowanych', reply: 'Odpowiedz', photo: '📷 Zdjęcie', video: '🎥 Film', online: 'online',
  notif_like: 'polubił Twój post', notif_reaction: 'zareagował na Twój post', notif_comment: 'skomentował Twój post', notif_reply: 'odpowiedział na Twój komentarz',
  notif_follow: 'zaczął Cię obserwować', err_missing: 'Wypełnij wszystkie pola', err_terms: 'Zaznacz akceptację regulaminu, aby kontynuować',
  err_invalid_contact: 'Wpisz prawidłowy e-mail lub numer telefonu.', err_username_taken: 'Ta nazwa użytkownika jest zajęta',
  err_email_taken: 'Ten e-mail jest już zarejestrowany', err_phone_taken: 'Ten numer telefonu jest już zarejestrowany',
  err_invalid_username: 'Nazwa użytkownika: 3-30 znaków, litery/cyfry/kropki', err_weak_password: 'Hasło musi mieć co najmniej 6 znaków',
  err_invalid_credentials: 'Błędna nazwa użytkownika lub hasło', err_generic: 'Coś poszło nie tak, spróbuj ponownie', toast_copied: 'Skopiowano link',
  toast_saved: 'Zapisano', toast_published: 'Opublikowano', toast_reported: 'Zgłoszenie wysłane, dziękujemy', toast_hidden: 'Post ukryty',
  toast_logged_out: 'Wylogowano', install_ios: '1) Dotknij przycisku Udostępnij (□↑) na dole\n2) Wybierz «Do ekranu początkowego»\n3) Dotknij «Dodaj»',
  install_android: '1) Otwórz menu przeglądarki (⋮)\n2) Wybierz «Zainstaluj aplikację»\n3) Potwierdź «Zainstaluj»',
  install_done: 'Aplikacja działa już w trybie zainstalowanym', about_text: 'PandZon 1.0 — sieć społecznościowa wideo nowej generacji od Jony Studio.',
  empty_feed: 'Brak postów. Opublikuj jako pierwszy!', no_notifications: 'Brak powiadomień', no_conversations: 'Brak rozmów', saved_empty: 'Brak zapisanych postów',
  no_posts: 'Brak postów',
  terms_text: 'Regulamin\n\nKorzystając z PandZon, zgadzasz się szanować innych użytkowników i nie publikować treści nielegalnych ani naruszających prawa innych osób.\n\nTreści i konta łamiące zasady mogą zostać usunięte bez ostrzeżenia. Funkcje aplikacji są rozbudowywane krok po kroku.',
  privacy_text: 'Polityka prywatności\n\nPandZon szanuje dane osobowe swoich użytkowników. Informacje podane podczas rejestracji są wykorzystywane wyłącznie do świadczenia usługi i nie są sprzedawane stronom trzecim.\n\nUżytkownicy mogą w każdej chwili edytować lub usunąć swój profil, opublikowane filmy i dane osobowe.',
},
};

/* ================= holat va yordamchilar ================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const RTL_LANGS = ['ar', 'fa', 'ur', 'he', 'ps'];
function detectLang() {
  const primary = String(navigator.language || 'en').toLowerCase().split('-')[0];
  const alias = { nb: 'no', nn: 'no' };
  const code = alias[primary] || primary;
  return I18N[code] ? code : 'en';
}
function initialLang() {
  const saved = localStorage.getItem('pz_lang');
  return saved && I18N[saved] ? saved : detectLang();
}
const state = {
  me: null, lang: initialLang(),
  theme: localStorage.getItem('pz_theme') || 'dark',
  view: 'home', feed: [], reels: [], currentPost: null, menuPost: null,
  chatPartner: null, replyTo: null, commentReplyTo: null,
  profileUser: null, profileTab: 'posts', hiddenPosts: new Set(),
  deferredInstall: null, createMode: null, createFile: null, createUrl: null,
  storyGroups: [], storyTimer: null,
};
if (!I18N[state.lang]) state.lang = 'en';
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
function starHtml(u) { return u && u.premium ? ' <span class="pstar" title="Premium">⭐</span>' : ''; }
const PLANS = [ { days: 30, price: '$2.99', per: '$2.99' }, { days: 90, price: '$7.49', per: '$2.50' }, { days: 365, price: '$19.99', per: '$1.67' } ];
const PREM = {
  uz: { title: "⭐ Premium", sub: "Yulduzcha ismingiz yonida hamma joyda ko'rinadi", m1: "1 oy", m3: "3 oy", y1: "1 yil", std: "Standart", cheap: "Biroz arzonroq", best: "Chegirmali — eng arzoni", per: "/ oyiga", note: "Har hafta draw: qo'shilganlar orasidan bitta g'olibga 1 oy Premium bepul beriladi. Sotib olish tez kunda ochiladi." },
  en: { title: "⭐ Premium", sub: "The star appears next to your name everywhere", m1: "1 month", m3: "3 months", y1: "1 year", std: "Standard", cheap: "A bit cheaper", best: "Discounted — best value", per: "/ per month", note: "Weekly draw: one joined user wins 1 month of Premium free. Buying opens soon." },
  ru: { title: "⭐ Premium", sub: "Звезда появляется рядом с вашим именем везде", m1: "1 месяц", m3: "3 месяца", y1: "1 год", std: "Стандарт", cheap: "Немного дешевле", best: "Со скидкой — выгоднее всего", per: "/ в месяц", note: "Еженедельный розыгрыш: один из присоединившихся получает 1 месяц Premium бесплатно. Покупка скоро откроется." }
};
function premText() { return PREM[state.lang] || PREM.en; }
function renderPremiumSheet() {
  const L = premText();
  const durs = [L.m1, L.m3, L.y1], tags = [L.std, L.cheap, L.best];
  $('#premiumTitle').textContent = L.title;
  $('#premiumSub').textContent = L.sub;
  $('#premiumBody').innerHTML = PLANS.map((p, i) =>
    '<div class="plan-row"><div><div class="plan-d">' + durs[i] + '</div><div class="plan-t">' + tags[i] + '</div></div>' +
    '<div class="plan-p">' + p.price + '<div class="plan-t">' + p.per + ' ' + L.per + '</div></div></div>').join('') +
    '<div class="premium-note">' + L.note + '</div>';
}
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}
function applyI18n() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = RTL_LANGS.includes(state.lang) ? 'rtl' : 'ltr';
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
  ['#createSheet', '#commentsSheet', '#postMenuSheet', '#premiumSheet'].forEach(s => $(s).classList.add('hidden'));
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
        <div class="p-user" data-user="${a.id}">${esc(a.username)}${starHtml(a)}</div>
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
    <div class="post-caption"><b>${esc(a.username)}${starHtml(a)}</b>${esc(post.caption)}</div>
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
      `<div class="story-item" data-story="${i}"><div class="story-ring">${g.items[0].type === 'image' ? `<img src="${esc(g.items[0].mediaUrl)}">` : `<span class="story-ph" style="background:${esc(g.author.avatarColor)}">${esc(g.author.name.charAt(0).toUpperCase())}</span>`}</div><span>${esc(g.author.username)}${starHtml(g.author)}</span></div>`).join('');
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
    $('#storyAuthor').innerHTML = `${avatarHtml(g.author)} ${esc(g.author.username)}${starHtml(g.author)}`;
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
      <div class="c-text"><b>${esc(c.author.username)}${starHtml(c.author)}</b>${esc(c.text)}</div>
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
        <div class="reel-author">${esc(a.username)}${starHtml(a)} ${!isMe ? `<button class="reel-follow ${post.following ? 'on' : ''}" data-rfollow="${a.id}">${post.following ? t('following_btn') : t('follow')}</button>` : ''}</div>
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
        <span class="u-names"><span class="u-user">${esc(u.username)}${starHtml(u)}</span><br><span class="u-name">${esc(u.name)}</span></span>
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
        <div class="n-text"><b>${esc(n.actor.username)}${starHtml(n.actor)}</b> ${t(key[n.type] || 'notif_like')} <span>· ${esc(String(n.createdAt).slice(5, 16))}</span>${n.text ? `<br><span>“${esc(n.text)}”</span>` : ''}</div>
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
        <span class="c-text"><span class="c-name">${esc(c.partner.username)}${starHtml(c.partner)}</span><br>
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
    $('#chatPartner').innerHTML = `${avatarHtml(partner)} <span>${esc(partner.username)}${starHtml(partner)}</span>`;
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
      <div class="profile-name">${esc(u.name)}${starHtml(u)}</div>
      <div class="profile-bio">${esc(u.bio || '')}</div>${u.premium ? '<div class="profile-premium">⭐ Premium · ' + esc(String(u.premiumUntil || '').slice(0, 10)) + '</div>' : ''}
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
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  }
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
  $('#btnPremium').onclick = () => { renderPremiumSheet(); openSheet('#premiumSheet'); };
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
