'use strict';

/* ==========================================================================
   donation.js — copy-to-clipboard for wallet addresses
   (script.js is also loaded on this page for header/menu/cursor/reveal/etc.)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('copyToast');
  const toastText = document.getElementById('copyToastText');
  let toastTimer = null;

  const copiedMessages = { fa: 'آدرس کپی شد', en: 'Address copied', ar: 'تم نسخ العنوان' };

  function showToast() {
    if (!toast) return;
    const lang = document.documentElement.getAttribute('data-lang') || 'fa';
    if (toastText) toastText.textContent = copiedMessages[lang] || copiedMessages.fa;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* no-op */ }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('.wallet-card__copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.wallet-card');
      const addressEl = card ? card.querySelector('.wallet-card__address') : null;
      const address = addressEl ? addressEl.getAttribute('data-address') : '';
      if (!address) return;

      const done = () => {
        showToast();
        btn.classList.add('is-copied');
        btn.querySelector('.icon-copy').style.display = 'none';
        btn.querySelector('.icon-check').style.display = '';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.querySelector('.icon-copy').style.display = '';
          btn.querySelector('.icon-check').style.display = 'none';
        }, 1800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(done).catch(() => { fallbackCopy(address); done(); });
      } else {
        fallbackCopy(address);
        done();
      }
    });
  });
});
