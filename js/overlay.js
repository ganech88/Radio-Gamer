// ============================================
//  IMAGE PRELOADER
// ============================================
function preloadImages(games) {
  return Promise.allSettled(
    games
      .filter(game => game.image)
      .map(game => new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = game.image;
      }))
  );
}

// ============================================
//  GALLERY BUILDER
// ============================================
function initGallery() {
  const gallery = document.getElementById('gallery');
  const dotsContainer = document.getElementById('galleryDots');
  const fragment = document.createDocumentFragment();
  const dotsFragment = document.createDocumentFragment();
  let currentSlide = 0;

  GAMES.forEach((game, i) => {
    const slide = document.createElement('div');
    slide.className = 'gallery-slide' + (i === 0 ? ' active' : '');
    slide.id = 'slide-' + i;

    if (game.image) {
      const img = document.createElement('img');
      img.src = game.image;
      img.alt = game.title;
      img.loading = (i === 0) ? 'eager' : 'lazy';
      img.onerror = function() {
        this.parentElement.style.background = game.fallbackColor || 'linear-gradient(135deg, #1a1a3a, #2a1a4a)';
        this.remove();
      };
      slide.appendChild(img);
    } else {
      slide.style.background = game.fallbackColor || 'linear-gradient(135deg, #1a1a3a, #2a1a4a)';
    }

    const info = document.createElement('div');
    info.className = 'slide-info';

    const title = document.createElement('div');
    title.className = 'slide-game-title';
    title.textContent = game.title;

    const genre = document.createElement('div');
    genre.className = 'slide-genre';
    genre.textContent = game.genre;

    info.appendChild(title);
    info.appendChild(genre);
    slide.appendChild(info);
    fragment.appendChild(slide);

    const dot = document.createElement('div');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.id = 'dot-' + i;
    dotsFragment.appendChild(dot);
  });

  gallery.appendChild(fragment);
  dotsContainer.appendChild(dotsFragment);

  function showSlide(index) {
    document.querySelector('.gallery-slide.active')?.classList.remove('active');
    document.querySelector('.gallery-dot.active')?.classList.remove('active');
    document.getElementById('slide-' + index)?.classList.add('active');
    document.getElementById('dot-' + index)?.classList.add('active');
    currentSlide = index;
  }

  setInterval(() => {
    showSlide((currentSlide + 1) % GAMES.length);
  }, SLIDE_DURATION);
}

// ============================================
//  CLOCK (requestAnimationFrame)
// ============================================
function initClock() {
  const clockEl = document.getElementById('clock');
  let lastSecond = -1;

  function tick() {
    const now = new Date();
    const s = now.getSeconds();
    if (s !== lastSecond) {
      lastSecond = s;
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      clockEl.textContent = h + ':' + m + ':' + String(s).padStart(2, '0');
    }
    requestAnimationFrame(tick);
  }
  tick();
}

// ============================================
//  VISUALIZER BARS
// ============================================
function createVizBars(containerId, count) {
  const container = document.getElementById(containerId);
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const bar = document.createElement('div');
    bar.className = 'viz-bar';
    const minH = 4 + Math.random() * 8;
    const maxH = 16 + Math.random() * 20;
    const dur = 0.4 + Math.random() * 0.8;
    bar.style.setProperty('--min-h', minH + 'px');
    bar.style.setProperty('--max-h', maxH + 'px');
    bar.style.setProperty('--duration', dur + 's');
    bar.style.animationDelay = (Math.random() * -2) + 's';
    fragment.appendChild(bar);
  }

  container.appendChild(fragment);
}

// ============================================
//  FLOATING PARTICLES
// ============================================
function createParticles(count) {
  const container = document.getElementById('particles');
  const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)'];
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 2 + Math.random() * 4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 1920 + 'px';
    p.style.top = (400 + Math.random() * 600) + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = (Math.random() * -10) + 's';
    p.style.boxShadow = '0 0 ' + (size * 3) + 'px currentColor';
    fragment.appendChild(p);
  }

  container.appendChild(fragment);
}

// ============================================
//  INIT
// ============================================
preloadImages(GAMES).then(() => {
  initGallery();
  initClock();
  createVizBars('visualizer', VISUALIZER_BAR_COUNT);
  createVizBars('visualizer2', VISUALIZER_BAR_COUNT);
  createParticles(PARTICLE_COUNT);
});
