/* LEXIQUE mascot: full-screen storybook page transition */
(function () {
  if (window.__lexiqueBrandLoaderReady) return;
  window.__lexiqueBrandLoaderReady = true;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mascot = new URL('assets/mascot-default.png', document.baseURI).href;
  let navigating = false;
  let phraseTimer = null;

  const overlay = document.createElement('div');
  overlay.className = 'lx-page-loader';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-live', 'polite');
  overlay.setAttribute('aria-label', 'LEXIQUE is preparing the next page');
  overlay.innerHTML =
    '<span class="lx-loader-sparkle one" aria-hidden="true">✦</span>' +
    '<span class="lx-loader-sparkle two" aria-hidden="true">✧</span>' +
    '<span class="lx-loader-sparkle three" aria-hidden="true">✦</span>' +
    '<section class="lx-loader-card">' +
      '<div class="lx-loader-brand" aria-label="LEXIQUE">LEXIQUE</div>' +
      '<div class="lx-loader-art">' +
        '<img class="lx-loader-mascot" src="" alt="" decoding="async">' +
      '</div>' +
      '<p class="lx-loader-title">Un petit instant…</p>' +
      '<p class="lx-loader-copy">On prépare votre prochaine étape.</p>' +
      '<span class="lx-loader-track" aria-hidden="true"></span>' +
      '<p class="lx-loader-footnote">Apprendre le français, un mot à la fois</p>' +
    '</section>';
  document.body.appendChild(overlay);

  // A short branded entrance on every fresh page load; the same overlay is reused for navigation.
  let introPlaying = !reduceMotion;
  if (introPlaying) {
    document.body.classList.add('lx-is-entering');
    overlay.classList.add('is-intro', 'is-visible');
  }

  document.querySelectorAll('.lx-mascot-mark, .lx-loader-mascot').forEach(function (img) {
    img.src = mascot;
  });

  const header = document.querySelector('.site-header');
  if (header) {
    const heading = header.querySelector('h1');
    const logo = document.createElement('img');
    logo.className = 'lx-brand-dog';
    logo.src = mascot;
    logo.alt = '';
    logo.setAttribute('aria-hidden', 'true');
    if (heading && !heading.querySelector('.lx-brand-dog')) {
      heading.insertBefore(logo, heading.firstChild);
      heading.classList.add('lx-brand-wordmark');
    } else if (!heading && !header.querySelector('.lx-brand-dog')) {
      header.insertBefore(logo, header.firstChild);
    }
  }

  // A small paw-print response on every interactive control.
  document.addEventListener('click', function (event) {
    const target = event.target.closest &&
      event.target.closest('button, a[href], [role="button"], .primary-button, .secondary-button, .study-primary-button, input[type="submit"]');
    if (!target || target.disabled || target.getAttribute('aria-disabled') === 'true') return;
    const paw = document.createElement('span');
    paw.className = 'lx-click-paw';
    paw.textContent = '🐾';
    paw.setAttribute('aria-hidden', 'true');
    paw.style.left = event.clientX + 'px';
    paw.style.top = event.clientY + 'px';
    document.body.appendChild(paw);
    window.setTimeout(function () { paw.remove(); }, 720);
  }, true);

  const copy = overlay.querySelector('.lx-loader-copy');
  const phrases = [
    'On prépare votre prochaine étape.',
    'Chaque mot appris vous rapproche de votre objectif.',
    'Un peu de français chaque jour, et vous progressez.',
    'Votre espace d’apprentissage arrive…'
  ];
  let phraseIndex = 0;

  function startPhrases() {
    if (reduceMotion || phraseTimer) return;
    phraseTimer = window.setInterval(function () {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      copy.textContent = phrases[phraseIndex];
    }, 1450);
  }

  function stopPhrases() {
    if (phraseTimer) window.clearInterval(phraseTimer);
    phraseTimer = null;
    phraseIndex = 0;
    copy.textContent = phrases[0];
  }

  function finishIntro() {
    if (!introPlaying) return;
    introPlaying = false;
    overlay.classList.remove('is-visible', 'is-intro');
    document.body.classList.remove('lx-is-entering');
    stopPhrases();
  }

  if (introPlaying) {
    startPhrases();
    window.setTimeout(finishIntro, 1720);
  }

  function show() {
    document.body.classList.add('lx-is-leaving');
    overlay.classList.add('is-visible');
    startPhrases();
  }

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    let destination;
    try { destination = new URL(link.href, document.baseURI); } catch (_) { return; }
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname &&
        destination.search === window.location.search) return;
    if (destination.hash && destination.pathname === window.location.pathname) return;
    if (!/\.html?$/i.test(destination.pathname)) return;
    if (navigating) { event.preventDefault(); return; }

    event.preventDefault();
    navigating = true;
    if (!reduceMotion) show();

    window.setTimeout(function () {
      window.location.assign(destination.href);
    }, reduceMotion ? 0 : 420);
  });

  window.addEventListener('pageshow', function (event) {
    // A bfcache restore should never leave the transition layer covering the page.
    if (event.persisted) {
      introPlaying = false;
      overlay.classList.remove('is-visible', 'is-intro');
      document.body.classList.remove('lx-is-entering');
      document.body.classList.remove('lx-is-leaving');
      stopPhrases();
    }
    navigating = false;
  });


  // Add a page-specific mascot companion across the main learning areas.
  const pagePath = window.location.pathname.toLowerCase();
  const companionPages = [
    { match: '/library.html', host: '.library-container', image: 'assets/mascot-thinking.png', alt: 'LEXIQUE mascot thinking', message: 'Let’s explore your words.' },
    { match: '/study.html', host: '.study-container', image: 'assets/mascot-studying.png', alt: 'LEXIQUE mascot studying', message: 'Ready for today’s practice?' },
    { match: '/import.html', host: '.import-container', image: 'assets/mascot-thinking.png', alt: 'LEXIQUE mascot preparing vocabulary', message: 'Let’s add some new words.' },
    { match: '/statistics.html', host: '.statistics-main', image: 'assets/mascot-happy.png', alt: 'LEXIQUE mascot celebrating progress', message: 'Every word counts. Look how far you’ve come!' },
    { match: '/settings.html', host: '.main-content', image: 'assets/mascot-resting.png', alt: 'LEXIQUE mascot resting', message: 'Make your learning space yours.' },
    { match: '/exam-collections.html', host: '.exam-page', image: 'assets/mascot-thinking.png', alt: 'LEXIQUE mascot exploring exam collections', message: 'Choose your next challenge.' },
    { match: '/index.html', host: '.main-content', image: 'assets/mascot-happy.png', alt: 'LEXIQUE mascot smiling', message: 'Bonjour ! Let’s learn French.' }
  ];
  const companionConfig = companionPages.find(function (item) {
    return pagePath.endsWith(item.match);
  }) || (pagePath.endsWith('/') ? {
    host: '.main-content', image: 'assets/mascot-happy.png',
    alt: 'LEXIQUE mascot smiling', message: 'Bonjour ! Let’s learn French.'
  } : null);

  if (companionConfig && !document.querySelector('.lx-mascot-companion')) {
    const host = document.querySelector(companionConfig.host);
    if (host) {
      const companion = document.createElement('aside');
      companion.className = 'lx-mascot-companion';
      companion.setAttribute('aria-label', 'LEXIQUE mascot');
      companion.innerHTML =
        '<div class="lx-companion-art">' +
          '<img src="' + new URL(companionConfig.image, document.baseURI).href + '" alt="' + companionConfig.alt + '" loading="eager" decoding="async">' +
          '<span class="lx-companion-spark" aria-hidden="true">✦</span>' +
        '</div>' +
        '<div class="lx-companion-bubble" aria-hidden="true"><span>' + companionConfig.message + '</span><i>🐾</i></div>';
      host.insertBefore(companion, host.firstChild);
    }
  }

})();