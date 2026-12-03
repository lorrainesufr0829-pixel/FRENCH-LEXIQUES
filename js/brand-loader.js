/* LEXIQUE mascot: full-screen storybook page transition */
(function () {
  if (window.__lexiqueBrandLoaderReady) return;
  window.__lexiqueBrandLoaderReady = true;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mascot = '';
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

  function applyMascot(data) {
    if (!data) return;
    mascot = 'data:image/webp;base64,' + data.trim();
    document.querySelectorAll('.lx-mascot-mark, .lx-loader-mascot').forEach(function (img) {
      img.src = mascot;
    });
  }

  fetch(new URL('assets/lexique-mascot.webp.b64', document.baseURI).href, { cache: 'force-cache' })
    .then(function (response) { return response.ok ? response.text() : ''; })
    .then(applyMascot)
    .catch(function () { /* The transition remains usable if the mascot file is unavailable. */ });

  const header = document.querySelector('.site-header');
  if (header && !header.querySelector('.lx-mascot-mark')) {
    const mark = document.createElement('img');
    mark.className = 'lx-mascot-mark';
    mark.alt = 'LEXIQUE mascot';
    mark.setAttribute('aria-hidden', 'true');
    if (mascot) mark.src = mascot;
    header.appendChild(mark);
  }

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

  window.addEventListener('pageshow', function () {
    overlay.classList.remove('is-visible');
    document.body.classList.remove('lx-is-leaving');
    stopPhrases();
    navigating = false;
  });
})();