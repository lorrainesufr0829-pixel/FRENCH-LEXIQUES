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

  // One floating mascot interaction across the site, with page-specific greetings.
  const pagePath = window.location.pathname.toLowerCase();
  const greetings = [
    { match: '/index.html', image: 'assets/mascot-happy.webp', message: 'Bonjour ! Let’s learn French.' },
    { match: '/library.html', image: 'assets/mascot-thinking.webp', message: 'Let’s explore your words.' },
    { match: '/study.html', image: 'assets/mascot-studying.webp', message: 'Ready for today’s practice?' },
    { match: '/import.html', image: 'assets/mascot-thinking.webp', message: 'Let’s add some new words.' },
    { match: '/statistics.html', image: 'assets/mascot-happy.webp', message: 'Every word counts. Look how far you’ve come!' },
    { match: '/settings.html', image: 'assets/mascot-resting.webp', message: 'Make your learning space yours.' },
    { match: '/exam-collections.html', image: 'assets/mascot-thinking.webp', message: 'Choose your next challenge.' },
    { match: '/reading.html', image: 'assets/mascot-studying.webp', message: 'Let’s read and learn something new.' }
  ];
  const config = greetings.find(item => pagePath.endsWith(item.match)) ||
    { image: 'assets/mascot-happy.webp', message: 'Bonjour ! Let’s learn French.' };

  if (!document.querySelector('.lx-floating-mascot')) {
    const dock = document.createElement('div');
    dock.className = 'lx-floating-mascot';

    const toggle = document.createElement('button');
    toggle.className = 'lx-floating-mascot-button';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open mascot greeting');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'lx-mascot-greeting');

    const dog = document.createElement('img');
    dog.src = new URL(config.image, document.baseURI).href;
    dog.alt = '';
    dog.decoding = 'async';
    dog.loading = 'eager';
    toggle.appendChild(dog);

    const bubble = document.createElement('div');
    bubble.className = 'lx-floating-greeting';
    bubble.id = 'lx-mascot-greeting';
    bubble.hidden = true;
    bubble.setAttribute('role', 'status');
    bubble.textContent = config.message + ' 🐾';

    function setGreetingOpen(open) {
      bubble.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close mascot greeting' : 'Open mascot greeting');
      dock.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setGreetingOpen(bubble.hidden);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setGreetingOpen(false);
    });
    document.addEventListener('click', function (event) {
      if (!dock.contains(event.target)) setGreetingOpen(false);
    });

    dock.appendChild(bubble);
    dock.appendChild(toggle);
    document.body.appendChild(dock);
  }
})();
