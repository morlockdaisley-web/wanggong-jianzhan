'use strict';

const shopName = '王工文档铺';
const feedback = document.querySelector('.copy-feedback');
let feedbackTimer;

function showCopyFeedback(message) {
  feedback.textContent = message;
  feedback.hidden = false;
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { feedback.hidden = true; }, 2600);
}

async function copyShopName() {
  try {
    await navigator.clipboard.writeText(shopName);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = shopName;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;';
    document.body.append(field);
    field.select();
    try { return document.execCommand('copy'); }
    catch { return false; }
    finally { field.remove(); }
  }
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const success = await copyShopName();
    showCopyFeedback(success ? '已复制店名：王工文档铺' : '请在淘宝搜索“王工文档铺”');
  });
}

for (const catalog of document.querySelectorAll('[data-catalog]')) {
  const filters = catalog.querySelector('.filters');
  const buttons = Array.from(filters.querySelectorAll('[data-filter]'));
  const cards = catalog.querySelectorAll('[data-kind]');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const kind = button.dataset.filter;
    for (const other of buttons) {
      other.classList.toggle('on', other === button);
      other.setAttribute('aria-pressed', String(other === button));
    }
    for (const card of cards) card.hidden = Boolean(kind) && card.dataset.kind !== kind;
  });
}

const mobile = document.querySelector('.mobile-nav');
mobile?.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) mobile.open = false;
});
