(function () {
  'use strict';

  var STORAGE_KEY = 'zgchen-theme';
  var NEWS_INITIAL_COUNT = 5;

  // ---------- Toast Helper ----------
  var toastEl = document.getElementById('siteToast');
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2100);
  }

  // ---------- Theme Toggle (Add-on B) ----------
  var themeBtn = document.getElementById('themeToggleBtn');
  var faviconEl = document.getElementById('dynamic-favicon');
  var favLightMeta = document.querySelector('meta[name="favicon-light"]');
  var favDarkMeta = document.querySelector('meta[name="favicon-dark"]');

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (faviconEl && favLightMeta && favDarkMeta) {
      faviconEl.setAttribute('href', theme === 'dark' ? favDarkMeta.content : favLightMeta.content);
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (e) {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      } catch (err) {}
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }

  // ---------- Dual Ski Avatar Easter Egg (Add-on A) ----------
  var avatarEl = document.getElementById('avatarEasterEgg');
  if (avatarEl) {
    var toggleAvatar = function () {
      avatarEl.classList.toggle('is-flipped');
    };
    avatarEl.addEventListener('click', toggleAvatar);
    avatarEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAvatar();
      }
    });
  }

  // ---------- Scroll-Spy for Floating Nav ----------
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[data-nav-target]'));
  var trackedSections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute('data-nav-target'));
    })
    .filter(Boolean);

  function updateActiveNav() {
    if (!trackedSections.length) return;
    var scrollY = window.scrollY + 130;
    var currentId = trackedSections[0].id;
    for (var i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].offsetTop <= scrollY) {
        currentId = trackedSections[i].id;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = trackedSections[trackedSections.length - 1].id;
    }
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-nav-target') === currentId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ---------- News Collapse / Expand ----------
  var newsList = document.getElementById('newsList');
  var newsToggleBtn = document.getElementById('newsToggleBtn');
  if (newsList && newsToggleBtn) {
    var newsItems = Array.prototype.slice.call(newsList.querySelectorAll('li'));
    if (newsItems.length > NEWS_INITIAL_COUNT) {
      var expanded = false;
      var syncNews = function () {
        newsItems.forEach(function (li, idx) {
          li.classList.toggle('is-collapsed-item', !expanded && idx >= NEWS_INITIAL_COUNT);
        });
        newsToggleBtn.hidden = false;
        newsToggleBtn.textContent = expanded
          ? 'Show fewer ▴'
          : 'Show all ' + newsItems.length + ' updates ▾';
      };
      newsToggleBtn.addEventListener('click', function () {
        expanded = !expanded;
        syncNews();
      });
      syncNews();
    }
  }

  // ---------- Publication Category Filtering ----------
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.pub-filter-btn[data-filter]'));
  var pubItems = Array.prototype.slice.call(document.querySelectorAll('.pub-item'));

  function itemMatches(item, filter) {
    if (filter === 'selected') {
      return item.getAttribute('data-selected') !== 'false';
    }
    var cats = (item.getAttribute('data-categories') || '')
      .split(',')
      .map(function (c) { return c.trim(); })
      .filter(Boolean);
    return cats.indexOf(filter) !== -1;
  }

  function updateFilterCounts() {
    filterBtns.forEach(function (btn) {
      var f = btn.getAttribute('data-filter');
      var countEl = btn.querySelector('.filter-count');
      if (!countEl) return;
      var n = pubItems.filter(function (item) {
        return itemMatches(item, f);
      }).length;
      countEl.textContent = String(n);
    });
  }

  function applyFilter(filter) {
    filterBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    pubItems.forEach(function (item) {
      item.hidden = !itemMatches(item, filter);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  // Clicking a Research Interest card smoothly scrolls to Publications and selects that filter
  var interestCards = Array.prototype.slice.call(document.querySelectorAll('.interest-card[data-jump-filter]'));
  interestCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var targetFilter = card.getAttribute('data-jump-filter');
      applyFilter(targetFilter);
      var pubSection = document.getElementById('publications');
      if (pubSection) {
        pubSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  updateFilterCounts();
  applyFilter('selected');

  // ---------- Expandable TL;DR & BibTeX Drawers + Copy (Add-on D) ----------
  pubItems.forEach(function (item) {
    var toggleBtns = Array.prototype.slice.call(item.querySelectorAll('[data-drawer-toggle]'));
    var drawers = Array.prototype.slice.call(item.querySelectorAll('[data-drawer]'));

    toggleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetName = btn.getAttribute('data-drawer-toggle');
        var isAlreadyOpen = btn.getAttribute('aria-expanded') === 'true';

        toggleBtns.forEach(function (b) {
          b.setAttribute('aria-expanded', 'false');
        });
        drawers.forEach(function (d) {
          d.hidden = true;
        });

        if (!isAlreadyOpen) {
          btn.setAttribute('aria-expanded', 'true');
          var targetDrawer = item.querySelector('[data-drawer="' + targetName + '"]');
          if (targetDrawer) targetDrawer.hidden = false;
        }
      });
    });

    var copyBtn = item.querySelector('[data-copy-bib]');
    var codeEl = item.querySelector('.bib-code code');
    if (copyBtn && codeEl) {
      copyBtn.addEventListener('click', function () {
        var text = codeEl.textContent || '';
        var finishCopy = function () {
          copyBtn.textContent = '✓ Copied';
          showToast('BibTeX copied to clipboard');
          setTimeout(function () {
            copyBtn.textContent = 'Copy BibTeX';
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(finishCopy).catch(function () {
            fallbackCopy(text, finishCopy);
          });
        } else {
          fallbackCopy(text, finishCopy);
        }
      });
    }
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      done();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // ---------- Teaser Image Lightbox (Add-on D) ----------
  var lightbox = document.getElementById('lightboxModal');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxVenue = document.getElementById('lightboxVenue');
  var lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  var lastFocusedEl = null;

  function openLightbox(src, title, venue) {
    if (!lightbox || !lightboxImg) return;
    lastFocusedEl = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = title + ' teaser';
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxVenue) lightboxVenue.textContent = venue;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  var mediaBtns = Array.prototype.slice.call(document.querySelectorAll('.pub-media-btn[data-lightbox-src]'));
  mediaBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(
        btn.getAttribute('data-lightbox-src'),
        btn.getAttribute('data-lightbox-title') || '',
        btn.getAttribute('data-lightbox-venue') || ''
      );
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();
