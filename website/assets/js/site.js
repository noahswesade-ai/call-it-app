/* Underdog website: navigation, scroll reveals, store buttons, confetti and the "Call it" demo. */
(function () {
  const cfg = window.UNDERDOG || {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- Mobile menu -----
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // ----- Store buttons: real link when the store page exists, otherwise "Coming soon" -----
  document.querySelectorAll('[data-store]').forEach((el) => {
    const ios = el.dataset.store === 'ios';
    const url = ios ? cfg.appStoreUrl : cfg.googlePlayUrl;
    if (url) {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
      el.classList.remove('btn-soon');
      el.removeAttribute('aria-disabled');
      el.querySelectorAll('.badge-soon').forEach((b) => b.remove());
      if (cfg.useOfficialBadges) {
        el.className = 'store-link';
        el.innerHTML = `<img class="store-img" src="${el.dataset.base || ''}assets/img/badges/${ios ? 'app-store' : 'google-play'}.svg" alt="${ios ? 'Download on the App Store' : 'Get it on Google Play'}">`;
      }
    } else {
      el.classList.add('btn-soon');
      el.setAttribute('aria-disabled', 'true');
      el.removeAttribute('href');
      el.addEventListener('click', (e) => e.preventDefault());
      const big = el.querySelector('.big');
      if (big && !el.querySelector('.badge-soon')) big.insertAdjacentHTML('beforeend', ' <span class="badge-soon">Soon</span>');
    }
  });

  // Contact email (footer etc.)
  document.querySelectorAll('[data-contact]').forEach((el) => {
    if (!cfg.contactEmail) return el.closest('li, p, span')?.remove();
    el.href = 'mailto:' + cfg.contactEmail;
    if (!el.textContent.trim()) el.textContent = cfg.contactEmail;
  });

  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // ----- Reveal on scroll -----
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  // ----- Confetti -----
  const COLORS = ['#FFC23D', '#FF5C7A', '#4CC9F0', '#3DDC97', '#E04FB0', '#ffffff'];
  window.underdogConfetti = function (n = 90) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = COLORS[i % COLORS.length];
      c.style.setProperty('--dx', (Math.random() - 0.5) * 300 + 'px');
      c.style.setProperty('--rot', Math.random() * 900 + 'deg');
      c.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
      c.style.animationDelay = Math.random() * 0.3 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  };

  // ----- Avatar wall: tap an animal and it reacts -----
  document.querySelectorAll('.avatar-wall button').forEach((b) => {
    b.addEventListener('click', () => {
      const img = b.querySelector('img');
      const happy = img.src.includes('-happy');
      img.src = img.src.replace(happy ? '-happy' : '-sad', happy ? '-sad' : '-happy');
    });
  });

  // ----- "Call it" demo -----
  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const QUESTIONS = [
      { q: 'Who can name more countries in Africa in 30 seconds?', a: { name: 'Maya', av: 'fox', pct: 74 }, b: { name: 'Leo', av: 'panda', pct: 26 } },
      { q: 'Who can hold a plank longer?', a: { name: 'Sam', av: 'bear', pct: 68 }, b: { name: 'Jess', av: 'axolotl', pct: 32 } },
      { q: 'Who gets closer: how tall is the Eiffel Tower?', a: { name: 'Noah', av: 'owl', pct: 61 }, b: { name: 'Zoe', av: 'frog', pct: 39 } },
      { q: 'Who knows the birthday of everyone in this room?', a: { name: 'Ava', av: 'cat', pct: 81 }, b: { name: 'Ben', av: 'pig', pct: 19 } },
    ];
    let qi = 0;
    let locked = false;
    const $ = (s) => demo.querySelector(s);
    const base = demo.dataset.base || '';
    const btnA = $('.contender.a');
    const btnB = $('.contender.b');
    const result = $('.demo-result');
    const render = () => {
      const d = QUESTIONS[qi];
      $('.demo-q').textContent = d.q;
      [['a', btnA], ['b', btnB]].forEach(([k, el]) => {
        const p = d[k];
        el.classList.remove('won', 'lost');
        el.setAttribute('aria-pressed', 'false');
        el.querySelector('img').src = `${base}assets/img/avatars/${p.av}-happy.webp`;
        el.querySelector('img').alt = '';
        el.querySelector('.name').textContent = p.name;
        el.querySelector('.odds span').style.width = p.pct + '%';
        el.querySelector('.pct').textContent = `${p.pct}% of the room backs ${p.name}`;
        el.querySelector('.tag').hidden = p.pct > 33;
        el.setAttribute('aria-label', `Back ${p.name} (${p.pct}% of the room)`);
      });
      result.innerHTML = '<p class="lead center">Tap who you think wins.</p>';
      locked = false;
    };
    const pick = (side) => {
      if (locked) return;
      locked = true;
      const d = QUESTIONS[qi];
      const mine = side === 'a' ? btnA : btnB;
      mine.setAttribute('aria-pressed', 'true');
      result.innerHTML = '<p class="big">The room has spoken…</p>';
      setTimeout(() => {
        // The favourite wins most of the time, but upsets happen (that's the fun).
        const winner = Math.random() * 100 < d.a.pct * 0.85 ? 'a' : 'b';
        const winEl = winner === 'a' ? btnA : btnB;
        const loseEl = winner === 'a' ? btnB : btnA;
        const w = d[winner];
        winEl.classList.add('won');
        loseEl.classList.add('lost');
        const right = side === winner;
        const underdog = w.pct <= 33;
        const pts = right ? (underdog ? 300 : 100) : 0;
        winEl.querySelector('img').src = `${base}assets/img/avatars/${w.av}-happy.webp`;
        const l = d[winner === 'a' ? 'b' : 'a'];
        loseEl.querySelector('img').src = `${base}assets/img/avatars/${l.av}-sad.webp`;
        result.innerHTML = right
          ? `<p class="big">${underdog ? '🐶 THE UNDERDOG WON!' : 'You called it!'}</p><span class="pts">+${pts} pts${underdog ? ' · ×3' : ''}</span><button class="btn btn-sm btn-ghost" data-next>Next question →</button>`
          : `<p class="big">${w.name} wins. Not this time!</p><p class="lead center">${underdog ? 'That was the underdog: backing them paid ×3.' : 'In the real game, a wrong call costs you points (or a sip in Party mode).'}</p><button class="btn btn-sm btn-ghost" data-next>Try another →</button>`;
        if (right) window.underdogConfetti(underdog ? 140 : 60);
        result.querySelector('[data-next]').addEventListener('click', () => {
          qi = (qi + 1) % QUESTIONS.length;
          render();
        });
      }, reduced ? 100 : 1100);
    };
    btnA.addEventListener('click', () => pick('a'));
    btnB.addEventListener('click', () => pick('b'));
    render();
  }
})();
