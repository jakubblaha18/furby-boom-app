/**
 * Furby Boom! Interactive Companion App
 * Full touch & mouse drag gameplay across every room (Pet/Tickle, Drag-to-Feed,
 * 3-Step Bath: Soap -> Rinse -> Dry, 4-Step Potty, Finger X-Ray Scanner + Spoon Cure,
 * Interactive Egg Cracking) + real GeneralPlus ComAir ultrasonic commands.
 */

const STORAGE_KEY = 'furby_boom_state_v1';

const FOODS = [
  { id: 'pizza', emoji: '🍕', name: 'Pizza', cat: 'savory', cmd: 353, tasty: true, hunger: 22, furbish: 'Kah-oo-tye! Mňam!' },
  { id: 'burger', emoji: '🍔', name: 'Burger', cat: 'savory', cmd: 353, tasty: true, hunger: 24, furbish: 'Dah-ah-tah! Mňamka!' },
  { id: 'fries', emoji: '🍟', name: 'Hranolky', cat: 'savory', cmd: 352, tasty: true, hunger: 16, furbish: 'Křup křup! Super!' },
  { id: 'taco', emoji: '🌮', name: 'Taco', cat: 'savory', cmd: 350, tasty: true, hunger: 18, furbish: 'Ooh! Pálí ale dobrý!' },
  { id: 'sushi', emoji: '🍣', name: 'Sushi', cat: 'savory', cmd: 352, tasty: true, hunger: 16, furbish: 'Mňam mňam!' },
  { id: 'hotdog', emoji: '🌭', name: 'Párek', cat: 'savory', cmd: 350, tasty: true, hunger: 18, furbish: 'Yum-yum!' },
  { id: 'spaghetti', emoji: '🍝', name: 'Špagety', cat: 'savory', cmd: 354, tasty: true, hunger: 20, furbish: 'Srrrk! Mňam špagety!' },
  { id: 'beans', emoji: '🫘', name: 'Fazole', cat: 'savory', cmd: 372, tasty: true, hunger: 16, furbish: 'Ooh! Fazolky!' },

  { id: 'cake', emoji: '🍰', name: 'Dortík', cat: 'sweet', cmd: 353, tasty: true, hunger: 18, furbish: 'Kah may-may dortík!' },
  { id: 'donut', emoji: '🍩', name: 'Kobliha', cat: 'sweet', cmd: 352, tasty: true, hunger: 15, furbish: 'Sladká mňamka!' },
  { id: 'icecream', emoji: '🍦', name: 'Zmrzlina', cat: 'sweet', cmd: 400, tasty: true, hunger: 14, furbish: 'Brrr! Osvěžující!' },
  { id: 'cookie', emoji: '🍪', name: 'Sušenka', cat: 'sweet', cmd: 352, tasty: true, hunger: 12, furbish: 'Křupavá sušenka!' },
  { id: 'lollipop', emoji: '🍭', name: 'Lízátko', cat: 'sweet', cmd: 350, tasty: true, hunger: 10, furbish: 'Sladkééé!' },
  { id: 'chocolate', emoji: '🍫', name: 'Čokoláda', cat: 'sweet', cmd: 353, tasty: true, hunger: 16, furbish: 'Nejlepší mňamka!' },
  { id: 'smoothie', emoji: '🥤', name: 'Koktejl', cat: 'sweet', cmd: 355, tasty: true, hunger: 14, furbish: 'Srrrk! Výborný drink!' },

  { id: 'strawberry', emoji: '🍓', name: 'Jahoda', cat: 'fresh', cmd: 352, tasty: true, hunger: 12, furbish: 'Sladká jahůdka!' },
  { id: 'watermelon', emoji: '🍉', name: 'Meloun', cat: 'fresh', cmd: 400, tasty: true, hunger: 15, furbish: 'Šťavnatý meloun!' },
  { id: 'apple', emoji: '🍎', name: 'Jablko', cat: 'fresh', cmd: 350, tasty: true, hunger: 13, furbish: 'Zdravé křupnutí!' },
  { id: 'banana', emoji: '🍌', name: 'Banán', cat: 'fresh', cmd: 352, tasty: true, hunger: 14, furbish: 'Banánový ráj!' },
  { id: 'carrot', emoji: '🥕', name: 'Mrkev', cat: 'fresh', cmd: 350, tasty: true, hunger: 12, furbish: 'Křup! Pro oči!' },
  { id: 'juice', emoji: '🧃', name: 'Džusík', cat: 'fresh', cmd: 355, tasty: true, hunger: 12, furbish: 'Áááh, osvěžení!' },

  { id: 'sock', emoji: '🧦', name: 'Ponožka', cat: 'crazy', cmd: 416, tasty: false, hunger: 5, furbish: 'Bleee! Smradlavá ponožka!' },
  { id: 'chili', emoji: '🌶️', name: 'Chilli', cat: 'crazy', cmd: 416, tasty: false, hunger: 6, furbish: 'ÁÁÁ! Hoří mi zobák!' },
  { id: 'bug', emoji: '🪲', name: 'Brouček', cat: 'crazy', cmd: 416, tasty: false, hunger: 6, furbish: 'Fujtajbl! Ten lechtá!' },
  { id: 'shoe', emoji: '👟', name: 'Teniska', cat: 'crazy', cmd: 416, tasty: false, hunger: 4, furbish: 'Blee! Tvrdá bota!' },
  { id: 'onion', emoji: '🧅', name: 'Cibule', cat: 'crazy', cmd: 416, tasty: false, hunger: 6, furbish: 'Bééé, pálí mě oči!' },
  { id: 'cheese', emoji: '🧀', name: 'Smraďoch', cat: 'crazy', cmd: 864, tasty: true, hunger: 14, furbish: 'Krkkk! Silný sýr!' },
  { id: 'bone', emoji: '🍗', name: 'Kostička', cat: 'crazy', cmd: 356, tasty: false, hunger: 4, furbish: 'Au! Tvrdá kost!' },
  { id: 'tp', emoji: '🧻', name: 'Toaleťák', cat: 'crazy', cmd: 417, tasty: false, hunger: 3, furbish: 'Bleee! To není k jídlu!' }
];

const REMOTE_ACTIONS = [
  { cmd: 863, icon: '😂', label: 'Smích', color: 'btn-yellow', eye: 'happy', say: ['Hee-hee-hee!', 'Furby se směje!'] },
  { cmd: 868, icon: '🎵', label: 'Zpěv', color: 'btn-pink', eye: 'hearts', say: ['La-la-laa!', 'Furby ti zpívá písničku!'] },
  { cmd: 721, icon: '🎶', label: 'Písnička A', color: 'btn-pink', eye: 'hearts', say: ['La-la-laa!', 'Furby zpívá písničku A!'] },
  { cmd: 722, icon: '🎼', label: 'Písnička B', color: 'btn-purple', eye: 'hearts', say: ['Doo-dah-dee!', 'Furby zpívá písničku B!'] },
  { cmd: 723, icon: '🎤', label: 'Písnička C', color: 'btn-cyan', eye: 'hearts', say: ['Sha-la-la!', 'Furby zpívá písničku C!'] },
  { cmd: 724, icon: '🎸', label: 'Písnička D', color: 'btn-orange', eye: 'hearts', say: ['Wah-wah-wee!', 'Furby zpívá písničku D!'] },
  { cmd: 869, icon: '🗣️', label: 'Povídej', color: 'btn-purple', eye: 'normal', say: ['Kah-noo-lah!', 'Furby si chce povídat!'] },
  { cmd: 866, icon: '😻', label: 'Vrnění', color: 'btn-pink', eye: 'hearts', say: ['Prrrrr...', 'Furby blaženě vrní!'] },
  { cmd: 882, icon: '🥰', label: 'Pochvala', color: 'btn-pink', eye: 'hearts', say: ['Nice good!', 'Furby spokojeně vrní!'] },
  { cmd: 864, icon: '💨', label: 'Říhnutí', color: 'btn-orange', eye: 'happy', say: ['Krkkk! Oups!', 'Pardon, to bylo po jídle!'] },
  { cmd: 865, icon: '💩', label: 'Prdnutí', color: 'btn-green', eye: 'happy', say: ['Pffft! Hee-hee!', 'Kdo to byl?!'] },
  { cmd: 867, icon: '🤧', label: 'Kýchnutí', color: 'btn-cyan', eye: 'dizzy', say: ['Hepčííík!', 'Na zdraví, Furby!'] },
  { cmd: 887, icon: '😱', label: 'Leknutí', color: 'btn-orange', eye: 'dizzy', say: ['Ááááh!!', 'Furby se lekl!'] },
  { cmd: 889, icon: '🥳', label: 'Ahh-tahoo!', color: 'btn-yellow', eye: 'happy', say: ['Ahh-tahoo!', 'Furby jásá!'] },
  { cmd: 880, icon: '😒', label: 'Nelibost', color: 'btn-green', eye: 'normal', say: ['Booo!', 'Tohle se mu nelíbí!'] },
  { cmd: 718, icon: '🥱', label: 'Zívnutí', color: 'btn-purple', eye: 'sleep', say: ['Ááááách...', 'Furby zívá!'] },
  { cmd: 862, icon: '😴', label: 'Spánek', color: 'btn-purple', eye: 'sleep', say: ['Way-loh... Zzz', 'Furby jde na chvilku spát.'] },
  { cmd: 813, icon: '🎭', label: 'Osobnost?', color: 'btn-cyan', eye: 'normal', say: ['Kah-toh?', 'Ptám se Furbyho na osobnost (813)!'] },
  { cmd: 820, icon: '📡', label: 'Probudit', color: 'btn-green', eye: 'normal', say: ['Kah-toh!', 'Poslán signál Keep-Alive (820)!'] }
];

const FURBISH_DICT = [
  ['Kah', 'Já / Mě'],
  ['U-nye', 'Ty / Tobě'],
  ['Kah may-may u-nye', 'Mám tě rád!'],
  ['Dah-ay-loh-oo-tye', 'Dobré ráno!'],
  ['Way-loh', 'Spánek / Spát'],
  ['Ah-tah', 'Jídlo / Krmit'],
  ['Noo-lah', 'Kamarád'],
  ['Kah-toh', 'Ahoj / Jsem tady!'],
  ['Dah-boh-bay', 'Hra / Hrát si'],
  ['Nee-tye', 'Lechtat / Pohladit'],
  ['Boo', 'Ne / Přestaň'],
  ['E-day', 'Dobrý / Super!']
];

const ILLNESSES = [
  { name: 'Furbylitida 🦠', icon: '🦠', desc: 'V bříšku se schovává bacil!' },
  { name: 'Ponožková škytavka 🧦', icon: '🧦', desc: 'Spolkl tajně levou ponožku!' },
  { name: 'Disko horečka 🪩', icon: '🪩', desc: 'Moc tancoval a potřebuje vitamín!' },
  { name: 'Lechtací rýma 🤧', icon: '🤧', desc: 'Šimrá ho v zobáčku!' }
];

const FURBLING_STYLES = [
  { name: 'Proužek Jr.', bg: 'linear-gradient(135deg, #ff2e93, #231f20)', emoji: '🐣' },
  { name: 'Sluníčko', bg: 'linear-gradient(135deg, #ffe600, #ff8c00)', emoji: '🌟' },
  { name: 'Zebra', bg: 'linear-gradient(135deg, #ffffff, #374151)', emoji: '🦓' },
  { name: 'Modrásek', bg: 'linear-gradient(135deg, #00d2ff, #3b82f6)', emoji: '💎' },
  { name: 'Duha', bg: 'linear-gradient(135deg, #ff5ca8, #ffe600, #38bdf8)', emoji: '🌈' },
  { name: 'Galaxie', bg: 'linear-gradient(135deg, #7c3aed, #ec4899)', emoji: '✨' }
];

const FURBY_PROFILES = {
  boom: { img: './assets/furby_hero.png', defaultName: 'Proužek', label: 'Furby Boom (2013)' },
  f2012: { img: './assets/furby_2012.png', defaultName: 'Růženka', label: 'Furby (2012)' }
};

const DEFAULT_STATE = {
  activeFurby: 'boom',
  names: { boom: 'Proužek', f2012: 'Růženka' },
  name: 'Proužek',
  level: 1,
  xp: 20,
  eggsReady: 1,
  hunger: 78,
  clean: 60,
  toilet: 65,
  health: 75,
  hat: '',
  glasses: '',
  furblings: [
    { name: 'Proužek Jr.', bg: 'linear-gradient(135deg, #ff2e93, #231f20)', emoji: '🐣' }
  ]
};

let state = loadState();
const comair = new window.FurbyComAir();

let currentRoom = 'home';
let eyeTimeout = null;
let lastRubTime = 0;
let lastCmdTime = 0;

// Interactive Bath & Grooming State (Soap -> Rinse -> Dry + Brush Teeth + Comb Fur)
const bath = {
  sub: 'wash',    // wash | groom
  tool: 'sponge', // sponge | shower | towel | dryer | brush | comb
  foam: 0,        // 0..100
  wet: 0,         // 0..100
  teeth: 0,       // 0..100
  comb: 0,        // 0..100
  wasRinsed: false,
  completed: false
};

// Interactive Toilet State (4 Steps: Hold Poop -> Wipe -> Flush -> Spray)
const toilet = {
  step: 1,        // 1=poop, 2=wipe, 3=flush, 4=spray
  poopProg: 0,
  wipeProg: 0,
  sprayProg: 0,
  tool: null,     // paper | spray
  holdInterval: null
};

// Interactive X-Ray State (3 Steps: Finger Scan -> Mix 3 -> Spoon Feed)
const xray = {
  step: 1,        // 1=scan, 2=mix, 3=spoon, 4=done
  scanProg: 0,
  targetX: 0.5,
  targetY: 0.62,
  illness: ILLNESSES[0],
  mix: []
};

// Interactive Egg Hatching State
const egg = {
  active: false,
  taps: 0,
  needed: 8
};

// Dragging Food State
let draggingFood = null;
let dragMoved = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (_) {}
  return { ...DEFAULT_STATE, furblings: [...DEFAULT_STATE.furblings] };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

const els = {
  furbyName: document.getElementById('furbyNameDisplay'),
  levelBadge: document.getElementById('levelBadge'),
  connectBtn: document.getElementById('connectBtn'),
  connectLabel: document.getElementById('connectLabel'),
  signalBanner: document.getElementById('signalBanner'),
  signalText: document.getElementById('signalText'),
  soundRings: document.getElementById('soundRings'),
  furbyWrap: document.getElementById('furbyWrap'),
  furbyHeroImg: document.getElementById('furbyHeroImg'),
  accHat: document.getElementById('accHat'),
  accGlasses: document.getElementById('accGlasses'),
  lampBtn: document.getElementById('lampBtn'),
  speechFurbish: document.getElementById('speechFurbish'),
  speechCzech: document.getElementById('speechCzech'),
  flyingLayer: document.getElementById('flyingLayer'),
  foamLayer: document.getElementById('foamLayer'),
  wetLayer: document.getElementById('wetLayer'),
  dirtOverlay: document.getElementById('dirtOverlay'),
  moodSticker: document.getElementById('moodSticker'),
  showerFx: document.getElementById('showerFx'),
  showerCurtain: document.getElementById('showerCurtain'),
  poopDropLayer: document.getElementById('poopDropLayer'),
  flushVortex: document.getElementById('flushVortex'),
  xrayLens: document.getElementById('xrayLens'),
  xrayHiddenTarget: document.getElementById('xrayHiddenTarget'),
  eggStageProp: document.getElementById('eggStageProp'),
  bigEgg: document.getElementById('bigEgg'),
  eggCrackHint: document.getElementById('eggCrackHint'),
  toolCursor: document.getElementById('activeToolCursor'),
  foodGrid: document.getElementById('foodGrid'),
  remoteGrid: document.getElementById('remoteGrid'),
  dictList: document.getElementById('dictList'),
  furblingsGrid: document.getElementById('furblingsGrid')
};

comair.onTransmitStateChange = (active, item) => {
  if (active && item) {
    els.signalBanner.classList.remove('hidden');
    els.signalText.textContent = `Vysílám #${item.command}${item.label ? ' (' + item.label + ')' : ''}`;
    els.soundRings.classList.add('active');
  } else {
    els.signalBanner.classList.add('hidden');
    els.soundRings.classList.remove('active');
  }
};

function sendCmdThrottled(cmd, label, cooldownMs = 2400) {
  const now = Date.now();
  if (now - lastCmdTime >= cooldownMs) {
    lastCmdTime = now;
    comair.sendCommand(cmd, label);
  }
}

function setEyes(mode, durationMs = 2400) {
  const stickerMap = { normal: '', hearts: '😍', sleep: '💤', dizzy: '😵‍💫', happy: '😆' };
  const icon = stickerMap[mode] || '';
  if (icon) {
    els.moodSticker.textContent = icon;
    els.moodSticker.classList.remove('hidden');
  } else {
    els.moodSticker.classList.add('hidden');
  }
  if (eyeTimeout) clearTimeout(eyeTimeout);
  if (mode !== 'normal' && durationMs > 0) {
    eyeTimeout = setTimeout(() => setEyes('normal', 0), durationMs);
  }
}

function bounceFurby() {
  els.furbyWrap.classList.remove('bounce');
  void els.furbyWrap.offsetWidth;
  els.furbyWrap.classList.add('bounce');
}

function say(furbish, czech) {
  els.speechFurbish.textContent = furbish;
  els.speechCzech.textContent = czech;
}

function clampStat(val) {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function spawnParticles(emojis = ['❤️', '⭐', '✨'], count = 6) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'particle-pop';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = `${34 + Math.random() * 32}%`;
    p.style.top = `${38 + Math.random() * 28}%`;
    p.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 95)}px`);
    p.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 60)}deg`);
    els.flyingLayer.appendChild(p);
    setTimeout(() => p.remove(), 980);
  }
}

function addXp(amount) {
  state.xp += amount;
  while (state.xp >= 100) {
    state.xp -= 100;
    state.level += 1;
    state.eggsReady += 1;
    comair.playSfx('fanfare');
    spawnParticles(['🎉', '🥚', '⭐', '💖'], 10);
    say('E-day! Nový level!', `Level ${state.level}! Získal jsi nové vajíčko 🥚!`);
  }
  saveState();
  renderStats();
}

function renderStats() {
  const key = state.activeFurby || 'boom';
  const currentName = (state.names && state.names[key]) || state.name || FURBY_PROFILES[key].defaultName;
  els.furbyName.textContent = currentName;
  els.furbyHeroImg.src = FURBY_PROFILES[key].img;
  els.levelBadge.textContent = `LVL ${state.level}`;

  document.getElementById('valHunger').textContent = `${state.hunger}%`;
  document.getElementById('barHunger').style.width = `${state.hunger}%`;
  document.getElementById('valClean').textContent = `${state.clean}%`;
  document.getElementById('barClean').style.width = `${state.clean}%`;
  document.getElementById('valToilet').textContent = `${state.toilet}%`;
  document.getElementById('barToilet').style.width = `${state.toilet}%`;
  document.getElementById('valHealth').textContent = `${state.health}%`;
  document.getElementById('barHealth').style.width = `${state.health}%`;

  document.getElementById('eggProgressLabel').textContent = `${state.xp} / 100 XP`;
  document.getElementById('barEgg').style.width = `${state.xp}%`;

  document.getElementById('eggReadyBadge').textContent = `${state.eggsReady} ${state.eggsReady === 1 ? 'vajíčko' : 'vajíček'}`;
  const startHatchBtn = document.getElementById('startHatchBtn');
  startHatchBtn.disabled = state.eggsReady <= 0 || egg.active;
  startHatchBtn.style.opacity = startHatchBtn.disabled ? '0.55' : '1';

  els.dirtOverlay.classList.toggle('hidden', state.clean >= 55);
}

// ======================================================
// NAVIGATION & ROOM SWITCHING
// ======================================================
function switchRoom(roomId) {
  currentRoom = roomId;
  stopPoopHold();
  draggingFood = null;
  dragMoved = false;
  comair.playSfx('pop');
  els.showerFx.classList.add('hidden');
  els.showerCurtain.classList.add('hidden');
  els.flushVortex.classList.add('hidden');
  if (roomId !== 'toilet') els.poopDropLayer.innerHTML = '';
  els.xrayLens.classList.add('hidden');
  els.furbyWrap.classList.remove('xray-mode', 'shiver', 'mouth-open', 'fluffy-dry', 'dryer-blow', 'chewing', 'laying-egg', 'egg-pop-jump');
  els.furbyWrap.classList.toggle('egg-side', roomId === 'eggs' && egg.active);
  els.eggStageProp.classList.toggle('hidden', !(roomId === 'eggs' && egg.active));
  hideToolCursor();

  document.getElementById('app').className = `app-shell theme-${roomId}${isNightMode ? ' night-mode' : ''}`;
  document.querySelectorAll('.room-view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`room-${roomId}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.room === roomId);
  });

  if (roomId === 'shower') {
    updateBathUI();
  } else if (roomId === 'toilet') {
    updateToiletUI();
  } else if (roomId === 'xray') {
    if (xray.step === 4) resetXray();
    updateXrayUI();
  }
}

document.getElementById('bottomNav').addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-btn');
  if (btn) switchRoom(btn.dataset.room);
});

document.querySelectorAll('.stat-card').forEach((card) => {
  card.addEventListener('click', () => switchRoom(card.dataset.jump));
});

// ======================================================
// FLOATING TOOL CURSOR HELPER
// ======================================================
function showToolCursor(emoji, clientX, clientY) {
  els.toolCursor.textContent = emoji;
  els.toolCursor.style.left = `${clientX}px`;
  els.toolCursor.style.top = `${clientY}px`;
  els.toolCursor.classList.remove('hidden');
}

function hideToolCursor() {
  els.toolCursor.classList.add('hidden');
}

// ======================================================
// UNIFIED POINTER INTERACTION DIRECTLY ON FURBY!
// (Handles Pet/Tickle, Bath Soap/Shower/Towel/Dryer, Toilet Wipe/Spray, X-Ray Scan & Spoon)
// ======================================================
let isInteractingOnFurby = false;

function handleFurbyRub(clientX, clientY) {
  const rect = els.furbyWrap.getBoundingClientRect();
  const relX = (clientX - rect.left) / rect.width;
  const relY = (clientY - rect.top) / rect.height;
  if (relX < -0.1 || relX > 1.1 || relY < -0.1 || relY > 1.1) return;

  const now = Date.now();

  // 1. HOME: Pet head vs Tickle belly
  if (currentRoom === 'home') {
    showToolCursor(relY < 0.5 ? '✋' : '🪶', clientX, clientY);
    if (now - lastRubTime < 220) return;
    lastRubTime = now;

    if (relY < 0.5) {
      comair.playSfx('giggle');
      setEyes('hearts', 1600);
      spawnParticles(['❤️', '💖', '✨'], 3);
      say('Prrrr... Kah may-may u-nye!', 'To je příjemné hlazení po hlavičce!');
      sendCmdThrottled(866, 'Hlazený / Vrnění', 2600);
      addXp(2);
    } else {
      comair.playSfx('giggle');
      bounceFurby();
      setEyes('happy', 1600);
      spawnParticles(['😆', '⭐', '✨'], 3);
      say('Nee-tye! Hee-hee-hee!', 'Hihihi, to strašně lechtá na bříšku!');
      sendCmdThrottled(863, 'Lechtání / Smích', 2600);
      addXp(2);
    }
    return;
  }

  // 2. SHOWER & GROOMING: Sponge / Shower / Towel / Dryer / Toothbrush / Comb
  if (currentRoom === 'shower') {
    const toolEmojis = { sponge: '🧼', shower: '🚿', towel: '🧣', dryer: '💨', brush: '🪥', comb: '🪮' };
    showToolCursor(toolEmojis[bath.tool] || '🧼', clientX, clientY);
    if (now - lastRubTime < 110) return;
    lastRubTime = now;
    processBathRub(relX, relY);
    return;
  }

  // 3. TOILET: Wipe with paper or Spray freshener
  if (currentRoom === 'toilet') {
    if (toilet.step === 2 && toilet.tool === 'paper') {
      showToolCursor('🧻', clientX, clientY);
      if (now - lastRubTime < 130) return;
      lastRubTime = now;
      toilet.wipeProg = Math.min(100, toilet.wipeProg + 14);
      comair.playSfx('pop');
      spawnParticles(['🧻', '✨'], 2);
      if (toilet.wipeProg >= 100) {
        toilet.step = 3;
        toilet.tool = null;
        hideToolCursor();
        comair.playSfx('ping');
        say('Čistý zadeček!', 'Teď zmáčkni 🌊 Spláchnout!');
        updateToiletUI();
      }
    } else if (toilet.step === 4 && toilet.tool === 'spray') {
      showToolCursor('✨', clientX, clientY);
      if (now - lastRubTime < 150) return;
      lastRubTime = now;
      toilet.sprayProg = Math.min(100, toilet.sprayProg + 18);
      comair.playSfx('spray');
      spawnParticles(['🌸', '✨', '🌼'], 3);
      if (toilet.sprayProg >= 100) {
        finishToiletRoutine();
      }
    }
    return;
  }

  // 4. X-RAY: Finger-guided X-Ray Lens OR Spoon Feeding Medicine!
  if (currentRoom === 'xray') {
    if (xray.step === 1) {
      els.furbyWrap.classList.add('xray-mode');
      els.xrayLens.classList.remove('hidden');
      els.xrayLens.style.left = `${Math.max(10, Math.min(90, relX * 100))}%`;
      els.xrayLens.style.top = `${Math.max(10, Math.min(90, relY * 100))}%`;

      const dist = Math.hypot(relX - xray.targetX, relY - xray.targetY);
      if (dist < 0.22) {
        els.xrayHiddenTarget.textContent = xray.illness.icon;
        els.xrayHiddenTarget.classList.remove('hidden');
        if (now - lastRubTime >= 90) {
          lastRubTime = now;
          xray.scanProg = Math.min(100, xray.scanProg + 11);
          document.getElementById('barScan').style.width = `${xray.scanProg}%`;
          if (xray.scanProg % 22 < 11) comair.playSfx('xray');
          if (xray.scanProg >= 100) {
            xray.step = 2;
            els.xrayLens.classList.add('hidden');
            els.furbyWrap.classList.remove('xray-mode');
            comair.playSfx('ping');
            setEyes('dizzy', 3000);
            say('Ooooh! Našel jsi to!', `Diagnóza: ${xray.illness.name}! Namíchej lék!`);
            sendCmdThrottled(867, 'Nemocný', 1500);
            updateXrayUI();
          }
        }
      } else {
        els.xrayHiddenTarget.classList.add('hidden');
      }
    } else if (xray.step === 3) {
      showToolCursor('🥄', clientX, clientY);
      if (now - lastRubTime < 180) return;
      lastRubTime = now;
      giveMedicineToFurby();
    }
  }
}

els.furbyWrap.addEventListener('pointerdown', (e) => {
  if (currentRoom === 'eggs' && egg.active) return;
  isInteractingOnFurby = true;
  els.furbyWrap.setPointerCapture(e.pointerId);
  handleFurbyRub(e.clientX, e.clientY);
});

els.furbyWrap.addEventListener('pointermove', (e) => {
  if (!isInteractingOnFurby) return;
  handleFurbyRub(e.clientX, e.clientY);
});

const stopFurbyInteract = () => {
  isInteractingOnFurby = false;
  hideToolCursor();
  els.showerCurtain.classList.add('hidden');
  els.furbyWrap.classList.remove('shiver', 'dryer-blow');
  if (currentRoom === 'xray' && xray.step === 1) {
    els.xrayLens.classList.add('hidden');
    els.furbyWrap.classList.remove('xray-mode');
  }
};
els.furbyWrap.addEventListener('pointerup', stopFurbyInteract);
els.furbyWrap.addEventListener('pointercancel', stopFurbyInteract);

// ======================================================
// 3-STEP INTERACTIVE BATH LOGIC (SOAP -> RINSE -> DRY)
// ======================================================
function processBathRub(relX, relY) {
  const px = Math.max(12, Math.min(88, relX * 100));
  const py = Math.max(12, Math.min(88, relY * 100));

  if (bath.tool === 'brush') {
    if (bath.teeth < 100) {
      bath.teeth = Math.min(100, bath.teeth + 8);
      // Minty toothpaste foam right around Furby's beak!
      const puff = document.createElement('div');
      puff.className = 'foam-puff mint';
      const size = 14 + Math.random() * 14;
      puff.style.width = `${size}px`;
      puff.style.height = `${size}px`;
      puff.style.left = `${44 + Math.random() * 12}%`;
      puff.style.top = `${52 + Math.random() * 10}%`;
      els.foamLayer.appendChild(puff);
      setTimeout(() => puff.remove(), 950);

      comair.playSfx('spray');
      setEyes('happy', 1500);
      say('Šmrdly-šmrdly! 🪥', 'Čistíš mi krásně zoubky a zobáček!');
      sendCmdThrottled(882, 'Čištění zubů', 2800);

      if (bath.teeth >= 100) {
        state.clean = clampStat(state.clean + 15);
        state.health = clampStat(state.health + 10);
        saveState();
        renderStats();
        comair.playSfx('fanfare');
        bounceFurby();
        setEyes('hearts', 2600);
        spawnParticles(['✨', '🦷', '💎', '⭐'], 10);
        say('Bling! Zářivý úsměv! ✨', 'Zoubky jsou jako perličky! +15 XP!');
        comair.sendCommand(863, 'Čisté zoubky');
        addXp(15);
      }
      updateBathUI();
    } else {
      say('Zoubky už září! ✨', 'Zkus mě ještě učesat hřebenem 🪮!');
    }
    return;
  }

  if (bath.tool === 'comb') {
    if (bath.comb < 100) {
      bath.comb = Math.min(100, bath.comb + 8);
      els.furbyWrap.classList.add('dryer-blow');
      comair.playSfx('pop');
      setEyes('hearts', 1500);
      spawnParticles(['✨', '💖', '🌸'], 2);
      say('Prrrr... Jak to je příjemné! 🪮', 'Krásně mi češeš můj pruhovaný kožíšek!');
      sendCmdThrottled(866, 'Česání / Vrnění', 2800);

      if (bath.comb >= 100) {
        els.furbyWrap.classList.remove('dryer-blow');
        els.furbyWrap.classList.add('fluffy-dry');
        state.clean = clampStat(state.clean + 15);
        saveState();
        renderStats();
        comair.playSfx('fanfare');
        setEyes('hearts', 2800);
        spawnParticles(['💖', '✨', '🌟', '🎀'], 10);
        say('E-day! Jako ze salónu! 🪮✨', 'Mám ten nejhebčí kožíšek na světě! +15 XP!');
        comair.sendCommand(866, 'Učesaný kožíšek');
        addXp(15);
      }
      updateBathUI();
    } else {
      say('Kožíšek už je heboučký! 💖', 'Kdyby se zase zacuchal, stačí přepnout místnost!');
    }
    return;
  }

  if (bath.tool === 'sponge') {
    if (bath.foam < 100) {
      bath.foam = Math.min(100, bath.foam + 6);
      bath.completed = false;
      // Add visible foam puff directly on Furby!
      if (els.foamLayer.children.length < 28) {
        const puff = document.createElement('div');
        puff.className = 'foam-puff';
        const size = 22 + Math.random() * 24;
        puff.style.width = `${size}px`;
        puff.style.height = `${size}px`;
        puff.style.left = `${px}%`;
        puff.style.top = `${py}%`;
        els.foamLayer.appendChild(puff);
      }
      comair.playSfx('pop');
      setEyes('happy', 1500);
      sendCmdThrottled(863, 'Namydlení / Bublinky', 3000);
      if (bath.foam >= 100) {
        comair.playSfx('ping');
        say('Jsem celý od pěny! 🫧', 'Super! Teď přepni na 🚿 Sprchu a opláchni mě!');
      } else {
        say('Bublinky! Hee-hee!', 'Krásně mě namydli po celém kožíšku!');
      }
      updateBathUI();
    }
    return;
  }

  if (bath.tool === 'shower') {
    const temp = Number(document.getElementById('waterTemp').value);
    els.showerFx.classList.remove('hidden');
    els.showerCurtain.classList.remove('hidden');
    spawnWaterDrop(temp > 75 ? '💨' : temp < 30 ? '❄️' : '💧');
    comair.playSfx('splash');

    if (temp < 30) {
      els.furbyWrap.classList.add('shiver');
      setEyes('dizzy', 1400);
      say('Brrrrr! Studená!', 'Zima! Přidej trochu teplou vodu!');
      sendCmdThrottled(867, 'Studená voda', 3000);
    } else if (temp > 75) {
      setEyes('dizzy', 1400);
      say('Auvajs! Horká!', 'Pálí to! Uber teplotu vody!');
      sendCmdThrottled(887, 'Horká voda', 3000);
    } else {
      els.furbyWrap.classList.remove('shiver');
      setEyes('happy', 1500);
      say('Šplouch! Příjemná voda!', 'Oplachuješ ze mě všechnu pěnu!');
      sendCmdThrottled(868, 'Teplá sprcha', 3000);
    }

    // Wash away foam puffs!
    if (bath.foam > 0) {
      bath.foam = Math.max(0, bath.foam - 9);
      for (let i = 0; i < 2; i++) {
        if (els.foamLayer.lastChild) els.foamLayer.lastChild.remove();
      }
    }

    // Make Furby visibly wet with clinging water drops
    if (bath.wet < 100) {
      bath.wet = Math.min(100, bath.wet + 8);
      if (els.wetLayer.children.length < 18) {
        const drop = document.createElement('span');
        drop.className = 'wet-drop';
        drop.textContent = '💧';
        drop.style.left = `${px}%`;
        drop.style.top = `${py}%`;
        els.wetLayer.appendChild(drop);
      }
      els.furbyWrap.classList.add('wet-look');
    }

    if (bath.foam === 0 && bath.wet >= 70 && !bath.wasRinsed) {
      bath.wasRinsed = true;
      comair.playSfx('ping');
      say('Brrr, jsem mokrý! 💧', 'Pěna je pryč! Teď vezmi 🧣 Ručník nebo 💨 Fén a osuš mě!');
    }
    state.clean = clampStat(state.clean + 2);
    saveState();
    renderStats();
    updateBathUI();
    return;
  }

  if (bath.tool === 'towel' || bath.tool === 'dryer') {
    if (bath.wet > 0 || bath.foam > 0) {
      const power = bath.tool === 'dryer' ? 12 : 9;
      if (bath.tool === 'dryer') els.furbyWrap.classList.add('dryer-blow');
      bath.wet = Math.max(0, bath.wet - power);
      bath.foam = Math.max(0, bath.foam - 10);
      if (els.wetLayer.lastChild) els.wetLayer.lastChild.remove();
      if (els.wetLayer.lastChild) els.wetLayer.lastChild.remove();
      if (els.foamLayer.lastChild) els.foamLayer.lastChild.remove();

      comair.playSfx(bath.tool === 'dryer' ? 'spray' : 'pop');
      spawnParticles(bath.tool === 'dryer' ? ['💨', '✨'] : ['✨', '💛'], 2);
      say(bath.tool === 'dryer' ? 'Fúúú! Teplý fén!' : 'Tři mě ručníkem!', 'Ještě chvilku a budu krásně suchý!');

      if (bath.wet === 0 && bath.foam === 0) {
        els.furbyWrap.classList.remove('wet-look');
        els.furbyWrap.classList.add('fluffy-dry');
        els.wetLayer.innerHTML = '';
        els.foamLayer.innerHTML = '';
        bath.completed = true;
        bath.wasRinsed = false;
        state.clean = 100;
        saveState();
        renderStats();
        comair.playSfx('fanfare');
        spawnParticles(['✨', '⭐', '💖', '🌟'], 10);
        setEyes('hearts', 3000);
        say('E-day! Heboučký a suchý!', 'Jsem dokonale čistý a načechraný! +22 XP!');
        comair.sendCommand(866, 'Čistý a osušený');
        addXp(22);
      }
      updateBathUI();
    } else {
      say('Už jsem suchoučký! ✨', 'Jestli mě chceš vykoupat znovu, vezmi nejdřív 🧼 Houbu!');
    }
  }
}

function updateBathUI() {
  document.getElementById('barFoam').style.width = `${bath.foam}%`;
  document.getElementById('barWet').style.width = `${bath.wet}%`;
  const barTeeth = document.getElementById('barTeeth');
  const barComb = document.getElementById('barComb');
  if (barTeeth) barTeeth.style.width = `${bath.teeth}%`;
  if (barComb) barComb.style.width = `${bath.comb}%`;
  const gBadge = document.getElementById('groomBadge');
  if (gBadge) {
    if (bath.teeth >= 100 && bath.comb >= 100) gBadge.textContent = 'Krasavec! ✨';
    else gBadge.textContent = bath.tool === 'brush' ? '🪥 Čistím zuby' : '🪮 Češu srst';
  }

  let donePct = 0;
  if (bath.completed) donePct = 100;
  else if (bath.wasRinsed) donePct = 66 + Math.round((100 - bath.wet) * 0.34);
  else if (bath.foam > 0) donePct = Math.round(bath.foam * 0.35);
  document.getElementById('barBathDone').style.width = `${donePct}%`;

  const badge = document.getElementById('bathStepBadge');
  const instr = document.getElementById('bathInstruction');
  if (bath.completed) {
    badge.textContent = 'Hotovo! ✨';
    instr.innerHTML = '🎉 <strong>Krásná práce!</strong> Furby je čistý, opláchnutý i osušený!';
  } else if (bath.wasRinsed || (bath.foam === 0 && bath.wet > 0)) {
    badge.textContent = 'Krok 3/3: Osušit';
    instr.innerHTML = 'Vyber <strong>🧣 Ručník</strong> nebo <strong>💨 Fén</strong> a přejížděj po Furbym, dokud nebude suchý!';
  } else if (bath.foam >= 60) {
    badge.textContent = 'Krok 2/3: Osprchovat';
    instr.innerHTML = 'Vyber <strong>🚿 Sprchu</strong> a přejížděj prstem po Furbym, abys smyl pěnu!';
  } else {
    badge.textContent = 'Krok 1/3: Namydlit';
    instr.innerHTML = 'Vyber <strong>🧼 Houbu</strong> a přejížděj prstem po Furbym, až bude plný pěny!';
  }
}

document.getElementById('bathSubTabs').addEventListener('click', (e) => {
  const pill = e.target.closest('.cat-pill');
  if (!pill) return;
  bath.sub = pill.dataset.bsub;
  document.querySelectorAll('#bathSubTabs .cat-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  document.querySelectorAll('.bath-sub').forEach((s) => s.classList.add('hidden'));
  document.getElementById(`bsub-${bath.sub}`).classList.remove('hidden');

  if (bath.sub === 'groom') {
    bath.tool = 'brush';
    bath.teeth = bath.teeth >= 100 ? 0 : bath.teeth;
    bath.comb = bath.comb >= 100 ? 0 : bath.comb;
    document.querySelectorAll('#groomTools .tool-btn').forEach((b) => b.classList.toggle('active', b.dataset.tool === 'brush'));
  } else {
    bath.tool = 'sponge';
    document.querySelectorAll('#bathTools .tool-btn').forEach((b) => b.classList.toggle('active', b.dataset.tool === 'sponge'));
  }
  comair.playSfx('pop');
  updateBathUI();
});

document.getElementById('groomTools').addEventListener('click', (e) => {
  const btn = e.target.closest('.tool-btn');
  if (!btn) return;
  bath.tool = btn.dataset.tool;
  if (bath.tool === 'brush' && bath.teeth >= 100) bath.teeth = 0;
  if (bath.tool === 'comb' && bath.comb >= 100) bath.comb = 0;
  document.querySelectorAll('#groomTools .tool-btn').forEach((b) => b.classList.toggle('active', b === btn));
  comair.playSfx('pop');
  updateBathUI();
});

document.getElementById('bathTools').addEventListener('click', (e) => {
  const btn = e.target.closest('.tool-btn');
  if (!btn) return;
  bath.tool = btn.dataset.tool;
  document.querySelectorAll('#bathTools .tool-btn').forEach((b) => b.classList.toggle('active', b === btn));
  comair.playSfx('pop');
});

const waterTemp = document.getElementById('waterTemp');
const tempStatus = document.getElementById('tempStatus');
function updateTempLabel() {
  const v = Number(waterTemp.value);
  if (v < 30) {
    tempStatus.textContent = '❄️ Ledová';
    tempStatus.style.background = '#bae6fd';
  } else if (v > 75) {
    tempStatus.textContent = '🔥 Horká';
    tempStatus.style.background = '#fecaca';
  } else {
    tempStatus.textContent = '💧 Akorát';
    tempStatus.style.background = '#bbf7d0';
  }
}
waterTemp.addEventListener('input', updateTempLabel);

function spawnWaterDrop(symbol = '💧') {
  const drop = document.createElement('div');
  drop.className = 'water-drop';
  drop.textContent = symbol;
  drop.style.left = `${18 + Math.random() * 64}%`;
  els.showerFx.appendChild(drop);
  setTimeout(() => drop.remove(), 900);
}

// ======================================================
// 2. PANTRY: DRAG FOOD TO MOUTH + QUICK TAP
// ======================================================
function renderFoods(category = 'all') {
  els.foodGrid.innerHTML = '';
  const list = category === 'all' ? FOODS : FOODS.filter((f) => f.cat === category);
  list.forEach((food) => {
    const btn = document.createElement('button');
    btn.className = 'food-item';
    btn.dataset.cat = food.cat;
    btn.innerHTML = `<span class="food-emoji">${food.emoji}</span><span class="food-name">${food.name}</span>`;

    // Drag to Furby's mouth OR quick tap!
    btn.addEventListener('pointerdown', (e) => {
      draggingFood = { food, startX: e.clientX, startY: e.clientY };
      dragMoved = false;
    });

    els.foodGrid.appendChild(btn);
  });
}

window.addEventListener('pointermove', (e) => {
  if (!draggingFood) return;
  const dist = Math.hypot(e.clientX - draggingFood.startX, e.clientY - draggingFood.startY);
  if (dist > 14) {
    dragMoved = true;
    showToolCursor(draggingFood.food.emoji, e.clientX, e.clientY);
    const rect = els.furbyWrap.getBoundingClientRect();
    const overFurby = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    els.furbyWrap.classList.toggle('mouth-open', overFurby);
  }
});

window.addEventListener('pointerup', (e) => {
  if (!draggingFood) return;
  const { food } = draggingFood;
  draggingFood = null;
  hideToolCursor();
  els.furbyWrap.classList.remove('mouth-open');

  if (dragMoved) {
    const rect = els.furbyWrap.getBoundingClientRect();
    const overFurby = e.clientX >= rect.left - 25 && e.clientX <= rect.right + 25 && e.clientY >= rect.top - 25 && e.clientY <= rect.bottom + 25;
    if (overFurby) {
      feedFurby(food, false);
    }
  } else {
    // Simple tap also feeds with toss animation
    feedFurby(food, true);
  }
});

function cancelFoodDrag() {
  if (!draggingFood) return;
  draggingFood = null;
  dragMoved = false;
  hideToolCursor();
  els.furbyWrap.classList.remove('mouth-open');
}
window.addEventListener('pointercancel', cancelFoodDrag);
window.addEventListener('blur', cancelFoodDrag);

document.getElementById('foodCategories').addEventListener('click', (e) => {
  const pill = e.target.closest('.cat-pill');
  if (!pill) return;
  document.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  comair.playSfx('pop');
  renderFoods(pill.dataset.cat);
});

function feedFurby(food, withToss = true) {
  if (withToss) {
    const fly = document.createElement('div');
    fly.className = 'flying-food';
    fly.textContent = food.emoji;
    els.flyingLayer.appendChild(fly);
    setTimeout(() => fly.remove(), 680);
  }

  els.furbyWrap.classList.remove('chewing');
  void els.furbyWrap.offsetWidth;
  els.furbyWrap.classList.add('chewing');
  spawnParticles(food.tasty ? ['😋', '⭐', '✨', '❤️'] : ['🤢', '💨', '💥'], 7);
  comair.playSfx(food.tasty ? 'eat' : 'yuck');
  setEyes(food.tasty ? 'hearts' : 'dizzy', 2400);
  say(food.furbish, `Furby snědl: ${food.name} ${food.emoji}`);

  state.hunger = clampStat(state.hunger + food.hunger);
  state.toilet = clampStat(state.toilet - 6);
  if (!food.tasty) state.health = clampStat(state.health - 6);
  saveState();
  renderStats();
  addXp(food.tasty ? 10 : 5);

  comair.sendCommand(food.cmd, food.name);
}

// ======================================================
// 4. INTERACTIVE 4-STEP TOILET
// ======================================================
function updateToiletUI() {
  document.getElementById('barPoop').style.width = `${toilet.poopProg}%`;
  const badge = document.getElementById('toiletStepBadge');
  const instr = document.getElementById('toiletInstruction');

  const steps = {
    1: ['Krok 1/4: Tlačit', 'Drž tlačítko <strong>💩 Drž: Tlačit</strong>, dokud si Furby neuleví!'],
    2: ['Krok 2/4: Utřít', 'Vyber <strong>🧻 Utřít</strong> a přejížděj prstem přes Furbyho!'],
    3: ['Krok 3/4: Spláchnout', 'Klikni na <strong>🌊 Spláchnout</strong>!'],
    4: ['Krok 4/4: Osvěžovač', 'Vyber <strong>✨ Sprej</strong> a přejížděj prstem po Furbym, ať to voní!']
  };
  badge.textContent = steps[toilet.step][0];
  instr.innerHTML = steps[toilet.step][1];

  document.getElementById('paperToolBtn').classList.toggle('active', toilet.tool === 'paper');
  document.getElementById('sprayToolBtn').classList.toggle('active', toilet.tool === 'spray');
}

const POOP_TYPES = [
  { label: 'Malinký bobek! 💩', emoji: '💩', size: '1.6rem', count: 2, cls: '', bonus: 0 },
  { label: 'Pořádný bobek! 💩', emoji: '💩', size: '2.5rem', count: 1, cls: '', bonus: 0 },
  { label: 'OBŘÍ MEGA BOBEK! 😱💩', emoji: '💩', size: '3.7rem', count: 1, cls: '', bonus: 4 },
  { label: 'Hromádka mini bobků! 💩💩💩', emoji: '💩', size: '1.45rem', count: 3, cls: '', bonus: 2 },
  { label: 'Vzácný ZLATÝ bobek! ✨💩', emoji: '💩', size: '2.7rem', count: 1, cls: 'golden', bonus: 10 },
  { label: 'Kouzelný DUHOVÝ bobek! 🌈💩', emoji: '💩', size: '2.7rem', count: 1, cls: 'rainbow', bonus: 8 },
  { label: 'Hele, ztracená ponožka?! 🧦', emoji: '🧦', size: '2.3rem', count: 1, cls: '', bonus: 5 }
];

function dropRandomPoop() {
  els.poopDropLayer.innerHTML = '';
  const pick = POOP_TYPES[Math.floor(Math.random() * POOP_TYPES.length)];
  for (let i = 0; i < pick.count; i++) {
    const el = document.createElement('span');
    el.className = `poop-drop ${pick.cls}`;
    el.textContent = pick.emoji;
    el.style.fontSize = pick.size;
    const offset = pick.count === 1 ? -50 : -50 + (i - (pick.count - 1) / 2) * 58;
    el.style.setProperty('--px', `${offset}%`);
    el.style.animationDelay = `${i * 0.12}s`;
    els.poopDropLayer.appendChild(el);
  }
  return pick;
}

const poopHoldBtn = document.getElementById('poopHoldBtn');
let lastPoopStepAt = 0;

function advancePoop(amount) {
  if (toilet.step !== 1 || Date.now() - lastPoopStepAt < 350) {
    stopPoopHold();
    return;
  }
  toilet.poopProg = Math.min(100, toilet.poopProg + amount);
  document.getElementById('barPoop').style.width = `${toilet.poopProg}%`;
  if (toilet.poopProg >= 100) {
    lastPoopStepAt = Date.now();
    stopPoopHold();
    toilet.step = 2;
    toilet.wipeProg = 0;
    const drop = dropRandomPoop();
    comair.playSfx('yuck');
    bounceFurby();
    setEyes('happy', 2400);
    spawnParticles(['💨', '😆', drop.emoji], 6);
    say(`Pffft! ${drop.label}`, 'Teď vyber 🧻 Utřít a přejeď po Furbym!');
    if (drop.bonus > 0) addXp(drop.bonus);
    comair.sendCommand(865, 'Záchod / Prdnutí');
    updateToiletUI();
  }
}

function startPoopHold(e) {
  e.preventDefault();
  if (toilet.step !== 1) return;
  stopPoopHold();
  els.furbyWrap.classList.add('shiver');
  say('Hnnnng...!', 'Drž tlačítko nebo párkrát ťukni...');
  // Advance immediately on tap so a cracked/glitchy touch screen never gets stuck
  advancePoop(25);
  if (toilet.step !== 1) return;
  toilet.holdInterval = setInterval(() => advancePoop(10), 140);
}
function stopPoopHold() {
  if (toilet.holdInterval) {
    clearInterval(toilet.holdInterval);
    toilet.holdInterval = null;
  }
  els.furbyWrap.classList.remove('shiver');
}
poopHoldBtn.addEventListener('pointerdown', startPoopHold);
poopHoldBtn.addEventListener('pointerleave', stopPoopHold);
window.addEventListener('pointerup', stopPoopHold);
window.addEventListener('pointercancel', stopPoopHold);
window.addEventListener('blur', stopPoopHold);

document.getElementById('paperToolBtn').addEventListener('click', () => {
  if (toilet.step !== 2) return;
  toilet.tool = 'paper';
  comair.playSfx('pop');
  updateToiletUI();
});

document.getElementById('flushBtn').addEventListener('click', () => {
  if (toilet.step < 3) {
    say('Počkej!', 'Nejdřív si musím ulevit a utřít se!');
    return;
  }
  comair.playSfx('flush');
  els.flushVortex.classList.remove('hidden');
  els.poopDropLayer.querySelectorAll('.poop-drop').forEach((p) => p.classList.add('flushing'));
  setTimeout(() => {
    els.flushVortex.classList.add('hidden');
    els.poopDropLayer.innerHTML = '';
  }, 900);
  spawnParticles(['🌊', '💧', '✨'], 6);
  toilet.step = 4;
  toilet.sprayProg = 0;
  toilet.tool = 'spray';
  say('Šššš! Spláchnuto!', 'Ještě nastříkej ✨ Sprejem kolem Furbyho!');
  comair.sendCommand(863, 'Spláchnutí');
  updateToiletUI();
});

document.getElementById('sprayToolBtn').addEventListener('click', () => {
  if (toilet.step !== 4) return;
  toilet.tool = 'spray';
  comair.playSfx('pop');
  updateToiletUI();
});

function finishToiletRoutine() {
  hideToolCursor();
  toilet.step = 1;
  toilet.poopProg = 0;
  toilet.wipeProg = 0;
  toilet.sprayProg = 0;
  toilet.tool = null;
  state.toilet = 100;
  saveState();
  renderStats();
  comair.playSfx('fanfare');
  spawnParticles(['🌸', '✨', '💖', '⭐'], 9);
  setEyes('hearts', 2600);
  say('Mmm, kytičky! E-day!', 'Záchod dokonale zvládnutý! +18 XP!');
  comair.sendCommand(866, 'Osvěžovač');
  addXp(18);
  updateToiletUI();
}

// ======================================================
// 5. INTERACTIVE X-RAY SCANNER & SPOON MEDICINE
// ======================================================
function resetXray() {
  xray.step = 1;
  xray.scanProg = 0;
  xray.mix = [];
  xray.illness = ILLNESSES[Math.floor(Math.random() * ILLNESSES.length)];
  xray.targetX = 0.35 + Math.random() * 0.3;
  xray.targetY = 0.45 + Math.random() * 0.25;
  updateXrayUI();
}

function updateXrayUI() {
  const badge = document.getElementById('xrayStepBadge');
  const diag = document.getElementById('xrayDiagnosis');
  const lab = document.getElementById('medicineLab');
  const spoonPrompt = document.getElementById('spoonPrompt');
  const rescanBtn = document.getElementById('rescanBtn');

  document.getElementById('barScan').style.width = `${xray.scanProg}%`;
  document.getElementById('mixCount').textContent = String(xray.mix.length);
  const liquid = document.getElementById('potionLiquid');
  if (liquid) liquid.style.height = `${Math.round((xray.mix.length / 3) * 100)}%`;

  if (xray.step === 1) {
    badge.textContent = 'Krok 1/3: Skenuj';
    diag.innerHTML = '🩻 <strong>Přejížděj prstem přímo po Furbym</strong> a najdi rentgenem schovaný problém!';
    lab.classList.add('hidden');
    spoonPrompt.classList.add('hidden');
    rescanBtn.classList.add('hidden');
  } else if (xray.step === 2) {
    badge.textContent = 'Krok 2/3: Namíchej';
    diag.innerHTML = `🩺 Diagnóza: <strong>${xray.illness.name}</strong><br>${xray.illness.desc}`;
    lab.classList.remove('hidden');
    spoonPrompt.classList.add('hidden');
    rescanBtn.classList.add('hidden');
  } else if (xray.step === 3) {
    badge.textContent = 'Krok 3/3: Podej lék';
    diag.innerHTML = `🧪 Lektvar hotový (${xray.mix.join(' ')})!`;
    lab.classList.remove('hidden');
    spoonPrompt.classList.remove('hidden');
    rescanBtn.classList.add('hidden');
  } else {
    badge.textContent = 'Vyléčeno! 💖';
    diag.innerHTML = '✅ <strong>Zdravý jako řípa!</strong> Kouzelný lektvar zabral!';
    lab.classList.add('hidden');
    spoonPrompt.classList.add('hidden');
    rescanBtn.classList.remove('hidden');
  }
}

document.querySelectorAll('.med-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (xray.step !== 2 || xray.mix.length >= 3) return;
    comair.playSfx('pop');
    xray.mix.push(btn.dataset.ing);
    if (xray.mix.length === 3) {
      xray.step = 3;
      comair.playSfx('ping');
      say('Mňam? Lék!', 'Přejeď lžičkou po mém zobáčku!');
    }
    updateXrayUI();
  });
});

function giveMedicineToFurby() {
  xray.step = 4;
  hideToolCursor();
  state.health = 100;
  saveState();
  renderStats();
  comair.playSfx('fanfare');
  bounceFurby();
  setEyes('hearts', 2800);
  spawnParticles(['💊', '❤️', '✨', '⭐'], 9);
  say('E-day! Už je mi fajn!', 'Děkuji za kouzelný lék! +20 XP!');
  comair.sendCommand(350, 'Lék');
  addXp(20);
  updateXrayUI();
}

document.getElementById('rescanBtn').addEventListener('click', () => {
  comair.playSfx('pop');
  resetXray();
});

// ======================================================
// 6. INTERACTIVE EGG CRACKING & FURBLINGS
// ======================================================
function renderFurblings() {
  els.furblingsGrid.innerHTML = '';
  state.furblings.forEach((f) => {
    const card = document.createElement('div');
    card.className = 'furbling-card';
    card.innerHTML = `<div class="furbling-avatar" style="background:${f.bg}">${f.emoji}</div><small>${f.name}</small>`;
    card.addEventListener('click', () => {
      comair.playSfx('giggle');
      spawnParticles(['💖', f.emoji], 4);
      say(`Píp! ${f.name}!`, 'Malý Furbling tě zdraví!');
      comair.sendCommand(863, 'Furbling');
    });
    els.furblingsGrid.appendChild(card);
  });
}

document.getElementById('startHatchBtn').addEventListener('click', () => {
  if (state.eggsReady <= 0 || egg.active) return;
  egg.active = true;
  egg.taps = 0;
  renderStats();

  // Hilarious Part 1: Furby sits in the nest, strains & wobbles, then JUMPS and POPS the egg out!
  els.furbyWrap.classList.add('laying-egg');
  setEyes('dizzy', 1200);
  comair.playSfx('giggle');
  say('Hnnng... Píp-píp!', 'Pozor, Furby snáší vajíčko do hnízda!');
  spawnParticles(['💦', '✨', '⭐'], 5);

  setTimeout(() => {
    els.furbyWrap.classList.remove('laying-egg');
    els.furbyWrap.classList.add('egg-pop-jump');
    comair.playSfx('fanfare');
    setEyes('happy', 2200);
    spawnParticles(['🥚', '🎉', '💥', '✨'], 8);
    say('PLOP! Tadááá! 🥚', 'Vajíčko je v hnízdě! Ťukej na něj prstem, ať praskne!');
    comair.sendCommand(863, 'Snášení vajíčka');

    setTimeout(() => {
      els.furbyWrap.classList.remove('egg-pop-jump');
      els.furbyWrap.classList.add('egg-side');
      els.eggStageProp.classList.remove('hidden');
      els.bigEgg.textContent = '🥚';
      els.eggCrackHint.textContent = `Ťukej na vajíčko! (0/${egg.needed})`;
      document.getElementById('hatchBarWrap').classList.remove('hidden');
      document.getElementById('barHatch').style.width = '0%';
    }, 320);
  }, 1150);
});

els.eggStageProp.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  if (!egg.active) return;
  egg.taps += 1;
  els.bigEgg.classList.remove('shake');
  void els.bigEgg.offsetWidth;
  els.bigEgg.classList.add('shake');
  bounceFurby();
  comair.playSfx('pop');
  spawnParticles(['✨', '⭐', '💥'], 4);

  const pct = Math.min(100, Math.round((egg.taps / egg.needed) * 100));
  document.getElementById('barHatch').style.width = `${pct}%`;
  if (egg.taps >= egg.needed - 2 && egg.taps < egg.needed) {
    els.bigEgg.textContent = '🐣';
    els.eggCrackHint.textContent = 'Už praská! Ještě jednou!';
  } else {
    els.eggCrackHint.textContent = `Ťukej dál! (${egg.taps}/${egg.needed})`;
  }

  if (egg.taps >= egg.needed) {
    egg.active = false;
    state.eggsReady -= 1;
    const pick = FURBLING_STYLES[state.furblings.length % FURBLING_STYLES.length];
    state.furblings.push({ ...pick });
    saveState();
    els.eggStageProp.classList.add('hidden');
    els.furbyWrap.classList.remove('egg-side');
    document.getElementById('hatchBarWrap').classList.add('hidden');
    renderStats();
    renderFurblings();
    comair.playSfx('fanfare');
    bounceFurby();
    setEyes('hearts', 3000);
    spawnParticles(['🎉', '🐣', '💖', '⭐', pick.emoji], 14);
    say('Křup! Nový Furbling!', `Vylíhl se ti ${pick.name} ${pick.emoji}!`);
    comair.sendCommand(868, 'Nový Furbling');
  }
});

// ======================================================
// 7. REMOTE, DICTIONARY, NAME, CONNECT & SETTINGS
// ======================================================
function renderRemoteAndDict() {
  els.remoteGrid.innerHTML = '';
  REMOTE_ACTIONS.forEach((act) => {
    const btn = document.createElement('button');
    btn.className = `toy-btn ${act.color} remote-btn`;
    btn.innerHTML = `<span class="r-ico">${act.icon}</span><span>${act.label}</span>`;
    btn.addEventListener('click', () => {
      comair.playSfx('pop');
      bounceFurby();
      spawnParticles([act.icon, '✨'], 4);
      setEyes(act.eye, 2600);
      say(act.say[0], act.say[1]);
      comair.sendCommand(act.cmd, act.label);
    });
    els.remoteGrid.appendChild(btn);
  });

  els.dictList.innerHTML = '';
  FURBISH_DICT.forEach(([furb, cz]) => {
    const row = document.createElement('div');
    row.className = 'dict-row';
    row.innerHTML = `<strong>${furb}</strong><span>${cz}</span>`;
    els.dictList.appendChild(row);
  });
}

document.getElementById('editNameBtn').addEventListener('click', () => {
  const key = state.activeFurby || 'boom';
  const cur = (state.names && state.names[key]) || state.name;
  const next = prompt('Jak se má tento Furby jmenovat?', cur);
  if (next && next.trim()) {
    if (!state.names) state.names = { boom: 'Proužek', f2012: 'Růženka' };
    state.names[key] = next.trim().slice(0, 18);
    state.name = state.names[key];
    saveState();
    renderStats();
    say('Kah-toh!', `Od teď jsem ${state.names[key]}!`);
  }
});

document.getElementById('switchFurbyBtn').addEventListener('click', () => {
  state.activeFurby = state.activeFurby === 'f2012' ? 'boom' : 'f2012';
  saveState();
  renderStats();
  comair.playSfx('fanfare');
  bounceFurby();
  spawnParticles(['✨', '💖', '⭐', '🎉'], 9);
  const prof = FURBY_PROFILES[state.activeFurby];
  const nm = (state.names && state.names[state.activeFurby]) || prof.defaultName;
  say(`Kah-toh! Jsem ${nm}!`, `Přepnuto na ${prof.label}!`);
  sendCmdThrottled(820, prof.label, 1500);
});

els.connectBtn.addEventListener('click', () => {
  const active = comair.toggleKeepAlive();
  els.connectBtn.classList.toggle('connected', active);
  els.connectLabel.textContent = active ? 'Spojeno' : 'Spojit';
  comair.playSfx(active ? 'fanfare' : 'pop');
  if (active) {
    say('Kah-toh! Spojeno!', 'Posílám Furbymu budicí signál (820). Měj hlasitost naplno!');
    setEyes('happy', 2500);
  } else {
    say('Way-loh...', 'Automatické spojení vypnuto.');
  }
});

const settingsModal = document.getElementById('settingsModal');
document.getElementById('settingsBtn').addEventListener('click', () => {
  comair.playSfx('pop');
  settingsModal.classList.remove('hidden');
});
document.getElementById('closeSettingsBtn').addEventListener('click', () => settingsModal.classList.add('hidden'));
settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); });

document.getElementById('comairVol').addEventListener('input', (e) => {
  const val = Number(e.target.value);
  comair.volume = val / 100;
  document.getElementById('volPct').textContent = `${val}%`;
});
document.getElementById('sfxToggle').addEventListener('change', (e) => { comair.sfxEnabled = e.target.checked; });
document.getElementById('confirmToggle').addEventListener('change', (e) => { comair.audibleConfirm = e.target.checked; });

document.getElementById('sendRawCmdBtn').addEventListener('click', () => {
  const val = Number(document.getElementById('rawCmdInput').value);
  if (Number.isFinite(val) && val >= 0 && val <= 1023) {
    comair.sendCommand(val, 'Vlastní test');
    say(`Kód #${val}`, `Odeslán testovací ComAir příkaz ${val}.`);
  }
});

document.getElementById('resetProgressBtn').addEventListener('click', () => {
  if (confirm('Opravdu chceš začít od začátku?')) {
    localStorage.removeItem(STORAGE_KEY);
    state = { ...DEFAULT_STATE, furblings: [...DEFAULT_STATE.furblings] };
    saveState();
    renderStats();
    renderFurblings();
    settingsModal.classList.add('hidden');
  }
});

setInterval(() => {
  state.hunger = clampStat(state.hunger - 1);
  state.clean = clampStat(state.clean - 1);
  state.toilet = clampStat(state.toilet - 1);
  saveState();
  renderStats();
}, 60000);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ======================================================
// 8. NIGHT MODE & LULLABY + WARDROBE ACCESSORIES
// ======================================================
let isNightMode = false;

function toggleNightMode(force) {
  isNightMode = typeof force === 'boolean' ? force : !isNightMode;
  document.getElementById('app').classList.toggle('night-mode', isNightMode);
  els.lampBtn.textContent = isNightMode ? '☀️' : '🌙';

  if (isNightMode) {
    setEyes('sleep', 0);
    spawnParticles(['🌙', '⭐', '💤'], 6);
    say('Way-loh... Dobrou noc!', 'Zhasnuto! Hraje ukolébavka a Furby usíná (862).');
    comair.sendCommand(862, 'Spánek / Noc');
    startMusicTrack('lullaby', true);
  } else {
    stopMusicTrack();
    setEyes('happy', 2200);
    bounceFurby();
    spawnParticles(['☀️', '✨', '🌈'], 6);
    say('Dah-ay-loh-oo-tye!', 'Dobré ráno! Furby je zase vzhůru!');
    comair.sendCommand(820, 'Probuzení');
  }
}

els.lampBtn.addEventListener('click', () => toggleNightMode());

function renderAccessories() {
  const hatStyleMap = {
    '👑': 'style-crown',
    '🎩': 'style-tophat',
    '🎀': 'style-bow',
    '🌸': 'style-flower',
    '🎧': 'style-headphones'
  };
  els.accHat.className = 'furby-acc acc-hat';
  if (state.hat) {
    els.accHat.textContent = state.hat;
    if (hatStyleMap[state.hat]) els.accHat.classList.add(hatStyleMap[state.hat]);
  } else {
    els.accHat.classList.add('hidden');
  }
  if (state.glasses) {
    els.accGlasses.textContent = state.glasses;
    els.accGlasses.classList.remove('hidden');
  } else {
    els.accGlasses.classList.add('hidden');
  }

  document.querySelectorAll('#wardrobeRow .acc-btn').forEach((btn) => {
    const t = btn.dataset.type;
    const v = btn.dataset.val;
    const active = (t === 'none' && !state.hat && !state.glasses) ||
                   (t === 'hat' && state.hat === v) ||
                   (t === 'glasses' && state.glasses === v);
    btn.classList.toggle('active', active);
  });
}

document.getElementById('wardrobeRow').addEventListener('click', (e) => {
  const btn = e.target.closest('.acc-btn');
  if (!btn) return;
  const type = btn.dataset.type;
  const val = btn.dataset.val || '';

  if (type === 'none') {
    state.hat = '';
    state.glasses = '';
  } else if (type === 'hat') {
    state.hat = state.hat === val ? '' : val;
  } else if (type === 'glasses') {
    state.glasses = state.glasses === val ? '' : val;
  }
  saveState();
  renderAccessories();
  comair.playSfx('giggle');
  bounceFurby();
  spawnParticles(['✨', val || '💖', '⭐'], 6);
  say('E-day! Jak mi to sluší?', type === 'none' ? 'Doplňky sundány!' : `Nový styl: ${val}!`);
  sendCmdThrottled(863, 'Nový doplněk', 2200);
});

// ======================================================
// 9. PLAYROOM: DJ PARTY DECK, WHEEL OF FORTUNE & CUPCAKES
// ======================================================
document.getElementById('playSubTabs').addEventListener('click', (e) => {
  const pill = e.target.closest('.cat-pill');
  if (!pill) return;
  document.querySelectorAll('#playSubTabs .cat-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  document.querySelectorAll('.play-sub').forEach((s) => s.classList.add('hidden'));
  document.getElementById(`sub-${pill.dataset.sub}`).classList.remove('hidden');
  comair.playSfx('pop');
});

// --- Multi-Channel Kids' DJ Music Engine (Lead + Chords + Bass + Real Drum Kit!) ---
// Real Furby Boom hears strong rhythm + melody via its microphone and dances along!
const N = {
  _: 0,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
};

const TRACKS = {
  // 1. Upbeat Kids' Pop-Disco (C - G - Am - F)
  disco: {
    bpm: 124,
    leadWave: 'triangle',
    drums: true,
    lead: [
      N.C5, N._, N.E5, N.G5, N.E5, N._, N.C5, N._,
      N.D5, N._, N.B4, N.D5, N.G5, N._, N.D5, N._,
      N.E5, N._, N.C5, N.E5, N.A5, N.G5, N.E5, N._,
      N.F5, N.E5, N.D5, N.C5, N.D5, N._, N.G4, N._
    ],
    bass: [
      N.C3, N.C4, N.C3, N.C4, N.C3, N.C4, N.C3, N.G3,
      N.G3, N.G3, N.B3, N.G3, N.G3, N.G3, N.D3, N.G3,
      N.A3, N.A3, N.C4, N.A3, N.A3, N.A3, N.E3, N.A3,
      N.F3, N.F3, N.A3, N.F3, N.G3, N.G3, N.B3, N.G3
    ],
    chords: [
      [N.C4, N.E4, N.G4], [N.G3, N.B3, N.D4], [N.A3, N.C4, N.E4], [N.F3, N.A3, N.C4]
    ]
  },

  // 2. Kids' Rock'n'Roll Boogie!
  rock: {
    bpm: 136,
    leadWave: 'sawtooth',
    drums: true,
    lead: [
      N.E5, N.E5, N.G5, N.E5, N.D5, N.C5, N.A4, N._,
      N.C5, N.E5, N.G5, N._, N.A5, N.G5, N.E5, N._,
      N.F5, N.F5, N.A5, N.F5, N.E5, N.D5, N.C5, N._,
      N.G5, N.F5, N.E5, N.D5, N.C5, N._, N.C5, N._
    ],
    bass: [
      N.C3, N._, N.E3, N._, N.G3, N._, N.A3, N._,
      N.G3, N._, N.E3, N._, N.C3, N._, N.G3, N._,
      N.F3, N._, N.A3, N._, N.C4, N._, N.A3, N._,
      N.G3, N._, N.B3, N._, N.C3, N.G3, N.C3, N._
    ],
    chords: [
      [N.C4, N.E4, N.G4], [N.C4, N.E4, N.G4], [N.F3, N.A3, N.C4], [N.G3, N.B3, N.D4]
    ]
  },

  // 3. Czech Classic Kids' Party Remix: "Skákal pes přes oves"!
  happy: {
    bpm: 128,
    leadWave: 'triangle',
    drums: true,
    lead: [
      N.G4, N._, N.G4, N._, N.E4, N._, N._, N._,
      N.G4, N._, N.G4, N._, N.E4, N._, N._, N._,
      N.G4, N._, N.G4, N._, N.A4, N._, N.G4, N._,
      N.G4, N._, N.F4, N._, N.F4, N._, N._, N._,
      N.F4, N._, N.F4, N._, N.D4, N._, N._, N._,
      N.F4, N._, N.F4, N._, N.D4, N._, N._, N._,
      N.F4, N._, N.F4, N._, N.G4, N._, N.F4, N._,
      N.F4, N._, N.E4, N._, N.C4, N._, N._, N._
    ],
    bass: [
      N.C3, N._, N.G3, N._, N.C3, N._, N.G3, N._,
      N.C3, N._, N.G3, N._, N.C3, N._, N.G3, N._,
      N.C3, N._, N.G3, N._, N.C3, N._, N.E3, N._,
      N.G3, N._, N.D3, N._, N.G3, N._, N.D3, N._,
      N.G3, N._, N.D3, N._, N.G3, N._, N.D3, N._,
      N.G3, N._, N.D3, N._, N.G3, N._, N.D3, N._,
      N.G3, N._, N.D3, N._, N.G3, N._, N.B3, N._,
      N.C3, N._, N.G3, N._, N.C3, N._, N._, N._
    ],
    chords: [
      [N.C4, N.E4, N.G4], [N.C4, N.E4, N.G4], [N.C4, N.E4, N.G4], [N.G3, N.B3, N.D4],
      [N.G3, N.B3, N.D4], [N.G3, N.B3, N.D4], [N.G3, N.B3, N.D4], [N.C4, N.E4, N.G4]
    ]
  },

  // 4. Dreamy Music-Box Lullaby: "Twinkle Twinkle Little Star"
  lullaby: {
    bpm: 78,
    leadWave: 'sine',
    drums: false,
    lead: [
      N.C5, N._, N.C5, N._, N.G5, N._, N.G5, N._,
      N.A5, N._, N.A5, N._, N.G5, N._, N._, N._,
      N.F5, N._, N.F5, N._, N.E5, N._, N.E5, N._,
      N.D5, N._, N.D5, N._, N.C5, N._, N._, N._
    ],
    bass: [
      N.C4, N._, N._, N._, N.E4, N._, N._, N._,
      N.F4, N._, N._, N._, N.E4, N._, N._, N._,
      N.D4, N._, N._, N._, N.C4, N._, N._, N._,
      N.G3, N._, N._, N._, N.C4, N._, N._, N._
    ],
    chords: [
      [N.C4, N.E4], [N.F4, N.A4], [N.F4, N.A4], [N.G3, N.B3]
    ]
  }
};

let musicTimer = null;
let musicStep = 0;
let activeTrackName = null;
let noiseBufferCache = null;

function getNoiseBuffer(ctx) {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) return noiseBufferCache;
  const len = Math.floor(ctx.sampleRate * 0.2);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  noiseBufferCache = buf;
  return buf;
}

function playDrumHit(type) {
  try {
    const ctx = comair.ensureContext();
    const now = ctx.currentTime;
    if (type === 'kick') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.16);
    } else if (type === 'snare') {
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 1100;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      src.connect(filt); filt.connect(g); g.connect(ctx.destination);
      src.start(now); src.stop(now + 0.13);
    } else if (type === 'hat') {
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 6500;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      src.connect(filt); filt.connect(g); g.connect(ctx.destination);
      src.start(now); src.stop(now + 0.05);
    }
  } catch (_) {}
}

function playSynthNote(freq, dur, wave = 'triangle', vol = 0.14, bellHarmonic = false) {
  if (!freq) return;
  try {
    const ctx = comair.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    // Gentle low-pass for warm, non-harsh kids' toy sound
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = wave === 'sawtooth' ? 1600 : 3800;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(filt); filt.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + dur + 0.03);

    if (bellHarmonic) {
      const over = ctx.createOscillator();
      const og = ctx.createGain();
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, now);
      og.gain.setValueAtTime(0.001, now);
      og.gain.linearRampToValueAtTime(vol * 0.35, now + 0.01);
      og.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.6);
      over.connect(og); og.connect(ctx.destination);
      over.start(now); over.stop(now + dur * 0.65);
    }
  } catch (_) {}
}

function stopMusicTrack() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  activeTrackName = null;
  els.furbyWrap.classList.remove('dancing');
  document.getElementById('stopMusicBtn').classList.add('hidden');
  document.querySelectorAll('.dj-track-btn').forEach((b) => b.classList.remove('playing'));
}

function startMusicTrack(trackKey, quietMode = false) {
  stopMusicTrack();
  const tr = TRACKS[trackKey];
  if (!tr) return;
  activeTrackName = trackKey;
  musicStep = 0;
  document.getElementById('stopMusicBtn').classList.remove('hidden');
  document.querySelectorAll('.dj-track-btn').forEach((b) => b.classList.toggle('playing', b.dataset.track === trackKey));

  const isLullaby = trackKey === 'lullaby';
  if (!isLullaby) {
    els.furbyWrap.classList.add('dancing');
    if (!quietMode) {
      const titles = { disco: 'Disko párty! 🪩', rock: 'Rock’n’Roll! 🎸', happy: 'Skákal pes! 🎈' };
      say(titles[trackKey] || 'La-la-laa!', 'Furby tancuje do rytmu! Přibliž telefon ke skutečnému Furbymu!');
      sendCmdThrottled(868, 'Hudba / Zpěv', 2000);
    }
  }

  const stepMs = Math.round((60000 / tr.bpm) / 2); // Eighth-note grid
  const len = tr.lead.length;

  const playTick = () => {
    const idx = musicStep % len;
    const stepDur = (stepMs / 1000) * 1.15;

    // 1. Lead melody with sparkling bell harmonic
    if (tr.lead[idx]) {
      playSynthNote(tr.lead[idx], isLullaby ? stepDur * 1.9 : stepDur * 1.1, tr.leadWave, isLullaby ? 0.12 : 0.16, true);
    }

    // 2. Warm Bassline
    if (tr.bass[idx]) {
      playSynthNote(tr.bass[idx], stepDur * 1.1, 'sine', isLullaby ? 0.06 : 0.16, false);
    }

    // 3. Soft Chord Pad every 8 steps (bar change)
    if (idx % 8 === 0 && tr.chords) {
      const chord = tr.chords[Math.floor(idx / 8) % tr.chords.length];
      chord.forEach((f) => playSynthNote(f, stepDur * 3.2, 'triangle', isLullaby ? 0.035 : 0.045, false));
    }

    // 4. Real Drum Kit (Kick + Snare + Hi-Hat)
    if (tr.drums) {
      if (idx % 4 === 0) playDrumHit('kick');
      if (idx % 4 === 2) playDrumHit('snare');
      if (idx % 2 === 1) playDrumHit('hat');
    }

    if (idx % 4 === 0) {
      spawnParticles(isLullaby ? ['💤', '🌙', '⭐'] : ['🎵', '🎶', '✨'], 2);
    }
    musicStep += 1;
  };

  playTick();
  musicTimer = setInterval(playTick, stepMs);
}

document.querySelectorAll('.dj-track-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const t = btn.dataset.track;
    if (activeTrackName === t) stopMusicTrack();
    else startMusicTrack(t);
  });
});

document.getElementById('stopMusicBtn').addEventListener('click', () => {
  stopMusicTrack();
  comair.playSfx('pop');
});

document.getElementById('pianoRow').addEventListener('pointerdown', (e) => {
  const key = e.target.closest('.piano-key');
  if (!key) return;
  const freq = Number(key.dataset.freq);
  playSynthNote(freq, 0.45, 'triangle', 0.2, true);
  bounceFurby();
  spawnParticles(['🎵', '⭐'], 2);
});

// --- Wheel of Fortune ---
const WHEEL_SLICES = [
  { label: 'Smích 😂', cmd: 863, eye: 'happy', say: ['Hee-hee-hee!', 'Kolo vybralo: Smích!'] },
  { label: 'Prdnutí 💩', cmd: 865, eye: 'happy', say: ['Pffft! Oups!', 'Kolo vybralo: Prdnutí!'] },
  { label: 'Zpěv 🎵', cmd: 868, eye: 'hearts', say: ['La-la-laa!', 'Kolo vybralo: Písničku!'] },
  { label: 'Kýchnutí 🤧', cmd: 867, eye: 'dizzy', say: ['Hepčííík!', 'Kolo vybralo: Kýchnutí!'] },
  { label: 'Pizza 🍕', cmd: 353, eye: 'hearts', say: ['Mňam! Pizza!', 'Kolo vybralo: Svačinku!'] },
  { label: 'Říhnutí 💨', cmd: 864, eye: 'happy', say: ['Krkkk! Pardon!', 'Kolo vybralo: Říhnutí!'] },
  { label: 'Vrnění 😻', cmd: 866, eye: 'hearts', say: ['Prrrrr...', 'Kolo vybralo: Vrnění!'] },
  { label: 'Bonus +30 XP! 🥚', cmd: 863, eye: 'hearts', bonus: 30, say: ['JACKPOT! E-day!', 'Vyhrál jsi +30 XP k vajíčku!'] }
];

let wheelAngle = 0;
let wheelSpinning = false;

document.getElementById('spinWheelBtn').addEventListener('click', () => {
  if (wheelSpinning) return;
  wheelSpinning = true;
  comair.playSfx('pop');
  const extraSpin = 1080 + Math.floor(Math.random() * 360);
  wheelAngle += extraSpin;
  const disc = document.getElementById('wheelDisc');
  disc.style.transform = `rotate(${wheelAngle}deg)`;
  say('Točííí se kolo!', 'Copak Furby předvede?');

  setTimeout(() => {
    wheelSpinning = false;
    const norm = ((360 - (wheelAngle % 360)) + 360) % 360;
    const idx = Math.floor(norm / 45) % 8;
    const prize = WHEEL_SLICES[idx];

    comair.playSfx('fanfare');
    bounceFurby();
    setEyes(prize.eye, 2600);
    spawnParticles(['🎉', '⭐', '✨'], 8);
    say(prize.say[0], prize.say[1]);
    comair.sendCommand(prize.cmd, prize.label);
    addXp(prize.bonus || 8);
  }, 3450);
});

// --- Find the Cupcake (Shell Game) ---
let cupcakeIndex = 1;
let cupsPlayable = false;

function setCupsUI(liftedIndices = [], showPrize = false) {
  document.querySelectorAll('#cupsArena .cup-btn').forEach((btn, idx) => {
    btn.classList.toggle('lifted', liftedIndices.includes(idx));
    const prizeEl = btn.querySelector('.cup-prize');
    prizeEl.classList.toggle('hidden', !(showPrize && idx === cupcakeIndex));
  });
}

document.getElementById('startCupsBtn').addEventListener('click', () => {
  if (cupsPlayable) return;
  cupcakeIndex = Math.floor(Math.random() * 3);
  const status = document.getElementById('cupsStatus');
  status.textContent = '👀 Koukej, kam se schoval dortík...';
  setCupsUI([cupcakeIndex], true);
  comair.playSfx('ping');

  setTimeout(() => {
    setCupsUI([], false);
    status.textContent = '🌀 Míchám kelímky...';
    document.querySelectorAll('#cupsArena .cup-btn').forEach((b) => b.classList.add('shuffling'));
    comair.playSfx('pop');

    setTimeout(() => {
      cupcakeIndex = Math.floor(Math.random() * 3);
      document.querySelectorAll('#cupsArena .cup-btn').forEach((b) => b.classList.remove('shuffling'));
      cupsPlayable = true;
      status.textContent = '👇 Kde je dortík? Klikni na kelímek!';
    }, 1150);
  }, 900);
});

document.getElementById('cupsArena').addEventListener('click', (e) => {
  const btn = e.target.closest('.cup-btn');
  if (!btn || !cupsPlayable) return;
  cupsPlayable = false;
  const chosen = Number(btn.dataset.cup);
  const status = document.getElementById('cupsStatus');

  if (chosen === cupcakeIndex) {
    setCupsUI([chosen], true);
    status.textContent = '🎉 BINGO! Našel jsi dortík pro Furbyho! (+15 XP)';
    comair.playSfx('fanfare');
    els.furbyWrap.classList.add('chewing');
    setTimeout(() => els.furbyWrap.classList.remove('chewing'), 800);
    setEyes('hearts', 2600);
    spawnParticles(['🧁', '🎉', '❤️', '⭐'], 9);
    say('Mňam! Našel jsi ho!', 'Furby dostal svůj oblíbený dortík!');
    comair.sendCommand(353, 'Výhra dortíku');
    addXp(15);
  } else {
    setCupsUI([chosen, cupcakeIndex], true);
    status.textContent = '😄 Vedle! Dortík byl pod druhým kelímkem. Zkus to znovu!';
    comair.playSfx('giggle');
    setEyes('happy', 2200);
    say('Hee-hee! Tady nebyl!', 'Zkus to zamíchat ještě jednou!');
    comair.sendCommand(863, 'Smích');
  }
});

// --- Classic 2012 Furby Deli Sandwich Maker ---
let deliLayers = [];

document.getElementById('pantrySubTabs').addEventListener('click', (e) => {
  const pill = e.target.closest('.cat-pill');
  if (!pill) return;
  document.querySelectorAll('#pantrySubTabs .cat-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  document.querySelectorAll('.pantry-sub').forEach((s) => s.classList.add('hidden'));
  document.getElementById(`psub-${pill.dataset.psub}`).classList.remove('hidden');
  comair.playSfx('pop');
});

function renderSandwich() {
  const stack = document.getElementById('sandwichStack');
  if (deliLayers.length === 0) {
    stack.innerHTML = '<span class="sw-bun">🍞</span><span class="sw-empty">Přidej přísady 👇</span><span class="sw-bun">🍞</span>';
    return;
  }
  const middle = deliLayers.map((l) => `<span class="sw-layer">${l.emoji}</span>`).join('');
  stack.innerHTML = `<span class="sw-bun">🍞</span>${middle}<span class="sw-bun">🍞</span>`;
}

document.getElementById('deliIngredients').addEventListener('click', (e) => {
  const btn = e.target.closest('.deli-ing');
  if (!btn) return;
  if (deliLayers.length >= 5) {
    say('Páni, ten je obří!', 'Víc jak 5 vrstev už se mi do zobáčku nevejde!');
    return;
  }
  deliLayers.push({ emoji: btn.dataset.ing, tasty: btn.dataset.tasty === '1' });
  comair.playSfx('pop');
  renderSandwich();
});

document.getElementById('clearDeliBtn').addEventListener('click', () => {
  deliLayers = [];
  comair.playSfx('pop');
  renderSandwich();
});

document.getElementById('serveDeliBtn').addEventListener('click', () => {
  if (deliLayers.length === 0) {
    say('Prázdný chleba?', 'Dej mi do sendviče aspoň jednu přísadu!');
    return;
  }
  const hasCrazy = deliLayers.some((l) => !l.tasty);
  const combo = deliLayers.map((l) => l.emoji).join('');
  const customFood = {
    emoji: '🥪',
    name: `Vlastní sendvič (${combo})`,
    cmd: hasCrazy ? 416 : 353,
    tasty: !hasCrazy,
    hunger: hasCrazy ? 8 : Math.min(35, 10 + deliLayers.length * 5),
    furbish: hasCrazy ? 'Bleee! Co jsi mi tam dal?!' : 'MŇAM! Nejlepší sendvič!'
  };
  deliLayers = [];
  renderSandwich();
  feedFurby(customFood, true);
});

// Initial Render
renderStats();
renderAccessories();
renderFoods('all');
renderFurblings();
renderRemoteAndDict();
updateTempLabel();
updateBathUI();
updateToiletUI();
resetXray();

// ==========================================
// Furby Camera (Photo & Video + Gallery Save)
// ==========================================
(() => {
  const cameraModal = document.getElementById('cameraModal');
  const cameraBtn = document.getElementById('cameraBtn');
  const closeCameraBtn = document.getElementById('closeCameraBtn');
  const cameraVideo = document.getElementById('cameraVideo');
  const cameraFlash = document.getElementById('cameraFlash');
  const cameraStatus = document.getElementById('cameraStatus');
  const recBadge = document.getElementById('recBadge');
  const recTimer = document.getElementById('recTimer');
  const snapPhotoBtn = document.getElementById('snapPhotoBtn');
  const recordVideoBtn = document.getElementById('recordVideoBtn');
  const flipCameraBtn = document.getElementById('flipCameraBtn');
  const mediaGalleryWrap = document.getElementById('mediaGalleryWrap');
  const mediaGallery = document.getElementById('mediaGallery');

  if (!cameraModal || !cameraBtn) return;

  let stream = null;
  let facingMode = 'environment';
  let recorder = null;
  let recChunks = [];
  let recStartMs = 0;
  let recInterval = null;

  function showCamStatus(msg) {
    if (!msg) {
      cameraStatus.classList.add('hidden');
      cameraStatus.textContent = '';
    } else {
      cameraStatus.textContent = msg;
      cameraStatus.classList.remove('hidden');
    }
  }

  function stopStream() {
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch (_) {}
    }
    if (recInterval) {
      clearInterval(recInterval);
      recInterval = null;
    }
    recBadge.classList.add('hidden');
    recordVideoBtn.classList.remove('recording');
    recordVideoBtn.textContent = '🎥 Natáčet';

    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    cameraVideo.srcObject = null;
  }

  async function startCamera() {
    stopStream();
    showCamStatus('Spouštím kameru… 📸');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCamStatus('Tento prohlížeč nepodporuje kameru (je potřeba HTTPS).');
      return;
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facingMode }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: true
      });
    } catch (_) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facingMode } },
          audio: false
        });
      } catch (err) {
        showCamStatus('Nepodařilo se otevřít kameru. Povol prosím oprávnění ke kameře v prohlížeči.');
        return;
      }
    }

    cameraVideo.srcObject = stream;
    showCamStatus('');
  }

  function triggerDownload(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function addGalleryItem(blob, kind, ext) {
    const url = URL.createObjectURL(blob);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const filename = `furby-${kind}-${stamp}.${ext}`;

    triggerDownload(url, filename);
    mediaGalleryWrap.classList.remove('hidden');

    const card = document.createElement('div');
    card.className = 'media-thumb';

    if (kind === 'foto') {
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Fotka Furbyho';
      card.appendChild(img);
    } else {
      const vid = document.createElement('video');
      vid.src = url;
      vid.controls = true;
      vid.playsInline = true;
      card.appendChild(vid);
    }

    const actions = document.createElement('div');
    actions.className = 'media-thumb-actions';

    const saveLink = document.createElement('a');
    saveLink.className = 'media-thumb-btn';
    saveLink.href = url;
    saveLink.download = filename;
    saveLink.textContent = '💾 Uložit';
    actions.appendChild(saveLink);

    const file = new File([blob], filename, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'media-thumb-btn';
      shareBtn.textContent = '📤';
      shareBtn.title = 'Sdílet / Uložit do galerie';
      shareBtn.addEventListener('click', () => {
        navigator.share({ files: [file], title: 'Můj Furby' }).catch(() => {});
      });
      actions.appendChild(shareBtn);
    }

    card.appendChild(actions);
    mediaGallery.prepend(card);
  }

  function pickVideoMime() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
    const candidates = [
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm'
    ];
    return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  }

  cameraBtn.addEventListener('click', () => {
    comair.playSfx('pop');
    cameraModal.classList.remove('hidden');
    startCamera();
  });

  function closeCameraModal() {
    stopStream();
    cameraModal.classList.add('hidden');
  }

  closeCameraBtn.addEventListener('click', closeCameraModal);
  cameraModal.addEventListener('click', (e) => {
    if (e.target === cameraModal) closeCameraModal();
  });

  flipCameraBtn.addEventListener('click', () => {
    facingMode = facingMode === 'environment' ? 'user' : 'environment';
    comair.playSfx('pop');
    startCamera();
  });

  snapPhotoBtn.addEventListener('click', () => {
    if (!stream || !cameraVideo.videoWidth) return;
    comair.playSfx('pop');
    cameraFlash.classList.remove('hidden');
    setTimeout(() => cameraFlash.classList.add('hidden'), 280);

    const canvas = document.createElement('canvas');
    canvas.width = cameraVideo.videoWidth;
    canvas.height = cameraVideo.videoHeight;
    canvas.getContext('2d').drawImage(cameraVideo, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) addGalleryItem(blob, 'foto', 'png');
    }, 'image/png');
  });

  recordVideoBtn.addEventListener('click', () => {
    if (!stream) return;

    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      return;
    }

    if (typeof MediaRecorder === 'undefined') {
      showCamStatus('Natáčení videa není v tomto prohlížeči podporováno.');
      setTimeout(() => showCamStatus(''), 2500);
      return;
    }

    recChunks = [];
    const mimeType = pickVideoMime();
    try {
      recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    } catch (_) {
      recorder = new MediaRecorder(stream);
    }

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recChunks.push(e.data);
    };

    recorder.onstop = () => {
      if (recInterval) {
        clearInterval(recInterval);
        recInterval = null;
      }
      recBadge.classList.add('hidden');
      recordVideoBtn.classList.remove('recording');
      recordVideoBtn.textContent = '🎥 Natáčet';

      if (recChunks.length > 0) {
        const type = recorder.mimeType || 'video/webm';
        const ext = type.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(recChunks, { type });
        addGalleryItem(blob, 'video', ext);
      }
    };

    recorder.start(250);
    recStartMs = Date.now();
    recTimer.textContent = '00:00';
    recBadge.classList.remove('hidden');
    recordVideoBtn.classList.add('recording');
    recordVideoBtn.textContent = '⏹️ Stop';

    recInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - recStartMs) / 1000);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      recTimer.textContent = `${mm}:${ss}`;
    }, 500);
  });

  cameraModal.querySelectorAll('.cam-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = Number(btn.dataset.camCmd);
      const label = btn.dataset.camLabel || '';
      comair.sendCommand(cmd, label);
    });
  });
})();

// ==========================================
// Thematic Loading Screen -> Smooth Intro Video
// ==========================================
(() => {
  const loadingOverlay = document.getElementById('loadingOverlay');
  const loadingFill = document.getElementById('loadingFill');
  const loadingPct = document.getElementById('loadingPct');
  const overlay = document.getElementById('introOverlay');
  const video = document.getElementById('introVideo');
  const unmuteBtn = document.getElementById('unmuteIntroBtn');
  if (!overlay || !video) return;

  let finished = false;
  let introStarted = false;
  let fallbackTimer = null;

  function finishIntro() {
    if (finished) return;
    finished = true;
    if (fallbackTimer) clearTimeout(fallbackTimer);
    overlay.classList.add('fade-out');
    setTimeout(() => {
      try { video.pause(); } catch (_) {}
      overlay.remove();
    }, 820);
  }

  function unmuteIntro() {
    video.muted = false;
    if (unmuteBtn) unmuteBtn.classList.add('hidden');
  }

  function startIntro() {
    if (introStarted) return;
    introStarted = true;

    // Try playing with sound first; if browser blocks unmuted autoplay, play muted + show unmute pill
    video.muted = false;
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        video.muted = true;
        if (unmuteBtn) unmuteBtn.classList.remove('hidden');
        const p2 = video.play();
        if (p2 && typeof p2.catch === 'function') {
          p2.catch(() => finishIntro());
        }
      });
    }

    fallbackTimer = setTimeout(finishIntro, 15000);
  }

  // Start cross-dissolving slightly before the last frame so there is zero freeze/jump
  video.addEventListener('timeupdate', () => {
    if (video.duration && Number.isFinite(video.duration)) {
      if (video.duration - video.currentTime <= 0.7) {
        finishIntro();
      }
    }
  });

  video.addEventListener('ended', finishIntro);
  video.addEventListener('error', finishIntro);
  if (unmuteBtn) unmuteBtn.addEventListener('click', (e) => { e.stopPropagation(); unmuteIntro(); });
  overlay.addEventListener('click', () => {
    comair.ensureContext();
    comair.playSfx('pop');
    finishIntro();
  });

  if (!loadingOverlay || !loadingFill || !loadingPct) {
    startIntro();
    return;
  }

  let progress = 0;
  let videoReady = video.readyState >= 3;
  const markReady = () => { videoReady = true; };
  video.addEventListener('canplaythrough', markReady, { once: true });
  video.addEventListener('loadeddata', markReady, { once: true });

  const startedAt = Date.now();
  const minDurationMs = 1900;
  const maxWaitMs = 4500;

  const tick = setInterval(() => {
    const elapsed = Date.now() - startedAt;
    const target = videoReady || elapsed > maxWaitMs
      ? Math.min(100, Math.round((elapsed / minDurationMs) * 100))
      : Math.min(88, Math.round((elapsed / maxWaitMs) * 88));

    progress = Math.max(progress, target);
    loadingFill.style.width = `${progress}%`;
    loadingPct.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(tick);
      startIntro();
      setTimeout(() => {
        loadingOverlay.classList.add('fade-out');
        setTimeout(() => loadingOverlay.remove(), 680);
      }, 140);
    }
  }, 45);
})();
