/**
 * CHINMAYEE H. — PORTFOLIO SCRIPT
 * Refined edition — all ASTROCARE references removed
 * ─────────────────────────────────────────────────
 *  1. Navbar scroll shrink + mobile menu toggle
 *  2. Active nav-link tracking (IntersectionObserver)
 *  3. Scroll-reveal animations
 *  4. Back-to-top button
 *  5. Contact form with validation
 *  6. Resume button guard (shows toast if PDF missing)
 *  7. Dynamic footer year
 *  8. GitHub API — profile stats + repo cards
 *  9. Smooth scroll polyfill
 */

'use strict';

/* ═══════════════════════════════════════
   HELPERS
═══════════════════════════════════════ */
const $  = id  => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ═══════════════════════════════════════
   1. NAVBAR
═══════════════════════════════════════ */
const navbar     = $('navbar');
const hamburger  = $('hamburger');
const navLinks   = $('navLinks');
const navOverlay = $('navOverlay');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 48);
  updateActiveLink();
  toggleBackTop();
}

window.addEventListener('scroll', onScroll, { passive: true });

function openMenu(state) {
  const isOpen = (state !== undefined)
    ? state
    : !navLinks.classList.contains('open');

  navLinks.classList.toggle('open', isOpen);
  navOverlay.classList.toggle('show', isOpen);
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

hamburger.addEventListener('click', () => openMenu());
navOverlay.addEventListener('click', () => openMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) openMenu(false);
});

// Close menu when any nav link is clicked
$$('.nav-link').forEach(link => link.addEventListener('click', () => openMenu(false)));

/* ═══════════════════════════════════════
   2. ACTIVE NAV LINK
   Uses IntersectionObserver for accuracy
═══════════════════════════════════════ */
const navItems = $$('.nav-link');
let activeSection = 'home';

function setActive(id) {
  if (id === activeSection) return;
  activeSection = id;
  navItems.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
  });
}

function updateActiveLink() {
  const y = window.scrollY + (navbar.offsetHeight || 70) + 40;
  $$('section[id]').forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      setActive(sec.id);
    }
  });
}

// Also observe sections for more reliable tracking
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, { threshold: 0.35 });

$$('section[id]').forEach(sec => sectionObs.observe(sec));

/* ═══════════════════════════════════════
   3. SCROLL REVEAL
═══════════════════════════════════════ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -44px 0px'
});

$$('.reveal').forEach(el => revealObs.observe(el));

/* ═══════════════════════════════════════
   4. BACK-TO-TOP
═══════════════════════════════════════ */
const backTop = $('backTop');

function toggleBackTop() {
  if (backTop) backTop.classList.toggle('show', window.scrollY > 500);
}

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════
   5. CONTACT FORM
═══════════════════════════════════════ */
const contactForm = $('contactForm');
const cfSuccess   = $('cfSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    removeAlert();

    const name    = $('cf-name')?.value.trim()    || '';
    const email   = $('cf-email')?.value.trim()   || '';
    const message = $('cf-message')?.value.trim() || '';

    if (!name || !email || !message) {
      showAlert('Please fill in all fields.', 'error');
      return;
    }
    if (!isEmail(email)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
    }

    /*
      ─── CONNECT TO A REAL FORM SERVICE ───────────────────────
      Option A — Formspree:
        1. Go to https://formspree.io and create a free form.
        2. Replace the fetch URL below with your Formspree endpoint.
        3. Remove the setTimeout simulation.
      ──────────────────────────────────────────────────────────
      Example:
        fetch('https://formspree.io/f/YOUR_FORM_ID', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        }).then(r => { if (r.ok) showSuccess(); else throw new Error(); })
          .catch(() => showAlert('Something went wrong. Try emailing directly.', 'error'));
      ──────────────────────────────────────────────────────────
    */

    // Simulated send (replace with real integration above)
    setTimeout(() => {
      contactForm.style.display = 'none';
      if (cfSuccess) cfSuccess.style.display = 'flex';
    }, 1300);
  });
}

function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function showAlert(msg, type) {
  removeAlert();
  const p = document.createElement('p');
  p.className = 'cf-alert';
  p.setAttribute('role', 'alert');
  p.textContent = msg;
  p.style.cssText = [
    'font-size:.82rem', 'padding:9px 14px', 'border-radius:8px',
    'margin-top:4px', 'line-height:1.5',
    type === 'error'
      ? 'background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:#b91c1c'
      : 'background:rgba(22,163,74,.07);border:1px solid rgba(22,163,74,.25);color:#15803d'
  ].join(';');
  if (contactForm) contactForm.appendChild(p);
  setTimeout(removeAlert, 4500);
}

function removeAlert() {
  document.querySelector('.cf-alert')?.remove();
}

/* ═══════════════════════════════════════
   6. RESUME BUTTON GUARD
═══════════════════════════════════════ */
const RESUME_PATH = 'assets/Chinmayee_Resume.pdf';

function guardResumeBtn(id) {
  const btn = $(id);
  if (!btn) return;
  btn.addEventListener('click', function (e) {
    // Attempt a HEAD request; if the PDF is missing, intercept + show toast
    fetch(RESUME_PATH, { method: 'HEAD', cache: 'no-cache' })
      .then(r => { if (!r.ok) throw new Error('missing'); })
      .catch(() => {
        e.preventDefault();
        showResumeToast();
      });
  });
}

function showResumeToast() {
  if ($('resumeToast')) return;
  const t = document.createElement('div');
  t.id = 'resumeToast';
  t.setAttribute('role', 'status');
  t.innerHTML = `<i class="fas fa-info-circle" style="flex-shrink:0"></i>
    Add your resume at <strong>portfolio/assets/Chinmayee_Resume.pdf</strong>`;
  t.style.cssText = [
    'position:fixed', 'bottom:76px', 'left:50%', 'transform:translateX(-50%)',
    'background:#292722', 'color:#F8F6F0',
    'padding:13px 22px', 'border-radius:8px',
    'font-size:.82rem', 'z-index:9999',
    'box-shadow:0 4px 20px rgba(0,0,0,.3)',
    'max-width:92vw', 'white-space:nowrap',
    'display:flex', 'align-items:center', 'gap:10px',
    "font-family:'Inter',sans-serif",
  ].join(';');
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4800);
}

['resumeDownloadBtn', 'viewResumeBtn', 'downloadResumeBtn'].forEach(guardResumeBtn);

/* ═══════════════════════════════════════
   7. FOOTER YEAR
═══════════════════════════════════════ */
const yearEl = $('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ═══════════════════════════════════════
   8. GITHUB API
═══════════════════════════════════════ */
const GH_USER   = 'chinmayee2007';
const GH_API    = 'https://api.github.com';
const MAX_REPOS = 6;

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', C: '#555555', 'C++': '#f34b7d', 'C#': '#178600',
  HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Kotlin: '#A97BFF',
  Swift: '#F05138', Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516',
  PHP: '#4F5D95', 'Jupyter Notebook': '#DA5B0B', default: '#B49A78'
};

function langColor(l) { return LANG_COLORS[l] || LANG_COLORS.default; }

async function ghFetch(path) {
  const r = await fetch(`${GH_API}${path}`, {
    headers: { 'Accept': 'application/vnd.github.v3+json' }
  });
  if (!r.ok) {
    const err = new Error(r.statusText || `HTTP ${r.status}`);
    err.status = r.status;
    throw err;
  }
  return r.json();
}

function safeSet(id, val) {
  const el = $(id);
  if (el) el.textContent = (val !== null && val !== undefined) ? String(val) : '0';
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function buildRepoCard(repo) {
  const a = document.createElement('a');
  a.href      = repo.html_url;
  a.target    = '_blank';
  a.rel       = 'noopener noreferrer';
  a.className = 'repo-card';
  a.setAttribute('aria-label', `Open repository ${repo.name} on GitHub`);

  const desc = repo.description
    ? `<p class="repo-desc">${esc(repo.description)}</p>`
    : `<p class="repo-desc no-desc">No description provided.</p>`;

  const lang = repo.language
    ? `<span class="repo-lang">
         <span class="lang-dot" style="background:${langColor(repo.language)};" aria-hidden="true"></span>
         ${esc(repo.language)}
       </span>` : '';

  const stars = `<span class="repo-stars">
    <i class="fas fa-star" aria-hidden="true"></i> ${repo.stargazers_count ?? 0}
  </span>`;

  const forks = repo.forks_count
    ? `<span class="repo-forks">
         <i class="fas fa-code-branch" aria-hidden="true"></i> ${repo.forks_count}
       </span>` : '';

  a.innerHTML = `
    <div class="repo-card-header">
      <div class="repo-name-row">
        <i class="fas fa-book-open" aria-hidden="true"></i>
        <span class="repo-name">${esc(repo.name)}</span>
      </div>
      <i class="fas fa-external-link-alt repo-external-icon" aria-hidden="true"></i>
    </div>
    ${desc}
    <div class="repo-meta">${lang}${stars}${forks}</div>
  `;
  return a;
}

function renderRepos(repos) {
  const grid    = $('repoGrid');
  const viewAll = $('repoViewAll');
  const loading = $('repoLoading');
  const errEl   = $('repoError');
  const emptyEl = $('repoEmpty');

  if (loading) loading.style.display = 'none';

  if (!repos || repos.length === 0) {
    if (emptyEl) emptyEl.style.display = 'flex';
    return;
  }

  // Prefer original repos; fall back to all if only forks exist
  const originals = repos.filter(r => !r.fork);
  const finalList = (originals.length ? originals : repos).slice(0, MAX_REPOS);

  if (grid) {
    finalList.forEach(r => grid.appendChild(buildRepoCard(r)));
    grid.style.display = 'grid';
  }

  if (repos.length > MAX_REPOS && viewAll) {
    viewAll.style.display = 'flex';
  }
}

function renderRepoError(msg) {
  const loading = $('repoLoading');
  const errEl   = $('repoError');
  const errMsg  = $('repoErrorMsg');
  if (loading) loading.style.display = 'none';
  if (errEl)   errEl.style.display   = 'flex';
  if (errMsg)  errMsg.textContent    = msg;
}

async function initGitHub() {
  try {
    const [profile, repos] = await Promise.all([
      ghFetch(`/users/${GH_USER}`),
      ghFetch(`/users/${GH_USER}/repos?sort=updated&direction=desc&per_page=100`)
    ]);
    safeSet('ghRepoCount', profile.public_repos);
    safeSet('ghFollowers', profile.followers);
    safeSet('ghFollowing', profile.following);
    renderRepos(repos);
  } catch (err) {
    console.warn('[GitHub API]', err.message);
    if (err.status === 403) {
      renderRepoError('GitHub API rate limit reached. Repositories will load again after a short wait.');
    } else if (err.status === 404) {
      renderRepoError('GitHub profile not found. Please verify the username.');
    } else {
      renderRepoError('Could not reach the GitHub API right now. Check your internet connection.');
    }
  }
}

/* ═══════════════════════════════════════
   9. SMOOTH SCROLL POLYFILL
═══════════════════════════════════════ */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = (navbar?.offsetHeight || 70) + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  onScroll();       // Set initial navbar state
  updateActiveLink();
  initGitHub();     // Begin fetching GitHub data

  // Developer signature in console
  console.log(
    '%c✦ Chinmayee H. Portfolio',
    'font-family:Georgia,serif;font-size:15px;color:#B49A78;font-weight:bold;'
  );
  console.log(
    '%cMinimal Luxury Edition · HTML · CSS · JavaScript',
    'font-size:11px;color:#716B60;font-family:Inter,sans-serif;'
  );
});
