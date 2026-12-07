(() => {
  'use strict';

  // Replace this URL with your live Gumroad product URL before publishing.
  const GUMROAD_CHECKOUT_URL = 'https://tabmaster31.gumroad.com/l/tunebar-pro';

  const PRESETS = {
    neon: {
      title: 'Midnight City Synthwave',
      artist: 'Spotify • Neon Pulse',
      lyric: '"Cruising through the neon skyline tonight..."',
      artText: 'MS',
      artGrad: 'linear-gradient(135deg, #00f5d4, #2563eb)',
      bgHex: '#0D1021',
      accentHex: '#00F5D4',
      borderHex: '#253059',
      secHex: '#93B4E8',
      cur: 78,
      dur: 204
    },
    ember: {
      title: 'Highway Horizon',
      artist: 'YouTube Music • Sunset Drive',
      lyric: '"Golden skies fading in the rear-view mirror..."',
      artText: 'HH',
      artGrad: 'linear-gradient(135deg, #ff7a18, #e11d48)',
      bgHex: '#1D1214',
      accentHex: '#FF7A18',
      borderHex: '#4B282E',
      secHex: '#E0A99B',
      cur: 94,
      dur: 221
    },
    matcha: {
      title: 'Moss & Raindrops',
      artist: 'SoundCloud • Lo-Fi Forest',
      lyric: '"Quiet beats under the cedar canopy..."',
      artText: 'MR',
      artGrad: 'linear-gradient(135deg, #4ade80, #059669)',
      bgHex: '#101A14',
      accentHex: '#4ADE80',
      borderHex: '#264232',
      secHex: '#9FD4B2',
      cur: 46,
      dur: 175
    },
    violet: {
      title: 'Astral Bassline',
      artist: 'YouTube Music • Royal Bass',
      lyric: '"Echoes bouncing off the amethyst wall..."',
      artText: 'AB',
      artGrad: 'linear-gradient(135deg, #a855f7, #ec4899)',
      bgHex: '#161122',
      accentHex: '#A855F7',
      borderHex: '#3A2A5E',
      secHex: '#C4B5FD',
      cur: 132,
      dur: 196
    }
  };

  const DEFAULT_DARK = {
    bgHex: '#14161D',
    accentHex: '#FF3B5C',
    borderHex: '#2E3446',
    secHex: '#B0B8C9'
  };

  let activePreset = 'neon';
  let isPro = true;
  let isPlaying = true;
  let curSec = PRESETS.neon.cur;
  let durSec = PRESETS.neon.dur;

  const buyBtn = document.getElementById('gumroadBuyBtn');
  if (buyBtn) buyBtn.href = GUMROAD_CHECKOUT_URL;

  const el = {
    art: document.getElementById('demoArt'),
    title: document.getElementById('demoTitle'),
    artist: document.getElementById('demoArtist'),
    lyric: document.getElementById('demoLyric'),
    cur: document.getElementById('demoCur'),
    dur: document.getElementById('demoDur'),
    seekFill: document.getElementById('demoSeekFill'),
    seekWrap: document.getElementById('demoSeekWrap'),
    playBtn: document.getElementById('demoPlayBtn'),
    shufBtn: document.getElementById('demoShufBtn'),
    repBtn: document.getElementById('demoRepBtn'),
    likeBtn: document.getElementById('demoLikeBtn'),
    queueBtn: document.getElementById('demoQueueBtn'),
    queueDrawer: document.getElementById('demoQueueDrawer'),
    proBtn: document.getElementById('tierProBtn'),
    freeBtn: document.getElementById('tierFreeBtn'),
    caption: document.getElementById('demoCaption')
  };

  function fmt(sec) {
    const t = Math.max(0, Math.floor(sec));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  }

  function renderDemo() {
    const p = PRESETS[activePreset];
    const theme = isPro ? p : DEFAULT_DARK;
    const rs = document.documentElement.style;
    rs.setProperty('--bar-bg', theme.bgHex);
    rs.setProperty('--bar-accent', theme.accentHex);
    rs.setProperty('--bar-border', theme.borderHex);
    rs.setProperty('--bar-sec', theme.secHex);

    el.art.textContent = p.artText;
    el.art.style.background = p.artGrad;
    el.title.textContent = p.title;
    el.artist.textContent = p.artist;
    el.lyric.textContent = p.lyric;
    el.cur.textContent = fmt(curSec);
    el.dur.textContent = fmt(durSec);
    el.seekFill.style.width = `${Math.min(100, Math.max(0, (curSec / Math.max(1, durSec)) * 100))}%`;
    el.playBtn.innerHTML = isPlaying ? '&#10074;&#10074;' : '&#9654;';

    el.caption.textContent = isPro
      ? 'Pro active: TuneBar automatically matches the bar colors to the playing album art.'
      : 'Free edition: Full controls & overlays included using the Default Dark theme.';
  }

  document.querySelectorAll('#songChips .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#songChips .chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      activePreset = btn.dataset.preset || 'neon';
      curSec = PRESETS[activePreset].cur;
      durSec = PRESETS[activePreset].dur;
      renderDemo();
    });
  });

  el.proBtn.addEventListener('click', () => {
    isPro = true;
    el.proBtn.classList.add('active');
    el.freeBtn.classList.remove('active');
    renderDemo();
  });

  el.freeBtn.addEventListener('click', () => {
    isPro = false;
    el.freeBtn.classList.add('active');
    el.proBtn.classList.remove('active');
    renderDemo();
  });

  el.playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    renderDemo();
  });

  for (const toggleBtn of [el.shufBtn, el.repBtn, el.likeBtn]) {
    toggleBtn.addEventListener('click', () => toggleBtn.classList.toggle('on'));
  }

  el.queueBtn.addEventListener('click', () => {
    el.queueBtn.classList.toggle('on');
    el.queueDrawer.classList.toggle('hidden');
  });

  el.seekWrap.addEventListener('click', (e) => {
    const rect = el.seekWrap.getBoundingClientRect();
    if (rect.width > 0) {
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      curSec = Math.round(ratio * durSec);
      renderDemo();
    }
  });

  document.getElementById('demoBack10').addEventListener('click', () => {
    curSec = Math.max(0, curSec - 10);
    renderDemo();
  });

  document.getElementById('demoFwd10').addEventListener('click', () => {
    curSec = Math.min(durSec, curSec + 10);
    renderDemo();
  });

  document.querySelectorAll('.tb-queue-row').forEach((row) => {
    row.addEventListener('click', () => {
      const keys = ['ember', 'matcha', 'violet'];
      const idx = Number(row.dataset.idx) || 0;
      const nextKey = keys[idx % keys.length];
      document.querySelectorAll('#songChips .chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.preset === nextKey);
      });
      activePreset = nextKey;
      curSec = PRESETS[nextKey].cur;
      durSec = PRESETS[nextKey].dur;
      el.queueDrawer.classList.add('hidden');
      el.queueBtn.classList.remove('on');
      renderDemo();
    });
  });

  window.setInterval(() => {
    if (isPlaying) {
      curSec = curSec + 1 > durSec ? 0 : curSec + 1;
      el.cur.textContent = fmt(curSec);
      el.seekFill.style.width = `${Math.min(100, Math.max(0, (curSec / Math.max(1, durSec)) * 100))}%`;
    }
  }, 1000);

  renderDemo();
})();
