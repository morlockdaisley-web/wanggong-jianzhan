'use strict';
const CJ = (() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const icon = name => `<svg aria-hidden="true"><use href="#i-${esc(name)}"></use></svg>`;
  const keys = {demo:'chenji-demo-v1', inbox:'chenji-inbox-v1', list:'chenji-list-v1', store:'chenji-store-v1'};
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(keys[key])) ?? fallback; }
    catch { return fallback; }
  }
  function write(key, value) { localStorage.setItem(keys[key], JSON.stringify(value)); }
  const data = Object.assign({}, window.CHENJI, read('demo', {}));
  function saveSection(key, value) {
    const overrides = read('demo', {});
    overrides[key] = value;
    write('demo', overrides);
    data[key] = value;
  }
  const imageNames = new Set(data.images);
  const asset = name => `img/${imageNames.has(name) ? name : 'shengxianqu'}.webp`;
  const photo = name => `style="background-image:url(${asset(name)})"`;
  const color = value => /^#[\da-f]{6}$/i.test(value) ? value : '#E3EEFF';
  const price = value => Number(value).toFixed(Number.isInteger(Number(value) * 10) ? 1 : 2);
  const day = value => String(value).slice(5).replace('-', '.');
  const period = () => `${day(data.flyer.from)} – ${day(data.flyer.to)}`;
  const title = row => Array.isArray(row.title) ? row.title.join('') : row.title;
  const visibleDeals = () => data.deals.filter(row => row.active !== false);
  const stores = () => [...data.stores].sort((a, b) => a.id - b.id);
  const openStores = () => stores().filter(row => row.status === 'open');
  const store = () => openStores().find(row => String(row.id) === String(read('store', 1))) || openStores()[0];
  const hours = row => row.status === 'soon' ? row.openDate || '即将开业' : row.hours.includes('–') ? '营业至 ' + row.hours.split('–')[1] : row.hours;
  const opts = (values, selected, prompt) => (prompt === undefined ? '' : `<option value="">${esc(prompt)}</option>`) +
    values.map(item => {
      const [value, label] = Array.isArray(item) ? item : [item, item];
      return `<option value="${esc(value)}"${String(value) === String(selected) ? ' selected' : ''}>${esc(label)}</option>`;
    }).join('');
  const empty = (heading, detail = '', glyph = 'search', link = '') => `<div class="empty"><span class="ic">${icon(glyph)}</span><b>${esc(heading)}</b>${esc(detail)}${link}</div>`;
  const inbox = () => read('inbox', data.sampleInbox);
  const uid = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  function message(type, fields) { write('inbox', [{id:uid(), type, time:new Date().toISOString(), fields, done:false}, ...inbox()]); }

  let toastTimer;
  function toast(words) {
    let el = $('.toast[role="status"]');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.textContent = words; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2100);
  }
  let overlay, opener;
  function close() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.documentElement.classList.remove('cj-locked');
    if (opener?.isConnected) opener.focus({preventScroll:true});
    opener = null;
  }
  const xButton = `<button type="button" class="x" data-close aria-label="关闭">${icon('x')}</button>`;
  function modal(heading, body, sub = '', drawer = false) {
    clearTimeout(toastTimer);
    const previousToast = $('.toast[role="status"]');
    if (previousToast) previousToast.hidden = true;
    if (!overlay) opener = document.activeElement;
    else overlay.remove();
    overlay = document.createElement('div');
    overlay.className = drawer ? 'drawer' : 'mask';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', heading);
    overlay.innerHTML = drawer ? body : `<div class="sheet"><div class="sheet-hd"><div><h3>${esc(heading)}</h3>${sub ? '<p>'+esc(sub)+'</p>' : ''}</div>${xButton}</div>${body}</div>`;
    document.body.append(overlay);
    document.documentElement.classList.add('cj-locked');
    const focus = $('[data-initial-focus]', overlay) || $('[data-close]', overlay);
    focus?.focus({preventScroll:true});
    return overlay;
  }
  document.addEventListener('click', e => {
    if (overlay && (e.target.closest('[data-close]') || (e.target === overlay && overlay.classList.contains('mask')))) close();
  });
  document.addEventListener('keydown', e => {
    if (!overlay) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const items = $$('button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]', overlay).filter(el => el.getClientRects().length);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  function validate(form) {
    let first;
    for (const input of $$('input,textarea,select', form)) {
      const field = input.closest('.fd') || input.closest('.agree');
      if (!field) continue;
      const missing = input.required && (input.type === 'checkbox' ? !input.checked : !input.value.trim());
      const error = missing ? (input.type === 'checkbox' ? '请先勾选同意' : '请填写或选择此项') :
        input.type === 'tel' && input.value && !/^\d{11}$/.test(input.value.trim()) ? '手机号是 11 位数字' :
        !input.validity.valid ? '请检查填写内容' : '';
      field.classList.toggle('err', Boolean(error));
      let tip = $('.tip', field);
      if (error && !tip) { tip = document.createElement('span'); tip.className = 'tip'; field.append(tip); }
      if (tip) tip.textContent = error;
      input.setAttribute('aria-invalid', String(Boolean(error)));
      if (error && !first) first = input;
    }
    if (first) { first.focus({preventScroll:true}); first.scrollIntoView({block:'center'}); }
    return !first;
  }
  return {$, $$, esc, icon, read, write, keys, data, saveSection, asset, photo, color, price, day, period, title, visibleDeals, stores, openStores, store, hours, opts, empty, inbox, uid, message, toast, close, modal, xButton, validate};
})();
