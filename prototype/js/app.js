/* 原型框架：路由 / 顶部导航 / 全屏菜单 / 底部栏目坞 / 首访引导 / 弹层 / 标注面板 */
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const Q=new URLSearchParams(location.search);
  const SHOT=Q.has('shot'), STATE=Q.get('state')||'';
  if(SHOT) document.documentElement.classList.add('shot');
  const A='assets/';
  const app={ $, $$, A, SHOT, STATE, timers:[] };
  window.APP=app;

  /* ---------- 查找栏目 ---------- */
  app.find=function(key){
    for(const sec of NAV){ for(const s of sec.subs){
      if(s.key===key) return {sec,sub:s};
      if(s.third) for(const t of s.third){ if(t.key===key) return {sec,sub:s,third:t}; }
    }}
    return null;
  };
  app.go=function(key){ location.hash = key==='home' ? '#/' : '#/'+key; };
  function linkOf(s){ return s.ext ? `href="${s.ext}" target="_blank" data-ext="1"` : `href="#/${s.key}"`; }

  /* ---------- 顶部导航 ---------- */
  function renderHeader(){
    const hd=document.createElement('header'); hd.className='hd';
    hd.innerHTML=`<a class="logo" href="#/" title="返回首页"><img src="${A}logo.png" alt="中山大学 世纪华诞"></a>
      <ul class="nav">${NAV.map(sec=>`<li data-sec="${sec.key}"><a href="#/${sec.subs[0].key}"><img src="${A}${sec.icon}" alt="">${sec.name}</a>
        <div class="sub"><div class="box">${sec.subs.map(s=>`<a ${linkOf(s)}>${s.name}${s.ext?'<span class="ext">↗</span>':''}</a>`).join('')}</div></div></li>`).join('')}</ul>
      <a class="lang" data-act="en">EN</a>
      <button class="burger" data-act="menu" aria-label="菜单"><i></i><i></i><i></i></button>`;
    document.body.prepend(hd);
    window.addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>40));
  }
  function renderSitemap(){
    const el=document.createElement('section'); el.className='sitemap';
    el.innerHTML=`<div class="bg"></div><div class="inner"><ul>${NAV.map(sec=>`<li><h3><a href="#/${sec.subs[0].key}">${sec.name}</a></h3><dl>${sec.subs.map(s=>`<dd><a ${linkOf(s)}>${s.name}</a></dd>`).join('')}</dl></li>`).join('')}</ul>
      <button class="close" data-act="menu-close">关<br>闭</button></div>`;
    document.body.appendChild(el);
    el.addEventListener('click',e=>{ if(e.target.closest('a')) el.classList.remove('open'); });
  }
  function renderMobile(){
    const mh=document.createElement('div'); mh.className='mh';
    mh.innerHTML=`<img class="logo-s" src="${A}logo.png" alt=""><h3 id="mTitle">首页</h3><button class="burger" data-act="mmenu"><i></i><i></i><i></i></button>`;
    document.body.prepend(mh);
    const d=document.createElement('nav'); d.className='mdrawer';
    d.innerHTML=`<button class="x" data-act="mmenu-close">×</button><ul>${NAV.map(sec=>`<li><h3>${sec.name}<em>+</em></h3><dl>${sec.subs.map(s=>`<dd><a ${linkOf(s)}>${s.name}</a>${s.third?`<div class="con">${s.third.map(t=>`<a ${t.key?`href="#/${t.key}"`:`href="${t.ext}" target="_blank"`}>${t.name}</a>`).join('')}</div>`:''}</dd>`).join('')}</dl></li>`).join('')}</ul>`;
    document.body.appendChild(d);
    d.addEventListener('click',e=>{
      const h=e.target.closest('h3'); if(h){ const li=h.parentNode; const open=li.classList.contains('open'); $$('li',d).forEach(x=>x.classList.remove('open')); if(!open) li.classList.add('open'); }
      if(e.target.closest('a')) d.classList.remove('open');
    });
    const tip=document.createElement('div'); tip.className='tishi'; tip.id='tishi';
    tip.innerHTML='<div class="phone"></div><h3>为了更好的体验，请使用横屏游览</h3><h6>中山大学百年之旅即将展开！</h6>';
    document.body.appendChild(tip);
  }

  /* ---------- 底部栏目坞 ---------- */
  app.renderDock=function(ctx){
    let dock=$('.dock'); if(!dock){ dock=document.createElement('footer'); dock.className='dock'; document.body.appendChild(dock); }
    const {sec,sub,third}=ctx;
    dock.innerHTML=`<div class="row"><div class="tit">${sec.name}</div><ul class="tabs">${sec.subs.map(s=>{
        const on=s.key===sub.key;
        const pop=s.third&&s.third.some(t=>t.key)?`<div class="pop">${s.third.map(t=>`<a ${t.key?`href="#/${t.key}"`:`href="${t.ext}" target="_blank"`} class="${third&&third.name===t.name||(!third&&on&&t.key===s.key&&t===s.third[0])?'on':''}">${t.name}</a>`).join('')}</div>`:'';
        return `<li class="${on?'on':''}" data-k="${s.key}"><a ${linkOf(s)}><i></i>${s.name}${s.ext?'<span class="more">↗</span>':''}</a>${pop}</li>`;}).join('')}</ul>
      <a class="gw" href="https://www.sysu.edu.cn/" target="_blank"><img src="${A}gw_i1.png" alt="">中大主页</a></div>`;
    dock.style.display='';
  };
  function hideDock(){ const d=$('.dock'); if(d) d.style.display='none'; }

  /* ---------- 首访引导 ---------- */
  app.showGuide=function(force){
    if(!force && (localStorage.getItem('sysu100_guide')==='yes' || SHOT)) return;
    let g=$('.guide'); if(!g){ g=document.createElement('div'); g.className='guide'; document.body.appendChild(g); }
    const r=s=>{ const e=$(s); return e?e.getBoundingClientRect():null; };
    const tips=[];
    const add=(rect,txt,dir,dx=0)=>{ if(!rect) return; const x=rect.left+rect.width/2+dx, y=dir==='up'?rect.bottom+10:rect.top-48; tips.push(`<div class="tip ${dir}" style="left:${x}px;top:${y}px;transform:translateX(-50%)">${txt}</div>`); };
    add(r('.hd .logo'),'点击这里回到首页','up');
    add(r('.nav>li'),'这里是一级栏目','up');
    add(r('.hd .burger'),'这里是菜单','up',-40);
    add(r('.dock .tabs'),'这里是二级 / 三级栏目','down');
    add(r('.dock .gw'),'点击这里回到学校官网','down',-30);
    g.innerHTML=`<div class="mk"></div>${tips.join('')}<button class="ok">我知道了</button>`;
    g.classList.add('show');
    $('.ok',g).onclick=()=>{ g.classList.remove('show'); localStorage.setItem('sysu100_guide','yes'); };
  };

  /* ---------- toast / 弹层 / 抽屉 ---------- */
  app.toast=function(msg,ms=2200){
    let t=$('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
    t.textContent=msg; t.classList.add('show'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),ms);
  };
  app.modal=function(html,{onClose,closable=true}={}){
    const m=document.createElement('div'); m.className='modal show';
    m.innerHTML=`<div class="mk"></div><div class="body">${html}${closable?'<button class="x" aria-label="关闭">×</button>':''}</div>`;
    document.body.appendChild(m);
    const close=()=>{ m.remove(); document.removeEventListener('keydown',esc); onClose&&onClose(); };
    const esc=e=>{ if(e.key==='Escape') close(); };
    document.addEventListener('keydown',esc);
    m.querySelector('.mk').onclick=close; const x=m.querySelector('.x'); if(x) x.onclick=close;
    m.close=close; return m;
  };
  app.drawer=function(html){
    const mk=document.createElement('div'); mk.className='drawer-mk show';
    const d=document.createElement('aside'); d.className='drawer'; d.innerHTML=`<button class="x">×</button>${html}`;
    document.body.append(mk,d); requestAnimationFrame(()=>d.classList.add('show'));
    const close=()=>{ d.classList.remove('show'); mk.remove(); setTimeout(()=>d.remove(),450); };
    mk.onclick=close; d.querySelector('.x').onclick=close; return {close};
  };
  app.qr=function(seed=7){ // 生成一个“看起来像二维码”的占位图
    let s=seed, cells=''; const n=25, rnd=()=>{ s=(s*9301+49297)%233280; return s/233280; };
    const finder=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#111"/>`;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){ if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16)) continue; if(rnd()>.52) cells+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#111"/>`; }
    return `<svg viewBox="0 0 25 25" shape-rendering="crispEdges">${cells}${finder(0,0)}${finder(18,0)}${finder(0,18)}</svg>`;
  };

  /* ---------- 标注面板 ---------- */
  function renderAnno(){
    const b=document.createElement('button'); b.className='anno-btn'; b.textContent='交互说明';
    const p=document.createElement('aside'); p.className='anno';
    document.body.append(b,p);
    b.onclick=()=>p.classList.toggle('show');
    p.addEventListener('click',e=>{
      const a=e.target.closest('[data-anno]'); if(!a) return;
      const v=a.dataset.anno;
      if(v==='close') p.classList.remove('show');
      if(v==='guide'){ p.classList.remove('show'); app.showGuide(true); }
      if(v==='reset'){ localStorage.removeItem('sysu100_guide'); app.toast('已重置：下次进入内页会再次出现新手引导'); }
    });
  }
  app.updateAnno=function(key,title){
    const p=$('.anno'); if(!p) return;
    const notes=(window.NOTES&&NOTES[key])||['该页面复用同类模板，交互同对应模板页。'];
    const all=[['home','首页']].concat(...NAV.map(s=>s.subs.filter(x=>!x.ext).map(x=>[x.key,x.name])),[['spzf','视频祝福'],['detail','文章详情']]);
    p.innerHTML=`<div class="ah"><b>${title}<small>页面编号 P-${key.toUpperCase()} · 原型 v1.3</small></b><button data-anno="close">✕</button></div>
      <div class="ab"><h5>交互说明</h5><ol>${notes.map(n=>`<li>${n}</li>`).join('')}</ol>
      <h5>页面地图</h5><div class="map">${all.map(([k,n])=>`<a href="#/${k==='home'?'':k}" class="${k===key?'on':''}">${n}</a>`).join('')}</div></div>
      <div class="af"><button data-anno="guide">查看新手引导</button><button data-anno="reset">重置首访状态</button></div>`;
  };

  /* ---------- 全局点击 ---------- */
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-act]');
    if(a){
      const act=a.dataset.act;
      if(act==='menu') $('.sitemap').classList.add('open');
      if(act==='menu-close') $('.sitemap').classList.remove('open');
      if(act==='mmenu') $('.mdrawer').classList.add('open');
      if(act==='mmenu-close') $('.mdrawer').classList.remove('open');
      if(act==='en') app.toast('英文站（/en/）与中文站同结构，本期仅上线首页及校庆动态英文版');
      return;
    }
    const ext=e.target.closest('a[data-ext]');
    if(ext && !SHOT){ e.preventDefault(); app.toast('外链：新窗口打开 '+ext.getAttribute('href')); }
  });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ $('.sitemap').classList.remove('open'); } });

  /* ---------- 返回顶部 ---------- */
  function renderTop(){
    const t=document.createElement('button'); t.className='gotop'; t.textContent='TOP';
    document.body.appendChild(t); t.onclick=()=>scrollTo({top:0,behavior:'smooth'});
    window.addEventListener('scroll',()=>t.classList.toggle('show',scrollY>window.innerHeight*.6));
  }

  /* ---------- 路由 ---------- */
  function route(){
    app.timers.forEach(clearInterval); app.timers=[]; app.cleanup&&app.cleanup(); app.cleanup=null;
    $$('.modal,.drawer,.drawer-mk,.side-arrow,.more-r,.lantern,.mp-btn').forEach(x=>x.remove());
    const key=(location.hash.replace(/^#\/?/,'')||'home').split('?')[0];
    const root=$('#app'); window.scrollTo(0,0);
    $$('.nav>li').forEach(li=>li.classList.remove('on','force'));
    if(key==='home'){
      document.body.className='page-home'; hideDock();
      $('#mTitle').textContent='首页';
      PAGES.home(root,app); app.updateAnno('home','首页');
      if(STATE==='menu') $('.sitemap').classList.add('open');
      return;
    }
    const ctx = key==='detail' ? app.find('xqxw') : app.find(key);
    if(!ctx || !PAGES[key]){ app.go('home'); return; }
    document.body.className='page-inner';
    const li=$(`.nav>li[data-sec="${ctx.sec.key}"]`); li&&li.classList.add('on');
    app.renderDock(key==='detail'?ctx:ctx);
    const title = key==='detail'?'文章详情':(ctx.third?ctx.third.name:ctx.sub.name);
    $('#mTitle').textContent=title; document.title=title+' - 世纪中大 山高水长';
    PAGES[key](root,app,ctx);
    app.updateAnno(key,ctx.sec.name+' / '+title);
    if(STATE==='dropdown' && li) li.classList.add('force');
    if(STATE==='pop'){ const t=$('.dock .tabs>li.on'); t&&t.classList.add('force'); }
    if(STATE==='menu') $('.sitemap').classList.add('open');
    if(STATE==='mmenu'){ $('.mdrawer').classList.add('open'); const f=$(`.mdrawer li:nth-child(${NAV.indexOf(ctx.sec)+1})`); f&&f.classList.add('open'); }
    setTimeout(()=>app.showGuide(STATE==='guide'),SHOT?0:600);
  }

  document.addEventListener('DOMContentLoaded',()=>{
    renderHeader(); renderSitemap(); renderMobile(); renderTop();
    if(!SHOT) renderAnno();
    window.addEventListener('hashchange',route); route();
  });
})();
