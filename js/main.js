/**
 * main.js
 * §4 ルール遵守：
 * - スクロールアニメーション：opacity のみ（translateY 禁止）
 * - カードホバー：border-color のみ（CSS で定義）
 * - ボタンホバー：opacity: 0.85 のみ（CSS で定義）
 */

(function () {
  'use strict';

  /* ── ヘッダー：スクロールで scrolled クラス ── */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── スクロールリビール：opacity のみ ── */
  function initReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ── FAQ アコーディオン ── */
  function initFAQ() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var question = item.querySelector('.faq-question');
      var answer   = item.querySelector('.faq-answer');
      if (!question || !answer) return;

      question.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');

        // 他を閉じる
        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('open');
            var otherQ = other.querySelector('.faq-question');
            var otherAnswer = other.querySelector('.faq-answer');
            if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
            if (otherAnswer) otherAnswer.style.maxHeight = '0';
          }
        });

        if (isOpen) {
          item.classList.remove('open');
          question.setAttribute('aria-expanded', 'false');
          answer.style.maxHeight = '0';
        } else {
          item.classList.add('open');
          question.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* ── スティッキー CTA バナー ── */
  function initStickyCTA() {
    var banner = document.querySelector('.sticky-cta');
    if (!banner) return;

    function onScroll() {
      if (window.scrollY > 500) {
        banner.classList.add('visible');
      } else {
        banner.classList.remove('visible');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── マーキー複製（スムーズなループ用） ── */
  function initMarquees() {
    var tracks = document.querySelectorAll('.marquee-track, .voices-track');
    tracks.forEach(function (track) {
      // すでに複製済みなら skip
      if (track.dataset.cloned) return;
      var children = Array.from(track.children);
      children.forEach(function (child) {
        var clone = child.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
      track.dataset.cloned = 'true';
    });
  }

  /* ── 初期化 ── */
  function init() {
    initHeader();
    initReveal();
    initFAQ();
    initStickyCTA();
    initMarquees();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
