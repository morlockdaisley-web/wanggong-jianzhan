'use strict';
(() => {
  const {$, $$, esc, icon, data:d, asset, photo, color, price, opts, store, stores, hours, visibleDeals, empty} = CJ;
  const page=document.body.dataset.page, params=new URLSearchParams(location.search);
  const put=(selector, html) => { const el=$(selector); if (el) el.innerHTML=html; };
  const txt=(selector, value) => { const el=$(selector); if (el) el.textContent=value; };
  const spans=items=>items.map(x=>`<span>${esc(x)}</span>`).join('');
  const phrase=items=>(Array.isArray(items) ? items : [items]).map(x=>`<span class="nb">${esc(x)}</span>`).join('');
  const catButtons=(items,selected,withCounts=true)=>items.map(([key,label,n])=>`<button type="button" class="tab${key===selected?' on':''}" aria-pressed="${key===selected}" data-filter="${esc(key)}">${esc(label)}${withCounts || key==='' ? ` <em>${n}</em>` : ''}</button>`).join('');
  const state={cat:page==='deals' ? params.get('cat')||'' : '',member:false,sort:0,more:false,query:params.get('q')||'',tags:new Set(),qcMore:false,arrivalsMore:false};
  const faq=rows=>rows.map((x,i)=>`<details class="qa"${i===0?' open':''}><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('');
  const facts=rows=>rows.map(x=>`<div><b>${esc(x.big)}<small>${esc(x.unit)}</small></b>${esc(x.text)}</div>`).join('');
  const steps=rows=>rows.map(x=>`<li class="stp"><div><b>${x.time?'<time>'+esc(x.time)+'</time>':''}${esc(x.title)}</b><p>${esc(x.text)}</p>${x.img?`<div class="sp" ${photo(x.img)}></div>`:''}</div></li>`).join('');
  const features=rows=>rows.map(x=>`<div class="feat"${x.tint ? ` style="--c:${color(x.tint)}"` : ''}><span class="ic">${icon(x.icon)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('');
  function cards(rows, partners=false) {
    return rows.map(x=>{
      const tag=partners?'a':'div', meta=x.meta || (x.km!==undefined?['距市区 '+x.km+' 公里','合作 '+x.years+' 年',x.kind]:[]);
      return `<${tag} class="card"${partners ? ` href="#form" data-partner="${esc(x.title)}"` : ''}><div class="cv" ${photo(x.img)}></div><div class="bd"><h3>${esc(x.title||x.name)}</h3><p>${esc(x.text)}</p>${meta.length?'<div class="meta">'+spans(meta)+'</div>':''}</div></${tag}>`;
    }).join('');
  }
  function product(x) {
    const formatted=price(x.price), [whole,fraction]=formatted.split('.');
    const flag={member:'',time:' r',limit:' k',farm:' g'}[x.flagType]||'';
    return `<article class="pd"><div class="pd-img" style="--c:${color(x.tint)}"><img src="${asset(x.img||x.id)}" alt="${esc(x.name)}">${x.flag ? `<span class="flag${flag}">${esc(x.flag)}</span>`:''}</div><h3 class="pd-name">${esc(x.name)}</h3><p class="pd-spec">${esc(x.spec)}</p><div class="pd-ft"><span class="tag"><i>¥</i><b>${whole}<small>.${fraction}</small></b></span><span class="was">${Number(x.was).toFixed(fraction.length)}</span>${Shop.addButton(x.id)}</div></article>`;
  }
  function renderDealContent() {
    const all=visibleDeals(), f=d.flyer, home=page==='index';
    const entries=[['','全部',all.length],...d.dealCats.map(c=>[c.id,c.name,all.filter(x=>x.cats.includes(c.id)).length])];
    put(home?'.flyer .tabs':'.filters .tabs',catButtons(entries,state.cat,!home));
    txt('.issue b',f.issue); txt('.sticker b',f.off);
    if (home) {
      txt('.flyer-head h2',f.title); put('.flyer-head .dates',esc(CJ.period())+'<small>'+esc(f.note)+'</small>');
    } else {
      txt('.page-hero h1',f.title); txt('.page-hero .dates',CJ.period());
      put('.page-hero .tx > p',phrase([f.note+'，','共 '+all.length+' 款，','卖完为止。']));
      const dateName=v=>v.slice(5).split('-').map(Number).join(' 月 ')+' 日';
      const range=dateName(f.from)+'到'+dateName(f.to);
      put('.cols .sec-hd p',phrase([range+'，',stores().length+' 家门店同价。']));
      put('.faq',faq(d.dealRules.map((x,i)=>i?x:{...x,a:range+'，每天营业时间内有效，卖完为止。'})));
    }
    deals();
  }
  function deals() {
    const home = page === 'index';
    const filtered = visibleDeals().filter(x => (!state.cat || x.cats.includes(state.cat)) && (!state.member || x.flagType === 'member'));
    if (state.sort === 1) filtered.sort((a,b) => a.price - b.price);
    if (state.sort === 2) filtered.sort((a,b) => (b.was - b.price) - (a.was - a.price));
    for (const button of $$(home ? '.flyer [data-filter]' : '.filters [data-filter]')) {
      const active = button.dataset.filter === state.cat;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', active);
    }
    const max = home ? 8 : state.more ? Infinity : 12;
    put(home ? '.flyer .rail' : '.pd-grid', filtered.slice(0,max).map(product).join('') || empty('这里暂时没有特惠商品','试试其他分类或关闭会员价筛选。','tag'));
    if (!home) {
      txt('.filters .count b', filtered.length);
      const more = $('.with-side .more-btn:not(.side *)');
      more.hidden = filtered.length <= max;
      more.textContent = '再看 ' + Math.max(0, filtered.length - max) + ' 款';
      more.dataset.moreDeals = '';
      const toggle = $('.switch');
      toggle.classList.toggle('on', state.member);
      toggle.setAttribute('aria-pressed', state.member);
    }
    Shop.syncAddButtons();
  }
  function shifted(value, row) {
    if (!row || row.id===1) return value;
    const [h,m]=value.split(':').map(Number), n=(h*60+m+(row.id%9)*2)%1440;
    return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  }
  function boards() {
    const a=d.arrivals, current=store(), home=page==='index';
    const list=home?a.home.map(name=>a.rows.find(r=>r.name===name)).filter(Boolean):a.rows;
    const shown=home?(list.length?list:a.rows.slice(0,4)):state.arrivalsMore?list:list.slice(0,12);
    for (const board of $$('.board')) {
      $('.date',board).textContent=a.date+(home?'':'，到货 '+a.rows.length+' 样');
      $('.live',board).innerHTML='<i></i>'+esc(shifted(a.doneAt,current))+' 已全部上架';
      const select=$('select',board);
      if (select) { select.innerHTML=opts(CJ.openStores().map(x=>[x.id,x.name]),current?.id); select.dataset.selectStore=''; }
      $('ol',board).innerHTML=shown.map(x=>`<li><time>${esc(shifted(x.time,current))}</time><img class="th" src="${asset(x.img)}" alt=""><div class="it"><b>${esc(x.name)}</b><span>${esc(x.from)}</span></div><div class="pr"><i>¥</i>${price(x.price)}<small>/${esc(x.unit)}</small></div></li>`).join('');
      $('.board-ft span',board).textContent=home? (current?.name||'门店')+'今天到货 '+a.rows.length+' 样':'这里列出 '+shown.length+' 样';
      if (!home) {
        const more=$('.board-ft a',board); more.dataset.arrivalsMore=''; more.hidden=a.rows.length<=12;
        more.innerHTML=(state.arrivalsMore?'收起':'看全部 '+a.rows.length+' 样')+icon('right');
      }
    }
  }
  function quality() {
    const q=d.qc, home=page==='index', current=store();
    const summary=q.rows.every(x=>(x.result||'合格')==='合格')?'全部合格':'详见各项结果';
    if (home) {
      const all=q.rows, chosen=['上海青','番茄','冬草莓','猪五花'].map(name=>all.find(x=>x.name===name)).filter(Boolean);
      const rows=[...chosen,...all.filter(x=>!chosen.includes(x))].slice(0,4);
      put('.slip tbody',rows.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.item)}</td><td class="${x.result==='不合格'?'cj-fail':'ok'}">${esc(x.result||'合格')}</td></tr>`).join(''));
      txt('.slip-hd div span',q.store+'，'+q.date+' '+q.time); txt('.slip .stamp',summary==='全部合格'?'合格':'公示');
      txt('.slip-ft span','今天共检 '+all.length+' 样，'+summary);
      return;
    }
    const sel=$('#qc select');
    const chosen=sel.dataset.ready ? sel.value : (current?.id||'');
    sel.innerHTML=opts(CJ.openStores().map(x=>[x.id,x.name]),chosen); sel.dataset.ready='1';
    const selected=stores().find(x=>String(x.id)===sel.value);
    const rows=selected?.name===q.store?q.rows:[];
    txt('#qc .count b',rows.length?q.time:'—');
    put('#qc .sec-hd p',phrase([q.date+'，','共检 '+rows.length+' 样，',rows.length?summary+'。':'该店本日尚未公示。']));
    put('#qc tbody',rows.map((x,i)=>{
      const [value,...unit]=x.value.split(' ');
      const val=unit.length?`<b class="n">${esc(value)}</b><span class="sub">${esc(unit.join(' '))}</span><span class="w"> ${esc(unit.join(' '))}</span>`:esc(value);
      return `<tr${i>=8&&!state.qcMore?' class="m-hide"':''}><td><b>${esc(x.name)}</b><span class="sub">${esc(x.from)}</span></td><td class="d">${esc(x.from)}</td><td>${esc(x.item)}</td><td>${val}</td><td class="${x.result==='不合格'?'cj-fail':'ok'}">${esc(x.result||'合格')}</td></tr>`;
    }).join('')||'<tr><td colspan="5">本店暂无快检记录</td></tr>');
    const more=$('#qc .more-btn'); more.hidden=rows.length<=8; more.dataset.qcMore=''; more.textContent=state.qcMore?'收起':'看全部 '+rows.length+' 样';
    txt('#qc .tbl-note',q.note);
  }
  function mapPins(rows) {
    const svg=$('.map > svg'); if (!svg) return;
    let group=$('[data-map-pins]',svg);
    if (!group) {
      const river=[...svg.children].find(x=>x.tagName.toLowerCase()==='text' && x.textContent==='汀河');
      while (river.nextElementSibling) river.nextElementSibling.remove();
      group=document.createElementNS('http://www.w3.org/2000/svg','g'); group.setAttribute('data-map-pins',''); svg.append(group);
      svg.setAttribute('role','group');
    }
    const me=d.me;
    const position=`<g transform="translate(${me.x} ${me.y})"><circle r="17" fill="#E5362B" opacity=".14"/><circle r="7" fill="#E5362B" stroke="#fff" stroke-width="3"/></g><text x="${me.x-32}" y="${me.y+29}" fill="#C22A21" font-size="11.5" font-weight="700">我的位置</text>`;
    const pins=rows.map((r,i)=>{
      const big=i<6||r.status==='soon', yellow=i===0||r.status==='soon', label=r.status==='soon'?'新':i+1;
      const symbol=big?`<ellipse cy="2" rx="7" ry="2.6" opacity=".18"/><path d="M0 0c-2.2-3.6-13.5-11.6-13.5-21.6a13.5 13.5 0 0 1 27 0C13.5-11.6 2.2-3.6 0 0z" fill="${yellow?'#FFC81E':'#0B5CE6'}" stroke="#fff" stroke-width="2.4"/><text y="-16.5" text-anchor="middle" font-size="13.5" font-weight="800" fill="${yellow?'#07215F':'#fff'}" style="font-family:var(--num)">${label}</text>`:'<circle r="9" fill="transparent"/><circle r="4.4" fill="#0B5CE6" opacity=".45" stroke="#fff" stroke-width="1.6"/>';
      return `<g role="button" tabindex="0" aria-label="${esc(r.name)}" data-detail="${r.id}" transform="translate(${Number(r.x)} ${Number(r.y)})">${i===0?'<circle r="28" fill="#FFC81E" opacity=".28"/><circle r="17" fill="#FFC81E" opacity=".4"/>':''}${symbol}</g>`;
    });
    group.innerHTML=position+pins.slice(6).join('')+pins.slice(0,6).reverse().join('');
  }
  function mainStore(r,home) {
    const tags=home && r.name==='滨河店' ? [...r.tags.slice(0,2),'免费停车 2 小时',...r.tags.filter(x=>x==='到家配送')] : r.tags;
    return `<article class="st-main" data-detail="${r.id}"><div class="st-photo" ${photo(r.img)}><span class="near">离你最近</span></div><div class="st-body"><div class="st-row1"><h3>${esc(r.name)}</h3><span class="open"><i></i>${esc(r.status==='open'?'营业中':hours(r))}</span></div><p class="st-addr">${esc(r.addr)}</p><div class="st-meta"><div><b>${r.km}<small>公里</small></b>${esc(r.walk||'离你最近')}</div><div><b>${esc(r.hours)}</b>今日营业时间</div></div><div class="st-tags">${spans(tags)}</div><div class="st-act">${r.status==='open'?`<button class="btn btn-blue" data-route>${icon('nav')}到店路线</button>`:''}<button class="btn btn-line" data-detail="${r.id}">门店详情</button></div></div></article>`;
  }
  function storeList() {
    const all=stores(), home=page==='index', query=state.query.trim();
    const rows=all.filter(x=>(home||!state.cat||x.district===state.cat) && (x.name+x.addr).includes(query) &&
        [...state.tags].every(tag => tag==='营业中'?x.status==='open':x.tags.includes(tag)));
    if (!home) {
      put('.filters .tabs',catButtons([['','全部',all.length],...d.districts.map(k=>[k,k,all.filter(x=>x.district===k).length])],state.cat));
      $$('.chip-f').forEach(el=>{
        const tag=el.dataset.tag||el.textContent, active=state.tags.has(tag); el.dataset.tag=tag;
        el.classList.toggle('on',active); el.setAttribute('aria-pressed',active); el.innerHTML=(active?icon('check'):'')+esc(tag);
      });
      txt('.filters .count b',rows.length);
    }
    mapPins(rows);
    const shown=rows.slice(0,home?3:state.more?Infinity:9);
    let html=shown.length?mainStore(shown[0],home):empty('没有找到匹配的门店','换个地名或减少筛选条件试试。','pin');
    html+=shown.slice(1).map((x,i)=>home?
      `<a class="st-mini" href="stores.html?store=${x.id}" data-detail="${x.id}"><span class="no">${i+2}</span><div><b>${esc(x.name)}</b><span>${esc(x.addr+'，'+hours(x))}</span></div><span class="km">${x.km}<small>公里</small></span></a>`:
      `<button class="st-item" data-detail="${x.id}"><span class="no">${i+2}</span><h3>${esc(x.name)}<span class="st">${esc(hours(x))}</span></h3><span class="km">${x.km}<small>公里</small></span><p>${esc(x.addr)}</p><div class="tg">${spans(x.tags.slice(0,4))}</div></button>`).join('');
    if (!home && shown.length<rows.length) html+=`<button class="btn btn-line more-btn" data-more-stores>再看 ${rows.length-shown.length} 家</button>`;
    put('.st-list',html);
  }
  function makeSearch(selector,name,label,initial='') {
    const box=$(selector), inside=$('.in',box);
    if ($('input',inside)) return $('.btn',box);
    inside.innerHTML=icon('search')+`<input class="cj-query" type="search" data-query="${name}" aria-label="${esc(label)}" placeholder="${esc(label)}" value="${esc(initial)}">`;
    return $('.btn',box);
  }
  function range() {
    const input=$('[data-query="range"]'), q=input.value.trim(), result=$('.range-res');
    if (!q) { result.hidden=true; input.focus(); return; }
    const row=CJ.openStores().filter(x=>x.tags.includes('到家配送')).find(x=>(x.name+x.addr).includes(q)||[x.name.replace(/店$/,''),x.addr.split(/[，,]/)[0]].some(k=>k&&q.includes(k)));
    result.hidden=false; result.classList.toggle('no',!row);
    result.innerHTML=`<span class="ic">${icon(row?'check':'x')}</span><div><b>${row?'能送，由'+esc(row.name)+'配送':'暂时送不到'}</b>${row?'离你 '+esc(row.km)+' 公里，满 39 元免运费。':'暂未匹配到配送门店，可以换个街道名，或到店自提。'}</div>`;
  }
  const newsTitle=x=>phrase(x.title);
  function newsCard(x,large=false,withType=true) {
    const date=esc(x.date.replaceAll('-','.')), ct=withType?`<span class="ct">${esc(x.cat)}</span>`:'';
    return `<a class="${large?'card':'nw'}" href="${Shop.newsURL(x)}"><div class="${large?'cv':'th'}" ${photo(x.cover)}></div><div${large?' class="bd"':''}><time>${date}${ct}</time><h3>${newsTitle(x)}</h3><p>${esc(x.sum)}</p></div></a>`;
  }
  const allNews=()=>[...d.news].sort((a,b)=>b.date.localeCompare(a.date));
  function news() {
    const all=allNews();
    if ($('.article')) {
      const id=params.get('id'), row=id?all.find(x=>x.id===id):all[0];
      if (!row) { put('.article',empty('这条新闻暂未发布','','news','<a class="btn btn-line" href="news.html">回到列表</a>')); put('.news',all.slice(0,3).map(x=>newsCard(x,false,false)).join('')); return; }
      const i=all.indexOf(row), date=row.date.split('-').map(Number);
      const pager=(n,label)=>n?`<a href="${Shop.newsURL(n)}"><span>${label}</span>${esc(CJ.title(n))}</a>`:'<a href="news.html"><span>回到列表</span>晨集近况</a>';
      put('.article',`<nav class="crumb dk"><a href="index.html">首页</a><span>/</span><a href="news.html">晨集近况</a><span>/</span><span>${esc(row.cat)}</span></nav><h1 style="margin-top:12px">${esc(CJ.title(row))}</h1><p class="by">${date[0]} 年 ${date[1]} 月 ${date[2]} 日　${esc(row.cat)}</p><div class="cover" ${photo(row.cover)}></div>${row.body.map(line=>line.startsWith('## ')?'<h2>'+esc(line.slice(3))+'</h2>':'<p>'+esc(line)+'</p>').join('')}<div class="pager">${pager(all[i-1],'上一篇')}${pager(all[i+1],'下一篇')}</div>`);
      document.title=CJ.title(row)+'｜晨集超市（演示）'; put('.news',all.filter(x=>x!==row).slice(0,3).map(x=>newsCard(x,false,false)).join('')); return;
    }
    if(page==='index') { put('.news',all.slice(0,3).map(x=>newsCard(x,false,false)).join('')); return; }
    const rows=all.filter(x=>!state.cat||x.cat===state.cat);
    put('main .tabs',catButtons([['','全部',all.length],...d.newsCats.map(k=>[k,k,all.filter(x=>x.cat===k).length])],state.cat));
    put('.cards.lead',rows.slice(0,2).map(x=>newsCard(x,true)).join('')||empty('暂无本类新闻'));
    put('.news',rows.slice(2).map(x=>newsCard(x)).join(''));
  }
  function jobs() {
    const rows=d.jobs.filter(x=>!state.cat||x.cat===state.cat), selected=params.get('job');
    put('#jobs .tabs',catButtons([['','全部',d.jobs.length],...d.jobCats.map(k=>[k,k,d.jobs.filter(x=>x.cat===k).length])],state.cat));
    txt('#jobs .sec-hd .nb',d.jobs.length+' 个岗位在招，');
    put('.jobs',rows.map((x,i)=>`<details class="job"${(selected?selected===x.title:i===0)?' open':''}><summary><b>${esc(x.title)}${x.urgent?'<span class="urgent">急招</span>':''}</b><span>${esc(x.where+'，'+x.need)}</span><div class="sal">${esc(x.pay)}<small>元/月</small></div></summary><div class="dt">${esc(x.detail)}<br><a class="btn btn-blue btn-sm" href="#apply" data-apply="${esc(x.title)}">投递这个岗位</a></div></details>`).join('')||empty('暂时没有在招岗位','','briefcase'));
  }
  function nextLinks() {
    for(const a of $$('.next')) {
      const href=a.getAttribute('href'), line=$(':scope > span',a);
      if (href==='deals.html') line.textContent=d.flyer.title+'，'+visibleDeals().length+' 款商品低至 '+d.flyer.off+' 折';
      if (href==='jobs.html') line.textContent=d.jobs.length+' 个岗位在招，入职就交五险';
      if (href==='stores.html') line.textContent=stores().length+' 家门店，看哪家离你最近';
    }
  }
  function renderPages() {
    nextLinks();
    if (page==='index'||page==='fresh'||page==='arrivals') boards();
    if (page==='index'||page==='fresh') quality();
    if (page==='index'||page==='deals') renderDealContent();
    if (page==='index'||page==='stores') {
      makeSearch(page==='index'?'.band .search':'.page-hero .search','stores','输入小区、街道或门店名',state.query).dataset.locate='';
      storeList();
      if (page==='stores') { txt('.page-hero .tx > p .nb',stores().length+' 家门店覆盖岫汀 '+d.districts.length+' 个区，');  }
    }
    if (page==='index'||page==='news') news();
    if (page==='index') {
      txt('.hero .sub',stores().length+' 家门店每天清晨到货，早上 7 点前全部上架。走几步路，就能买到当天的新鲜。');
      txt('.band .sec-hd h2',stores().length+' 家门店，找最近的一家');
      put('.perks',d.perks.map(x=>`<div class="perk"><b>${esc(x.big)}<small>${esc(x.unit)}</small></b><span>${esc(x.text)}</span></div>`).join(''));
      put('.pcard:nth-child(2) .rows',d.jobs.slice(0,3).map(x=>`<a class="row" href="jobs.html?job=${encodeURIComponent(x.title)}#jobs"><div><b>${esc(x.title)}${x.urgent?'<span class="urgent" style="display:inline-block">急招</span>':''}</b><span>${esc(x.where+'，'+x.need)}</span></div><div class="r"><div class="sal">${esc(x.pay)}<small>元/月</small></div></div></a>`).join(''));
      txt('.pcard:nth-child(2) .bd > .btn','看全部 '+d.jobs.length+' 个岗位');
    }
    if (page==='fresh') { put('.steps',steps(d.morning)); put('.cards',cards(d.bases)); put('.feats',features(d.promises)); }
    if (page==='member') {
      put('.facts',facts(d.perks)); put('.steps',steps(d.pointSteps)); put('.faq',faq(d.memberFaq));
      put('.tiers',d.tiers.map(x=>`<div class="tier${x.hot?' hot':''}"><h3>${esc(x.name)}${x.hot?'<span>'+esc(x.hot)+'</span>':''}</h3><p class="cond">${esc(x.cond)}</p><ul>${x.items.map(v=>'<li>'+icon('check')+esc(v)+'</li>').join('')}</ul></div>`).join(''));
    }
    if (page==='delivery') {
      put('.facts',facts(d.delivery.facts)); put('.steps',steps(d.delivery.steps)); put('.faq',faq(d.delivery.faq));
      makeSearch('.range .search','range','输入小区名或街道名','滨河花园').dataset.range='';
      range();
    }
    if (page==='partners') { put('.cards',cards(d.partners.types,true)); put('.wants',spans(d.partners.wanted)); put('.steps',steps(d.partners.steps)); put('.faq',faq(d.partners.faq)); }
    if (page==='jobs') { put('.feats',features(d.benefits)); put('.steps',steps(d.jobSteps)); jobs(); }
    if (page==='about') {
      const a=d.about;
      put('.split > div:first-child',a.intro.map(x=>'<p class="lede">'+esc(x)+'</p>').join(''));
      put('.facts',facts(a.facts)); put('.feats',features(a.values)); put('.cards',cards(a.duty));
      put('.tl',a.history.map(x=>`<li><time>${esc(x.year)}</time><b>${esc(x.title)}</b><p>${esc(x.text)}</p></li>`).join(''));
    }
  }
  renderPages();
  if (page==='stores' && params.has('store')) Shop.detail(params.get('store'));
  document.addEventListener('chenji-content',renderPages);
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-filter],[data-more-deals],[data-more-stores],.switch,[data-tag],[data-arrivals-more],[data-qc-more],[data-range],[data-partner],[data-apply]');
    if (!t) return;
    if (t.hasAttribute('data-apply')) { const input=$('[name="想做的岗位"]'); if(input) input.value=t.dataset.apply; return; }
    if (t.hasAttribute('data-partner')) { $('[name="合作类型"]').value=t.dataset.partner; return; }
    e.preventDefault();
    if (t.hasAttribute('data-filter')) { state.cat=t.dataset.filter; state.more=false; ({index:deals,deals,stores:storeList,news,jobs})[page](); }
    else if (t.matches('.switch')) { state.member=!state.member; state.more=false; deals(); }
    else if (t.hasAttribute('data-more-deals')) { state.more=true; deals(); }
    else if (t.hasAttribute('data-more-stores')) { state.more=true; storeList(); }
    else if (t.hasAttribute('data-tag')) { const tag=t.dataset.tag; if(state.tags.has(tag)) state.tags.delete(tag); else state.tags.add(tag); state.more=false; storeList(); }
    else if (t.hasAttribute('data-arrivals-more')) { state.arrivalsMore=!state.arrivalsMore; boards(); }
    else if (t.hasAttribute('data-qc-more')) { state.qcMore=!state.qcMore; quality(); }
    else if (t.hasAttribute('data-range')) range();
  });
  document.addEventListener('change',e=>{
    if(e.target.matches('select[aria-label="排序"]')) { state.sort=e.target.selectedIndex; deals(); }
    if(e.target.matches('[data-select-store]')) Shop.choose(e.target.value);
    if(e.target.matches('#qc select')) { state.qcMore=false; quality(); }
  });
  document.addEventListener('input',e=>{
    if (e.target.dataset.query==='stores') { state.query=e.target.value; state.more=false; storeList(); }
    if (e.target.dataset.query==='range') $('.range-res').hidden=true;
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Enter' && e.target.dataset.query==='range') { e.preventDefault(); range(); }
    if (['Enter',' '].includes(e.key) && e.target.matches('g[data-detail]')) { e.preventDefault(); Shop.detail(e.target.dataset.detail); }
  });
  document.addEventListener('chenji-store',()=>{
    if (page==='index'||page==='fresh'||page==='arrivals') boards();
    if (page==='fresh') delete $('#qc select').dataset.ready;
    if (page==='index'||page==='fresh') quality();
  });
})();
