// ================= CONFIG (всё правится здесь) =================
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzzBXYjHbcRuJtCjRTnLhGcUTL_GrVsGF8mAco0iMDYQNEPh6wXds_uv0--H4EATFqAjA/exec',
  GITHUB_PHOTOS_API: 'https://api.github.com/repos/vJAIMARRv/hearts/contents?ref=main',
  PHOTOS_CACHE_KEY: 'photos_cache_v1',
  PHOTOS_CACHE_TTL_MS: 20 * 60 * 1000,
  FALLBACK_PHOTOS: ['./1.jpg', './2.jpg', './3.jpg', './4.jpg'],
  MATCH_MY_AVATAR: './1.jpg',
  AGE: 20,
  NAMES: [
    'Тимофей',
    'Тимоха',
    'Тима',
    'Тимоша',
    'Тим',
    'Тимофейчик',
    'Тимофей Бабахов',
    'Timothy',
    'Tim',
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
  MATCH_CHANCE: 0.35, // рандомный мэтч на 2–4 свайпе, первый после мэтча всегда без мэтча
  MATCH_REMINDER_CHANCE: 0.28, // шанс мягкого байта на экране мэтча, если анкета пропущена
  REVISIT_TOAST_MS: 4200, // длительность показа тоста при перезаходе
  MATCH_SUBTITLES: [
    'Совпадение было неизбежно',
    'Опять я, сюрприз',
    '100% — это уже судьба',
    'Попытка убежать не засчитана'
  ],
  PHOTO_MAX_SIDE: 1080,
  PHOTO_QUALITY: 0.78,
  STORAGE_KEY: 'profile_done_v1',
  ALLOW_BROWSER_TEST: false
};
// ===============================================================

const tg = window.Telegram?.WebApp;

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

function preloadUpcomingPhotos(count = 3) {
  photoBag.peek(count).forEach(preloadImage);
}

async function syncPhotosFromGitHub() {
  preloadImage(CONFIG.MATCH_MY_AVATAR);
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
      .map((file) => `./${encodeURIComponent(file.name)}`);

    if (photos.length > 0) {
      writeCachedPhotos(photos);
      photoBag.updateItems(photos);
      preloadUpcomingPhotos(3);
    }
  } catch (_) {
    // Тихо остаёмся на FALLBACK_PHOTOS при ошибке сети или лимите API
  }
}

// ================= ПАМЯТЬ (АНКЕТА, ПРОПУСК И СЧЁТЧИКИ) =================
const SKIPPED_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_skipped`;
const STATS_CLOUD_KEY = `${CONFIG.STORAGE_KEY}_stats`;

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
  hideRevisitToast();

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

let stats = { likes: 0, matches: 0 };
let statsSyncTimer = null;

const statLikesEl = document.getElementById('stat-likes');
const statMatchesEl = document.getElementById('stat-matches');

function renderStats() {
  statLikesEl.textContent = String(stats.likes);
  statMatchesEl.textContent = String(stats.matches);
}

function loadStats(userId) {
  if (userId) {
    try {
      const raw = localStorage.getItem(getLocalKey('stats', userId));
      if (raw) {
        const parsed = JSON.parse(raw);
        stats.likes = Number(parsed.likes) || 0;
        stats.matches = Number(parsed.matches) || 0;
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
        if (userId) {
          localStorage.setItem(getLocalKey('stats', userId), JSON.stringify(stats));
        }
        renderStats();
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

// ================= НАВИГАЦИЯ ЭКРАНОВ =================
const screens = {
  form: document.getElementById('screen-form'),
  swipe: document.getElementById('screen-swipe'),
  match: document.getElementById('screen-match')
};

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle('screen--active', key === name);
  });
}

// ================= НЕНАВЯЗЧИВЫЙ ТОСТ ПРИ ПЕРЕЗАХОДЕ =================
const revisitToast = document.getElementById('revisit-toast');
let toastHideTimer = null;
let toastCleanupTimer = null;

function showRevisitToast() {
  if (isProfileCompleted) return;

  clearTimeout(toastHideTimer);
  clearTimeout(toastCleanupTimer);

  revisitToast.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      revisitToast.classList.add('revisit-toast--visible');
    });
  });

  toastHideTimer = setTimeout(() => {
    hideRevisitToast();
  }, CONFIG.REVISIT_TOAST_MS);
}

function hideRevisitToast() {
  clearTimeout(toastHideTimer);
  clearTimeout(toastCleanupTimer);
  revisitToast.classList.remove('revisit-toast--visible');
  toastCleanupTimer = setTimeout(() => {
    if (!revisitToast.classList.contains('revisit-toast--visible')) {
      revisitToast.hidden = true;
    }
  }, 300);
}

revisitToast.addEventListener('click', () => {
  hideRevisitToast();
  openFormScreen({ allowBack: true });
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
  // Ссылку «пропустить» показываем только при первом входе, когда нет кнопки «←»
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
  hideRevisitToast();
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

// ================= ЭКРАН 2: БЕСКОНЕЧНАЯ КОЛОДА =================
const cardDeck = document.getElementById('card-deck');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');

let isAnimating = false;
let swipesSinceMatch = 0;
let cardUid = 0;
let deckInitialized = false;

function initInfiniteDeck() {
  if (deckInitialized) return;
  deckInitialized = true;

  cardDeck.innerHTML = '';

  // Держим в DOM 3 карточки: верхнюю (последний ребёнок) + 2 под ней
  for (let i = 0; i < 3; i++) {
    cardDeck.prepend(createCardElement());
  }

  updateDeckState();
  preloadUpcomingPhotos(3);
}

function createCardElement() {
  const photo = photoBag.next();
  const name = nameBag.next();
  const phrase = phraseBag.next();
  const uid = ++cardUid;

  preloadUpcomingPhotos(3);

  const card = document.createElement('div');
  card.className = 'swipe-card';
  card.innerHTML = `
    <img alt="" draggable="false" />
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
  imgEl.src = photo;
  imgEl.onerror = () => {
    if (!imgEl.dataset.fallbackUsed) {
      imgEl.dataset.fallbackUsed = '1';
      imgEl.src = CONFIG.FALLBACK_PHOTOS[0];
    }
  };

  card.querySelector('.card-name').textContent = name;
  card.querySelector('.card-age').textContent = String(CONFIG.AGE);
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
    if (isAnimating || card !== cardDeck.lastElementChild) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    currentX = 0;
    card.classList.add('swipe-card--dragging');
    card.setPointerCapture(e.pointerId);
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

function completeSwipe(direction) {
  const topCard = cardDeck.lastElementChild;
  if (isAnimating || !topCard) return;

  isAnimating = true;
  haptic('medium');

  const user = getTelegramUser();
  stats.likes++;
  saveStats(user?.userId);

  const overlay = topCard.querySelector('.card-heart-overlay');
  overlay.style.opacity = '0.9';
  overlay.style.transform = 'scale(1.1)';
  topCard.style.transform = `translate3d(${direction * 480}px, -24px, 0) rotate(${direction * 22}deg)`;
  topCard.style.opacity = '0';

  setTimeout(() => {
    topCard.remove();
    cardDeck.prepend(createCardElement());
    updateDeckState();

    isAnimating = false;

    swipesSinceMatch++;
    const isMatch =
      swipesSinceMatch >= 2 &&
      (Math.random() < CONFIG.MATCH_CHANCE || swipesSinceMatch >= 4);

    if (isMatch) {
      swipesSinceMatch = 0;
      stats.matches++;
      saveStats(user?.userId);
      openMatchScreen();
    }
  }, 280);
}

btnLeft.addEventListener('click', () => completeSwipe(-1));
btnRight.addEventListener('click', () => completeSwipe(1));

// ================= ЭКРАН 3: MATCH + КОНФЕТТИ =================
const matchMyAvatar = document.getElementById('match-my-avatar');
const matchUserAvatar = document.getElementById('match-user-avatar');
const matchUserAvatarWrap = document.getElementById('match-user-avatar-wrap');
const matchCounterBadge = document.getElementById('match-counter-badge');
const matchSubtitle = document.getElementById('match-subtitle');
const btnContinueSwipe = document.getElementById('btn-continue-swipe');
const btnMatchBait = document.getElementById('btn-match-bait');

function openMatchScreen() {
  hideRevisitToast();
  matchMyAvatar.src = CONFIG.MATCH_MY_AVATAR;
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

  const subIndex = (stats.matches - 1) % CONFIG.MATCH_SUBTITLES.length;
  matchSubtitle.textContent = CONFIG.MATCH_SUBTITLES[subIndex];

  // Мягкий байт заполнить анкету (~28% шанс, только если анкета ещё не заполнена)
  const shouldShowBait = !isProfileCompleted && Math.random() < CONFIG.MATCH_REMINDER_CHANCE;
  btnMatchBait.hidden = !shouldShowBait;

  showScreen('match');
  hapticSuccess();
  launchConfetti();
}

btnContinueSwipe.addEventListener('click', () => {
  haptic('light');
  showScreen('swipe');
});

btnMatchBait.addEventListener('click', () => {
  openFormScreen({ allowBack: true });
});

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.scale(dpr, dpr);

  const colors = ['#FF4D79', '#FF7AA2', '#2F9BFF', '#60B6FF', '#0E1116', '#FFFFFF'];
  const pieces = Array.from({ length: 65 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 80,
    y: window.innerHeight * 0.42,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 4,
    size: Math.random() * 6 + 5,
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
      p.vy += 0.34;
      p.rot += p.vRot;
      p.life -= 0.014;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });

    if (alive) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  requestAnimationFrame(tick);
}

// ================= СТАРТ =================
function bootstrap() {
  syncPhotosFromGitHub();

  const user = getTelegramUser();
  if (!user) return;

  loadStats(user.userId);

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
