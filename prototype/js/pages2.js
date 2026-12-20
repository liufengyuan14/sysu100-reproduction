/* 页面渲染 · 第二部分：学术沿革 / 捐赠祝福 / 云上中大 / 校庆服务 */
(function(){
  const A='assets/';

  /* ---------- 通用横向卡片轮播 ---------- */
  function carousel(root,app,cardsHtml,count,onCard){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="cards"><button class="cloud-arrow l">‹</button><div class="viewport"><div class="track">${cardsHtml}</div></div><button class="cloud-arrow r">›</button></div></div></div>`;
    const per=window.innerWidth<=1024?2:4, max=Math.max(0,count-per); let cur=0;
    const $=s=>root.querySelector(s);
    const go=i=>{ cur=Math.max(0,Math.min(max,i)); $('.track').style.transform=`translateX(-${cur*100/per}%)`; $('.cloud-arrow.l').classList.toggle('dis',cur===0); $('.cloud-arrow.r').classList.toggle('dis',cur===max); };
    $('.cloud-arrow.l').onclick=()=>go(cur-1); $('.cloud-arrow.r').onclick=()=>go(cur+1);
    let sx=0; $('.viewport').addEventListener('pointerdown',e=>sx=e.clientX); $('.viewport').addEventListener('pointerup',e=>{ const dx=e.clientX-sx; if(Math.abs(dx)>60) go(cur+(dx<0?1:-1)); });
    root.querySelectorAll('.scholar').forEach((c,i)=>c.onclick=()=>onCard&&onCard(i));
    go(0);
  }

  /* ================= 学者档案 ================= */
  PAGES.xzda=function(root,app){
    const d=DATA.xzda;
    carousel(root,app,d.map(x=>`<div class="scholar"><div class="in"><div class="ph"><img src="${A}${x[0]}" alt="${x[1]}"></div><div class="txt"><h4>${x[1]}</h4><p>${x[2]}</p></div></div></div>`).join(''),d.length,
      i=>app.drawer(`<div class="ph"><img src="${A}${d[i][0]}"></div><h3>${d[i][1]}</h3><div class="sub">学者档案 · 共收录 40 位（首批 8 位）</div><p>${d[i][2]}</p><p style="color:#8a7d64">（完整生平、代表著作与在校任职年表由档案馆提供，二期上线。）</p>`));
    const m=document.createElement('a'); m.className='more-r'; m.innerHTML='查看<br>更多'; document.body.appendChild(m);
    m.onclick=()=>app.toast('进入学者档案全量列表（按姓氏拼音 / 学部筛选）');
  };

  /* ================= 科研档案 ================= */
  PAGES.kyda=function(root,app){
    const sets={'自然科学':['国家超级计算广州中心','天琴中心','南方海洋科学与工程广东省实验室（珠海）','“中山大学”号海洋综合科考实习船','“中山大学极地”号破冰科考船','绿色化学与分子工程研究院','精准医学科学中心','中大谱仪'],
      '人文社科':['逸仙文库（示意）','港澳珠江三角洲研究中心（示意）','历史人类学研究中心（示意）','中国非物质文化遗产研究中心（示意）','华南农村研究中心（示意）']};
    const draw=k=>{ const list=sets[k];
      carousel(root,app,list.map((n,i)=>`<div class="scholar"><div class="in" style="background:linear-gradient(160deg,#0b3a1b,#0a120c)"><div class="ph" style="display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 30%,rgba(237,185,27,.18),transparent 60%)"><span style="font-family:Georgia,serif;font-size:72px;color:rgba(237,185,27,.35)">${String(i+1).padStart(2,'0')}</span></div><div class="txt"><h4 style="font-size:17px">${n}</h4><p>${k} · 科研平台档案（简介与图片由科研院提供）</p></div></div></div>`).join(''),list.length);
      const w=root.querySelector('.wp'); const t=document.createElement('div'); t.className='filters';
      t.innerHTML=Object.keys(sets).map(x=>`<a class="${x===k?'on':''}">${x}</a>`).join(''); w.prepend(t);
      t.querySelectorAll('a').forEach(a=>a.onclick=()=>draw(a.textContent)); };
    draw('自然科学');
  };

  /* ================= 学科档案 ================= */
  PAGES.xkda=function(root){
    root.innerHTML=`<div class="inner-page"><div class="wp fade-up"><div class="xk">${DATA.xkda.map((g,i)=>`<div class="grp ${i===0?'open':''}"><div class="gh"><h4>${g[0]}</h4><span>一级学科 ${g[1].length} 个<em>⌄</em></span></div>
      <div class="gb"><table><tr><th style="width:36%">一级学科</th><th>建设单位</th></tr>${g[1].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><p class="note">注：建设单位中排名首位的为牵头建设单位。</p></div></div>`).join('')}</div></div></div>`;
    root.querySelectorAll('.gh').forEach(h=>h.onclick=()=>h.parentNode.classList.toggle('open'));
  };

  /* ================= 送祝福 ================= */
  PAGES.szf=function(root,app){
    const Q=new URLSearchParams(location.search);
    const wall=Q.get('empty')?[]:DATA.szf_wall.slice();
    const slots=[[12,22,110,.4],[38,16,96,.2],[70,20,84,.3],[26,40,140,.1],[8,58,110,.4],[58,54,112,.3],[82,60,84,.5],[48,74,70,.2],[90,36,60,.3],[20,78,56,.4]];
    root.innerHTML=`<div class="szf"><div class="page-bg" style="background-image:url(${A}szf_b1.jpg)"></div><div class="field"></div>
      ${wall.length?'':'<div style="position:absolute;left:50%;top:46%;transform:translateX(-50%);font-size:18px;text-shadow:0 2px 8px rgba(0,0,0,.6)">还没有人送出祝福，点击右上角灯笼，做第一个送祝福的中大人</div>'}</div>`;
    const field=root.querySelector('.field');
    const bub=(s,txt,mine)=>{ const [x,y,w,dep]=s; const fs=Math.max(12,Math.min(19,Math.round(w/7)));
      return `<div class="bubble${mine?' mine':''}" data-dep="${dep}" style="left:${x}%;top:${y}%;width:${w*1.25}px;height:${w*1.25}px;animation-delay:-${(x%7)}s">${txt?`<span style="font-size:${fs}px">${txt}</span>`:''}</div>`; };
    // 有内容的泡泡才显示文字；无内容时不渲染文字（规避接口异常时出现 undefined）
    field.innerHTML=slots.map((s,i)=>bub(s,i<7?wall[i]:'')).join('');
    const move=e=>{ const cx=e.clientX/innerWidth-.5, cy=e.clientY/innerHeight-.5; field.querySelectorAll('.bubble').forEach(b=>{ const d=+b.dataset.dep*60; b.style.transform=`translate(${-cx*d}px,${-cy*d}px)`; }); };
    window.addEventListener('mousemove',move); app.cleanup=()=>window.removeEventListener('mousemove',move);
    field.addEventListener('click',e=>{ const b=e.target.closest('.bubble'); if(b&&b.textContent.trim()) app.toast('“'+b.textContent.trim()+'” —— 来自一位中大校友'); });
    const lan=document.createElement('img'); lan.className='lantern'; lan.src=A+'zf_btn1.png'; lan.alt='送祝福'; document.body.appendChild(lan);

    let pick=-1;
    const steps=n=>`<div class="zf-steps">${['选祝福语','微信授权','生成贺卡'].map((t,i)=>`<span class="${i<=n?'on':''}"><b>${i+1}</b>${t}</span>`).join('<i></i>')}</div>`;
    const step1=()=>{ const m=app.modal(`<div class="zf-panel"><h3>为中大送祝福</h3><h6>点击祝福语送出祝福</h6>${steps(0)}
        <ul class="zf-list">${DATA.szf_preset.map((t,i)=>`<li data-i="${i}" class="${i===pick?'on':''}">${t}</li>`).join('')}</ul>
        <div class="btn-row"><button class="btn ghost" data-c="cancel">取消</button><button class="btn pri ${pick<0?'dis':''}" data-c="ok">送出祝福</button></div></div>`);
      m.querySelectorAll('.zf-list li').forEach(li=>li.onclick=()=>{ pick=+li.dataset.i; m.querySelectorAll('.zf-list li').forEach(x=>x.classList.toggle('on',x===li)); m.querySelector('[data-c=ok]').classList.remove('dis'); });
      m.querySelector('[data-c=cancel]').onclick=m.close;
      m.querySelector('[data-c=ok]').onclick=()=>{ m.close(); sessionStorage.getItem('zf_uuid')?step3():step2(); };
      return m; };
    const step2=()=>{ const m=app.modal(`<div class="zf-panel"><h3>为中大送祝福</h3><h6>微信扫描二维码获取授权</h6>${steps(1)}
        <div class="qr">${app.qr(11)}<i class="scan"></i></div><p class="qr-tip">二维码 <em>120 秒</em>内有效 · 授权仅获取微信昵称与头像</p>
        <div class="btn-row"><button class="btn ghost" data-c="cancel">取消</button><button class="btn pri" data-c="sim">（原型）模拟扫码成功</button></div></div>`);
      m.querySelector('[data-c=cancel]').onclick=m.close;
      m.querySelector('[data-c=sim]').onclick=()=>{ sessionStorage.setItem('zf_uuid','u_demo'); m.close(); step3(); };
      return m; };
    const step3=()=>{ const txt=DATA.szf_preset[Math.max(0,pick)];
      const m=app.modal(`<div><div class="zf-card"><div class="cc"><div class="av">康</div><h4>康乐园里的小林 · 2012 级校友</h4><h3>${txt}</h3>
        <div class="ft"><div class="q">${app.qr(5)}</div><p>长按 / 右击保存图片<br>分享至朋友圈，邀请更多中大人送祝福<br><span style="color:#b3a587">世纪中大 · 第 12,048 份祝福</span></p></div></div></div>
        <div class="zf-card-ops"><button class="btn pri" data-c="save">保存图片</button><button class="btn ghost" data-c="again">再送一条</button></div></div>`);
      m.querySelector('[data-c=save]').onclick=()=>app.toast('已生成 PNG（html2canvas 2x），开始下载');
      m.querySelector('[data-c=again]').onclick=()=>{ m.close(); pick=-1; step1(); };
      const s=[44,34,120,.25]; field.insertAdjacentHTML('beforeend',bub(s,txt,true));
      return m; };
    lan.onclick=step1;
    if(app.STATE==='step1'){ pick=0; step1(); } if(app.STATE==='step2'){ pick=0; step2(); } if(app.STATE==='step3'){ pick=0; step3(); }
  };

  /* ================= 捐赠 ================= */
  PAGES.jz=function(root,app){
    const f=[['世纪中大发展基金','CENTURY SYSU DEVELOPMENT FUND','自中山大学建校100周年校庆启动以来，学校正式发布校庆主题“世纪中大 山高水长”。中山大学教育发展基金会特设立“世纪中大发展基金”，旨在汇聚广大校友点滴心意，助力母校建设百年名校，同时开创一个让校友感受母校发展成果、传承中大精神的渠道，基金善款将全部用于支持学校建设发展。','世'],
      ['中大人·家基金','SYSU ALUMNI HOME FUND','校友之家是学校对外的一个窗口，是校友返校举办沙龙、讲座、聚会等各类活动的公益场所。为在校友之家里打造中大人的首善社区，特设立中山大学“中大人·家基金”，支持学校建设发展。','家']];
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}jz_b1.jpg)"></div><div class="wp fade-up"><div class="jz">
      <div class="fund-tab">${f.map((x,i)=>`<a data-i="${i}" class="${i===0?'on':''}"><i>${x[3]}</i><b>${x[0]}</b></a>`).join('')}</div>
      <div class="fund-con"></div>
      <div class="qrs"><div class="q"><img src="${A}list14_i1.jpg" alt="">基金会微信公众号</div><div class="q"><img src="${A}list14_i2.jpg" alt="">校友会微信公众号</div></div></div></div></div>`;
    const con=root.querySelector('.fund-con'), tabs=root.querySelectorAll('.fund-tab a');
    const show=i=>{ tabs.forEach((t,k)=>t.classList.toggle('on',k===i)); con.innerHTML=`<h5>一起助力母校</h5><h3>${f[i][0]}</h3><h5>${f[i][1]}</h5><p>${f[i][2]}</p><div class="ways"><span>微信扫码捐赠</span><span>银行转账</span><span>捐赠证书在线领取</span></div>`; con.classList.remove('fade-up'); void con.offsetWidth; con.classList.add('fade-up'); };
    tabs.forEach(t=>t.onclick=()=>show(+t.dataset.i)); show(0);
  };

  /* ================= 云校园 ================= */
  PAGES.yxy=function(root,app){
    const cs=[['广州校区南校园',45,40,210,150,'ba1.jpg','hall'],['广州校区北校园',82,26,170,120,'ba4.jpg','brick'],['广州校区东校园',63,18,150,96,'ba2.jpg','modern'],['深圳校区',25,22,160,110,'ba3.jpg','tower'],['珠海校区',9,50,160,104,'jz_b1.jpg','dome']];
    const bld=t=>{ const win=(x0,y0,cols,rows,w,h,gx,gy,c)=>{ let r=''; for(let j=0;j<rows;j++)for(let i=0;i<cols;i++) r+=`<rect x="${x0+i*gx}" y="${y0+j*gy}" width="${w}" height="${h}" fill="${c}"/>`; return r; };
      if(t==='hall') return `<svg viewBox="0 0 210 150"><path d="M20 62 L105 22 L190 62Z" fill="#2f6b4f"/><path d="M60 40 L105 6 L150 40Z" fill="#3c7d5c"/><rect x="28" y="62" width="154" height="84" fill="#b5533c"/><rect x="78" y="40" width="54" height="22" fill="#b5533c"/>${win(40,74,7,2,12,20,19,34,'#f3e2c3')}<rect x="92" y="108" width="26" height="38" fill="#5a2a1d"/><rect x="24" y="142" width="162" height="8" fill="#e8dcc4"/></svg>`;
      if(t==='brick') return `<svg viewBox="0 0 170 120"><path d="M8 40 L85 14 L162 40Z" fill="#c8452f"/><rect x="14" y="40" width="142" height="76" fill="#c0563d"/>${win(24,50,6,2,10,18,22,30,'#f6ead0')}<rect x="66" y="40" width="38" height="76" fill="#efe3c9"/>${win(72,48,3,4,6,10,10,17,'#c0563d')}<path d="M126 12 q14 -14 28 0 v28 h-28z" fill="#3c7d5c"/><rect x="10" y="112" width="150" height="8" fill="#e8dcc4"/></svg>`;
      if(t==='modern') return `<svg viewBox="0 0 150 96"><rect x="6" y="20" width="96" height="72" fill="#d9d4c7"/><rect x="100" y="6" width="44" height="86" fill="#c7c1b2"/>${win(14,28,6,4,9,9,14,15,'#5c7f86')}${win(108,14,2,5,12,9,16,15,'#5c7f86')}<rect x="2" y="90" width="146" height="6" fill="#ece5d4"/></svg>`;
      if(t==='tower') return `<svg viewBox="0 0 160 110"><rect x="10" y="30" width="40" height="76" fill="#efece4"/><rect x="58" y="6" width="44" height="100" fill="#f6f3ec"/><rect x="110" y="40" width="40" height="66" fill="#e3ded2"/>${win(16,38,3,6,6,6,12,11,'#6f93a0')}${win(64,14,3,8,8,7,13,11,'#6f93a0')}${win(116,48,3,5,6,6,12,11,'#6f93a0')}<rect x="4" y="104" width="152" height="6" fill="#ece5d4"/></svg>`;
      return `<svg viewBox="0 0 160 104"><path d="M50 40 a30 30 0 0 1 60 0z" fill="#3c7d5c"/><rect x="76" y="2" width="8" height="12" fill="#3c7d5c"/><rect x="20" y="40" width="120" height="60" fill="#f1ead9"/>${win(30,50,8,2,7,14,13,24,'#9a6f4f')}<rect x="70" y="72" width="20" height="28" fill="#7a3a2a"/><rect x="14" y="98" width="132" height="6" fill="#e2d6bd"/></svg>`; };
    root.innerHTML=`<div class="yxy"><div class="scene">
      <div class="cloud" style="top:18%;width:320px"></div><div class="cloud" style="top:30%;width:220px;animation-delay:-18s"></div><div class="cloud" style="top:12%;width:260px;animation-delay:-30s"></div>
      <svg class="hills" viewBox="0 0 1440 700" preserveAspectRatio="none">
        <path d="M0 260 C160 170 300 230 420 190 S700 120 860 200 1150 140 1440 210 V700 H0Z" fill="#2c5d50" opacity=".85"/>
        <path d="M0 330 C200 250 360 320 540 280 S860 230 1020 300 1300 250 1440 290 V700 H0Z" fill="#1f4b40"/>
        <path d="M0 420 C240 360 420 430 640 400 S1000 360 1180 420 1360 400 1440 410 V700 H0Z" fill="#7fa79a" opacity=".35"/>
        <path d="M0 470 C260 430 520 500 760 470 S1180 440 1440 480 V700 H0Z" fill="#163d35"/>
        <path d="M0 560 C300 520 600 600 900 560 S1300 540 1440 570 V700 H0Z" fill="#0f2f29"/>
      </svg>
      ${cs.map((c,i)=>`<div class="campus" data-i="${i}" style="left:${c[1]}%;top:${c[2]}%"><div class="bld" style="width:${c[3]}px;height:${c[4]}px">${bld(c[6])}</div><div class="flag" style="left:-44px">${c[0]}</div><div class="lb">进入 ${c[0]} 全景 ›</div></div>`).join('')}
    </div><div class="wheel-tip"><div class="m"></div>上下滚动鼠标滚轮查看更多内容</div></div>`;
    const scene=root.querySelector('.scene'); let z=1;
    const wheel=e=>{ z=Math.max(1,Math.min(1.35,z+(e.deltaY>0?.06:-.06))); scene.style.transform=`scale(${z})`; };
    root.addEventListener('wheel',wheel,{passive:true});
    const open=i=>{ const c=cs[i]; app.modal(`<div class="vr" style="background-image:url(${A}${c[5]})"><div class="spots"><i class="spot" style="left:30%;top:46%"></i><i class="spot" style="left:62%;top:38%"></i></div>
      <div class="hud"><div><b>${c[0]}</b><br>720° 全景 · 拖拽查看 / 滚轮缩放 · 点击热点进入下一场景</div><div>场景 1 / 12 ⛶</div></div></div>`); };
    root.querySelectorAll('.campus').forEach(c=>c.onclick=()=>open(+c.dataset.i));
    if(app.STATE==='vr') open(0);
  };

  /* ================= 云看展 ================= */
  PAGES.ykz=function(root,app){
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}ykz_b1.jpg)"></div><div class="wp fade-up" style="padding-top:8vh"><div class="exh">${DATA.ykz.map(x=>`<a class="${x[2]}" data-s="${x[2]}" data-n="${x[1]}">${x[2]==='building'?'<span class="badge">建设中</span>':''}<div class="ph"><img src="${A}${x[0]}" alt=""></div><div class="tt"><h4>${x[1]}</h4><div class="go">${x[2]==='building'?'博物馆展陈正在建设中':'进入线上展厅 ›'}</div></div></a>`).join('')}</div></div></div>`;
    root.querySelectorAll('.exh a').forEach(a=>a.onclick=()=>app.toast(a.dataset.s==='building'?'展陈建设中，开放后第一时间上线':'新窗口打开「'+a.dataset.n+'」线上展厅（第三方 VR 链接）'));
  };

  /* ================= 校庆标识及主题 ================= */
  PAGES.xqbs=function(root,app){
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}xqbs_b1.jpg)"></div><div class="wp fade-up" style="padding-top:6vh"><div class="dl">${DATA.xqbs.map((x,i)=>`<a data-i="${i}"><div class="ic">${x[0]}</div><div><h4>${x[1]}</h4><p>${x[2]}</p></div><span class="sz">${x[3]} ↓</span></a>`).join('')}</div></div></div>`;
    const open=i=>{ const x=DATA.xqbs[i]; const m=app.modal(`<div class="zf-panel" style="text-align:left"><h3 style="text-align:center">下载前请阅读</h3><h6 style="text-align:center">${x[1]}（${x[3]}）</h6>
      <p style="font-size:14px;line-height:1.9;color:#5a4a30">1. 校庆标识仅限用于百年校庆相关宣传与活动；<br>2. 使用时须遵守《校庆视觉形象识别系统管理指南》，不得拉伸变形、更改标准色或拆分组合；<br>3. 商业用途须向校庆办提出申请。</p>
      <label style="display:flex;gap:8px;align-items:center;font-size:14px;margin-top:16px;cursor:pointer"><input type="checkbox" id="agree"> 我已阅读并同意上述使用规范</label>
      <div class="btn-row"><button class="btn ghost" data-c="no">取消</button><button class="btn pri dis" data-c="go">开始下载</button></div></div>`);
      const cb=m.querySelector('#agree'), go=m.querySelector('[data-c=go]'); cb.onchange=()=>go.classList.toggle('dis',!cb.checked);
      m.querySelector('[data-c=no]').onclick=m.close; go.onclick=()=>{ m.close(); app.toast('开始下载：'+x[1]); }; };
    root.querySelectorAll('.dl a').forEach(a=>a.onclick=()=>open(+a.dataset.i));
    if(app.STATE==='dl') open(1);
  };

  /* ================= 文创产品 ================= */
  PAGES.wccp=function(root,app){
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}wccp_b2.jpg);animation:none"></div><div class="wp fade-up">
      <div class="wc-cats">${DATA.wccp_cats.map((c,i)=>`<a data-i="${i}" class="${i===0?'on':''}"><img src="${A}${c[0]}"><span>${c[1]}</span></a>`).join('')}</div>
      <div class="prods">${DATA.wccp.map(p=>`<div class="prod"><div class="ph"><img src="${A}${p[0]}" alt=""></div><h5>${p[1]}</h5></div>`).join('')}</div></div></div>`;
    root.querySelectorAll('.wc-cats a').forEach(a=>a.onclick=()=>{ root.querySelectorAll('.wc-cats a').forEach(x=>x.classList.toggle('on',x===a)); const g=root.querySelector('.prods'); g.classList.remove('fade-up'); void g.offsetWidth; g.classList.add('fade-up'); });
    const mp=document.createElement('a'); mp.className='mp-btn'; mp.innerHTML=`购买<br>入口<div class="pop"><div class="qr">${app.qr(21)}</div>微信扫码进入<br>中大文创小程序</div>`; document.body.appendChild(mp);
  };

  /* ================= 校友服务 ================= */
  PAGES.xyfw=function(root,app){
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}xyfw_b1.jpg)"></div><div class="wp fade-up"><div class="xyfw">
      <div><div class="panel"><h4>校友业务指引<a>详情阅读 ›</a></h4><div class="seg"><a class="on">本科生</a><a>研究生</a><a>其他</a></div>
        <div class="svc"><a>补办证书</a><a>学历证明</a><a>成绩单</a><a>校友卡</a><a>档案查询</a><a>更多 ……</a></div></div>
        <div class="panel" style="margin-top:20px"><h4>校友婚纱照指引<a>下载表格 ›</a></h4><div class="flow"><span>填表</span><i>›</i><span>发送邮箱</span><i>›</i><span>回复</span><i>›</i><span>登记表打印</span><i>›</i><span>入校递交</span></div></div></div>
      <div><div class="panel"><h4>入校预约</h4><div class="steps3"><div><b>01</b>关注中山大学官方微信公众号</div><div><b>02</b>点击“预约入校”菜单栏</div><div><b>03</b>进入“中大逸码通行”小程序预约</div></div>
        <div style="display:flex;gap:14px;margin-top:14px"><div class="steps3" style="flex:1"><div style="text-align:center"><div class="qr" style="width:96px;height:96px;padding:4px">${app.qr(31)}</div>无校友卡入校申请</div><div style="text-align:center"><div class="qr" style="width:96px;height:96px;padding:4px">${app.qr(41)}</div>校友卡申请</div></div></div></div>
        <div class="panel" style="margin-top:20px"><h4>校友活动预告</h4><ul class="act">${DATA.xyfw_act.map(a=>`<li><a>${a[0]}<span>${a[1]}</span></a></li>`).join('')}</ul></div></div></div></div></div>`;
    root.querySelectorAll('.seg a').forEach(a=>a.onclick=()=>root.querySelectorAll('.seg a').forEach(x=>x.classList.toggle('on',x===a)));
    root.querySelectorAll('.svc a,.act a,.panel h4 a').forEach(a=>a.onclick=()=>app.toast('跳转校友总会对应办事指南页'));
  };

  /* ================= 联系我们 ================= */
  PAGES.lxwm=function(root,app){
    const so=[['微','微信公众号'],['博','微博'],['视','视频号'],['抖','抖音']];
    root.innerHTML=`<div class="inner-page" style="background:none"><div class="page-bg" style="background-image:url(${A}contact_b1.jpg)"></div><div class="wp fade-up"><div class="contact">
      <div class="sec-title" style="margin-bottom:26px"><h2 style="color:var(--red)">联系我们</h2><p style="color:#a99a7a">Contact Us</p></div>
      <div class="rowc"><div><label>办公地址</label><div class="v">广东省广州市海珠区新港西路135号中山大学怀士堂三楼</div></div>
        <div><label>电子邮箱</label><div class="v">sysu100@mail.sysu.edu.cn<span class="copy" data-v="sysu100@mail.sysu.edu.cn">复制</span></div></div>
        <div><label>联系电话</label><div class="v">0086-20-84111924</div></div><div><label>邮政编码</label><div class="v">510275</div></div></div>
      <div class="social">${so.map((s,i)=>`<a><i>${s[0]}</i>${s[1]}<div class="pop"><div class="qr">${app.qr(50+i)}</div></div></a>`).join('')}<a class="hall">校友服务大厅 ›</a></div></div></div></div>`;
    root.querySelector('.copy').onclick=e=>{ navigator.clipboard&&navigator.clipboard.writeText(e.target.dataset.v).catch(()=>{}); app.toast('邮箱已复制'); };
    root.querySelector('.hall').onclick=()=>app.go('xyfw');
  };
})();
