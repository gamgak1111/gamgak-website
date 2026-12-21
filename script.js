/* 감각디자인 (GAMGAK DESIGN) — portfolio site interactions */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ---------- Header: shadow on scroll ---------- */
  var header = doc.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = doc.querySelector('.nav-toggle');
  var primaryNav = doc.getElementById('primary-nav');
  function closeNav() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('is-open');
  }
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      primaryNav.classList.toggle('is-open', !open);
    });
    primaryNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------- Portfolio filter ---------- */
  var filterButtons = Array.prototype.slice.call(doc.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(doc.querySelectorAll('.project-card'));
  var countEl = doc.getElementById('filter-count');

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === filter));
    });
    if (countEl) {
      countEl.innerHTML = '<strong>' + shown + '</strong> / ' + cards.length + ' 프로젝트';
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });
  applyFilter('all');

  /* ---------- Project dialog (detail view + gallery) ---------- */
  var dialog = doc.getElementById('project-dialog');
  var dialogInner = dialog ? dialog.querySelector('.dialog-inner') : null;
  var lastTrigger = null;

  function openProject(projectId, trigger) {
    if (!dialog) return;
    var tpl = doc.getElementById('tpl-' + projectId);
    if (!tpl) return;
    lastTrigger = trigger || null;
    dialogInner.innerHTML = '';
    dialogInner.appendChild(tpl.content.cloneNode(true));
    var titleEl = dialogInner.querySelector('.pd-title');
    if (titleEl) {
      titleEl.id = 'pd-title';
      dialog.setAttribute('aria-labelledby', 'pd-title');
      dialog.removeAttribute('aria-label');
    }

    var main = dialogInner.querySelector('.dg-main img');
    var thumbs = Array.prototype.slice.call(dialogInner.querySelectorAll('.dg-thumb'));
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var img = thumb.querySelector('img');
        if (!img || !main) return;
        main.src = img.getAttribute('data-full') || img.src;
        main.alt = img.alt;
        thumbs.forEach(function (t) { t.classList.toggle('is-active', t === thumb); });
      });
    });

    root.classList.add('dialog-open');
    dialog.showModal();
    dialog.scrollTop = 0;
    dialogInner.scrollTop = 0;
    var closeBtn = dialog.querySelector('.dialog-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProject() {
    if (dialog && dialog.open) dialog.close();
  }

  doc.addEventListener('click', function (e) {
    var openBtn = e.target.closest('.project-open, .project-figure');
    if (openBtn) {
      var card = openBtn.closest('.project-card');
      if (card) openProject(card.getAttribute('data-project'), openBtn);
      return;
    }
    if (e.target.closest('.dialog-close')) {
      closeProject();
    }
  });

  if (dialog) {
    dialog.addEventListener('click', function (e) {
      // Click on backdrop (dialog element itself, outside the shell)
      if (e.target === dialog) closeProject();
    });
    dialog.addEventListener('close', function () {
      root.classList.remove('dialog-open');
      dialogInner.innerHTML = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    });
    dialog.addEventListener('cancel', function () {
      root.classList.remove('dialog-open');
    });
    // Keyboard gallery navigation
    dialog.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var thumbs = Array.prototype.slice.call(dialogInner.querySelectorAll('.dg-thumb'));
      if (!thumbs.length) return;
      var idx = thumbs.findIndex(function (t) { return t.classList.contains('is-active'); });
      if (idx < 0) idx = 0;
      var next = e.key === 'ArrowRight' ? (idx + 1) % thumbs.length : (idx - 1 + thumbs.length) % thumbs.length;
      thumbs[next].click();
      thumbs[next].focus();
    });
  }

  /* ---------- Scroll reveal (progressive) ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
