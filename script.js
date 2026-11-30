/**
 * Mental Math Speed Training (Luyện Tính Nhẩm Nhanh) - Privacy Policy
 * Internationalization & Interactive Enhancements
 * Innofly (c) 2026
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'innofly_privacy_policy_lang';

  /**
   * Set the active language across the document
   * @param {'en' | 'vi'} lang
   * @param {boolean} [updateUrl=true]
   */
  function setLanguage(lang, updateUrl) {
    if (updateUrl === undefined) updateUrl = true;
    if (lang !== 'vi' && lang !== 'en') {
      lang = 'en';
    }

    // Set lang on html and body
    document.documentElement.lang = lang;
    document.body.setAttribute('data-current-lang', lang);

    // Update document title and meta description
    if (lang === 'vi') {
      document.title = 'Chính Sách Quyền Riêng Tư · Luyện Tính Nhẩm Nhanh | Innofly';
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          'content',
          'Chính sách quyền riêng tư của ứng dụng di động Luyện Tính Nhẩm Nhanh (Mental Math Speed Training) bởi Innofly.'
        );
      }
    } else {
      document.title = 'Privacy Policy · Mental Math Speed Training | Innofly';
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          'content',
          'Privacy Policy for Mental Math Speed Training (Luyện Tính Nhẩm Nhanh) mobile application by Innofly.'
        );
      }
    }

    // Synchronize all language buttons (header, footer, etc.)
    const buttons = document.querySelectorAll('[data-lang-choice]');
    buttons.forEach(function (btn) {
      const isCurrent = btn.getAttribute('data-lang-choice') === lang;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    // Save choice to localStorage
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // localStorage may fail in restricted/private modes
    }

    // Update URL query parameter without reloading page
    if (updateUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) {}
    }
  }

  /**
   * Determine initial language based on:
   * 1. URL search param ?lang=vi or ?lang=en
   * 2. Saved preference in localStorage
   * 3. Browser system language (navigator.language)
   * 4. Default to 'en'
   */
  function detectInitialLanguage() {
    // 1. URL query param
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang === 'vi' || urlLang === 'en') {
        return urlLang;
      }
    } catch (e) {}

    // 2. Local storage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'vi' || stored === 'en') {
        return stored;
      }
    } catch (e) {}

    // 3. Browser language
    try {
      const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
      if (browserLang.startsWith('vi')) {
        return 'vi';
      }
    } catch (e) {}

    // 4. Default
    return 'en';
  }

  // Set language immediately to prevent layout shifts
  const initialLang = detectInitialLanguage();
  setLanguage(initialLang, false);

  // Bind interactive handlers when DOM is loaded
  document.addEventListener('DOMContentLoaded', function () {
    // Re-verify UI sync once DOM is fully rendered
    setLanguage(initialLang, false);

    // Language switcher buttons
    document.querySelectorAll('[data-lang-choice]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const chosen = btn.getAttribute('data-lang-choice');
        setLanguage(chosen, true);
      });
    });

    // Floating back to top button
    const floatingTopBtn = document.getElementById('floatingTopBtn');
    const floatingControls = document.getElementById('floatingControls');

    if (floatingTopBtn) {
      floatingTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    // Show/hide floating buttons on scroll
    if (floatingControls) {
      let scrollTimer = null;
      window.addEventListener(
        'scroll',
        function () {
          if (scrollTimer) return;
          scrollTimer = setTimeout(function () {
            scrollTimer = null;
            if (window.scrollY > 280) {
              floatingControls.classList.add('visible');
            } else {
              floatingControls.classList.remove('visible');
            }
          }, 50);
        },
        { passive: true }
      );
    }
  });
})();
