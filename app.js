// ================= CONFIG (всё правится здесь) =================
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbzzBXYjHbcRuJtCjRTnLhGcUTL_GrVsGF8mAco0iMDYQNEPh6wXds_uv0--H4EATFqAjA/exec',
  CARDS: [
    { photo: './1.jpg', caption: 'Я реально не бот' },
    { photo: './2.jpg', caption: 'я не честно не бот' },
    { photo: './3.jpg', caption: 'последний шанс передумать' },
    { photo: './4.jpg', caption: 'от меня не убежишь)' }
  ],
  MATCH_MY_AVATAR: './1.jpg',
  MATCH_CHANCE: 0.35, // шанс поймать мэтч (0.35 = 35%)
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

// ================= ПАМЯТЬ (АНКЕТА + СЧЁТЧИКИ) =================
function getLocalKey(suffix, userId) {
  return `${CONFIG.STORAGE_KEY}_${suffix}_${userId}`;
}

function saveLocalProfile(userId, profile) {
  try {
    localStorage.setItem(getLocalKey('profile', userId), JSON.stringify(profile));
  } catch (_) {
    // Если вдруг не влезла миниатюра — сохраняем хотя бы текст
    try {
      const { photoThumb, ...textOnly } = profile;
      localStorage.setItem(getLocalKey('profile', userId), JSON.stringify(textOnly));
    } catch (_) {}
  }
}

function loadLocalProfile(userId) {
  try {
    const raw = localStorage.getItem(getLocalKey('profile', userId));
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function markProfileCompleted(userId) {
  try {
    localStorage.setItem(getLocalKey('done', userId), '1');
  } catch (_) {}

  try {
    tg?.CloudStorage?.setItem(CONFIG.STORAGE_KEY, '1');
  } catch (_) {}
}

let stats = { likes: 0, matches: 0 };

function loadStats(userId) {
  try {
    const raw = localStorage.getItem(getLocalKey('stats', userId));
    if (raw) {
      const parsed = JSON.parse(raw);
      stats.likes = Number(parsed.likes) || 0;
      stats.matches = Number(parsed.matches) || 0;
    }
  } catch (_) {}
  renderStats();
}

function saveStats(userId) {
  renderStats();
  if (!userId) return;
  try {
    localStorage.setItem(getLocalKey('stats', userId), JSON.stringify(stats));
  } catch (_) {}
}

const statLikesEl = document.getElementById('stat-likes');
const statMatchesEl = document.getElementById('stat-matches');

function renderStats() {
  statLikesEl.textContent = String(stats.likes);
  statMatchesEl.textContent = String(stats.matches);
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

// ================= ЭКРАН 1: АНКЕТА И РЕДАКТИРОВАНИЕ =================
const form = document.getElementById('profile-form');
const formTitle = document.getElementById('form-title');
const btnBackForm = document.getElementById('btn-back-form');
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

function openEditForm() {
  const user = getTelegramUser();
  const saved = user ? loadLocalProfile(user.userId) : null;

  isEditMode = true;
  formError.textContent = '';
  formTitle.textContent = 'Редактировать';
  btnSubmitLabel.textContent = 'Сохранить';
  btnBackForm.hidden = false;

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

  haptic('light');
  showScreen('form');
}

btnEditProfile.addEventListener('click', openEditForm);

btnBackForm.addEventListener('click', () => {
  haptic('light');
  showScreen('swipe');
});

inputPhoto.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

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
const progressBar = document.getElementById('progress-bar');
const cardDeck = document.getElementById('card-deck');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');

let currentIndex = 0;
let isAnimating = false;
let swipesSinceMatch = 0;
let cardUid = 0;
let deckInitialized = false;

function initInfiniteDeck() {
  if (deckInitialized) return;
  deckInitialized = true;

  progressBar.innerHTML = '';
  cardDeck.innerHTML = '';

  CONFIG.CARDS.forEach(() => {
    const pill = document.createElement('div');
    pill.className = 'progress-pill';
    progressBar.appendChild(pill);
  });

  for (let offset = 2; offset >= 0; offset--) {
    const idx = (currentIndex + offset) % CONFIG.CARDS.length;
    cardDeck.appendChild(createCardElement(idx));
  }

  updateDeckState();
}

function createCardElement(cardIndex) {
  const item = CONFIG.CARDS[cardIndex];
  const uid = ++cardUid;
  const card = document.createElement('div');
  card.className = 'swipe-card';
  card.innerHTML = `
    <img src="${item.photo}" alt="" draggable="false" />
    <div class="card-gradient"></div>
    <div class="card-caption">${item.caption}</div>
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
  attachDragEvents(card);
  return card;
}

function updateDeckState() {
  const pills = progressBar.querySelectorAll('.progress-pill');
  pills.forEach((pill, i) => {
    pill.classList.toggle('progress-pill--done', i < currentIndex);
    pill.classList.toggle('progress-pill--active', i === currentIndex);
  });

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
    currentIndex = (currentIndex + 1) % CONFIG.CARDS.length;

    const nextBackIdx = (currentIndex + 2) % CONFIG.CARDS.length;
    cardDeck.prepend(createCardElement(nextBackIdx));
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

function openMatchScreen() {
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

  showScreen('match');
  hapticSuccess();
  launchConfetti();
}

btnContinueSwipe.addEventListener('click', () => {
  haptic('light');
  showScreen('swipe');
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
  const user = getTelegramUser();
  if (!user) return;

  loadStats(user.userId);

  try {
    if (localStorage.getItem(getLocalKey('done', user.userId)) === '1') {
      initInfiniteDeck();
      showScreen('swipe');
      return;
    }
  } catch (_) {}

  try {
    if (tg?.CloudStorage) {
      tg.CloudStorage.getItem(CONFIG.STORAGE_KEY, (err, value) => {
        if (!err && value === '1') {
          try {
            localStorage.setItem(getLocalKey('done', user.userId), '1');
          } catch (_) {}
          initInfiniteDeck();
          showScreen('swipe');
        }
      });
    }
  } catch (_) {}
}

bootstrap();
