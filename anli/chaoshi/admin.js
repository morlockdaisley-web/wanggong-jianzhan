'use strict';
(() => {
  const {$, $$, esc, icon, read, write, data:d, asset, opts, price, period, visibleDeals, inbox, modal, close, toast, empty} = CJ;
  const catalog = {
    deals:['本周特惠','tag','特惠商品','加商品'], arrivals:['今晨到店','sun','到店商品','加到货记录'],
    stores:['门店','store','门店','加门店'], qc:['快检公示','flask','检测记录','加检测记录'],
    news:['新闻','news','新闻','写新闻'], jobs:['招聘岗位','briefcase','岗位','加岗位'], inbox:['留言与登记','mail']
  };
  const locations=['deals','arrivals','stores','qc','news','jobs','inbox'];
  let section=locations.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'deals', expanded=false;
  const photos={ 'mendian-lan':'社区门店','mendian':'社区店外景','yedian':'夜间门店','xindian':'新店开业','laodian':'老店','kuaijian':'快检台','peixun':'店员培训','jidi':'蔬菜基地','cangku':'配送仓库','kaiye':'卖场通道','shengxianqu':'生鲜区','yuangong':'理货店员','yuangong-lan':'蓝围裙店员','songdao':'配送到家','peisong':'社区配送','jianhuo':'门店拣货','shouyin':'收银台','lihe':'水果礼盒','juanzeng':'食品捐赠','rejiu':'热饮站','zhunong':'助农专柜','lengche':'冷藏车','hongbeifang':'烘焙房','huoguo':'暖锅海报','jidi-caomei':'草莓园','jidi-guoyuan':'脐橙果园','jidi-jichang':'散养鸡场','jidi-jungu':'菌菇房','jidi-yutang':'养殖鱼塘','lei-hongbei':'烘焙品类','lei-liangyou':'粮油品类','lei-rouqin':'肉禽蛋品类','lei-rupin':'乳品品类','lei-shuguo':'蔬果品类','lei-shuichan':'水产品类'};
  const imageChoices=d.images.map(key=>[key,photos[key]||window.CHENJI.deals.find(x=>x.id===key)?.name||key]);
  const flagChoices=[['member','会员价'],['time','限时'],['limit','限购'],['farm','直采 / 现烤']];
  const schemas={
    deals:[['name','商品名称'],['spec','规格'],['price','特惠价','money'],['was','原价','money'],['cats','分类','multi',d.dealCats.map(x=>[x.id,x.name])],['flag','标签文字','optional'],['flagType','标签样式','select',flagChoices],['img','商品图片','select',imageChoices],['tint','图片底色','color'],['active','上架状态','bool']],
    flyer:[['issue','期数','integer'],['title','海报标题'],['from','开始日期','date'],['to','结束日期','date'],['note','活动说明'],['off','低至几折','discount']],
    arrivals:[['name','品名'],['time','到店时间','time'],['from','产地'],['price','到店价格','money'],['unit','单位'],['img','商品图片','select',imageChoices]],
    arrivalInfo:[['date','公示日期'],['doneAt','全部上架时间','time'],['home','首页展示商品','multi',()=>d.arrivals.rows.map(x=>[x.name,x.name])]],
    qc:[['name','品名'],['from','产地'],['item','检测项目'],['value','检测值'],['result','结果','select',['合格','不合格']]],
    qcInfo:[['store','公示门店','select',()=>d.stores.map(x=>x.name)],['date','公示日期'],['time','检测时间','time'],['note','公示说明','long']],
    stores:[['name','店名'],['district','所属区域','select',d.districts],['addr','门店地址'],['hours','营业时间'],['status','门店状态','select',[['open','营业中'],['soon','即将开业']]],['openDate','开业日期说明','optional'],['km','距离（公里）','number'],['x','地图横坐标','mapX'],['y','地图纵坐标','mapY'],['tags','门店服务（每行一项）','lines'],['parking','停车说明'],['delivery','配送范围'],['walk','步行说明','optional'],['note','门店备注','optional'],['img','门店图片','select',imageChoices]],
    news:[['title','新闻标题（可按短语换行）','lines'],['date','发布日期','date'],['cat','分类','select',d.newsCats],['sum','摘要','long'],['cover','封面图片','select',imageChoices],['body','正文（每段一行，小标题以 ## 开头）','lines']],
    jobs:[['title','岗位名称'],['cat','岗位分类','select',d.jobCats],['where','工作地点'],['pay','月薪范围'],['need','任职要求'],['detail','岗位说明','long'],['urgent','急招','bool']]
  };
  const metaParents={flyer:'flyer',arrivalInfo:'arrivals',qcInfo:'qc'};
  function records(key) {
    return (key==='arrivals'||key==='qc'?d[key].rows:d[key]).map((row,i)=>({...row,_key:row._key||String(row.id??(key+'-'+i))}));
  }
  function saveRows(key,rows) {
    if (key==='arrivals'||key==='qc') {
      const group={...d[key],rows};
      if (key==='arrivals') group.total=rows.length;
      CJ.saveSection(key,group);
    } else CJ.saveSection(key,rows);
  }
  function badge(label,cls='') { return `<span class="badge ${cls}">${esc(label)}</span>`; }
  function pane(heading,action,body) { return `<section class="pane"><div class="pane-hd"><h2>${esc(heading)}</h2>${action}</div>${body}</section>`; }
  const button=(words,attr,glyph='',primary=false)=>`<button type="button" class="btn ${primary?'btn-blue':'btn-line'}" ${attr}>${glyph ? icon(glyph):''}${esc(words)}</button>`;
  function recordRow(key,row) {
    const product=key==='deals', image=row.img||(product?row.id:row.cover);
    const heading=key==='news'?CJ.title(row):row.name||row.title;
    let note='', state='';
    switch(key) {
      case 'deals': note=[row.spec,...d.dealCats.filter(c=>row.cats.includes(c.id)).map(c=>c.name)].join('，'); state=badge(row.active===false?'已下架':'在架',row.active===false?'off':''); break;
      case 'arrivals': note=row.time+'　'+row.from; state=badge(row.unit); break;
      case 'qc': note=row.from+'，'+row.item+'，'+row.value; state=badge(row.result||'合格',row.result==='不合格'?'off':''); break;
      case 'stores': note=row.district+'，'+row.addr; state=badge(row.status==='open'?'营业中':'即将开业'); break;
      case 'news': note=row.date+'　'+row.cat; break;
      case 'jobs': note=row.where+'，'+row.pay+' 元/月'; state=badge(row.urgent?'急招':row.cat,row.urgent?'new':''); break;
    }
    return `<div class="rec">${image?`<img src="${asset(image)}" alt="">`:''}<div class="nm"><b>${esc(heading)}</b><span>${esc(note)}</span></div>${product||key==='arrivals'?`<span class="pr">¥${price(row.price)}</span>`:''}${state}<button class="ibtn" aria-label="编辑${esc(heading)}" data-edit="${key}" data-key="${esc(row._key)}">${icon('edit')}</button></div>`;
  }
  function inboxRow(row) {
    const dt=new Date(row.time);
    const time=dt.toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'})+' '+dt.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
    return `<div class="rec"><div class="nm"><b>${esc(row.type)}</b><span>${esc(Object.values(row.fields).filter(Boolean).slice(0,3).join('，'))}</span></div><span class="when">${esc(time)}</span>${badge(row.done?'已处理':'新',row.done?'':'new')}<button class="ibtn" aria-label="查看${esc(row.type)}" data-message="${esc(row.id)}">${icon('eye')}</button></div>`;
  }
  function render() {
    const messages=inbox(), pending=messages.filter(x=>!x.done).length;
    $('.adm-nav').innerHTML=locations.map(k=>`<a href="#${k}" class="${k===section?'on':''}" data-section="${k}"${k===section?' aria-current="page"':''}>${icon(catalog[k][1])}${catalog[k][0]}${k==='inbox'&&pending?'<i>'+pending+'</i>':''}</a>`).join('');
    const header=catalog[section], f=d.flyer;
    const lead=section==='deals'?`第 ${esc(f.issue)} 期，${esc(f.title)}，${esc(period())}。`:'';
    let html=`<h1>${header[0]}</h1><p class="lead">${lead}改动只保存在这台设备的浏览器里。</p>`;
    if (section==='deals') {
      const activity=read('demo',{}).listActivity, today=new Date().toLocaleDateString('sv-SE');
      const metrics=[['在架特惠',visibleDeals().length,'款'],['会员价商品',visibleDeals().filter(x=>x.flagType==='member').length,'款'],['今天被加入清单',activity?.date===today?activity.count:0,'次'],['待处理登记',pending,'条']];
      html+='<div class="tiles">'+metrics.map(([k,n,u])=>`<div class="tile"><span>${k}</span><b>${n}<small>${u}</small></b></div>`).join('')+'</div>';
      html+=pane('海报',button('改海报','data-edit="flyer"','edit'),`<div class="rec"><img src="img/huoguo.webp" alt=""><div class="nm"><b>第 ${esc(f.issue)} 期　${esc(f.title)}</b><span>${esc(period()+'，'+f.note+'，低至 '+f.off+' 折')}</span></div>${badge('本期海报')}</div>`);
    }
    if(section==='arrivals'||section==='qc') {
      const group=d[section], meta=section==='arrivals'?'arrivalInfo':'qcInfo';
      html+=pane('公示信息',button('编辑公示','data-edit="'+meta+'"','edit'),`<div class="rec"><div class="nm"><b>${esc(group.date)}</b><span>${esc(section==='arrivals'?'全部上架 '+group.doneAt:group.store+'　'+group.time)}</span></div></div>`);
    }
    if(section!=='inbox') {
      const rows=records(section), n=expanded?rows.length:8;
      const list=rows.slice(0,n).map(x=>recordRow(section,x)).join('')||empty('暂无记录','可在右上方添加。','list');
      const more=rows.length>n?`<div class="rec cj-centered">${button('再看 '+(rows.length-n)+(section==='deals'?' 款':' 条'),'data-more')}</div>`:'';
      html+=pane(header[2],button(header[3],'data-new="'+section+'"','plus',true),list+more);
    }
    if(section==='inbox'||section==='deals') {
      const subset=section==='deals'?messages.slice(0,5):messages;
      html+=pane('留言与登记',section==='deals'?button('看全部','data-section="inbox"'):'',subset.map(inboxRow).join('')||empty('暂无留言与登记','','mail'));
    }
    html+='<p class="tbl-note" style="margin-top:14px">演示后台不用登录。<button class="cj-text-btn" data-reset>恢复演示数据</button></p>';
    $('.adm-main').innerHTML=html;
  }
  function inputField(definition, value) {
    const [name,label,kind='text',source]=definition;
    const choices=typeof source==='function'?source():source;
    const attr=`class="inp" id="edit-${name}" name="${name}"`;
    const required=kind==='optional'?'':' required';
    const limits={money:'step="0.01" min="0"',number:'step="0.1" min="0"',integer:'step="1" min="1"',discount:'step="0.1" min="0.1" max="10"',mapX:'step="1" min="15" max="585"',mapY:'step="1" min="36" max="410"'};
    let field;
    if (kind==='multi') {
      field=`<div class="cj-checks" data-multi="${name}">${choices.map(pair=>{
        const [key,text]=Array.isArray(pair)?pair:[pair,pair];
        return `<label><input type="checkbox" name="${name}" value="${esc(key)}"${(value||[]).includes(key)?' checked':''}>${esc(text)}</label>`;
      }).join('')}</div>`;
    } else if (kind==='select') field=`<select ${attr} required>${opts(choices,value)}</select>`;
    else if (kind==='bool') field=`<select ${attr}>${opts([['true',name==='active'?'在架':'是'],['false',name==='active'?'已下架':'否']],String(value??(name==='active')))}</select>`;
    else if (kind==='long'||kind==='lines') field=`<textarea ${attr} required>${esc(Array.isArray(value)?value.join('\n'):value)}</textarea>`;
    else field=`<input ${attr} type="${limits[kind]?'number':['time','color','date'].includes(kind)?kind:'text'}" ${limits[kind]||''} value="${esc(value)}"${required}>`;
    const wide=['name','title','detail','body','sum','note','cats','home','addr','tags','parking'].includes(name)||kind==='long';
    return `<div class="fd${wide?' full':''}"><label for="edit-${name}">${esc(label)}</label>${field}</div>`;
  }
  function edit(key,id) {
    const meta=metaParents[key];
    const row=meta?d[meta]:id?records(key).find(r=>r._key===id):{};
    if(!row) return;
    const defaults={img:key==='stores'?'mendian-lan':key==='deals'?'feiniujuan':'shanghaiqing',cover:'xindian',tint:'#E3EEFF',flagType:'member',active:true,date:new Date().toLocaleDateString('sv-SE'),time:'07:00',x:300,y:220,km:1,hours:'07:00–22:00',status:'open',result:'合格'};
    const model={...defaults,...row};
    if(key==='deals'&&row.id) model.img=row.img||row.id;
    const form=schemas[key].map(def=>inputField(def,model[def[0]])).join('');
    const del=id&&!meta?button('删除','data-remove','trash'):button('取消','data-close');
    const heading=key==='flyer'?'改海报':meta?'编辑公示':(id?'编辑':'添加')+catalog[key][2];
    const panel=modal(heading,`<form class="form two" data-editor novalidate>${form}<p class="full cj-form-error" role="alert" hidden></p><div class="form-act full">${del}<button type="submit" class="btn btn-blue">保存</button></div></form>`);
    const formEl=$('form',panel);
    function error(words) { const target=$('.cj-form-error',formEl); target.hidden=false; target.textContent=words; target.scrollIntoView({block:'nearest'}); }
    formEl.addEventListener('submit',e=>{
      e.preventDefault();
      if(!CJ.validate(formEl)) return;
      const fields=new FormData(formEl), next={...row};
      for(const [name,label,kind] of schemas[key]) {
        const val=String(fields.get(name)??'').trim();
        if(kind==='multi') {
          next[name]=fields.getAll(name);
          if(!next[name].length && name==='cats') return error('请至少选择一个分类');
          if(name==='home' && next[name].length>4) return error('首页最多展示 4 样商品');
        } else if(kind==='lines') next[name]=val.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
        else if(kind==='bool') next[name]=val==='true';
        else if(['money','number','integer','discount','mapX','mapY'].includes(kind)) next[name]=Number(val);
        else next[name]=val;
      }
      if(key==='flyer' && next.to<next.from) return error('结束日期应在开始日期之后');
      if(key==='deals' && next.was<next.price) return error('原价应大于或等于特惠价');
      if(key==='stores' && next.status==='soon' && !next.openDate) return error('请填写开业日期说明');
      if(meta) CJ.saveSection(meta,next);
      else {
        const rows=records(key), n=rows.findIndex(r=>r._key===id);
        if(id && n<0) return error('该记录已删除，请重新打开');
        if(n<0) {
          next._key=CJ.uid();
          if(key==='deals'||key==='news') next.id=key+'-'+next._key;
          if(key==='stores') next.id=Math.max(0,...rows.map(r=>Number(r.id)))+1;
          rows.unshift(next);
        } else rows[n]=next;
        saveRows(key,rows);
        if(key==='arrivals' && id && row.name!==next.name && d.arrivals.home.includes(row.name)) CJ.saveSection('arrivals',{...d.arrivals,home:d.arrivals.home.map(v=>v===row.name?next.name:v)});
        if(key==='stores' && id && row.name!==next.name && d.qc.store===row.name) CJ.saveSection('qc',{...d.qc,store:next.name});
      }
      close(); render(); toast('已保存');
    });
    const remove=$('[data-remove]',formEl);
    remove?.addEventListener('click',()=>{
      if(!window.confirm('删除这条演示记录？')) return;
      saveRows(key,records(key).filter(r=>r._key!==id));
      if(key==='arrivals') CJ.saveSection(key,{...d.arrivals,home:d.arrivals.home.filter(v=>v!==row.name)});
      close(); render(); toast('已删除');
    });
  }
  function showMessage(id) {
    const row=inbox().find(x=>x.id===id); if(!row) return;
    modal(row.type,`<div class="kv">${Object.entries(row.fields).filter(([,v])=>v).map(([k,v])=>`<div><em>${esc(k)}</em><span>${esc(v)}</span></div>`).join('')}</div><div class="form-act">${button('关闭','data-close')}${!row.done?button('标为已处理','data-handle="'+esc(id)+'"','check',true):badge('已处理')}</div>`);
  }
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-section],[data-edit],[data-new],[data-more],[data-reset],[data-message],[data-handle]');
    if(!t) return; e.preventDefault();
    if(t.hasAttribute('data-section')) { if(location.hash!=='#'+t.dataset.section) location.hash=t.dataset.section; else {section=t.dataset.section; expanded=false; render();} }
    else if(t.hasAttribute('data-edit')) edit(t.dataset.edit,t.dataset.key);
    else if(t.hasAttribute('data-new')) edit(t.dataset.new);
    else if(t.hasAttribute('data-more')) { expanded=true; render(); }
    else if(t.hasAttribute('data-message')) showMessage(t.dataset.message);
    else if(t.hasAttribute('data-handle')) { write('inbox',inbox().map(row=>row.id===t.dataset.handle?{...row,done:true}:row)); close(); render(); toast('已标为已处理'); }
    else if(t.hasAttribute('data-reset') && window.confirm('恢复初始演示内容？已提交的留言与登记会保留。')) { localStorage.removeItem(CJ.keys.demo); location.reload(); }
  });
  window.addEventListener('hashchange',()=>{ section=locations.includes(location.hash.slice(1))?location.hash.slice(1):'deals'; expanded=false; render(); window.scrollTo(0,0); });
  window.addEventListener('storage',e=>{ if(e.key===CJ.keys.inbox&&!$('[data-editor]')) render(); if(e.key===CJ.keys.demo&&!$('[data-editor]')) { Object.assign(d,window.CHENJI,read('demo',{})); render(); } });
  window.addEventListener('pageshow',e=>{ if(e.persisted) location.reload(); });
  render();
})();
