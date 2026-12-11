'use strict';
const Shop = (() => {
  const {$, $$, esc, icon, read, write, data, visibleDeals, openStores, stores, store, hours, asset, photo, price, opts, empty, modal, close, toast} = CJ;
  const page = document.body.dataset.page;
  const newsURL = row => 'news-detail.html?id=' + encodeURIComponent(row.id);
  const findStore = id => stores().find(row => String(row.id) === String(id));
  const searchBox = (name, hint, value = '', focus = false) => `<div class="search"><label class="in">${icon('search')}<input type="search" class="cj-query" data-query="${name}" aria-label="${esc(hint)}" placeholder="${esc(hint)}" value="${esc(value)}"${focus ? ' data-initial-focus' : ''}></label></div>`;
  const pieces = () => {
    const cart = read('list', {});
    return visibleDeals().filter(row => Number.isInteger(cart[row.id]) && cart[row.id] > 0)
      .map(row => ({row, qty:cart[row.id]}));
  };
  const count = items => items.reduce((n, x) => n + x.qty, 0);
  const total = items => (items.reduce((n, x) => n + Math.round(x.row.price * 100) * x.qty, 0) / 100).toFixed(2);
  const addButton = id => `<button type="button" class="add" data-add="${esc(id)}" aria-label="加入清单">${icon('plus')}</button>`;
  function cartBody(items = pieces(), side = false) {
    if (!items.length) return empty('清单还是空的', '在特惠页点商品旁边的加号，就会记到这里。', 'basket', '<br><a class="btn btn-line btn-sm" href="deals.html">去看本周特惠</a>');
    const rows = items.map(({row, qty}) => `<div class="li" role="listitem"><img src="${asset(row.img || row.id)}" alt=""><div class="nm"><b>${esc(row.name)}</b><span>${esc(row.spec)}　<b>¥${price(row.price)}</b></span></div><span class="qty"><button type="button" data-qty="${esc(row.id)}" data-change="-1" aria-label="减少${esc(row.name)}">${icon('minus')}</button><b>${qty}</b><button type="button" data-qty="${esc(row.id)}" data-change="1" aria-label="增加${esc(row.name)}">${icon('plus')}</button></span></div>`).join('');
    const copy = `<button class="btn btn-line" data-copy-list>${icon('copy')}复制清单</button>`;
    const send = `<button class="btn btn-blue" data-checkout>${icon('truck')}提交给门店送到家</button>`;
    return `<div class="cart-items" role="list" aria-label="已选商品">${rows}</div><div class="sum"><span>${items.length} 种商品，共 ${count(items)} 件<small>按特惠价估算</small></span><b><i>¥</i>${total(items)}</b></div><div class="sheet-act">${side ? send+copy : copy+send}</div>`;
  }
  function cartPanel() { modal('我的购物清单', `<div data-cart-body>${cartBody()}</div>`, '到店照着买，或者提交给门店送到家'); }
  function updateCartView(view, items, side = false) {
    const offset = view.querySelector('.cart-items')?.scrollTop || 0;
    const active = document.activeElement;
    const control = view.contains(active) && active.matches('[data-qty]') ? active : null;
    const rowIndex = control ? Array.from(view.querySelectorAll('.li')).indexOf(control.closest('.li')) : -1;
    const heading = side ? '<h3>我的购物清单</h3><p>到店照着买，或者提交给门店送到家</p>' : '';
    view.innerHTML = heading + cartBody(items, side);
    if (control) {
      const buttons = Array.from(view.querySelectorAll('[data-qty]')).filter(b => b.dataset.change === control.dataset.change);
      const next = buttons.find(b => b.dataset.qty === control.dataset.qty)
        || buttons[Math.min(rowIndex, buttons.length - 1)] || view.querySelector('a,button');
      next?.focus({preventScroll:true});
    }
    const list = view.querySelector('.cart-items');
    if (list) list.scrollTop = offset;
  }
  function syncAddButtons(items = pieces()) {
    const selected = new Set(items.map(x => x.row.id));
    for (const el of $$('[data-add]')) {
      const on = selected.has(el.dataset.add);
      el.classList.toggle('done', on); el.setAttribute('aria-pressed', String(on));
      el.setAttribute('aria-label', on ? '移出清单' : '加入清单');
      $('use', el).setAttribute('href', on ? '#i-check' : '#i-plus');
    }
  }
  function syncCart() {
    const items = pieces();
    const units = count(items);
    syncAddButtons(items);
    for (const el of $$('.tabbar .dot, .bar-ico[aria-label="购物清单"] i')) {
      el.textContent = units;
      el.title = units + ' 件商品';
      el.hidden = !units;
    }
    const side = $('.with-side .side');
    if (side) updateCartView(side, items, true);
    const panel = $('[data-cart-body]');
    if (panel) updateCartView(panel, items);
    let bar = $('.listbar');
    if (!bar) { bar = document.createElement('div'); bar.className = 'listbar'; document.body.append(bar); }
    bar.hidden = !items.length; document.body.classList.toggle('cj-has-list', Boolean(items.length));
    if (items.length) bar.innerHTML = `<span class="ico">${icon('basket')}<i>${units}</i></span><div class="t"><b>${items.length} 种商品，共 ${units} 件</b><span>合计约 ${total(items)} 元，到店结账</span></div><button class="btn btn-yellow" data-cart>看清单</button>`;
  }
  function changeItem(id, change) {
    const row = visibleDeals().find(x => x.id === id);
    if (!row) return;
    const cart = Object.fromEntries(pieces().map(x => [x.row.id, x.qty]));
    const was = cart[id] || 0, next = change === undefined ? (was ? 0 : 1) : Math.max(0, was + change);
    if (next) cart[id] = next; else delete cart[id];
    write('list', cart);
    if (next > was) {
      const today = new Date().toLocaleDateString('sv-SE');
      const last = read('demo', {}).listActivity;
      CJ.saveSection('listActivity', {date:today, count:(last?.date === today ? last.count : 0) + 1});
    }
    syncCart();
    if (change === undefined) toast(next ? '已加入清单' : '已移出清单');
  }
  const formField = (name, field, required = true) => `<div class="fd"><label for="cj-${name}">${name}${required ? '<em>*</em>' : ''}</label>${field}</div>`;
  function checkout() {
    const items = pieces(), shipping = openStores().filter(x => x.tags.includes('到家配送'));
    if (!items.length) return cartPanel();
    if (!shipping.length) { toast('暂无可配送门店'); return; }
    const choices = shipping.map(x => [x.name, `${x.name}（离你 ${x.km} 公里）`]);
    modal('送到哪里', `<form class="form" data-inbox-form="配送清单" novalidate>
      ${formField('配送门店', `<select class="inp" id="cj-配送门店" name="配送门店" required>${opts(choices,store()?.name)}</select>`)}
      ${formField('收货地址','<input class="inp" id="cj-收货地址" name="收货地址" placeholder="小区、楼栋、门牌号" required>')}
      ${formField('手机号','<input class="inp" id="cj-手机号" name="手机号" type="tel" inputmode="numeric" placeholder="11 位手机号" required>')}
      ${formField('备注','<input class="inp" id="cj-备注" name="备注" placeholder="比如，放门口、晚上 7 点后送">',false)}
      <div class="sum"><span>共 ${count(items)} 件，满 39 元免运费，送到再付款</span><b><i>¥</i>${total(items)}</b></div>
      <div class="form-act"><button type="button" class="btn btn-line" data-cart>回到清单</button><button type="submit" class="btn btn-blue">提交</button></div></form>`, '仅在本机演示，请填写示例信息');
  }
  async function copyList() {
    const items = pieces();
    const words = ['晨集购物清单', ...items.map(x => `${x.row.name}　${x.row.spec} × ${x.qty}　¥${(x.row.price*x.qty).toFixed(2)}`), '合计 ¥'+total(items)].join('\n');
    try { await navigator.clipboard.writeText(words); toast('清单已复制'); }
    catch {
      const field = document.createElement('textarea'); field.value = words;
      ($('[role="dialog"]') || document.body).append(field); field.select();
      const ok = document.execCommand('copy'); field.remove();
      if (ok) toast('清单已复制');
      else modal('复制清单', `<textarea class="inp" readonly aria-label="清单文字">${esc(words)}</textarea>`, '长按或选中文字复制');
    }
  }
  function syncStore() {
    const current = store();
    $$('.store-pill').forEach(el => {
      $('.nm', el).textContent = current?.name || '暂无门店';
      $('.hrs', el).textContent = current ? hours(current) : '';
    });
  }
  function choose(id) {
    if (!openStores().some(row => String(row.id) === String(id))) return;
    write('store', Number(id)); close(); syncStore();
    document.dispatchEvent(new Event('chenji-store'));
  }
  function pickerRows(query = '', all = false) {
    const matched = openStores().filter(x => (x.name+x.addr).includes(query.trim()));
    const rows = all || query ? matched : matched.slice(0,5);
    $('[data-picks]').innerHTML = rows.map(x => `<button class="pick${x.id === store()?.id ? ' on' : ''}" data-store-choice="${x.id}"><i>${icon('check')}</i><div class="t"><b>${esc(x.name)}</b><span>${esc(x.addr)}</span></div><span class="km">${x.km}<small>公里</small></span></button>`).join('') ||
      empty('没有匹配的门店', '换个小区名或街道名试试。');
    if (rows.length < matched.length) $('[data-picks]').insertAdjacentHTML('beforeend', `<button class="btn btn-line more-btn" data-all-stores>看全部 ${matched.length} 家营业门店</button>`);
  }
  function picker() { modal('选一家门店', searchBox('pick','输入小区、街道或门店名')+'<div data-picks></div>', '看这家店的今晨到店和营业时间'); pickerRows(); }
  function detail(id) {
    const row = findStore(id); if (!row) return;
    const fields = [['地址',row.addr],['营业时间',row.hours],['门店服务',row.tags.join('、')],['停车',row.parking],['到家配送',row.delivery]];
    modal(row.name, `<div class="sd-photo" ${photo(row.img)}></div><span class="open"><i></i>${esc(row.status === 'open' ? '营业中，'+hours(row) : hours(row))}</span><div class="kv">${fields.map(([k,v]) => `<div><em>${k}</em><span>${esc(v)}</span></div>`).join('')}</div>${row.status === 'open' ? `<button class="btn btn-blue more-btn" data-route>${icon('nav')}到店路线</button>` : ''}`, `离你 ${row.km} 公里${row.walk ? '，'+row.walk : ''}`);
  }
  function menu() {
    const current = store();
    const links = [['index.html','home','首页'],['arrivals.html','sun','今晨到店'],['deals.html','tag','本周特惠'],['stores.html','pin','找门店'],['fresh.html','leaf','品质生鲜'],['member.html','card','会员'],['delivery.html','truck','到家配送'],['partners.html','handshake','招商合作'],['jobs.html','briefcase','人才招聘'],['about.html','store','关于晨集'],['news.html','news','晨集近况'],['deals.html#list','basket','购物清单']];
    modal('手机菜单', `<div class="drawer-hd"><a class="logo" href="index.html"><svg><use href="#logo-mark"></use></svg><b>晨集超市</b></a>${CJ.xButton}</div>
      <div class="search"><button class="in" data-global-search>${icon('search')}搜门店、特惠商品、岗位</button></div>
      <div class="drawer-st"><div class="t"><b>${esc(current?.name || '暂无门店')}</b><span>${current ? esc(hours(current)+'，离你 '+current.km+' 公里') : ''}</span></div><button class="btn btn-line" data-pick>换一家</button></div>
      <nav class="drawer-nav">${links.map(([url,glyph,label])=>`<a href="${url}"${url === page+'.html' ? ' class="on" aria-current="page"' : ''}${glyph === 'basket' ? ' data-cart' : ''}>${icon(glyph)}${label}</a>`).join('')}</nav><div class="drawer-ft"><span>演示网站，企业与数据均为虚构</span><a href="admin.html">${icon('edit')}内容后台演示</a></div>`, '', true);
  }
  function searchResults(query) {
    const target = $('[data-search-results]'); query = query.trim();
    if (!query) { target.innerHTML = '<p class="s-grp">大家常搜</p><div class="s-hot">'+['火锅','鸡蛋','滨河店','收银员','会员日'].map(k=>`<button class="tab" data-hot="${k}">${k}</button>`).join('')+'</div>'; return; }
    const has = (...parts) => parts.join('').toLowerCase().includes(query.toLowerCase());
    const link = (name, hint, url, attr = '') => `<a class="pick" href="${esc(url)}" ${attr}><div class="t"><b>${esc(name)}</b><span>${esc(hint)}</span></div></a>`;
    const groups = [
      ['特惠商品',visibleDeals().filter(x => has(x.name,x.flag,x.spec, ...data.dealCats.filter(c=>x.cats.includes(c.id)).map(c=>c.name))).slice(0,3).map(x=>`<div class="li"><img src="${asset(x.img||x.id)}" alt=""><div class="nm"><b>${esc(x.name)}</b><span>${esc(x.spec)}　<b>¥${price(x.price)}</b></span></div>${addButton(x.id)}</div>`)],
      ['门店',stores().filter(x=>has(x.name,x.addr)).slice(0,3).map(x=>link(x.name,x.addr,'stores.html?store='+x.id,'data-detail="'+x.id+'"'))],
      ['岗位',data.jobs.filter(x=>has(x.title,x.where,x.cat)).slice(0,3).map(x=>link(x.title,x.where,'jobs.html?job='+encodeURIComponent(x.title)+'#jobs'))],
      ['新闻',data.news.filter(x=>has(CJ.title(x),x.cat,x.sum)).slice(0,3).map(x=>link(CJ.title(x),x.date+'　'+x.cat,newsURL(x)))]
    ];
    target.innerHTML = groups.filter(([,rows])=>rows.length).map(([k,rows])=>`<p class="s-grp">${k}</p>${rows.join('')}`).join('') || empty('没有找到“'+query+'”', '换个商品名、街道名或岗位试试。');
    syncCart();
  }
  function globalSearch() { modal('搜索', searchBox('global','搜门店、特惠商品、岗位、新闻','',true)+'<div data-search-results></div>'); searchResults(''); }
  const types = {member:'会员登记',partners:'合作意向',jobs:'岗位投递',about:'意见建议'};
  function initForm() {
    const form = $('.form-card form');
    if (!form || !types[page]) return;
    form.dataset.inboxForm = types[page]; form.noValidate = true;
    const choices = {'生日月份':data.formOptions.birthMonth, '常去的门店':openStores().map(x=>x.name), '哪家门店':stores().map(x=>x.name), '合作类型':data.formOptions.partnerType, '想说哪方面':data.formOptions.feedbackType, '想做的岗位':data.jobs.map(x=>x.title), '想在哪个区上班':[...data.districts,'都可以']};
    for (const [i,field] of $$('.fd',form).entries()) {
      const input = $('.inp',field), label = $('label',field), name = label.textContent.replace('*','').trim();
      input.name = name; input.id = 'cj-field-'+i; label.htmlFor = input.id;
      input.required = Boolean($('em',label));
      if (input.tagName === 'SELECT') {
        const blank = input.options[0]?.value === '' ? input.options[0].textContent : undefined;
        const selected = input.value;
        input.innerHTML = opts(choices[name] || [], selected, blank);
      }
    }
    const agree = $('.agree input',form); if (agree) agree.required = true;
    $('button.full',form).type = 'submit';
  }
  document.addEventListener('submit', e => {
    const form = e.target.closest('[data-inbox-form]'); if (!form) return;
    e.preventDefault();
    if (!CJ.validate(form)) return;
    const fields = Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,String(v).trim()]));
    const type = form.dataset.inboxForm;
    if (type === '配送清单') {
      const items = pieces(); if (!items.length) return cartPanel();
      fields.商品 = items.map(({row,qty})=>row.name+' × '+qty).join('、'); fields.合计 = total(items)+' 元';
      CJ.message(type, fields); write('list', {}); syncCart();
      modal('提交成功', `<div class="form-done"><span class="ok-ic">${icon('check')}</span><h3>配送清单已登记</h3><p>本次演示记录已保存到本机。</p><button class="btn btn-line" data-close>完成</button></div>`);
    } else {
      CJ.message(type, fields);
      form.hidden = true;
      form.insertAdjacentHTML('afterend', `<div class="form-done" role="status"><span class="ok-ic">${icon('check')}</span><h3>${type === '岗位投递' ? '投递好了' : '登记好了'}</h3><p>本次${esc(type)}已保存到本机演示后台。</p><button class="btn btn-line" data-again>再登记一条</button></div>`);
    }
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a,[role="button"],.bar-search,.st-main'); if (!t) return;
    const ds = t.dataset;
    if (ds.add !== undefined) changeItem(ds.add);
    else if (ds.qty !== undefined) changeItem(ds.qty, Number(ds.change));
    else if (t.matches('[data-cart],.tabbar [data-t="list"],.bar-ico[aria-label="购物清单"]')) cartPanel();
    else if (t.matches('[data-copy-list]')) copyList();
    else if (t.matches('[data-checkout]')) checkout();
    else if (t.matches('.menu-btn')) menu();
    else if (t.matches('[data-global-search],.bar-search')) globalSearch();
    else if (t.matches('.store-pill,[data-pick]')) picker();
    else if (t.matches('[data-all-stores]')) pickerRows('',true);
    else if (ds.storeChoice) choose(ds.storeChoice);
    else if (ds.detail) detail(ds.detail);
    else if (t.matches('[data-route]')) toast('演示网站不跳转地图');
    else if (t.matches('[data-locate]')) toast('演示网站不取定位');
    else if (ds.hot) { const field = $('[data-query="global"]'); field.value = ds.hot; searchResults(ds.hot); field.focus(); }
    else if (t.matches('[data-again]')) { const result=t.closest('.form-done'), form=result.previousElementSibling; result.remove(); form.reset(); form.hidden=false; $('.inp',form)?.focus(); }
    else { if (t.closest('.drawer-nav')) close(); return; }
    e.preventDefault();
  });
  document.addEventListener('input', e => {
    if (e.target.dataset.query === 'global') searchResults(e.target.value);
    if (e.target.dataset.query === 'pick') pickerRows(e.target.value);
  });
  for (const el of $$('.bar-search')) {
    const button = document.createElement('button'); button.type='button'; button.className=el.className; button.innerHTML=el.innerHTML; el.replaceWith(button);
  }
  initForm(); syncStore(); syncCart();
  if (location.hash === '#list') cartPanel();
  function refreshContent() {
    Object.assign(data, window.CHENJI, read('demo', {}));
    initForm(); syncStore(); syncCart();
    document.dispatchEvent(new Event('chenji-content'));
    const search = $('[data-query="global"]');
    if (search) searchResults(search.value);
    const picker = $('[data-query="pick"]');
    if (picker) pickerRows(picker.value);
  }
  window.addEventListener('pageshow', e => { if (e.persisted) refreshContent(); });
  window.addEventListener('storage', e => {
    if (e.key === CJ.keys.list) syncCart();
    if (e.key === CJ.keys.store) { syncStore(); document.dispatchEvent(new Event('chenji-store')); }
    if (e.key === CJ.keys.demo) {
      const before=JSON.parse(e.oldValue||'{}'), after=JSON.parse(e.newValue||'{}');
      delete before.listActivity; delete after.listActivity;
      if (JSON.stringify(before)!==JSON.stringify(after)) refreshContent();
    }
  });
  return {syncCart, syncAddButtons, syncStore, choose, addButton, searchBox, newsURL, detail};
})();
