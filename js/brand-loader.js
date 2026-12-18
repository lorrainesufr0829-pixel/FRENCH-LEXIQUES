/* LEXIQUE mascot branding — no page-transition or entrance overlays */
(function () {
  if (window.__lexiqueBrandLoaderReady) return;
  window.__lexiqueBrandLoaderReady = true;

  const mascot = new URL('assets/mascot-default.webp', document.baseURI).href;

  // Keep the mascot in the header, but prioritize it as a visible first-screen asset.
  const header = document.querySelector('.site-header');
  if (header) {
    const heading = header.querySelector('h1');
    if (!header.querySelector('.lx-brand-dog')) {
      const logo = document.createElement('img');
      logo.className = 'lx-brand-dog';
      logo.src = mascot;
      logo.alt = '';
      logo.setAttribute('aria-hidden', 'true');
      logo.decoding = 'async';
      logo.loading = 'eager';
      logo.fetchPriority = 'high';
      if (heading) {
        heading.insertBefore(logo, heading.firstChild);
        heading.classList.add('lx-brand-wordmark');
      } else {
        header.insertBefore(logo, header.firstChild);
      }
    }
  }

  // Keep the existing paw feedback on clicks; it is independent of page navigation.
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

  // Page-specific mascot companion. Eager + high priority prevents it being
  // deprioritized behind below-the-fold content; normal navigation is untouched.
  const pagePath = window.location.pathname.toLowerCase();
  const companionPages = [
    { match: '/library.html', host: '.library-container', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot thinking', message: 'Let’s explore your words.' },
    { match: '/study.html', host: '.study-container', image: 'assets/mascot-studying.webp', alt: 'LEXIQUE mascot studying', message: 'Ready for today’s practice?' },
    { match: '/import.html', host: '.import-container', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot preparing vocabulary', message: 'Let’s add some new words.' },
    { match: '/statistics.html', host: '.statistics-main', image: 'assets/mascot-happy.webp', alt: 'LEXIQUE mascot celebrating progress', message: 'Every word counts. Look how far you’ve come!' },
    { match: '/settings.html', host: '.main-content', image: 'assets/mascot-resting.webp', alt: 'LEXIQUE mascot resting', message: 'Make your learning space yours.' },
    { match: '/exam-collections.html', host: '.exam-page', image: 'assets/mascot-thinking.webp', alt: 'LEXIQUE mascot exploring exam collections', message: 'Choose your next challenge.' },
    { match: '/index.html', host: '.main-content', image: 'assets/mascot-happy.webp', alt: 'LEXIQUE mascot smiling', message: 'Bonjour ! Let’s learn French.' }
  ];
  const config = companionPages.find(item => pagePath.endsWith(item.match)) ||
    (pagePath.endsWith('/') ? { host: '.main-content', image: 'assets/mascot-happy.webp', alt: 'LEXIQUE mascot smiling', message: 'Bonjour ! Let’s learn French.' } : null);

  if (config && !document.querySelector('.lx-mascot-companion')) {
    const host = document.querySelector(config.host);
    if (host) {
      const imageUrl = new URL(config.image, document.baseURI).href;
      const preload = document.createElement('link');
      preload.rel = 'preload';
      preload.as = 'image';
      preload.href = imageUrl;
      preload.fetchPriority = 'high';
      document.head.appendChild(preload);

      const companion = document.createElement('aside');
      companion.className = 'lx-mascot-companion';
      companion.setAttribute('aria-label', 'LEXIQUE mascot');
      companion.innerHTML =
        '<div class="lx-companion-art">' +
          '<img src="' + imageUrl + '" alt="' + config.alt + '" loading="eager" decoding="async" fetchpriority="high">' +
          '<span class="lx-companion-spark" aria-hidden="true">✦</span>' +
        '</div>' +
        '<div class="lx-companion-bubble" aria-hidden="true"><span>' + config.message + '</span><i>🐾</i></div>';
      host.insertBefore(companion, host.firstChild);
    }
  }
})();
