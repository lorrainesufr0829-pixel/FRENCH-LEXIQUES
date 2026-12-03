/* LEXIQUE mascot: reliable shared page transition */
(function () {
  if (window.__lexiqueBrandLoaderReady) return;
  window.__lexiqueBrandLoaderReady = true;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mascot = '';
  let navigating = false;

  const overlay = document.createElement('div');
  overlay.className = 'lx-page-loader';
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-live', 'polite');
  overlay.innerHTML =
    '<span class="lx-loader-sparkle one" aria-hidden="true">✦</span>' +
    '<span class="lx-loader-sparkle two" aria-hidden="true">✧</span>' +
    '<div class="lx-loader-card">' +
      '<img class="lx-loader-mascot" src="" alt="">' +
      '<p class="lx-loader-title">UN PETIT INSTANT !</p>' +
      '<p class="lx-loader-copy">On prépare votre prochaine étape…</p>' +
      '<span class="lx-loader-track" aria-hidden="true"></span>' +
    '</div>';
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
    .catch(function () { /* Keep the loader functional if the mascot asset is unavailable. */ });

  const header = document.querySelector('.site-header');
  if (header && !header.querySelector('.lx-mascot-mark')) {
    const mark = document.createElement('img');
    mark.className = 'lx-mascot-mark';
    mark.alt = 'LEXIQUE mascot';
    mark.setAttribute('aria-hidden', 'true');
    if (mascot) mark.src = mascot;
    header.appendChild(mark);
  }

  function show() {
    document.body.classList.add('lx-is-leaving');
    overlay.classList.add('is-visible');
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

    // Let the browser paint the mascot overlay before leaving the current document.
    window.setTimeout(function () {
      window.location.assign(destination.href);
    }, reduceMotion ? 0 : 240);
  });

  window.addEventListener('pageshow', function () {
    overlay.classList.remove('is-visible');
    document.body.classList.remove('lx-is-leaving');
    navigating = false;
  });
})();