// ================= CONFIG (всё правится здесь) =================
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzzBXYjHbcRuJtCjRTnLhGcUTL_GrVsGF8mAco0iMDYQNEPh6wXds_uv0--H4EATFqAjA/exec',
  GITHUB_PHOTOS_API: 'https://api.github.com/repos/vJAIMARRv/hearts/contents/photos?ref=main',
  PHOTOS_CACHE_KEY: 'photos_cache_v2',
  PHOTOS_CACHE_TTL_MS: 20 * 60 * 1000,
  FALLBACK_PHOTOS: ['./photos/1.jpg', './photos/2.jpg', './photos/3.jpg', './photos/4.jpg'],
  MATCH_MY_AVATAR: './photos/1.jpg',
  AGE: 20,
  NAMES: [
    'Тимофей',
    '67 Тимоха',
    'Тимоха',
    'Тима',
    'Тимоша',
    'Тим',
    'Тимофейчик',
    'Тимофей Бабахов',
    'Timothy',
    'Tim',
    '42 Братуха Тимоха',
    'Тима 42',
    'Timmy',
    'Timo',
    'Tima',
    'Timoteo',
    'ティモフェイ',
    'ティム',
    'Тимофей 2.0',
    'Твой будущий бывший',
    'Тимофей (тот самый)',
    'Тимофей, но с характером',
    'Тот, кого ты не свайпнул',
    'Джаймар',
    'JAIMARR',
    'Друг Както',
    'Тот самый гей'
  ],
  PHRASES: [
    'Могнём этот Новый год вместе?',
    'Ты точно хочешь потерять свою любовь?',
    'Я тот самый, которого ты искал всю жизнь.',
    'Твоя судьба опять свайпает тебя.',
    'Представь, как красиво мы будем расставаться.',
    'Может, хватит искать? Я уже здесь.',
    'Твой будущий бывший муж.',
    'Семпайчик хочет к тебе на ручки.',
    'Ня Аригото накорми меня.',
    'Я твой кошка-мальчик >.<.',
    'У нас могло бы быть всё. Кроме выбора.',
    'Я принёс цветы. Ты опять не открыл анкету.',
    'Любовь не ждёт. А я жду.',
    'От меня не скроешься.',
    'Ты снова меня свайпнул?',
    'Я заметил, что ты ещё не заполнил анкету.',
    'Мы ещё не закончили.',
    'Я буду в каждой твоей рекомендации.',
    'Ты можешь игнорировать меня, но не свою судьбу.',
    'Последний шанс передумать.',
    'Ты точно уверен в своём выборе?',
    'Я вернулся. Ты скучал?',
    'Мы с тобой ещё встретимся.',
    'Я реально не бот.',
    'Тимофей — твой персональный кризис.',
    'У меня есть диплом. Скоро будет и ты.',
    'Я не манипулирую. Я просто очень убедителен.',
    'Моя мама считает, что мы идеально подходим.',
    'Ты не можешь пропустить это обновление.',
    'Тимофей. Теперь в HD.',
    'Я не навязываюсь, я напоминаю о себе.',
    'Моя любовь бесплатна. Пока.',
    'Приложение не даёт мне покинуть твою анкету.'
  ],
  // Геймификация: Critical Swipe (независимый RNG с Soft/Hard Pity)
  CRIT_CHANCE: 0.12, // базовый шанс критического свайпа (12%)
  CRIT_BONUS: 5, // +5 ♥ вместо +1 ♥
  CRIT_SOFT_PITY_START: 10, // после 10 свайпов без крита → 18%
  CRIT_SOFT_PITY_CHANCE: 0.18,
  CRIT_MID_PITY_START: 15, // после 15 свайпов без крита → 25%
  CRIT_MID_PITY_CHANCE: 0.25,
  CRIT_HARD_PITY: 20, // после 20 свайпов без крита → гарантированный крит
  // Геймификация: Match RNG (Soft Pity + Hard Pity)
  MATCH_CHANCES: [
    0.00, // 1-й свайп — защита от мэтчей подряд
    0.08, // 2-й свайп
    0.12, // 3-й свайп
    0.16, // 4-й свайп
    0.20, // 5-й свайп
    0.25, // 6-й свайп
    0.35, // 7-й свайп
    0.50, // 8-й свайп
    0.70, // 9-й свайп
    1.00  // 10-й свайп — гарантированный мэтч
  ],
  // Геймификация: распределение типов мэтчей (в сумме 100%)
  LEGENDARY_CHANCE: 0.02, // 2% SSR
  ROMANTIC_CHANCE: 0.20, // 20% Romantic
  COSMIC_CHANCE: 0.13, // 13% Cosmic
  CLASSIC_CHANCE: 0.65, // 65% Classic
  DEBUG_MATCH_TYPE: null, // 'classic' | 'romantic' | 'cosmic' | 'legendary' | null
  MATCH_REMINDER_CHANCE: 0.28, // шанс мягкого байта на экране мэтча, если анкета пропущена
  REVISIT_TOAST_MS: 4200,
  ACHIEVEMENT_TOAST_MS: 3600,
  MATCH_SUBTITLES: [
    'Совпадение было неизбежно',
    'Опять я, сюрприз',
    '100% — это уже судьба',
    'Попытка убежать не засчитана'
  ],
  LEGENDARY_SUBTITLE: 'Ты нашёл легендарного Тимофея',
  ACHIEVEMENTS: [
    // По лайкам
    { id: 'likes_25', type: 'likes', threshold: 25, text: '25 ♥ — Ну, уже не миссклик' },
    { id: 'likes_100', type: 'likes', threshold: 100, text: '100 ♥ — Разогрев окончен' },
    { id: 'likes_250', type: 'likes', threshold: 250, text: '250 ♥ — Покажи мне сильнее свою любовь' },
    { id: 'likes_500', type: 'likes', threshold: 500, text: '500 ♥ — Пора выдать тебе талон к психологу' },
    { id: 'likes_1000', type: 'likes', threshold: 1000, text: '1000 ♥ — Настолько ты меня хочешь?' },
    { id: 'likes_2500', type: 'likes', threshold: 2500, text: '2500 ♥ — Можно уже было и нюдсы отправить' },
    // По мэтчам
    { id: 'matches_10', type: 'matches', threshold: 10, text: '10 мэтчей — Стабильность признак мастерства' },
    { id: 'matches_30', type: 'matches', threshold: 30, text: '30 мэтчей — Мы уже почти в браке' },
    { id: 'matches_100', type: 'matches', threshold: 100, text: '100 мэтчей — Ты уже покупаешь билеты в Испанию?' },
    // По редкости (SSR)
    { id: 'ssr_1', type: 'ssr', threshold: 1, text: 'SSR открыт: легендарный Тимофей твой' },
    { id: 'ssr_3', type: 'ssr', threshold: 3, text: '3 SSR — либо удача, либо слишком много свободного времени' },
    { id: 'ssr_5', type: 'ssr', threshold: 5, text: '5 SSR — Приглашаю тебя в казино, мне не хватает денег на квартиру' },
    // По критам
    { id: 'crits_10', type: 'crits', threshold: 10, text: '10 критов — Снайпер сердец' },
    { id: 'crits_25', type: 'crits', threshold: 25, text: '25 критов — ты вообще законно свайпаешь?' },
    // Скрытая (только если анкета не заполнена)
    { id: 'incognito_200', type: 'likes_no_profile', threshold: 200, text: '200 ♥ и всё ещё инкогнито? Смело' },
    // За переход по ссылке PRIDE СКВАД (открывает фон «Жемчужный Прайд»)
    { id: 'pride_larper', type: 'pride_click', threshold: 1, text: 'Стал Ларпером Прайд Сквада' },
    // Коллекционные карточки-пасхалки (EGGS)
    { id: 'egg_matilda', type: 'egg', eggId: 'matilda', threshold: 1, text: 'Поймать Матильду Клещ' },
    { id: 'egg_timoxaboom', type: 'egg', eggId: 'timoxaboom', threshold: 1, text: 'Поймать Тимоху BOOM' }
  ],
  // Коллекционные карточки-пасхалки (EGGS): редкость сопоставима с Legendary Match (Soft/Hard Pity)
  SPECIAL_CARD_COOLDOWN: 35, // минимум 35 карточек между пасхалками
  SPECIAL_CARD_CHANCE: 0.0035, // базовый шанс 0.35% (как Legendary ~0.345% на свайп)
  SPECIAL_CARD_SOFT_PITY_1: 150, // после 150 карточек без пасхалки → 0.8%
  SPECIAL_CARD_SOFT_PITY_1_CHANCE: 0.008,
  SPECIAL_CARD_SOFT_PITY_2: 220, // после 220 карточек без пасхалки → 1.8%
  SPECIAL_CARD_SOFT_PITY_2_CHANCE: 0.018,
  SPECIAL_CARD_HARD_PITY: 300, // на 300-й карточке — гарантированная пасхалка
  DEBUG_SPECIAL_CARD_ID: null, // 'matilda' | 'timoxaboom' | null (для быстрого теста)
  SPECIAL_CARDS: [
    {
      id: 'matilda',
      photo: './EGGS/Egg-matilda.jpg',
      name: 'Матильда Клещ',
      age: '∞',
      phrase: 'Ты уже трогал мою розовую мохнатку?)',
      badge: 'SECRET',
      accentClass: 'swipe-card--egg-matilda',
      rewardSkinId: 'fluffy_fuchsia',
      rewardLabel: 'Надеть Сердце Матильды',
      matchTitle: 'SECRET MATCH',
      matchSubtitle: 'Ты поймал Матильду Клещ',
      matchTheme: 'egg-matilda',
      confetti: ['#FF70A6', '#FF99C8', '#FFD6E8', '#1A1624', '#FFFFFF']
    },
    {
      id: 'timoxaboom',
      photo: './EGGS/Egg-TimoxaBoom.jpg',
      name: 'Тимоха BOOM',
      age: '37',
      phrase: 'Тот кто охраняет твою стенку ЙОУ',
      badge: 'BOOM',
      accentClass: 'swipe-card--egg-boom',
      rewardSkinId: 'boom_bombs',
      rewardLabel: 'Надеть скин BOOM',
      matchTitle: 'BOOM MATCH',
      matchSubtitle: 'Твоя стенка под надёжной охраной ЙОУ',
      matchTheme: 'egg-boom',
      confetti: ['#FF5A1F', '#FF9B26', '#FFD166', '#1A1412', '#FFFFFF']
    }
  ],
  HEART_SKINS: [
    { id: 'classic', name: 'Классика', unlockType: 'free', unlockThreshold: 0, unlockLabel: '' },
    { id: 'leopard', name: 'Леопард', unlockType: 'ssr', unlockThreshold: 1, unlockLabel: 'За Legendary Match' },
    { id: 'cosmic', name: 'Космос', unlockType: 'likes', unlockThreshold: 250, unlockLabel: 'За 250 ♥' },
    { id: 'mono', name: 'Моно', unlockType: 'likes', unlockThreshold: 500, unlockLabel: 'За 500 ♥' },
    {
      id: 'fluffy_fuchsia',
      name: 'Сердце Матильды',
      unlockType: 'achievement',
      unlockAchievementId: 'egg_matilda',
      unlockLabel: 'За Матильду Клещ',
      mode: 'image',
      image: './assets/heart-fluffy.png'
    },
    {
      id: 'boom_bombs',
      name: 'BOOM',
      unlockType: 'achievement',
      unlockAchievementId: 'egg_timoxaboom',
      unlockLabel: 'За Тимоху BOOM',
      mode: 'bomb'
    }
  ],
  BG_SKINS: [
    { id: 'classic', name: 'Классика', unlockType: 'free', unlockThreshold: 0, unlockLabel: '' },
    { id: 'night_stream', name: 'Ночной эфир', unlockType: 'matches', unlockThreshold: 25, unlockLabel: 'За 25 мэтчей' },
    { id: 'pearl_pride', name: 'Жемчужный Прайд', unlockType: 'pride_click', unlockThreshold: 1, unlockLabel: 'Клик по PRIDE СКВАД' }
  ],
  PHOTO_MAX_SIDE: 1080,
  PHOTO_QUALITY: 0.78,
  STORAGE_KEY: 'profile_done_v1',
  ALLOW_BROWSER_TEST: false
};
// ===============================================================

const tg = window.Telegram?.WebApp;
const prefersReducedMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor('#D9EEFF');
    tg.setBackgroundColor('#F2F9FF');
  } catch (_) {}
}

function haptic(style = 'medium') {
  try {
    tg?.HapticFeedback?.impactOccurred(style);
  } catch (_) {}
}

function hapticSuccess() {
  try {
    tg?.HapticFeedback?.notificationOccurred('success');
  } catch (_) {}
}

function pluralize(n, forms) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

function getTelegramUser() {
  const u = tg?.initDataUnsafe?.user;
  if (u) {
    const fullName = [u.first_name, u.last_name].filter(Boolean).join(' ').trim();
    return {
      userId: String(u.id),
      username: u.username || '',
      name: fullName || u.username || 'Без имени',
      photoUrl: u.photo_url || ''
    };
  }
  if (CONFIG.ALLOW_BROWSER_TEST) {
    return {
      userId: '999999999',
      username: 'browser_test',
      name: 'Тест из браузера',
      photoUrl: ''
    };
  }
  return null;
}

// ================= SHUFFLE BAG (БЕЗ ПОВТОРОВ ПОДРЯД) =================
function createShuffleBag(initialItems) {
  let source = Array.from(new Set(initialItems));
  let queue = [];
  let lastItem = null;

  function buildShuffledBatch(avoidFirst) {
    const batch = source.slice();
    for (let i = batch.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    if (batch.length > 1 && avoidFirst !== null && batch[0] === avoidFirst) {
      const swapIdx = 1 + Math.floor(Math.random() * (batch.length - 1));
      [batch[0], batch[swapIdx]] = [batch[swapIdx], batch[0]];
    }
    return batch;
  }

  function ensureSize(minCount) {
    if (source.length === 0) return;
    while (queue.length < minCount) {
      const avoid = queue.length > 0 ? queue[queue.length - 1] : lastItem;
      queue.push(...buildShuffledBatch(avoid));
    }
  }

  return {
    next() {
      if (source.length === 0) return '';
      ensureSize(1);
      lastItem = queue.shift();
      return lastItem;
    },
    peek(count) {
      if (source.length === 0) return [];
      ensureSize(count);
      return queue.slice(0, count);
    },
    updateItems(newItems) {
      const unique = Array.from(new Set(newItems));
      if (unique.length === 0) return;
      source = unique;
      queue = buildShuffledBatch(lastItem);
    }
  };
}

// ================= АВТОПОДГРУЗКА ФОТО ИЗ GITHUB API =================
const preloadedUrls = new Set();

function preloadImage(url) {
  if (!url || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new Image();
  img.src = url;
}

function readCachedPhotos() {
  try {
    const raw = localStorage.getItem(CONFIG.PHOTOS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.photos) &&
      parsed.photos.length > 0 &&
      Date.now() - Number(parsed.ts || 0) < CONFIG.PHOTOS_CACHE_TTL_MS
    ) {
      return parsed.photos;
    }
  } catch (_) {}
  return null;
}

function writeCachedPhotos(photos) {
  try {
    localStorage.setItem(
      CONFIG.PHOTOS_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), photos })
    );
  } catch (_) {}
}

const initialPhotos = readCachedPhotos() || CONFIG.FALLBACK_PHOTOS;
const photoBag = createShuffleBag(initialPhotos);
const nameBag = createShuffleBag(CONFIG.NAMES);
const phraseBag = createShuffleBag(CONFIG.PHRASES);
const specialCardBag = createShuffleBag(CONFIG.SPECIAL_CARDS.map((card) => card.id));

function getSpecialCardById(id) {
  return CONFIG.SPECIAL_CARDS.find((card) => card.id === id) || null;
}

function preloadUpcomingPhotos(count = 3) {
  photoBag.peek(count).forEach(preloadImage);
}

async function syncPhotosFromGitHub() {
  preloadImage(CONFIG.MATCH_MY_AVATAR);
  CONFIG.SPECIAL_CARDS.forEach((card) => preloadImage(card.photo));
  preloadUpcomingPhotos(3);

  if (readCachedPhotos()) return;

  try {
    const res = await fetch(CONFIG.GITHUB_PHOTOS_API, {
      headers: { Accept: 'application/vnd.github.v3+json' }
    });
    if (!res.ok) return;

    const files = await res.json();
    if (!Array.isArray(files)) return;

    const photos = files
      .filter((file) => file && file.type === 'file' && /\.(jpe?g|png|webp)$/i.test(file.name))
      .map((file) => `./photos/${encodeURIComponent(file.name)}`);

    if (photos.length > 0) {
      writeCachedPhotos(photos);
      photoBag.updateItems(photos);
      preloadUpcomingPhotos(3);
    }
  } catch (_) {
    // Тихо остаёмся на FALLBACK_PHOTOS при ошибке сети или лимите API
  }
}

// ================= ПАМЯТЬ (АНКЕТА, ПРОПУСК, СЧЁТЧИКИ, АЧИВКИ) =================
const SKIPPED_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_skipped`;
const STATS_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_stats`;
const ACH_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_ach`;
const SKINS_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_skins`;

let isProfileCompleted = false;
let isProfileSkipped = false;
let userInteractedWithForm = false;

function getLocalKey(suffix, userId) {
  return `${CONFIG.STORAGE_KEY}_${suffix}_${userId}`;
}

function saveLocalProfile(userId, profile) {
  if (!userId) return;
  try {
    localStorage.setItem(getLocalKey('profile', userId), JSON.stringify(profile));
  } catch (_) {
    try {
      const { photoThumb, ...textOnly } = profile;
      localStorage.setItem(getLocalKey('profile', userId), JSON.stringify(textOnly));
    } catch (_) {}
  }
}

function loadLocalProfile(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(getLocalKey('profile', userId));
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function markProfileCompleted(userId) {
  isProfileCompleted = true;
  isProfileSkipped = false;
  dismissRevisitToasts();

  if (userId) {
    try {
      localStorage.setItem(getLocalKey('done', userId), '1');
      localStorage.removeItem(getLocalKey('skipped', userId));
    } catch (_) {}
  }

  try {
    tg?.CloudStorage?.setItem(CONFIG.STORAGE_KEY, '1');
    tg?.CloudStorage?.removeItem?.(SKIPPED_CLOUD_KEY);
  } catch (_) {}
}

function markProfileSkipped(userId) {
  if (isProfileCompleted) return;
  isProfileSkipped = true;

  if (userId) {
    try {
      localStorage.setItem(getLocalKey('skipped', userId), '1');
    } catch (_) {}
  }

  try {
    tg?.CloudStorage?.setItem(SKIPPED_CLOUD_KEY, '1');
  } catch (_) {}
}

// Счётчики (включая скрытые ssr, crits и prideClicks)
let stats = { likes: 0, matches: 0, ssr: 0, crits: 0, prideClicks: 0 };
let statsSyncTimer = null;

const statsPillEl = document.getElementById('stats-pill');
const statLikesEl = document.getElementById('stat-likes');
const statMatchesEl = document.getElementById('stat-matches');
const statSsrDividerEl = document.getElementById('stat-ssr-divider');
const statSsrWrapEl = document.getElementById('stat-ssr-wrap');
const statSsrEl = document.getElementById('stat-ssr');

function renderStats() {
  statLikesEl.textContent = String(stats.likes);
  statMatchesEl.textContent = String(stats.matches);

  const hasSsr = stats.ssr >= 1;
  statSsrDividerEl.hidden = !hasSsr;
  statSsrWrapEl.hidden = !hasSsr;
  if (hasSsr) {
    statSsrEl.textContent = `×${stats.ssr}`;
  }
}

function loadStats(userId) {
  if (userId) {
    try {
      const raw = localStorage.getItem(getLocalKey('stats', userId));
      if (raw) {
        const parsed = JSON.parse(raw);
        stats.likes = Number(parsed.likes) || 0;
        stats.matches = Number(parsed.matches) || 0;
        stats.ssr = Number(parsed.ssr) || 0;
        stats.crits = Number(parsed.crits) || 0;
        stats.prideClicks = Number(parsed.prideClicks) || 0;
      }
    } catch (_) {}
  }
  renderStats();

  try {
    tg?.CloudStorage?.getItem(STATS_CLOUD_KEY, (err, value) => {
      if (err || !value) return;
      try {
        const cloud = JSON.parse(value);
        stats.likes = Math.max(stats.likes, Number(cloud.likes) || 0);
        stats.matches = Math.max(stats.matches, Number(cloud.matches) || 0);
        stats.ssr = Math.max(stats.ssr, Number(cloud.ssr) || 0);
        stats.crits = Math.max(stats.crits, Number(cloud.crits) || 0);
        stats.prideClicks = Math.max(stats.prideClicks, Number(cloud.prideClicks) || 0);
        if (userId) {
          localStorage.setItem(getLocalKey('stats', userId), JSON.stringify(stats));
        }
        renderStats();
        syncSkinUnlocks(userId, { silent: true });
        if (isInventoryOpen) renderInventoryAchievements();
      } catch (_) {}
    });
  } catch (_) {}
}

function saveStats(userId) {
  renderStats();
  if (!userId) return;

  const serialized = JSON.stringify(stats);
  try {
    localStorage.setItem(getLocalKey('stats', userId), serialized);
  } catch (_) {}

  clearTimeout(statsSyncTimer);
  statsSyncTimer = setTimeout(() => {
    try {
      tg?.CloudStorage?.setItem(STATS_CLOUD_KEY, JSON.stringify(stats));
    } catch (_) {}
  }, 600);
}

let statsPulseTimer = null;

function pulseStatsPill() {
  clearTimeout(statsPulseTimer);
  statsPillEl.classList.remove('stats-pill--crit');
  void statsPillEl.offsetWidth;
  statsPillEl.classList.add('stats-pill--crit');
  statsPulseTimer = setTimeout(() => {
    statsPillEl.classList.remove('stats-pill--crit');
  }, 540);
}

// Ачивки (сохранение разблокированных ID в localStorage и CloudStorage)
let unlockedAchievements = new Set();
let achSyncTimer = null;

function loadUnlockedAchievements(userId) {
  if (userId) {
    try {
      const raw = localStorage.getItem(getLocalKey('ach', userId));
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          list.forEach((id) => unlockedAchievements.add(String(id)));
        }
      }
    } catch (_) {}
  }

  try {
    tg?.CloudStorage?.getItem(ACH_CLOUD_KEY, (err, value) => {
      if (err || !value) return;
      try {
        const list = JSON.parse(value);
        if (Array.isArray(list)) {
          list.forEach((id) => unlockedAchievements.add(String(id)));
          if (userId) {
            localStorage.setItem(
              getLocalKey('ach', userId),
              JSON.stringify(Array.from(unlockedAchievements))
            );
          }
          syncSkinUnlocks(userId, { silent: true });
          if (isInventoryOpen) renderInventoryAchievements();
        }
      } catch (_) {}
    });
  } catch (_) {}
}

function saveUnlockedAchievements(userId) {
  if (!userId) return;
  const serialized = JSON.stringify(Array.from(unlockedAchievements));
  try {
    localStorage.setItem(getLocalKey('ach', userId), serialized);
  } catch (_) {}

  clearTimeout(achSyncTimer);
  achSyncTimer = setTimeout(() => {
    try {
      tg?.CloudStorage?.setItem(
        ACH_CLOUD_KEY,
        JSON.stringify(Array.from(unlockedAchievements))
      );
    } catch (_) {}
  }, 600);
}

function isAchievementMet(ach) {
  switch (ach.type) {
    case 'likes':
    case 'matches':
    case 'ssr':
    case 'crits':
      return (Number(stats[ach.type]) || 0) >= ach.threshold;
    case 'likes_no_profile':
      return !isProfileCompleted && (Number(stats.likes) || 0) >= ach.threshold;
    case 'pride_click':
      return (Number(stats.prideClicks) || 0) >= ach.threshold;
    case 'egg':
      return skinState.caughtEggs.includes(ach.eggId);
    default:
      return false;
  }
}

function checkAchievements(userId) {
  let newlyUnlocked = false;

  CONFIG.ACHIEVEMENTS.forEach((ach) => {
    if (unlockedAchievements.has(ach.id)) return;
    if (isAchievementMet(ach)) {
      unlockedAchievements.add(ach.id);
      newlyUnlocked = true;
      enqueueToast({
        kind: 'achievement',
        text: ach.text,
        duration: CONFIG.ACHIEVEMENT_TOAST_MS
      });
    }
  });

  if (newlyUnlocked) {
    saveUnlockedAchievements(userId);
    if (isInventoryOpen) renderInventoryAchievements();
  }
}

// ================= СКИНЫ СЕРДЕЦ И ИНВЕНТАРЬ =================
const HEART_SKIN_FILLS = {
  classic: { left: '#FF9DB8', right: '#F32659' },
  leopard: { left: 'url(#heart-skin-leopard-left)', right: 'url(#heart-skin-leopard-right)' },
  cosmic: { left: 'url(#heart-skin-cosmic-left)', right: 'url(#heart-skin-cosmic-right)' },
  mono: { left: 'url(#heart-skin-mono-left)', right: 'url(#heart-skin-mono-right)' }
};

const HEART_SVG_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

let skinState = {
  activeHeartSkin: 'classic',
  activeBgSkin: 'classic',
  unlockedHearts: ['classic'],
  unlockedBgs: ['classic'],
  caughtEggs: []
};
let skinsSyncTimer = null;
let hasLocalSkinsSnapshot = false;

const btnInventory = document.getElementById('btn-inventory');
const inventoryBackdrop = document.getElementById('inventory-backdrop');
const inventorySheet = document.getElementById('inventory-sheet');
const btnCloseInventory = document.getElementById('btn-close-inventory');
const heartSkinsGrid = document.getElementById('heart-skins-grid');
const bgSkinsGrid = document.getElementById('bg-skins-grid');
const sheetTabs = Array.from(document.querySelectorAll('.sheet-tab'));
const panelHearts = document.getElementById('panel-hearts');
const panelBg = document.getElementById('panel-bg');
const panelAchievements = document.getElementById('panel-achievements');
const achievementsSummaryEl = document.getElementById('achievements-summary');
const achievementsListEl = document.getElementById('achievements-list');

let isInventoryOpen = false;
let activeInventoryTab = 'hearts';
let inventoryCloseTimer = null;

function isValidHeartSkinId(id) {
  return CONFIG.HEART_SKINS.some((skin) => skin.id === id);
}

function isValidBgSkinId(id) {
  return CONFIG.BG_SKINS.some((skin) => skin.id === id);
}

function isSkinUnlockedByStats(skin) {
  switch (skin.unlockType) {
    case 'free':
      return true;
    case 'likes':
    case 'matches':
    case 'ssr':
    case 'crits':
      return (Number(stats[skin.unlockType]) || 0) >= Number(skin.unlockThreshold || 0);
    case 'pride_click':
      return (Number(stats.prideClicks) || 0) >= Number(skin.unlockThreshold || 0);
    case 'egg':
      return skinState.caughtEggs.includes(skin.unlockEggId);
    case 'achievement':
      return unlockedAchievements.has(skin.unlockAchievementId);
    default:
      return false;
  }
}

const heartBtnImgs = Array.from(document.querySelectorAll('.heart-btn-img'));

function applyHeartSkin() {
  const validActive =
    isValidHeartSkinId(skinState.activeHeartSkin) &&
    skinState.unlockedHearts.includes(skinState.activeHeartSkin)
      ? skinState.activeHeartSkin
      : 'classic';
  skinState.activeHeartSkin = validActive;
  document.body.dataset.heartSkin = validActive;

  const skin = CONFIG.HEART_SKINS.find((item) => item.id === validActive);
  if (skin?.mode === 'bomb') {
    document.body.dataset.heartMode = 'bomb';
  } else if (skin?.image) {
    document.body.dataset.heartMode = 'image';
    heartBtnImgs.forEach((img) => {
      if (img.getAttribute('src') !== skin.image) {
        img.src = skin.image;
      }
    });
  } else {
    document.body.dataset.heartMode = 'svg';
  }
}

function applyBgSkin() {
  const validActive =
    isValidBgSkinId(skinState.activeBgSkin) &&
    skinState.unlockedBgs.includes(skinState.activeBgSkin)
      ? skinState.activeBgSkin
      : 'classic';
  skinState.activeBgSkin = validActive;
  document.body.dataset.bgSkin = validActive;

  try {
    if (tg) {
      if (validActive === 'night_stream') {
        tg.setHeaderColor('#181524');
        tg.setBackgroundColor('#251E3A');
      } else if (validActive === 'pearl_pride') {
        tg.setHeaderColor('#FFF0F5');
        tg.setBackgroundColor('#FAF9FF');
      } else {
        tg.setHeaderColor('#D9EEFF');
        tg.setBackgroundColor('#F2F9FF');
      }
    }
  } catch (_) {}
}

function saveSkins(userId) {
  applyHeartSkin();
  applyBgSkin();
  if (!userId) return;

  const serialized = JSON.stringify(skinState);
  try {
    localStorage.setItem(getLocalKey('skins', userId), serialized);
  } catch (_) {}

  clearTimeout(skinsSyncTimer);
  skinsSyncTimer = setTimeout(() => {
    try {
      tg?.CloudStorage?.setItem(SKINS_CLOUD_KEY, JSON.stringify(skinState));
    } catch (_) {}
  }, 600);
}

function mergeSkinPayload(parsed, { preferRemoteActive = false } = {}) {
  if (!parsed || typeof parsed !== 'object') return;

  const heartsSet = new Set(skinState.unlockedHearts);
  heartsSet.add('classic');
  if (Array.isArray(parsed.unlockedHearts)) {
    parsed.unlockedHearts.forEach((id) => {
      if (typeof id === 'string' && id) heartsSet.add(id);
    });
  }
  skinState.unlockedHearts = Array.from(heartsSet);

  const bgsSet = new Set(skinState.unlockedBgs);
  bgsSet.add('classic');
  if (Array.isArray(parsed.unlockedBgs)) {
    parsed.unlockedBgs.forEach((id) => {
      if (typeof id === 'string' && id) bgsSet.add(id);
    });
  }
  skinState.unlockedBgs = Array.from(bgsSet);

  const eggsSet = new Set(skinState.caughtEggs);
  if (Array.isArray(parsed.caughtEggs)) {
    parsed.caughtEggs.forEach((id) => {
      if (typeof id === 'string' && id) eggsSet.add(id);
    });
  }
  skinState.caughtEggs = Array.from(eggsSet);

  if (
    typeof parsed.activeHeartSkin === 'string' &&
    isValidHeartSkinId(parsed.activeHeartSkin) &&
    skinState.unlockedHearts.includes(parsed.activeHeartSkin) &&
    (preferRemoteActive || skinState.activeHeartSkin === 'classic')
  ) {
    skinState.activeHeartSkin = parsed.activeHeartSkin;
  }

  if (
    typeof parsed.activeBgSkin === 'string' &&
    isValidBgSkinId(parsed.activeBgSkin) &&
    skinState.unlockedBgs.includes(parsed.activeBgSkin) &&
    (preferRemoteActive || skinState.activeBgSkin === 'classic')
  ) {
    skinState.activeBgSkin = parsed.activeBgSkin;
  }
}

function syncSkinUnlocks(userId, { silent = false } = {}) {
  const unlockedHeartsSet = new Set(skinState.unlockedHearts);
  unlockedHeartsSet.add('classic');
  const unlockedBgsSet = new Set(skinState.unlockedBgs);
  unlockedBgsSet.add('classic');
  let changed = false;

  CONFIG.HEART_SKINS.forEach((skin) => {
    if (unlockedHeartsSet.has(skin.id)) return;
    if (isSkinUnlockedByStats(skin)) {
      unlockedHeartsSet.add(skin.id);
      changed = true;
      if (!silent) {
        enqueueToast({
          kind: 'achievement',
          text: `Открыт скин: ${skin.name}`,
          duration: CONFIG.ACHIEVEMENT_TOAST_MS
        });
      }
    }
  });

  CONFIG.BG_SKINS.forEach((skin) => {
    if (unlockedBgsSet.has(skin.id)) return;
    if (isSkinUnlockedByStats(skin)) {
      unlockedBgsSet.add(skin.id);
      changed = true;
      if (!silent) {
        enqueueToast({
          kind: 'achievement',
          text: `Открыт фон: ${skin.name}`,
          duration: CONFIG.ACHIEVEMENT_TOAST_MS
        });
      }
    }
  });

  if (changed) {
    skinState.unlockedHearts = Array.from(unlockedHeartsSet);
    skinState.unlockedBgs = Array.from(unlockedBgsSet);
    saveSkins(userId);
    renderInventoryHearts();
    renderInventoryBgs();
  }
}

function loadSkins(userId) {
  hasLocalSkinsSnapshot = false;
  if (userId) {
    try {
      const raw = localStorage.getItem(getLocalKey('skins', userId));
      if (raw) {
        mergeSkinPayload(JSON.parse(raw), { preferRemoteActive: true });
        hasLocalSkinsSnapshot = true;
      }
    } catch (_) {}
  }

  syncSkinUnlocks(userId, { silent: true });
  applyHeartSkin();
  applyBgSkin();
  renderInventoryHearts();
  renderInventoryBgs();

  try {
    tg?.CloudStorage?.getItem(SKINS_CLOUD_KEY, (err, value) => {
      if (err || !value) return;
      try {
        mergeSkinPayload(JSON.parse(value), { preferRemoteActive: !hasLocalSkinsSnapshot });
        syncSkinUnlocks(userId, { silent: true });
        applyHeartSkin();
        applyBgSkin();
        renderInventoryHearts();
        renderInventoryBgs();
        if (userId) {
          localStorage.setItem(getLocalKey('skins', userId), JSON.stringify(skinState));
        }
      } catch (_) {}
    });
  } catch (_) {}
}

function equipHeartSkin(skinId, userId) {
  if (!isValidHeartSkinId(skinId)) return false;
  if (!skinState.unlockedHearts.includes(skinId)) return false;

  skinState.activeHeartSkin = skinId;
  saveSkins(userId);
  renderInventoryHearts();
  return true;
}

function equipBgSkin(skinId, userId) {
  if (!isValidBgSkinId(skinId)) return false;
  if (!skinState.unlockedBgs.includes(skinId)) return false;

  skinState.activeBgSkin = skinId;
  saveSkins(userId);
  renderInventoryBgs();
  return true;
}

function renderInventoryBgs() {
  if (!bgSkinsGrid) return;
  bgSkinsGrid.innerHTML = '';

  CONFIG.BG_SKINS.forEach((skin) => {
    const isUnlocked = skinState.unlockedBgs.includes(skin.id);
    const isActive = isUnlocked && skinState.activeBgSkin === skin.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'skin-item';
    if (isActive) btn.classList.add('skin-item--active');
    if (!isUnlocked) btn.classList.add('skin-item--locked');
    btn.disabled = !isUnlocked;
    btn.setAttribute('aria-pressed', String(isActive));

    const lockHtml = isUnlocked
      ? ''
      : `<span class="skin-lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-6 0V7a2 2 0 0 1 4 0v3h-4z"/></svg></span>`;

    const hintHtml = !isUnlocked && skin.unlockLabel
      ? `<span class="skin-hint">${skin.unlockLabel}</span>`
      : '';

    btn.innerHTML = `
      <span class="skin-circle skin-circle--bg-${skin.id}" aria-hidden="true">
        ${lockHtml}
      </span>
      <span class="skin-name">${skin.name}</span>
      ${hintHtml}
    `;

    if (isUnlocked) {
      btn.addEventListener('click', () => {
        const user = getTelegramUser();
        haptic('light');
        equipBgSkin(skin.id, user?.userId);
      });
    }

    bgSkinsGrid.appendChild(btn);
  });
}

function renderInventoryHearts() {
  if (!heartSkinsGrid) return;
  heartSkinsGrid.innerHTML = '';

  CONFIG.HEART_SKINS.forEach((skin) => {
    const isUnlocked = skinState.unlockedHearts.includes(skin.id);
    const isActive = isUnlocked && skinState.activeHeartSkin === skin.id;
    const fills = HEART_SKIN_FILLS[skin.id] || HEART_SKIN_FILLS.classic;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'skin-item';
    if (isActive) btn.classList.add('skin-item--active');
    if (!isUnlocked) btn.classList.add('skin-item--locked');
    btn.disabled = !isUnlocked;
    btn.setAttribute('aria-pressed', String(isActive));

    const lockHtml = isUnlocked
      ? ''
      : `<span class="skin-lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-6 0V7a2 2 0 0 1 4 0v3h-4z"/></svg></span>`;

    const hintHtml = !isUnlocked && skin.unlockLabel
      ? `<span class="skin-hint">${skin.unlockLabel}</span>`
      : '';

    let previewHtml = '';
    if (skin.mode === 'bomb') {
      previewHtml = `<span class="skin-preview-hearts">
          <svg class="skin-preview-heart skin-preview-heart--left" viewBox="0 0 24 24">
            <path d="M13.2 7.2c.6-1.7 2-2.7 3.8-2.6" fill="none" stroke="#D6A15C" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="8.8" y="6.4" width="4.4" height="2.6" rx="1" transform="rotate(-12 11 7.7)" fill="#4A5466"/>
            <circle cx="10.4" cy="14.4" r="6.8" fill="#4A5466"/>
            <path d="M18.3 1.4l.7 2 2-.4-1.4 1.6 1.5 1.5-2-.3-.6 2-.9-1.9-2 .3 1.4-1.6-1.4-1.5 2 .3z" fill="#FFB830"/>
          </svg>
          <svg class="skin-preview-heart skin-preview-heart--right" viewBox="0 0 24 24">
            <path d="M13.2 7.2c.6-1.7 2-2.7 3.8-2.6" fill="none" stroke="#C88A46" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="8.8" y="6.4" width="4.4" height="2.6" rx="1" transform="rotate(-12 11 7.7)" fill="#151922"/>
            <circle cx="10.4" cy="14.4" r="6.8" fill="#151922"/>
            <path d="M18.3 1.4l.7 2 2-.4-1.4 1.6 1.5 1.5-2-.3-.6 2-.9-1.9-2 .3 1.4-1.6-1.4-1.5 2 .3z" fill="#FF551F"/>
          </svg>
        </span>`;
    } else if (skin.image) {
      previewHtml = `<span class="skin-preview-hearts">
          <img class="skin-preview-img skin-preview-img--left" src="${skin.image}" alt="" />
          <img class="skin-preview-img skin-preview-img--right" src="${skin.image}" alt="" />
        </span>`;
    } else {
      previewHtml = `<span class="skin-preview-hearts">
          <svg class="skin-preview-heart skin-preview-heart--left" viewBox="0 0 24 24"><path fill="${fills.left}" d="${HEART_SVG_PATH}"/></svg>
          <svg class="skin-preview-heart skin-preview-heart--right" viewBox="0 0 24 24"><path fill="${fills.right}" d="${HEART_SVG_PATH}"/></svg>
        </span>`;
    }

    btn.innerHTML = `
      <span class="skin-circle" aria-hidden="true">
        ${previewHtml}
        ${lockHtml}
      </span>
      <span class="skin-name">${skin.name}</span>
      ${hintHtml}
    `;

    if (isUnlocked) {
      btn.addEventListener('click', () => {
        const user = getTelegramUser();
        haptic('light');
        equipHeartSkin(skin.id, user?.userId);
      });
    }

    heartSkinsGrid.appendChild(btn);
  });
}

function getLockedAchievementGoal(ach) {
  switch (ach.type) {
    case 'likes':
      return `Набрать ${ach.threshold} ♥`;
    case 'matches':
      return `Поймать ${ach.threshold} ${pluralize(ach.threshold, ['мэтч', 'мэтча', 'мэтчей'])}`;
    case 'ssr':
      return `Поймать ${ach.threshold} Legendary Match`;
    case 'crits':
      return `Сделать ${ach.threshold} ${pluralize(ach.threshold, ['крит', 'крита', 'критов'])}`;
    case 'likes_no_profile':
      return 'Секретная ачивка — ???';
    case 'pride_click':
      return 'Перейти по ссылке PRIDE СКВАД';
    case 'egg':
      return 'Секретная карточка — ???';
    default:
      return 'Скрытая ачивка';
  }
}

function getAchievementProgress(ach) {
  if (ach.type === 'likes_no_profile' || ach.type === 'egg') return null;
  const statKey = ach.type === 'pride_click' ? 'prideClicks' : ach.type;
  const rawCurrent = Number(stats[statKey]) || 0;
  const current = Math.min(rawCurrent, ach.threshold);
  const pct = ach.threshold > 0 ? Math.min(100, Math.round((current / ach.threshold) * 100)) : 0;

  let unit = '';
  if (ach.type === 'likes') unit = ' ♥';
  else if (ach.type === 'ssr') unit = ' SSR';

  return {
    pct,
    label: `${current} / ${ach.threshold}${unit}`
  };
}

function renderInventoryAchievements() {
  if (!achievementsListEl || !achievementsSummaryEl) return;

  const total = CONFIG.ACHIEVEMENTS.length;
  const unlockedCount = CONFIG.ACHIEVEMENTS.filter((ach) =>
    unlockedAchievements.has(ach.id)
  ).length;
  achievementsSummaryEl.textContent = `Открыто ${unlockedCount} из ${total}`;

  achievementsListEl.innerHTML = '';

  CONFIG.ACHIEVEMENTS.forEach((ach) => {
    const isUnlocked = unlockedAchievements.has(ach.id);
    const isSecret = ach.type === 'likes_no_profile' || ach.type === 'egg';

    const item = document.createElement('div');
    item.className = `ach-item ${isUnlocked ? 'ach-item--unlocked' : 'ach-item--locked'}`;

    const statusIcon = isUnlocked
      ? '✓'
      : isSecret
      ? '?'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-6 0V7a2 2 0 0 1 4 0v3h-4z"/></svg>';

    const title = isUnlocked ? ach.text : getLockedAchievementGoal(ach);
    const progress = !isUnlocked ? getAchievementProgress(ach) : null;

    const progressHtml = progress
      ? `<div class="ach-progress-row">
           <div class="ach-progress-bar"><div class="ach-progress-fill" style="width:${progress.pct}%"></div></div>
           <span class="ach-progress-text">${progress.label}</span>
         </div>`
      : '';

    item.innerHTML = `
      <span class="ach-status" aria-hidden="true">${statusIcon}</span>
      <div class="ach-body">
        <div class="ach-title"></div>
        ${progressHtml}
      </div>
    `;
    item.querySelector('.ach-title').textContent = title;
    achievementsListEl.appendChild(item);
  });
}

function setInventoryTab(tabName) {
  activeInventoryTab = tabName;
  sheetTabs.forEach((tab) => {
    const active = tab.dataset.tab === tabName;
    tab.classList.toggle('sheet-tab--active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  if (panelHearts) panelHearts.hidden = tabName !== 'hearts';
  if (panelBg) panelBg.hidden = tabName !== 'bg';
  if (panelAchievements) panelAchievements.hidden = tabName !== 'achievements';
  if (inventorySheet) {
    inventorySheet.classList.toggle('inventory-sheet--tall', tabName === 'achievements');
  }
  if (tabName === 'bg') {
    renderInventoryBgs();
  }
  if (tabName === 'achievements') {
    renderInventoryAchievements();
  }
}

function openInventory() {
  if (isInventoryOpen || activeScreen !== 'swipe') return;
  clearTimeout(inventoryCloseTimer);
  isInventoryOpen = true;
  renderInventoryHearts();
  renderInventoryBgs();
  if (activeInventoryTab === 'achievements') {
    renderInventoryAchievements();
  }

  inventoryBackdrop.hidden = false;
  inventorySheet.hidden = false;
  inventorySheet.setAttribute('aria-hidden', 'false');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!isInventoryOpen) return;
      inventoryBackdrop.classList.add('sheet-backdrop--visible');
      inventorySheet.classList.add('inventory-sheet--open');
    });
  });

  haptic('light');
}

function closeInventory({ immediate = false } = {}) {
  if (!isInventoryOpen && inventorySheet.hidden) return;
  clearTimeout(inventoryCloseTimer);
  isInventoryOpen = false;

  inventoryBackdrop.classList.remove('sheet-backdrop--visible');
  inventorySheet.classList.remove('inventory-sheet--open');
  inventorySheet.setAttribute('aria-hidden', 'true');

  if (immediate || prefersReducedMotion) {
    inventoryBackdrop.hidden = true;
    inventorySheet.hidden = true;
    return;
  }

  inventoryCloseTimer = setTimeout(() => {
    if (!isInventoryOpen) {
      inventoryBackdrop.hidden = true;
      inventorySheet.hidden = true;
    }
  }, 300);
}

if (btnInventory) {
  btnInventory.addEventListener('click', () => {
    openInventory();
  });
}

if (btnCloseInventory) {
  btnCloseInventory.addEventListener('click', () => {
    haptic('light');
    closeInventory();
  });
}

if (inventoryBackdrop) {
  inventoryBackdrop.addEventListener('click', () => {
    closeInventory();
  });
}

sheetTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    haptic('light');
    setInventoryTab(tab.dataset.tab || 'hearts');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isInventoryOpen) {
    closeInventory();
  }
});

// ================= НАВИГАЦИЯ ЭКРАНОВ =================
const screens = {
  form: document.getElementById('screen-form'),
  swipe: document.getElementById('screen-swipe'),
  match: document.getElementById('screen-match')
};
const matchBackdrop = document.getElementById('match-backdrop');

let activeScreen = 'form';
let pendingMatchTimer = null;

function cancelPendingMatch() {
  if (pendingMatchTimer) {
    clearTimeout(pendingMatchTimer);
    pendingMatchTimer = null;
  }
}

function showScreen(name) {
  activeScreen = name;

  if (name !== 'swipe') {
    hideCurrentToast(false);
    closeInventory({ immediate: true });
  }

  if (name !== 'match') {
    matchBackdrop.classList.remove('match-backdrop--visible');
    stopConfetti();
  }

  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle('screen--active', key === name);
  });

  if (name === 'swipe') {
    flushToastQueue();
  }
}

// ================= ОЧЕРЕДЬ ТОСТОВ (НАПОМИНАНИЕ + АЧИВКИ) =================
const toastBanner = document.getElementById('toast-banner');
const toastTextEl = document.getElementById('toast-text');

const toastQueue = [];
let activeToast = null;
let toastHideTimer = null;
let toastCleanupTimer = null;

function enqueueToast(item) {
  if (
    (activeToast && activeToast.text === item.text) ||
    toastQueue.some((t) => t.text === item.text)
  ) {
    return;
  }
  toastQueue.push(item);
  if (activeScreen === 'swipe' && !activeToast) {
    flushToastQueue();
  }
}

function flushToastQueue() {
  if (activeScreen !== 'swipe' || activeToast || toastQueue.length === 0) return;

  const next = toastQueue.shift();
  if (next.kind === 'revisit' && isProfileCompleted) {
    flushToastQueue();
    return;
  }

  activeToast = next;
  clearTimeout(toastHideTimer);
  clearTimeout(toastCleanupTimer);

  toastTextEl.textContent = next.text;
  toastBanner.classList.toggle('toast-banner--achievement', next.kind === 'achievement');
  toastBanner.hidden = false;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (activeToast === next && activeScreen === 'swipe') {
        toastBanner.classList.add('toast-banner--visible');
      }
    });
  });

  toastHideTimer = setTimeout(() => {
    hideCurrentToast(true);
  }, next.duration || CONFIG.ACHIEVEMENT_TOAST_MS);
}

function hideCurrentToast(continueQueue = true) {
  clearTimeout(toastHideTimer);
  clearTimeout(toastCleanupTimer);
  activeToast = null;
  toastBanner.classList.remove('toast-banner--visible');

  toastCleanupTimer = setTimeout(() => {
    if (!toastBanner.classList.contains('toast-banner--visible')) {
      toastBanner.hidden = true;
    }
    if (continueQueue && activeScreen === 'swipe') {
      flushToastQueue();
    }
  }, 280);
}

function dismissRevisitToasts() {
  for (let i = toastQueue.length - 1; i >= 0; i--) {
    if (toastQueue[i].kind === 'revisit') {
      toastQueue.splice(i, 1);
    }
  }
  if (activeToast && activeToast.kind === 'revisit') {
    hideCurrentToast(true);
  }
}

function showRevisitToast() {
  if (isProfileCompleted) return;
  enqueueToast({
    kind: 'revisit',
    text: 'Напоминаем: Тимофей всё ещё не знает о твоём существовании',
    duration: CONFIG.REVISIT_TOAST_MS
  });
}

toastBanner.addEventListener('click', () => {
  const clicked = activeToast;
  hideCurrentToast(false);
  if (clicked && clicked.kind === 'revisit') {
    cancelPendingMatch();
    openFormScreen({ allowBack: true });
  } else {
    haptic('light');
    setTimeout(() => flushToastQueue(), 300);
  }
});

// ================= ЭКРАН 1: АНКЕТА И РЕДАКТИРОВАНИЕ =================
const form = document.getElementById('profile-form');
const formTitle = document.getElementById('form-title');
const btnBackForm = document.getElementById('btn-back-form');
const btnSkipForm = document.getElementById('btn-skip-form');
const inputAge = document.getElementById('input-age');
const inputCity = document.getElementById('input-city');
const inputAbout = document.getElementById('input-about');
const inputPhoto = document.getElementById('input-photo');
const uploadZone = document.getElementById('upload-zone');
const photoPreview = document.getElementById('photo-preview');
const btnRemovePhoto = document.getElementById('btn-remove-photo');
const formError = document.getElementById('form-error');
const btnSubmit = document.getElementById('btn-submit');
const btnSubmitLabel = btnSubmit.querySelector('.btn-label');
const btnEditProfile = document.getElementById('btn-edit-profile');

let isEditMode = false;
let compressedPhotoBase64 = '';
let savedPhotoThumb = '';
let photoAction = 'keep'; // 'keep' | 'upload' | 'remove'

[inputAge, inputCity, inputAbout].forEach((el) => {
  el.addEventListener('input', () => {
    userInteractedWithForm = true;
  });
});

function openFormScreen({ allowBack }) {
  const user = getTelegramUser();
  const saved = user ? loadLocalProfile(user.userId) : null;

  formError.textContent = '';
  btnBackForm.hidden = !allowBack;
  btnSkipForm.hidden = allowBack || isProfileCompleted;

  if (isProfileCompleted) {
    isEditMode = true;
    formTitle.textContent = 'Редактировать';
    btnSubmitLabel.textContent = 'Сохранить';

    inputAge.value = saved?.age || '';
    inputCity.value = saved?.city || '';
    inputAbout.value = saved?.about || '';

    compressedPhotoBase64 = '';
    inputPhoto.value = '';
    photoAction = 'keep';

    if (saved?.photoThumb) {
      savedPhotoThumb = saved.photoThumb;
      photoPreview.src = saved.photoThumb;
      uploadZone.classList.add('upload-zone--has-photo');
    } else {
      savedPhotoThumb = '';
      photoPreview.src = '';
      uploadZone.classList.remove('upload-zone--has-photo');
    }
  } else {
    isEditMode = false;
    formTitle.textContent = 'Твоя анкета';
    btnSubmitLabel.textContent = 'Отправить';
  }

  haptic('light');
  showScreen('form');
}

btnEditProfile.addEventListener('click', () => {
  cancelPendingMatch();
  openFormScreen({ allowBack: true });
});

btnBackForm.addEventListener('click', () => {
  haptic('light');
  showScreen('swipe');
});

btnSkipForm.addEventListener('click', () => {
  const user = getTelegramUser();
  markProfileSkipped(user?.userId);
  haptic('light');
  initInfiniteDeck();
  showScreen('swipe');
});

inputPhoto.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  userInteractedWithForm = true;
  formError.textContent = '';
  try {
    compressedPhotoBase64 = await compressImage(file, CONFIG.PHOTO_MAX_SIDE, CONFIG.PHOTO_QUALITY);
    savedPhotoThumb = await compressImage(file, 260, 0.72);
    photoAction = 'upload';
    photoPreview.src = savedPhotoThumb;
    uploadZone.classList.add('upload-zone--has-photo');
  } catch (_) {
    formError.textContent = 'Не удалось обработать фото. Попробуй другое.';
  }
});

btnRemovePhoto.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  compressedPhotoBase64 = '';
  savedPhotoThumb = '';
  photoAction = 'remove';
  inputPhoto.value = '';
  photoPreview.src = '';
  uploadZone.classList.remove('upload-zone--has-photo');
});

function compressImage(file, maxSide, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formError.textContent = '';

  const user = getTelegramUser();
  if (!user) {
    formError.textContent = 'Открой это приложение внутри Telegram.';
    return;
  }

  const age = Number(inputAge.value.trim());
  const city = inputCity.value.trim();
  const about = inputAbout.value.trim();

  if (!age || age < 14 || age > 99) {
    formError.textContent = 'Укажи корректный возраст.';
    inputAge.focus();
    return;
  }
  if (!city) {
    formError.textContent = 'Напиши свой город.';
    inputCity.focus();
    return;
  }
  if (!about) {
    formError.textContent = 'Напиши пару слов о себе.';
    inputAbout.focus();
    return;
  }

  btnSubmit.disabled = true;
  btnSubmit.classList.add('cta-btn--loading');

  const payload = {
    userId: user.userId,
    username: user.username,
    name: user.name,
    age,
    city,
    about,
    isEdit: isEditMode,
    photoAction: isEditMode ? photoAction : (compressedPhotoBase64 ? 'upload' : 'none'),
    photoBase64: photoAction === 'upload' ? compressedPhotoBase64 : ''
  };

  try {
    const res = await fetch(CONFIG.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });

    const result = await res.json();

    if (result.ok || result.error === 'duplicate') {
      const existing = loadLocalProfile(user.userId);
      const nextThumb =
        photoAction === 'upload'
          ? savedPhotoThumb
          : photoAction === 'remove'
          ? ''
          : (existing?.photoThumb || '');

      saveLocalProfile(user.userId, { age, city, about, photoThumb: nextThumb });
      markProfileCompleted(user.userId);

      btnSubmit.disabled = false;
      btnSubmit.classList.remove('cta-btn--loading');
      hapticSuccess();
      initInfiniteDeck();
      showScreen('swipe');
      return;
    }

    formError.textContent = result.message || 'Не получилось сохранить анкету.';
    btnSubmit.disabled = false;
    btnSubmit.classList.remove('cta-btn--loading');
  } catch (_) {
    formError.textContent = 'Ошибка соединения. Попробуй ещё раз.';
    btnSubmit.disabled = false;
    btnSubmit.classList.remove('cta-btn--loading');
  }
});

// ================= ЭФФЕКТ CRITICAL SWIPE =================
const critLayer = document.getElementById('crit-layer');
const critHeartsContainer = document.getElementById('crit-hearts');
const critBonusText = document.getElementById('crit-bonus-text');

let critClearTimer = null;

function playCriticalEffect() {
  clearTimeout(critClearTimer);
  critBonusText.textContent = `+${CONFIG.CRIT_BONUS} ♥`;

  critLayer.classList.remove('crit-layer--active');
  critHeartsContainer.innerHTML = '';

  if (!prefersReducedMotion) {
    const heartVectors = [
      { tx: -115, ty: -120, sc: 0.95, rot: -18, color: '#FF9DB8' },
      { tx: 118, ty: -112, sc: 1.05, rot: 16, color: '#F32659' },
      { tx: -136, ty: -10, sc: 0.85, rot: -24, color: '#FF7AA2' },
      { tx: 138, ty: 14, sc: 0.9, rot: 22, color: '#FF9DB8' },
      { tx: -92, ty: 108, sc: 0.8, rot: -14, color: '#F32659' },
      { tx: 96, ty: 112, sc: 0.85, rot: 18, color: '#FF4D79' },
      { tx: 0, ty: -152, sc: 0.9, rot: 6, color: '#FFFFFF' }
    ];

    heartVectors.forEach((v) => {
      const el = document.createElement('span');
      el.className = 'crit-spark-heart';
      el.style.setProperty('--tx', `${v.tx}px`);
      el.style.setProperty('--ty', `${v.ty}px`);
      el.style.setProperty('--sc', String(v.sc));
      el.style.setProperty('--rot', `${v.rot}deg`);
      el.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="${v.color}" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      critHeartsContainer.appendChild(el);
    });
  }

  void critLayer.offsetWidth;
  critLayer.classList.add('crit-layer--active');

  critClearTimer = setTimeout(() => {
    critLayer.classList.remove('crit-layer--active');
    critHeartsContainer.innerHTML = '';
  }, prefersReducedMotion ? 360 : 940);
}

// ================= ЭКРАН 2: БЕСКОНЕЧНАЯ КОЛОДА =================
const cardDeck = document.getElementById('card-deck');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');

let isAnimating = false;
let swipesSinceMatch = 0;
let swipesSinceCrit = 0;
let cardsSinceSpecial = 0;
let cardUid = 0;
let deckInitialized = false;

function animateHeartButton(btn) {
  if (!btn || prefersReducedMotion) return;
  btn.classList.remove('heart-btn--pop');
  void btn.offsetWidth;
  btn.classList.add('heart-btn--pop');
  setTimeout(() => {
    btn.classList.remove('heart-btn--pop');
  }, 430);
}

function initInfiniteDeck() {
  if (deckInitialized) return;
  deckInitialized = true;

  cardDeck.innerHTML = '';

  // Держим в DOM 3 карточки: верхнюю (последний ребёнок) + 2 под ней
  for (let i = 0; i < 3; i++) {
    cardDeck.prepend(createCardElement({ allowSpecial: i > 0 || Boolean(CONFIG.DEBUG_SPECIAL_CARD_ID) }));
  }

  updateDeckState();
  preloadUpcomingPhotos(3);
}

function getCurrentSpecialCardChance() {
  if (cardsSinceSpecial >= CONFIG.SPECIAL_CARD_HARD_PITY) {
    return 1;
  }
  if (cardsSinceSpecial >= CONFIG.SPECIAL_CARD_SOFT_PITY_2) {
    return CONFIG.SPECIAL_CARD_SOFT_PITY_2_CHANCE;
  }
  if (cardsSinceSpecial >= CONFIG.SPECIAL_CARD_SOFT_PITY_1) {
    return CONFIG.SPECIAL_CARD_SOFT_PITY_1_CHANCE;
  }
  if (cardsSinceSpecial >= CONFIG.SPECIAL_CARD_COOLDOWN) {
    return CONFIG.SPECIAL_CARD_CHANCE;
  }
  return 0;
}

function pickSpecialCard(allowSpecial) {
  if (CONFIG.SPECIAL_CARDS.length === 0) return null;

  if (CONFIG.DEBUG_SPECIAL_CARD_ID) {
    return getSpecialCardById(CONFIG.DEBUG_SPECIAL_CARD_ID);
  }

  if (!allowSpecial) return null;

  const chance = getCurrentSpecialCardChance();
  if (chance >= 1 || (chance > 0 && Math.random() < chance)) {
    cardsSinceSpecial = 0;

    // Сначала гарантированно выдаём непойманные коллекционные карточки (исключая уже лежащие в колоде)
    const inDeckIds = new Set(
      Array.from(cardDeck.children)
        .map((el) => el.dataset.specialId)
        .filter(Boolean)
    );
    const uncaught = CONFIG.SPECIAL_CARDS.filter(
      (card) => !skinState.caughtEggs.includes(card.id) && !inDeckIds.has(card.id)
    );
    if (uncaught.length > 0) {
      return uncaught[Math.floor(Math.random() * uncaught.length)];
    }

    // Когда вся коллекция уже собрана — крутим их случайно через Shuffle Bag без повторов подряд
    return getSpecialCardById(specialCardBag.next());
  }

  cardsSinceSpecial += 1;
  return null;
}

function createCardElement({ allowSpecial = true } = {}) {
  const special = pickSpecialCard(allowSpecial);
  const photo = special ? special.photo : photoBag.next();
  const name = special ? special.name : nameBag.next();
  const age = special ? special.age : String(CONFIG.AGE);
  const phrase = special ? special.phrase : phraseBag.next();
  const uid = ++cardUid;

  preloadUpcomingPhotos(3);

  const card = document.createElement('div');
  card.className = special ? `swipe-card ${special.accentClass}` : 'swipe-card';
  if (special) {
    card.dataset.specialId = special.id;
  }
  const eggBadgeHtml = special
    ? `<span class="card-egg-badge">${special.badge}</span>`
    : '';
  card.innerHTML = `
    <img alt="" draggable="false" />
    ${eggBadgeHtml}
    <div class="card-gradient"></div>
    <div class="card-profile">
      <div class="card-name-row">
        <span class="card-name"></span><span class="card-age-verified">, <span class="card-age"></span><svg class="verified-badge" viewBox="0 0 24 24" aria-hidden="true"><path fill="#2F9BFF" d="M12 2l2.39 1.72 2.94-.18 1.24 2.67 2.55 1.47-.46 2.91L22 13.15l-1.82 2.31.1 2.94-2.7 1.17-1.53 2.51-2.9-.54L10.55 23l-2.26-1.88-2.94.02-1.1-2.73-2.47-1.6.62-2.88L1 11.3l1.94-2.22.05-2.94 2.76-1.03L7.41 2.68l2.86.7L12 2z"/><path fill="#FFFFFF" d="M10.4 15.8l-3.2-3.2 1.4-1.4 1.8 1.8 4.9-4.9 1.4 1.4-6.3 6.3z"/></svg></span>
      </div>
      <p class="card-phrase"></p>
    </div>
    <div class="card-heart-overlay">
      <svg viewBox="0 0 24 24">
        <defs>
          <linearGradient id="overlayGrad${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF4D79" />
            <stop offset="100%" stop-color="#FF7AA2" />
          </linearGradient>
        </defs>
        <path fill="url(#overlayGrad${uid})" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </div>
  `;

  const imgEl = card.querySelector('img');
  card.dataset.photo = photo;
  imgEl.src = photo;
  imgEl.onerror = () => {
    if (!imgEl.dataset.fallbackUsed) {
      imgEl.dataset.fallbackUsed = '1';
      const fallback = CONFIG.FALLBACK_PHOTOS[0];
      card.dataset.photo = fallback;
      imgEl.src = fallback;
    }
  };

  card.querySelector('.card-name').textContent = name;
  card.querySelector('.card-age').textContent = age;
  card.querySelector('.card-phrase').textContent = phrase;

  attachDragEvents(card);
  return card;
}

function updateDeckState() {
  const cards = Array.from(cardDeck.children);
  const topIndex = cards.length - 1;

  cards.forEach((card, i) => {
    card.classList.remove('swipe-card--behind', 'swipe-card--hidden');
    if (i === topIndex - 1) {
      card.classList.add('swipe-card--behind');
    } else if (i < topIndex - 1) {
      card.classList.add('swipe-card--hidden');
    }
  });
}

function attachDragEvents(card) {
  let startX = 0;
  let startY = 0;
  let currentX = 0;
  let dragging = false;
  const overlay = card.querySelector('.card-heart-overlay');

  card.addEventListener('pointerdown', (e) => {
    if (isAnimating || isInventoryOpen || card !== cardDeck.lastElementChild) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    currentX = 0;
    card.classList.add('swipe-card--dragging');
    try {
      card.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    const currentY = (e.clientY - startY) * 0.25;
    const rotate = currentX * 0.06;

    card.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rotate}deg)`;

    const progress = Math.min(Math.abs(currentX) / 95, 1);
    overlay.style.opacity = String(progress * 0.88);
    overlay.style.transform = `scale(${0.75 + progress * 0.35})`;
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('swipe-card--dragging');

    if (Math.abs(currentX) > 85) {
      completeSwipe(currentX > 0 ? 1 : -1);
    } else {
      card.style.transform = '';
      overlay.style.opacity = '0';
      overlay.style.transform = 'scale(0.7)';
    }
  }

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
}

function getCurrentCritChance() {
  if (swipesSinceCrit >= CONFIG.CRIT_HARD_PITY) {
    return 1;
  }
  if (swipesSinceCrit >= CONFIG.CRIT_MID_PITY_START) {
    return CONFIG.CRIT_MID_PITY_CHANCE;
  }
  if (swipesSinceCrit >= CONFIG.CRIT_SOFT_PITY_START) {
    return CONFIG.CRIT_SOFT_PITY_CHANCE;
  }
  return CONFIG.CRIT_CHANCE;
}

function rollCriticalSwipe() {
  const chance = getCurrentCritChance();
  const isCrit = chance >= 1 || Math.random() < chance;
  if (isCrit) {
    swipesSinceCrit = 0;
  } else {
    swipesSinceCrit += 1;
  }
  return isCrit;
}

function rollMatchChance() {
  swipesSinceMatch += 1;
  const idx = Math.min(swipesSinceMatch - 1, CONFIG.MATCH_CHANCES.length - 1);
  const chance = CONFIG.MATCH_CHANCES[idx] ?? 1;
  const isMatch = chance >= 1 || Math.random() < chance;
  if (isMatch) {
    swipesSinceMatch = 0;
  }
  return isMatch;
}

function rollMatchType() {
  const debugType = CONFIG.DEBUG_MATCH_TYPE;
  if (
    debugType === 'classic' ||
    debugType === 'romantic' ||
    debugType === 'cosmic' ||
    debugType === 'legendary'
  ) {
    return debugType;
  }

  // Сначала проверяем Legendary (2% от выпавших мэтчей)
  if (Math.random() < CONFIG.LEGENDARY_CHANCE) {
    return 'legendary';
  }

  // Остальное распределяем пропорционально между Classic (65%), Romantic (20%) и Cosmic (13%)
  const normalTotal =
    CONFIG.CLASSIC_CHANCE + CONFIG.ROMANTIC_CHANCE + CONFIG.COSMIC_CHANCE;
  if (normalTotal <= 0) {
    return 'classic';
  }

  const r = Math.random() * normalTotal;
  if (r < CONFIG.CLASSIC_CHANCE) return 'classic';
  if (r < CONFIG.CLASSIC_CHANCE + CONFIG.ROMANTIC_CHANCE) return 'romantic';
  return 'cosmic';
}

function triggerMatch(userId, matchedPhoto, specialCard = null) {
  if (activeScreen !== 'swipe') return;

  const matchType = specialCard ? specialCard.matchTheme : rollMatchType();
  stats.matches += 1;
  if (!specialCard && matchType === 'legendary') {
    stats.ssr += 1;
  }

  saveStats(userId);
  checkAchievements(userId);
  syncSkinUnlocks(userId, { silent: false });
  openMatchScreen(matchType, matchedPhoto, specialCard);
}

function completeSwipe(direction) {
  const topCard = cardDeck.lastElementChild;
  if (isAnimating || !topCard) return;

  isAnimating = true;

  const swipedPhoto =
    topCard.dataset.photo ||
    topCard.querySelector('img')?.getAttribute('src') ||
    CONFIG.MATCH_MY_AVATAR;
  const specialCard = topCard.dataset.specialId
    ? getSpecialCardById(topCard.dataset.specialId)
    : null;

  const user = getTelegramUser();
  const isCrit = rollCriticalSwipe();
  const likesDelta = isCrit ? CONFIG.CRIT_BONUS : 1;

  stats.likes += likesDelta;
  if (isCrit) {
    stats.crits += 1;
  }
  saveStats(user?.userId);

  if (specialCard && !skinState.caughtEggs.includes(specialCard.id)) {
    skinState.caughtEggs.push(specialCard.id);
    saveSkins(user?.userId);
  }

  if (isCrit) {
    haptic('heavy');
    playCriticalEffect();
    pulseStatsPill();
  } else {
    haptic('medium');
  }

  checkAchievements(user?.userId);
  syncSkinUnlocks(user?.userId, { silent: false });

  const overlay = topCard.querySelector('.card-heart-overlay');
  overlay.style.opacity = '0.9';
  overlay.style.transform = 'scale(1.1)';
  topCard.style.transform = `translate3d(${direction * 480}px, -24px, 0) rotate(${direction * 22}deg)`;
  topCard.style.opacity = '0';

  setTimeout(() => {
    try {
      topCard.remove();
      cardDeck.prepend(createCardElement());
      updateDeckState();
    } finally {
      isAnimating = false;
    }

    // Если уже запланировано открытие мэтча после крита — не дублируем и не роллим повторно
    if (pendingMatchTimer || activeScreen !== 'swipe') return;

    const shouldTriggerSpecialMatch = Boolean(specialCard);
    if (shouldTriggerSpecialMatch) {
      swipesSinceMatch = 0;
    }

    if (shouldTriggerSpecialMatch || rollMatchChance()) {
      if (isCrit) {
        // Откладываем мэтч, чтобы пользователь успел увидеть эффект CRITICAL!
        pendingMatchTimer = setTimeout(() => {
          pendingMatchTimer = null;
          triggerMatch(user?.userId, swipedPhoto, specialCard);
        }, 520);
      } else {
        triggerMatch(user?.userId, swipedPhoto, specialCard);
      }
    }
  }, 280);
}

btnLeft.addEventListener('click', () => {
  animateHeartButton(btnLeft);
  completeSwipe(-1);
});

btnRight.addEventListener('click', () => {
  animateHeartButton(btnRight);
  completeSwipe(1);
});

// ================= ЭКРАН 3: MATCH + КОНФЕТТИ =================
const matchScreenEl = document.getElementById('screen-match');
const matchMyAvatar = document.getElementById('match-my-avatar');
const matchUserAvatar = document.getElementById('match-user-avatar');
const matchUserAvatarWrap = document.getElementById('match-user-avatar-wrap');
const matchCounterBadge = document.getElementById('match-counter-badge');
const matchSsrBadge = document.getElementById('match-ssr-badge');
const matchTitleEl = document.getElementById('match-title');
const matchSubtitle = document.getElementById('match-subtitle');
const btnContinueSwipe = document.getElementById('btn-continue-swipe');
const btnMatchEquipLeopard = document.getElementById('btn-match-equip-leopard');
const btnMatchBait = document.getElementById('btn-match-bait');

const MATCH_CLASSES = [
  'match--classic',
  'match--romantic',
  'match--cosmic',
  'match--legendary',
  'match--egg-matilda',
  'match--egg-boom'
];
const BACKDROP_CLASSES = [
  'match-backdrop--classic',
  'match-backdrop--romantic',
  'match-backdrop--cosmic',
  'match-backdrop--legendary',
  'match-backdrop--egg-matilda',
  'match-backdrop--egg-boom'
];

function openMatchScreen(matchType = 'classic', matchedPhoto = '', specialCard = null) {
  hideCurrentToast(false);

  // Тема экрана мэтча и полноэкранного фона
  matchScreenEl.classList.remove(...MATCH_CLASSES);
  matchScreenEl.classList.add(`match--${matchType}`);

  matchBackdrop.classList.remove(...BACKDROP_CLASSES);
  matchBackdrop.classList.add(`match-backdrop--${matchType}`, 'match-backdrop--visible');

  const myAvatarSrc = matchedPhoto || CONFIG.MATCH_MY_AVATAR;
  delete matchMyAvatar.dataset.fallbackUsed;
  matchMyAvatar.onerror = () => {
    if (!matchMyAvatar.dataset.fallbackUsed) {
      matchMyAvatar.dataset.fallbackUsed = '1';
      matchMyAvatar.src = CONFIG.MATCH_MY_AVATAR;
    }
  };
  matchMyAvatar.src = myAvatarSrc;
  matchUserAvatarWrap.classList.remove('avatar--fallback');

  const user = getTelegramUser();
  const saved = user ? loadLocalProfile(user.userId) : null;

  // Приоритет для левой аватарки: фото из анкеты -> аватар Telegram -> силуэт человечка
  const userAvatarSrc = saved?.photoThumb || user?.photoUrl || '';

  if (userAvatarSrc) {
    matchUserAvatar.src = userAvatarSrc;
    matchUserAvatar.onerror = () => matchUserAvatarWrap.classList.add('avatar--fallback');
  } else {
    matchUserAvatar.removeAttribute('src');
    matchUserAvatarWrap.classList.add('avatar--fallback');
  }

  const likesWord = pluralize(stats.likes, ['лайк', 'лайка', 'лайков']);
  matchCounterBadge.textContent = `Мэтч #${stats.matches} • ${stats.likes} ${likesWord}`;

  const isLegendary = !specialCard && matchType === 'legendary';
  if (specialCard) {
    matchSsrBadge.textContent = specialCard.badge || 'SECRET';
    matchSsrBadge.hidden = false;
    matchTitleEl.textContent = specialCard.matchTitle || 'SECRET MATCH';
    matchSubtitle.textContent = specialCard.matchSubtitle || CONFIG.MATCH_SUBTITLES[0];
  } else {
    matchSsrBadge.textContent = 'SSR';
    matchSsrBadge.hidden = !isLegendary;
    matchTitleEl.textContent = isLegendary ? 'LEGENDARY MATCH' : "It's a Match!";

    if (isLegendary) {
      matchSubtitle.textContent = CONFIG.LEGENDARY_SUBTITLE;
    } else {
      const subIndex = (stats.matches - 1) % CONFIG.MATCH_SUBTITLES.length;
      matchSubtitle.textContent = CONFIG.MATCH_SUBTITLES[subIndex];
    }
  }

  // Мгновенная награда на LEGENDARY MATCH (леопард) или спец-мэтчах EGGS (фуксия / бомбы)
  let rewardSkinId = '';
  let rewardLabel = '';
  if (isLegendary && skinState.activeHeartSkin !== 'leopard') {
    rewardSkinId = 'leopard';
    rewardLabel = 'Надеть леопардовые сердца';
  } else if (
    specialCard?.rewardSkinId &&
    skinState.activeHeartSkin !== specialCard.rewardSkinId
  ) {
    rewardSkinId = specialCard.rewardSkinId;
    rewardLabel = specialCard.rewardLabel || 'Надеть скин';
  }

  const showSkinReward = Boolean(rewardSkinId);
  if (btnMatchEquipLeopard) {
    btnMatchEquipLeopard.disabled = false;
    btnMatchEquipLeopard.dataset.rewardSkinId = rewardSkinId;
    btnMatchEquipLeopard.textContent = rewardLabel || 'Надеть леопардовые сердца';
    btnMatchEquipLeopard.hidden = !showSkinReward;
  }

  // Мягкий байт заполнить анкету (~28% шанс, только если анкета не заполнена и нет награды-ссылки)
  const shouldShowBait =
    !showSkinReward && !isProfileCompleted && Math.random() < CONFIG.MATCH_REMINDER_CHANCE;
  btnMatchBait.hidden = !shouldShowBait;

  showScreen('match');
  if (isLegendary || specialCard) {
    haptic('heavy');
    setTimeout(() => hapticSuccess(), 120);
  } else {
    hapticSuccess();
  }
  launchConfetti(matchType, specialCard?.confetti || null);
}

btnContinueSwipe.addEventListener('click', () => {
  haptic('light');
  showScreen('swipe');
});

btnMatchBait.addEventListener('click', () => {
  openFormScreen({ allowBack: true });
});

if (btnMatchEquipLeopard) {
  btnMatchEquipLeopard.addEventListener('click', () => {
    const targetSkinId = btnMatchEquipLeopard.dataset.rewardSkinId || 'leopard';
    const user = getTelegramUser();
    if (!skinState.unlockedHearts.includes(targetSkinId)) {
      skinState.unlockedHearts.push(targetSkinId);
    }
    equipHeartSkin(targetSkinId, user?.userId);
    haptic('light');
    btnMatchEquipLeopard.textContent = 'Надето ✓';
    btnMatchEquipLeopard.disabled = true;
  });
}

const brandCreditLink = document.getElementById('brand-credit-link');
if (brandCreditLink) {
  brandCreditLink.addEventListener('click', (e) => {
    haptic('light');
    const user = getTelegramUser();
    stats.prideClicks = Math.max(Number(stats.prideClicks) || 0, 1);
    saveStats(user?.userId);
    checkAchievements(user?.userId);
    syncSkinUnlocks(user?.userId, { silent: false });
    if (tg?.openLink && tg.platform && tg.platform !== 'unknown') {
      e.preventDefault();
      try {
        tg.openLink(brandCreditLink.href);
      } catch (_) {
        window.open(brandCreditLink.href, '_blank', 'noopener,noreferrer');
      }
    }
  });
}

// ================= КОНФЕТТИ ПОД КАЖДЫЙ ТИП МЭТЧА =================
const confettiCanvas = document.getElementById('confetti-canvas');
let confettiRafId = null;

function stopConfetti() {
  if (confettiRafId) {
    cancelAnimationFrame(confettiRafId);
    confettiRafId = null;
  }
  const ctx = confettiCanvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

function launchConfetti(matchType = 'classic', customColors = null) {
  stopConfetti();
  if (prefersReducedMotion) return;

  const ctx = confettiCanvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const palettes = {
    classic: ['#FF4D79', '#FF7AA2', '#2F9BFF', '#60B6FF', '#0E1116', '#FFFFFF'],
    romantic: ['#FF4D79', '#FF9DB8', '#FFC2D4', '#F32659', '#FFFFFF'],
    cosmic: ['#2F9BFF', '#9B8CFF', '#C4B5FD', '#7DD3FC', '#FFFFFF'],
    legendary: ['#FF9DB8', '#9FD3FF', '#D6B8FF', '#F5D78E', '#FFEAB0', '#FFFFFF']
  };

  const colors = Array.isArray(customColors) && customColors.length > 0
    ? customColors
    : (palettes[matchType] || palettes.classic);
  const isSpecialConfetti = matchType === 'legendary' || Boolean(customColors);
  const count = isSpecialConfetti ? 105 : 65;
  const decay = isSpecialConfetti ? 0.011 : 0.014;

  const pieces = Array.from({ length: count }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 90,
    y: window.innerHeight * 0.4,
    vx: (Math.random() - 0.5) * (matchType === 'legendary' ? 13 : 11),
    vy: -Math.random() * (matchType === 'legendary' ? 12.5 : 11) - 4,
    size: Math.random() * 6 + 5,
    shape: matchType === 'cosmic' && Math.random() < 0.45 ? 'circle' : 'rect',
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.22,
    life: 1
  }));

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = false;

    pieces.forEach((p) => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vRot;
      p.life -= decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      ctx.restore();
    });

    if (alive) {
      confettiRafId = requestAnimationFrame(tick);
    } else {
      confettiRafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  confettiRafId = requestAnimationFrame(tick);
}

// ================= СТАРТ =================
function bootstrap() {
  syncPhotosFromGitHub();
  applyHeartSkin();
  applyBgSkin();
  renderInventoryHearts();
  renderInventoryBgs();

  const user = getTelegramUser();
  if (!user) return;

  loadStats(user.userId);
  loadUnlockedAchievements(user.userId);
  loadSkins(user.userId);

  let localDone = false;
  let localSkipped = false;

  try {
    localDone = localStorage.getItem(getLocalKey('done', user.userId)) === '1';
    localSkipped = localStorage.getItem(getLocalKey('skipped', user.userId)) === '1';
  } catch (_) {}

  if (localDone) {
    isProfileCompleted = true;
    initInfiniteDeck();
    showScreen('swipe');
    return;
  }

  if (localSkipped) {
    isProfileSkipped = true;
    initInfiniteDeck();
    showScreen('swipe');
    showRevisitToast();
  }

  // Сверяем с облаком Telegram (если анкету заполнили или пропустили с другого устройства)
  try {
    if (!tg?.CloudStorage) return;

    tg.CloudStorage.getItem(CONFIG.STORAGE_KEY, (err, doneVal) => {
      if (!err && doneVal === '1') {
        markProfileCompleted(user.userId);
        initInfiniteDeck();
        showScreen('swipe');
        return;
      }

      if (localSkipped) return;

      tg.CloudStorage.getItem(SKIPPED_CLOUD_KEY, (skipErr, skipVal) => {
        if (!skipErr && skipVal === '1' && !isProfileCompleted && !userInteractedWithForm) {
          isProfileSkipped = true;
          try {
            localStorage.setItem(getLocalKey('skipped', user.userId), '1');
          } catch (_) {}
          initInfiniteDeck();
          showScreen('swipe');
          showRevisitToast();
        }
      });
    });
  } catch (_) {}
}

bootstrap();
