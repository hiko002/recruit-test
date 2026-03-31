/**
 * hero-animation.js
 * アニメーション制御：§4 ルール遵守
 * - h1 : clip-path inset のみ（translateY 禁止）
 * - その他 : opacity のみ
 * - float/bounce/scale/parallax 禁止
 */

(function () {
  'use strict';

  function initHero() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // ロード直後に loaded クラスを付与してアニメーション開始
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hero.classList.add('loaded');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
  } else {
    initHero();
  }
})();
