/* 页面渲染 · 第一部分：首页 / 校庆动态 / 百年峥嵘 / 百年树人 */
window.PAGES = window.PAGES || {};
(function(){
  const A='assets/';
  const clock='<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="5"/><path d="M6 3v3l2 1.4"/></svg>';
  const RING='M222.6,50.61c-17-52-68-50-68-50s-51-2-68,50c0,0-86,8-86,93s86,87,86,87,15,52,68,52,68-52,68-52,86-2,86-87S222.6,50.61,222.6,50.61Z';
  const arrowSvg=d=>`<svg viewBox="0 0 16 16"><path d="${d==='l'?'M10 2 4 8l6 6':'M6 2l6 6-6 6'}"/></svg>`;

  /* ================= 首页 ================= */
  PAGES.home=function(root,app){
    const imgs=['ba1.jpg','ba2.jpg','ba3.jpg','ba4.jpg'];
    const Q=new URLSearchParams(location.search);
    const today=new Date((Q.get('today')||'2024-02-24')+'T00:00:00+08:00');
    const target=new Date('2024-11-12T00:00:00+08:00');
    const days=Math.max(0,Math.ceil((target-today)/864e5));
    const digits=String(days).padStart(3,'0').split('');
    root.innerHTML=`<section class="home">
      ${imgs.map((s,i)=>`<div class="slide${i===0?' on':''}" style="background-image:url(${A}${s})"></div>`).join('')}
      <div class="mask"></div>
      <svg class="ring" viewBox="0 0 309.2 283.21"><path class="bgp" d="${RING}"/><path class="loop" d="${RING}"/></svg>
      <div class="slogan"><span>世纪中大</span><span>山高水长</span></div>
      <button class="arrow prev" aria-label="上一张">${arrowSvg('l')}</button>
      <button class="arrow next" aria-label="下一张">${arrowSvg('r')}</button>
      <div class="dots">${imgs.map((s,i)=>`<i class="${i===0?'on':''}" data-i="${i}"></i>`).join('')}</div>
      <div class="brand">
        <div class="countdown"><div class="lab">${days>0?'距建校100周年还有':'百年华诞 · 1924—2024'}</div>
          <div class="num">${digits.map(d=>`<div class="digit"><div class="col" data-d="${d}">${'0123456789'.split('').map(n=>`<b>${n}</b>`).join('')}</div></div>`).join('')}<span class="unit">天</span></div></div>
        <img src="${A}logo.png" alt="中山大学 世纪华诞">
      </div></section>`;
    const $=s=>root.querySelector(s), $$=s=>Array.from(root.querySelectorAll(s));
    const slides=$$('.slide'), dots=$$('.dots i'), loop=$('.ring .loop');
    const len=Math.ceil(loop.getTotalLength()); loop.style.strokeDasharray=len; loop.style.strokeDashoffset=len;
    let cur=0, timer;
    const runRing=()=>{ loop.classList.remove('run'); void loop.getBoundingClientRect(); loop.style.setProperty('stroke-dashoffset',len); loop.classList.add('run'); };
    const show=i=>{ cur=(i+slides.length)%slides.length; slides.forEach((s,k)=>s.classList.toggle('on',k===cur)); dots.forEach((d,k)=>d.classList.toggle('on',k===cur)); runRing(); restart(); };
    const restart=()=>{ clearInterval(timer); timer=setInterval(()=>show(cur+1),4000); app.timers.push(timer); };
    $('.prev').onclick=()=>show(cur-1); $('.next').onclick=()=>show(cur+1);
    dots.forEach(d=>d.onclick=()=>show(+d.dataset.i));
    const key=e=>{ if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1); };
    document.addEventListener('keydown',key);
    let sx=0; root.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
    root.addEventListener('touchend',e=>{ const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50) show(cur+(dx<0?1:-1)); });
    app.cleanup=()=>document.removeEventListener('keydown',key);
    if(app.SHOT){ loop.style.strokeDashoffset=len*0.35; } else { runRing(); restart(); }
    // 倒计时数字滚动
    setTimeout(()=>$$('.countdown .col').forEach(c=>c.style.transform=`translateY(-${c.dataset.d*10}%)`),app.SHOT?0:300);
    // 竖屏提示
    if(window.innerWidth<=1024 && window.innerHeight>window.innerWidth && !sessionStorage.getItem('tishi') && (!app.SHOT||app.STATE==='tishi')){
      const t=document.getElementById('tishi'); t.style.display='flex'; sessionStorage.setItem('tishi',1);
      setTimeout(()=>t.style.display='none',app.STATE==='tishi'?99999:3000);
    }
  };

  /* ================= 通知公告 ================= */
  PAGES.tzgg=function(root,app){
    const data=DATA.tzgg, step=8; let n=Math.min(step,data.length);
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><ul class="rows" id="rows"></ul><button class="loadmore">点击加载更多</button></div></div>`;
    const ul=root.querySelector('#rows'), btn=root.querySelector('.loadmore');
    const row=(d,i)=>`<li class="${i>=step?'in':''}"><a href="#/detail"><span class="date">${clock}${d[0]}</span><span class="t">${d[1].replace(' *','')}</span></a></li>`;
    const draw=()=>{ ul.innerHTML=data.slice(0,n).map(row).join(''); if(n>=data.length){ btn.textContent='加载完成'; btn.classList.add('done'); } };
    draw();
    btn.onclick=()=>{ btn.textContent='数据加载中，请稍后...'; btn.classList.add('loading');
      setTimeout(()=>{ n=Math.min(n+step,data.length); btn.classList.remove('loading'); btn.textContent='点击加载更多'; draw(); },700); };
  };

  /* ================= 校庆活动（分类筛选） ================= */
  PAGES.xqhd=function(root,app){
    const cats=DATA.xqhd_cats;
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up">
      <div class="filters">${cats.map((c,i)=>`<a data-c="${i}" class="${i===0?'on':''}">${c}</a>`).join('')}</div>
      <ul class="rows">${DATA.xqhd.map(d=>`<li data-c="${d[0]}"><a href="#/detail"><span class="date" style="width:280px;padding-left:120px">${clock}${d[1]}</span><span class="t">${d[2]}</span></a></li>`).join('')}</ul>
      <div class="empty" style="display:none">该分类下暂无活动，敬请期待</div></div></div>`;
    const fs=root.querySelectorAll('.filters a'), lis=root.querySelectorAll('.rows li'), empty=root.querySelector('.empty');
    const apply=c=>{ let k=0; fs.forEach(f=>f.classList.toggle('on',f.dataset.c==c));
      lis.forEach(li=>{ const ok=c==0||li.dataset.c==c; li.classList.toggle('hide-item',!ok); li.classList.remove('in'); if(ok){ void li.offsetWidth; li.classList.add('in'); li.style.animationDelay=(k++*40)+'ms'; } });
      empty.style.display=k?'none':'block'; };
    fs.forEach(f=>f.onclick=()=>apply(+f.dataset.c));
    if(app.STATE==='filter') apply(3);
  };

  /* ================= 校庆新闻（图文） ================= */
  PAGES.xqxw=function(root,app){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><ul class="news">${DATA.xqxw.map(d=>`<li><a href="#/detail">
      <div class="dt"><b>${d[1]}</b><span>${d[2]}</span></div><div class="imgw"><img src="${A}${d[0]}" alt=""></div>
      <div class="tx"><h4>${d[3]}</h4><p>${d[4]}</p></div></a></li>`).join('')}</ul>
      <div class="pager"><a>首页</a><a>上页</a><a class="on">1</a><a>2</a><a>3</a><a>4</a><a>5</a><a>下页</a><a>尾页</a></div></div></div>`;
    root.querySelectorAll('.pager a').forEach(a=>a.onclick=()=>app.toast('分页：每页 5 条，切页后回到列表顶部'));
  };

  /* ================= 校庆视频 / 视频祝福 ================= */
  function videoPage(root,app,list){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="vgrid">${list.map((d,i)=>`<a class="vcard" data-i="${i}"><div class="imgw"><img src="${A}${d[0]}" alt=""><span class="play"></span></div><h4>${d[1]}</h4></a>`).join('')}</div>
      <div class="pager" style="margin-top:36px"><a>首页</a><a>上页</a><a class="on">1</a><a>2</a><a>下页</a><a>尾页</a></div></div></div>`;
    const open=i=>{ const d=list[i]; app.modal(`<div class="player" style="background-image:url(${A}${d[0]})"><span class="tag">${d[1]}</span>
      <div class="bar"><span>▶</span><span>00:42</span><div class="pg"><i></i></div><span>03:16</span><span>⛶</span></div></div>`); };
    root.querySelectorAll('.vcard').forEach(c=>c.onclick=()=>open(+c.dataset.i));
    if(app.STATE==='video') open(0);
  }
  PAGES.xqsp=(root,app)=>videoPage(root,app,DATA.xqsp);
  PAGES.spzf=(root,app)=>videoPage(root,app,[['nw2.jpg','校友祝福 · 2020届毕业生（待上传）'],['ba3.jpg','校友祝福 · 北美校友会（待上传）'],['ba4.jpg','师生祝福 · 北校园（待上传）'],['nw5.jpg','校友祝福 · 海丰校友（待上传）'],['ba1.jpg','师生祝福 · 南校园（待上传）'],['jz_b1.jpg','师生祝福 · 珠海校区（待上传）']]);

  /* ================= 媒体报道 ================= */
  PAGES.mtbd=function(root){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><ul class="rows">${DATA.mtbd.map(d=>`<li><a href="#/detail" ><span class="src">| ${d[0]}</span><span class="t">${d[1]}</span><span class="d2">${d[2]}</span></a></li>`).join('')}</ul>
      <button class="loadmore done">加载完成</button></div></div>`;
  };

  /* ================= 文章详情 ================= */
  PAGES.detail=function(root,app){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up">
      <div class="crumb"><a href="#/">首页</a> &gt; <a href="#/tzgg">校庆动态</a> &gt; <a href="#/xqxw">校庆新闻</a> &gt; 正文</div>
      <article class="article"><h1>中山大学举行深圳校区建设碑记石、校训石、孙中山铜像落成仪式</h1>
      <div class="meta"><span>发布时间：2023-11-13</span><span>来源：中大新闻网</span><span>浏览次数：2,317</span></div>
      <p>中大新闻网广州11月13日电 11月12日，中山大学举行深圳校区建设碑记石、校训石、孙中山铜像落成仪式。中山大学党委书记陈春声、校长高松，深圳市及光明区有关负责同志，中山大学深圳校友会代表等出席仪式。</p>
      <figure><img src="${A}nw1.jpg" alt=""><figcaption>深圳校区（图片来源：中大新闻网）</figcaption></figure>
      <p>（正文由内容管理后台富文本输出：段落首行缩进 2 字符，图片居中、最大宽度 100%，图注 13px 居中；表格、附件链接、视频嵌入均使用后台统一样式。）</p>
      <div class="pn"><a href="#/detail">上一篇：再启新程！中山大学2020届专场毕业典礼举行</a><a href="#/detail">下一篇：等您来投！中山大学百年校庆标识网络投票正式开启</a></div>
      <div class="tools"><a data-c="copy">复制链接</a><a data-c="print">打印本页</a><a href="#/xqxw">返回列表</a></div></article></div></div>`;
    root.querySelectorAll('.tools a[data-c]').forEach(a=>a.onclick=()=>app.toast(a.dataset.c==='copy'?'链接已复制':'调用浏览器打印'));
  };

  /* ================= 中山手创（书本翻页） ================= */
  PAGES.zssc=function(root,app){
    const d=DATA.zssc, imgs=d.map((x,i)=>'zs'+(i+1)+'.jpg'); let cur=0;
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="book">
      <ul class="bookmark">${d.map((x,i)=>`<li data-i="${i}" class="${i===0?'on':''}" title="${x[0]}">${x[0]}</li>`).join('')}</ul>
      <div class="bookw"><div class="pages"><div class="pl"><h3>1924年</h3><div class="ph"><img alt=""></div></div><div class="pr"><h4></h4><p></p></div></div><div class="flip"></div>
        <div class="book-nav"><button class="circ prev">‹</button><span class="cnt"></span><button class="circ next">›</button></div></div>
    </div></div></div>`;
    const $=s=>root.querySelector(s), lis=root.querySelectorAll('.bookmark li');
    const fill=()=>{ $('.pl img').src=A+imgs[cur%imgs.length]; $('.pr h4').textContent=d[cur][0]; $('.pr p').textContent=d[cur][1];
      $('.cnt').textContent=`${String(cur+1).padStart(2,'0')} / ${d.length}`; lis.forEach((l,k)=>l.classList.toggle('on',k===cur));
      $('.prev').classList.toggle('dis',cur===0); $('.next').classList.toggle('dis',cur===d.length-1); };
    const go=i=>{ if(i<0||i>=d.length||i===cur) return; const f=$('.flip'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); setTimeout(()=>{cur=i;fill();},350); };
    lis.forEach(l=>l.onclick=()=>go(+l.dataset.i)); $('.prev').onclick=()=>go(cur-1); $('.next').onclick=()=>go(cur+1);
    const key=e=>{ if(e.key==='ArrowLeft') go(cur-1); if(e.key==='ArrowRight') go(cur+1); };
    document.addEventListener('keydown',key); app.cleanup=()=>document.removeEventListener('keydown',key);
    fill();
  };

  /* ================= 世纪中大（时间轴） ================= */
  PAGES.sjzd=function(root,app){
    const d=DATA.sjzd, imgs=d.map(x=>'sj'+x[0]+'.jpg'); let cur=0; const per=window.innerWidth<=1024?1:3, max=d.length-per;
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="tl"><div class="viewport"><div class="track">${d.map((x,i)=>`<div class="item"><div class="ph"><img src="${A}${imgs[i%imgs.length]}" alt=""></div><div><h3>${x[0]}年</h3><p>${x[1]}</p><a class="more" data-i="${i}">›</a></div></div>`).join('')}</div></div>
      <div class="ruler"><div class="years">${d.map((x,i)=>`<span data-i="${i}">${x[0]}</span>`).join('')}</div></div><div class="prog"><i></i></div></div></div></div>`;
    const L=document.createElement('a'); L.className='side-arrow l'; L.textContent='‹';
    const R=document.createElement('a'); R.className='side-arrow r'; R.textContent='›'; document.body.append(L,R);
    const $=s=>root.querySelector(s), ys=root.querySelectorAll('.years span');
    const go=i=>{ cur=Math.max(0,Math.min(max,i)); const x=-cur*(100/per); $('.track').style.transform=`translateX(${x}%)`; $('.years').style.transform=`translateX(${x}%)`;
      ys.forEach((y,k)=>y.classList.toggle('on',k===cur)); $('.prog i').style.width=((cur+per)/d.length*100)+'%'; L.classList.toggle('dis',cur===0); R.classList.toggle('dis',cur===max); };
    L.onclick=()=>go(cur-1); R.onclick=()=>go(cur+1); ys.forEach(y=>y.onclick=()=>go(+y.dataset.i));
    let lock=0; const wheel=e=>{ if(Date.now()-lock<700) return; lock=Date.now(); go(cur+(e.deltaY>0||e.deltaX>0?1:-1)); };
    root.addEventListener('wheel',wheel,{passive:true});
    root.querySelectorAll('.more').forEach(m=>m.onclick=()=>{ const x=d[+m.dataset.i]; app.drawer(`<div class="ph"><img src="${A}${imgs[+m.dataset.i%imgs.length]}"></div><h3>${x[0]}年</h3><div class="sub">世纪中大 · 校史大事记</div><p>${x[1]}</p>`); });
    go(0);
  };

  /* ================= 本科教学概况 / 研究生教育概况 ================= */
  function introPage(root,title,paras,kpis,more){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="intro"><div class="txt"><h3>${title}<a ${more?`href="${more}" target="_blank" data-ext="1"`:''}>查看更多 +</a></h3>${paras.map(p=>`<p>${p}</p>`).join('')}</div>
      <div class="kpis">${kpis.map(k=>`<div class="kpi"><b>${k[0]}<small>${k[1]}</small></b><span>${k[2]}</span></div>`).join('')}</div></div></div></div>`;
  }
  PAGES.bkjxgk=root=>introPage(root,'本科教学概况',[
    '中山大学牢记立德树人根本任务，以学生成长为中心，人才培养注重加强基础、促进交叉、尊重选择、卓越教学，着力提升学生的学习力、思想力、行动力，培养全面发展、引领未来的高水平创造性人才。',
    '学校积极构建多样性、开放型、可持续改进的人才培养体系，努力实现“三个最大限度”和“两个转变”：最大限度激发学生学习主动性、积极性、创造性和好奇心，最大限度培养学生自主学习、分析和解决问题的综合能力，最大限度促进学生的个性发展。',
    '（数据口径以教务部提供版本为准，上线前由教务部复核。）'],
    [['70','个','院系'],['132','个','本科专业（办学权）'],['3','校区','五校园'],['72','个','国家级一流本科专业建设点']],'https://admission.sysu.edu.cn/');
  PAGES.yjsjygk=root=>introPage(root,'研究生教育概况',[
    '中山大学研究生教育已涵盖除军事学外的所有学科门类，坚持“立德树人、服务需求、提高质量、追求卓越”，持续完善分类培养体系。',
    '（本页正文由研究生院提供，上线版本以研究生院 2 月 20 日定稿为准。）'],
    [['13','个','学科门类'],['—','','博士学位授权一级学科（待研究生院提供）'],['—','','硕士学位授权一级学科（待提供）'],['—','','在读研究生（待提供）']]);

  /* ================= 卓越教学体系 ================= */
  PAGES.zyjxtx=function(root,app){
    const tabs=[['名师名课','国家级教学名师、一流课程展示'],['教材建设','首届全国教材建设奖获奖教材'],['教学研究','教学改革研究与成果']], imgs=['nw2.jpg','sp3.jpg','nw5.jpg'];
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="zy"><div class="slide">${imgs.map((s,i)=>`<img src="${A}${s}" class="${i===0?'on':''}">`).join('')}</div>
      <ul class="tabs">${tabs.map((t,i)=>`<li data-i="${i}" class="${i===0?'on':''}"><div><h4>${t[0]}</h4><small>${t[1]} · 跳转教务部网站 ↗</small></div><b>0${i+1}</b></li>`).join('')}</ul></div></div></div>`;
    const lis=root.querySelectorAll('.tabs li'), ims=root.querySelectorAll('.slide img');
    lis.forEach(l=>{ l.onmouseenter=()=>{ const i=+l.dataset.i; lis.forEach((x,k)=>x.classList.toggle('on',k===i)); ims.forEach((x,k)=>x.classList.toggle('on',k===i)); };
      l.onclick=()=>app.toast('新窗口打开教务部「'+l.querySelector('h4').textContent+'」栏目'); });
  };
})();
