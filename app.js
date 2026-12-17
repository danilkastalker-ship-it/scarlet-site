(()=>{
let C=window.SCARLET;
const isView=/view\.html$/.test(location.pathname);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const img=s=>/^data:image\/(png|jpeg|webp);base64,[\w+/=]+$/.test(s)?s:'';
const list=a=>(a||[]).filter(x=>String(x).trim());
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const STATES={soon:['Скоро открытие','скоро пробудится'],open:['Заявки открыты','ждёт жителей'],run:['История идёт','живёт прямо сейчас'],dead:['Мир погиб','остался в летописи']};
const NAV=[['story','История'],['guilds','Гильдии и земли'],['join','Как попасть'],['rules','Правила'],['faq','Вопросы'],['news','Новости'],['chronicle','Летопись']];
const share='<button class="share">Скопировать ссылку на раздел</button>';
const discord=(t,id='')=>`<a class="btn main" ${id} href="${/^https:\/\//.test(C.discord)?esc(C.discord):'#join'}" target="_blank" rel="noopener">${t}</a>`;

document.body.innerHTML=`<canvas id="stars" aria-hidden="true"></canvas>
<nav><div class="wrap"><a class="brand" href="#home"></a>
<div id="audio"><button id="snd" aria-pressed="false">♪ выкл</button><input id="vol" type="range" min="0" max="100" value="60" aria-label="Громкость"><select id="mel" aria-label="Мелодия"><option value="0">Сумерки</option><option value="1">Костёр</option><option value="2">Алтарь</option></select></div>
<button id="burger" aria-expanded="false" aria-label="Меню">☰</button>
<div id="menu">${NAV.map(([h,t])=>`<a class="l" href="#${h}">${t}</a>`).join('')}</div></div></nav>
<main class="wrap" id="main"></main>
<footer class="wrap">Scarlet — ролевой сервер Minecraft. Не является официальным продуктом Minecraft и не связан с Mojang или Microsoft.</footer>`;

const GL={S:'01111 10000 10000 01110 00001 00001 11110',C:'01111 10000 10000 10000 10000 10000 01111',A:'01110 10001 10001 11111 10001 10001 10001',R:'11110 10001 10001 11110 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',E:'11111 10000 10000 11110 10000 10000 11111',T:'11111 00100 00100 00100 00100 00100 00100'};
const word=cls=>{let d='';[...'SCARLET'].forEach((ch,i)=>GL[ch].split(' ').forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')d+=`M${i*7+x} ${y}h1v1h-1z`})));
 return `<svg class="${cls}" viewBox="0 0 47 7" shape-rendering="crispEdges" role="img" aria-label="Scarlet"><defs><linearGradient id="g${cls}" x1="0" y1="0" x2="0" y2="7" gradientUnits="userSpaceOnUse"><stop stop-color="#fff1c6"/><stop offset=".5" stop-color="#e8c374"/><stop offset="1" stop-color="#a9702f"/></linearGradient></defs><path fill="url(#g${cls})" d="${d}"/></svg>`};
function build(){
 const st=STATES[C.state]||STATES.soon,logo=img(C.logo);
 $('.brand').innerHTML=logo?`<img src="${logo}" alt="">${word('wm-s')}`:word('wm-s');
 let ic=$('link[rel=icon]');if(!ic){ic=document.createElement('link');ic.rel='icon';document.head.append(ic)}
 ic.href=logo||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#c02c45" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z"/><path fill="#e8c374" d="M3 2h3v1H3v1h3v2H2V5h3V4.9H2V3h1z"/></svg>');
 const boxes=(a,empty,h)=>a.length?a.map(x=>`<div class="box"><p>${esc(x)}</p></div>`).join(''):`<div class="box"><h3>${h}</h3><p>${empty}</p></div>`;
 const gal=(C.gallery||[]).filter(g=>img(g.src));
 const page=(id,html)=>`<div class="page" data-page="${id}" hidden>${html}</div>`;
 $('#main').innerHTML=page('home',`
<div class="hero"><span class="status">${st[0]}</span>
<h1>${logo?`<img src="${logo}" alt="Scarlet">`:word('wm-b')}</h1><div id="count" hidden></div><p>${esc(C.intro)}</p>
<div class="worlds">${[['past','Прошлый мир','разрушен'],['now','Первый мир',st[1]],['next','Будущий мир','закрыт']].map(([k,n,s])=>`<div class="world ${k}" data-w="${k}"><canvas width="${k==='now'?144:92}" height="${k==='now'?144:92}" aria-label="${n}: крути мышью или пальцем"></canvas><span class="tip" hidden></span><button>${n}</button><small>${s}</small></div>`).join('')}</div>
<p>Крути миры, чтобы рассмотреть. Нажми, чтобы подлететь ближе.</p>${discord('Подать заявку в Discord')}</div>
<section><h2>Ради чего сюда приходят</h2><div class="grid">
<div class="box"><h3>Живые истории</h3><p>Сюжет складывается из того, что делают сами игроки.</p></div>
<div class="box"><h3>Уютная компания</h3><p>Вход по заявке и разговору. Мы знакомимся с каждым.</p></div>
<div class="box"><h3>Спокойная жизнь</h3><p>Строй дом, выживай, торгуй, сиди у костра с соседями.</p></div>
<div class="box"><h3>Тайны и события</h3><p>Мир хранит то, о чём не расскажет заранее.</p></div></div></section>
<section class="center"><h2>Путь новичка</h2><ol class="path"><li><h3>Заявка</h3><p>Открой тикет в нашем Discord.</p></li><li><h3>Обзвон</h3><p>Короткий разговор голосом.</p></li><li><h3>Взнос</h3><p>150 ₽ один раз, через Discord.</p></li><li><h3>Вход</h3><p>Заходи в Minecraft 26.3.</p></li></ol><a class="btn" href="#join">Проверить, готов ли ты</a></section>
<section><h2>Галерея</h2><div class="grid">${gal.length?gal.map(g=>`<figure><img src="${img(g.src)}" alt="${esc(g.caption)}"><figcaption>${esc(g.caption)}</figcaption></figure>`).join(''):['Этот кадр ещё не снят','Летописец ждёт первых рассветов','Здесь будет твой дом'].map(t=>`<div class="frame">${t}</div>`).join('')}</div></section>`)
+page('story',`<section><h1 class="center">История первого мира</h1><div class="book" aria-live="polite"></div><div class="turn"><button id="prev" aria-label="Назад">←</button><span id="num"></span><button id="next" aria-label="Дальше">→</button></div></section>
<section class="center"><h2>Семь алтарей</h2><div class="altars"></div><p id="altarText" style="margin-top:18px" aria-live="polite">Коснись знака.</p></section>${share}`)
+page('guilds',`<section><h1>Гильдии и земли</h1><p>Пустую карту заполняют люди. Названия, границы и союзы в ней появятся только те, что придумают игроки.</p><div class="grid"><div class="box"><h3>Гильдии</h3><p>Собери своих, дай объединению имя и дело.</p></div><div class="box"><h3>Земли</h3><p>Поселение, хутор или город растут там, где вы решили остаться.</p></div><div class="box"><h3>Значимые места</h3><p>То, что стоит увидеть, отмечено в мире. Остальное отметите вы.</p></div></div></section>${share}`)
+page('join',`<section><h1>Как попасть</h1><ol class="path"><li><h3>Discord</h3><p>Зайди на сервер и открой тикет с заявкой.</p></li><li><h3>Обзвон</h3><p>Тебя пригласят на разговор голосом.</p></li><li><h3>Взнос</h3><p>После разговора: 150 ₽ разово, через Discord.</p></li><li><h3>Вход</h3><p>Запусти Minecraft 26.3 и заходи.</p></li></ol>
<div class="box"><h3>Готов ли ты?</h3>${['Мне уже есть 16 лет','У меня есть микрофон','Я могу зайти в Minecraft 26.3','Я согласен на взнос 150 ₽'].map(t=>`<label class="chk"><input type="checkbox">${t}</label>`).join('')}<p>Опыт ролевой игры не нужен.</p><p id="ready" aria-live="polite">Отметь всё, что верно.</p>${discord('Открыть Discord','id="go"')}</div></section>${share}`)
+page('rules',`<section><h1 class="center">Правила</h1>${list(C.rules).length?`<input type="search" placeholder="Найти в правилах" aria-label="Найти в правилах"><div class="grid" style="grid-template-columns:1fr">${list(C.rules).map((r,i)=>`<div class="box find"><p><b class="tag">${i+1}.</b> ${esc(r)}</p></div>`).join('')}</div>`:'<div class="box"><p>Свиток с правилами переписывается начисто. Он появится здесь до открытия.</p></div>'}<p class="none center" hidden>Ничего не нашлось.</p></section>${share}`)
+page('faq',`<section><h1 class="center">Вопросы</h1><input type="search" placeholder="Найти вопрос" aria-label="Найти вопрос">${(C.faq||[]).filter(f=>f.q).map(f=>`<details class="find"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}<p class="none center" hidden>Ничего не нашлось.</p></section>${share}`)
+page('news',`<section><h1>Новости</h1><div class="grid" style="grid-template-columns:1fr">${(C.news||[]).map(n=>`<div class="box"><span class="tag">${esc(n.date)}</span><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>`).join('')}</div></section><section><h2>Дорожная карта</h2><div class="grid">${[['Готово',C.done],['Делается',C.doing],['Позже',C.later]].map(([t,a])=>`<div class="box"><h3>${t}</h3><p>${list(a).map(esc).join('<br>')}</p></div>`).join('')}</div></section>${share}`)
+page('chronicle',`<section><h1>Летопись миров</h1><p>Когда мир гибнет, здесь остаётся запись о нём.</p></section><section><h2>Миры</h2><div class="grid">${boxes(list(C.worlds),'Первая страница пуста. История ещё не прожита.','Пока пусто')}</div></section><section><h2>Зал памяти</h2><div class="grid">${boxes(list(C.memory),'Имена тех, кто оставил след, будут вписаны сюда.','Ждёт имён')}</div></section>${share}`);
 book();altars();makePlanets();countdown();route(false);
}
/* pages */
function route(up=true){let h=location.hash.slice(1);if(!$(`[data-page="${h}"]`))h='home';
 $$('[data-page]').forEach(p=>p.hidden=p.dataset.page!==h);
 $$('nav a.l').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('#menu').classList.remove('open');closeFly();if(up)scrollTo(0,0)}
addEventListener('hashchange',()=>route());
/* book */
let leaf=0;
function book(){const t=list(C.story);if(!t.length)t.push('Страницы пока пусты.');
 const draw=()=>{leaf=Math.max(0,Math.min(leaf,t.length-1));$('.book').innerHTML=`<div class="leaf">${esc(t[leaf])}</div>`;$('#num').textContent=`${leaf+1} из ${t.length}`;$('#prev').disabled=!leaf;$('#next').disabled=leaf===t.length-1};
 $('#prev').onclick=()=>{leaf--;draw()};$('#next').onclick=()=>{leaf++;draw()};draw()}
/* altars */
const hash=(x,y,z)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1274126177);n=Math.imul(n^n>>>13,1103515245);return((n^n>>>16)>>>0)/4294967296};
function altars(){const names=['Первый','Второй','Третий','Четвёртый','Пятый','Шестой','Седьмой'],seen=new Set(store.get('scarlet-altars')||[]);
 names.forEach((n,i)=>{let r='';for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(hash(x,y,i+11)>.48){r+=`<rect x="${x+1}" y="${y+1}" width="1" height="1"/>`;if(x<2)r+=`<rect x="${5-x}" y="${y+1}" width="1" height="1"/>`}
  const b=document.createElement('button');b.className='altar';b.setAttribute('aria-label',n+' алтарь');b.setAttribute('aria-pressed',seen.has(i));b.innerHTML=`<svg viewBox="0 0 7 7" fill="#e8c374">${r}</svg>`;
  b.onclick=()=>{seen.add(i);store.set('scarlet-altars',[...seen]);b.setAttribute('aria-pressed','true');$('#altarText').textContent=seen.size===7?'Семь знаков отозвались. Остальное расскажет сам мир.':n+' алтарь молчит. Его слова услышит тот, кто найдёт его в мире.'};$('.altars').append(b)});
 if(seen.size===7)$('#altarText').textContent='Семь знаков отозвались. Остальное расскажет сам мир.'}
/* planets */
const L=(a,b,t)=>a+(b-a)*t;
function noise(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),h=(a,b,c)=>hash(i+a,j+b,k+c);
 return L(L(L(h(0,0,0),h(1,0,0),u),L(h(0,1,0),h(1,1,0),u),v),L(L(h(0,0,1),h(1,0,1),u),L(h(0,1,1),h(1,1,1),u),v),w)}
const W=256,H=128,cache={};
function texture(kind){if(cache[kind])return cache[kind];const t=new Uint8ClampedArray(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=x/W*Math.PI*2,b=(y/H-.5)*Math.PI,X=Math.cos(b)*Math.cos(a),Y=Math.sin(b),Z=Math.cos(b)*Math.sin(a);
  const n=noise(X*2.6+9,Y*2.6+9,Z*2.6+9)*.7+noise(X*7,Y*7,Z*7)*.3,g=(hash(x,y,3)-.5)*16;let c;
  if(kind==='now'){c=n<.4?[30,62,118]:n<.46?[38,84,146]:n<.5?[62,132,178]:n<.53?[214,192,128]:n<.64?[92,156,74]:n<.73?[56,116,62]:n<.8?[126,118,112]:[236,238,240];
   if(Math.abs(Y)>.86+n*.06)c=[232,238,246];if(noise(X*4+30,Y*9,Z*4)>.72)c=c.map(v=>v*.35+165)}
  else if(kind==='past'){c=n<.45?[58,36,44]:n<.6?[106,80,74]:n<.72?[134,110,98]:[78,64,68];if(Math.abs(noise(X*5,Y*5,Z*5)-.5)<.025)c=[232,78,46]}
  else c=n<.5?[34,26,56]:n<.62?[54,42,86]:[84,66,124];
  const i=(y*W+x)*4;t[i]=c[0]+g;t[i+1]=c[1]+g;t[i+2]=c[2]+g}
 return cache[kind]=t}
let planets=[];
function makePlanets(){planets=$$('.world').map(el=>{const c=el.querySelector('canvas'),k=el.dataset.w,s=c.width,ctx=c.getContext('2d'),data=ctx.createImageData(s,s),map=[];
 const kind=k==='now'&&C.state==='dead'?'past':k,R=s*(k==='now'?.37:.4),mid=(s-1)/2;
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){const dx=(x-mid)/R,dy=(y-mid)/R,d=dx*dx+dy*dy,i=(y*s+x)*4;
  if(d<=1){const dz=Math.sqrt(1-d),ty=Math.min(H-1,((Math.asin(dy)/Math.PI+.5)*H)|0);let light=Math.max(.14,-dx*.5-dy*.45+dz*.75);light=Math.round(light*9)/9+.1;map.push([i,ty,Math.atan2(dx,dz)/(Math.PI*2)*W,light,x,y,d])}
  else if(d<1.25&&kind!=='past'){const g=kind==='now'?[120,180,255]:[160,120,220];data.data.set([...g,(1.25-d)*380],i)}}
 const p={el,c,ctx,data,map,kind,k,s,R,mid,tex:texture(kind),rot:k==='now'?40:k==='past'?120:0,drag:null,moved:0,pins:[]};
 const tip=el.querySelector('.tip');
 c.onpointerdown=e=>{p.drag=e.clientX;p.moved=0;c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(p.drag!==null){const d=e.clientX-p.drag;p.moved+=Math.abs(d);p.rot-=d*.6;p.drag=e.clientX;if(still)draw(p,0)}
  const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*s,y=(e.clientY-b.top)/b.height*s,h=p.pins.find(q=>Math.hypot(q.x-x,q.y-y)<8);tip.hidden=!h;if(h)tip.textContent=h.name};
 c.onpointerup=()=>{const hit=!tip.hidden;p.drag=null;if(p.moved<5&&!hit)fly(k)};
 c.onpointercancel=()=>p.drag=null;c.onpointerleave=()=>tip.hidden=true;
 el.querySelector('button').onclick=()=>fly(k);draw(p,0);return p})}
function moon(c,s,t,front){const a=t/2600,z=Math.sin(a);if((z>0)!==front)return;const x=s/2+Math.cos(a)*s*.46,y=s/2+Math.sin(a)*s*.13-s*.04,r=s*.045+z;
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r){c.fillStyle=i+j>r*.4?'#77708a':hash(i|0,j|0,5)>.75?'#a49db4':'#d8d2e2';c.fillRect(x+i|0,y+j|0,1,1)}}
function draw(p,t){const d=p.data.data,s=p.s,c=p.ctx;
 for(const[i,ty,lon,light,x,y]of p.map){
  if(p.kind==='past'){const cut=x-s*.62+(hash(x>>2,y>>2,7)-.5)*s*.18-(y-s/2)*.35;if(cut>0){d[i+3]=cut<4&&hash(x,y,1)>.4?255:0;d[i]=240;d[i+1]=104;d[i+2]=48;continue}}
  const j=(ty*W+(((lon+p.rot)%W+W)%W|0))*4,f=p.k==='next'?light*.78:light;
  d[i]=p.tex[j]*f;d[i+1]=p.tex[j+1]*f;d[i+2]=p.tex[j+2]*f;d[i+3]=255}
 c.putImageData(p.data,0,0);p.pins=[];
 if(p.kind==='past')for(let k=0;k<18;k++){c.fillStyle=k%3?'#86705f':'#e05a34';const b=Math.sin(t/900+k)*2,z=1+k%3;c.fillRect(s*.7+hash(k,1,1)*s*.26|0,(s*.14+hash(k,2,2)*s*.7+b)|0,z,z)}
 if(p.k==='now'){list(C.places).slice(0,6).forEach((name,k)=>{const lon=((k*97+20-p.rot)%W+W)%W,a=lon/W*Math.PI*2,la=(hash(k,8,8)-.5)*1.4;if(Math.cos(a)<.25)return;
   const x=p.mid+Math.sin(a)*Math.cos(la)*p.R|0,y=p.mid+Math.sin(la)*p.R|0;p.pins.push({x,y,name});c.fillStyle='#2a0d14';c.fillRect(x-2,y-2,5,5);c.fillStyle=Math.sin(t/300+k)>0?'#fff1c6':'#e8c374';c.fillRect(x-1,y-1,3,3)});
  moon(c,s,t,false);
  if(Math.sin(t/2600)<=0){/* moon behind: keep planet on top */const tmp=c.getImageData(0,0,s,s);for(const m of p.map){const i=m[0];tmp.data.set(d.subarray(i,i+4),i)}c.putImageData(tmp,0,0);for(const q of p.pins){c.fillStyle='#e8c374';c.fillRect(q.x-1,q.y-1,3,3)}}
  moon(c,s,t,true)}
 if(p.k==='next'){c.fillStyle='#e8c374';const m=s/2|0;c.fillRect(m-7,m-2,15,12);c.fillRect(m-5,m-10,3,8);c.fillRect(m+3,m-10,3,8);c.fillRect(m-3,m-12,7,3);c.fillStyle='#1c1429';c.fillRect(m-1,m+1,3,5)}}
/* fly to a world */
const TALES={now:['Первый мир','Обычная земля: лес, камень, вода. Здесь строят дома и встречают соседей. Где-то ждут семь алтарей.','<a class="btn" href="#story">Читать летопись</a>'],
past:['Прошлый мир','<i>«Уцелели обломки и несколько строк. Имя мира стёрто».</i><br><i>«Они тоже думали, что времени много».</i>',''],
next:['Эта страница запечатана','Будущий мир нельзя увидеть, пока не дожил свой век нынешний.','']};
let flying=null;
function closeFly(){$('#fly')?.remove();if(flying){flying.back?.focus({preventScroll:true});flying=null}}
function fly(k){closeFly();const src=planets.find(p=>p.k===k),[h,t,a]=TALES[k],o=document.createElement('div');o.id='fly';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML=`<div class="in"><canvas width="${src.s}" height="${src.s}"></canvas><h2>${h}</h2><p>${t}</p><p>${a} <button id="close">Вернуться к мирам</button></p></div>`;document.body.append(o);
 flying={src,ctx:o.querySelector('canvas').getContext('2d'),back:src.el.querySelector('button')};flying.ctx.drawImage(src.c,0,0);
 o.onclick=e=>{if(e.target===o||e.target.id==='close')closeFly()};$('#close').focus()}
addEventListener('keydown',e=>{if(e.key==='Escape')closeFly()});
/* countdown */
function countdown(){const el=$('#count');if(!el)return;const left=new Date(C.openDate)-Date.now();el.hidden=!(C.state==='soon'&&left>0);if(el.hidden)return;
 const v=[left/864e5,left/36e5%24,left/6e4%60,left/1e3%60];el.innerHTML=['дней','часов','минут','секунд'].map((n,i)=>`<div><b>${v[i]|0}</b>${n}</div>`).join('')}
setInterval(countdown,1000);
/* sky by the visitor's clock */
const hr=new Date().getHours(),sky2=hr>=5&&hr<11?['#2b2350','#5a2a3c']:hr>=11&&hr<17?['#18305a','#2c2150']:hr>=17&&hr<22?['#3a1848','#5c1c30']:['#1b1138','#2a1238'];
document.documentElement.style.setProperty('--sky1',sky2[0]);document.documentElement.style.setProperty('--sky2',sky2[1]);
/* stars */
const sc=$('#stars'),sx=sc.getContext('2d');let stars=[],mx=0,my=0;
function size(){sc.width=innerWidth;sc.height=innerHeight;stars=Array.from({length:Math.min(260,innerWidth*innerHeight/4600|0)},(_,i)=>({x:hash(i,0,1)*sc.width,y:hash(i,1,0)*sc.height,z:1+(hash(i,3,3)>.7)+(hash(i,4,4)>.93)}))}
function sky(t){sx.clearRect(0,0,sc.width,sc.height);for(const s of stars){const x=((s.x+t*.002*s.z-mx*14*s.z)%sc.width+sc.width)%sc.width,y=((s.y-scrollY*.06*s.z-my*14*s.z)%sc.height+sc.height)%sc.height;
 sx.fillStyle=`rgba(${s.z===3?'232,195,116':'210,205,240'},${.25+.45*Math.abs(Math.sin(t/1400+s.x))})`;sx.fillRect(x|0,y|0,s.z,s.z);if(s.z===3){sx.fillRect((x|0)-2,(y|0)+1,7,1);sx.fillRect((x|0)+1,(y|0)-2,1,7)}}}
addEventListener('resize',()=>{size();if(still)sky(0)});size();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;const w=$('.worlds');if(!still&&w&&!planets.some(p=>p.drag!==null))w.style.transform=`rotateY(${mx*6}deg) rotateX(${-my*5}deg)`});
let last=0;function loop(t){if(t-last>50){last=t;sky(t);for(const p of planets){if(p.drag===null)p.rot+=p.k==='now'?.6:p.k==='past'?.25:.4;draw(p,t)}
 if(flying){draw(flying.src,t);flying.ctx.clearRect(0,0,flying.src.s,flying.src.s);flying.ctx.drawImage(flying.src.c,0,0)}}requestAnimationFrame(loop)}
/* sound */
let ac,master,timer,on=false,step=0;
const MEL=[{ch:[[110,164.8,261.6],[87.3,130.8,220],[130.8,196,329.6],[98,146.8,246.9]],b:[440,523.3,587.3,659.3,784],every:6000},
{ch:[[130.8,196,261.6],[174.6,220,261.6],[146.8,220,293.7],[196,246.9,293.7]],b:[523.3,587.3,659.3,784,880],every:4500},
{ch:[[73.4,110,174.6],[77.8,116.5,185],[65.4,98,155.6]],b:[293.7,349.2,415.3,466.2],every:8000}];
function tone(f,dur,vol,type){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(dur/3,1.5));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur)}
function play(){const m=MEL[$('#mel').value];m.ch[step%m.ch.length].forEach(f=>tone(f,m.every/1000+1,.08,'triangle'));setTimeout(()=>on&&tone(m.b[Math.random()*m.b.length|0],3,.06,'sine'),1800);step++}
const vol=()=>master&&(master.gain.value=$('#vol').value/60);
function start(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();master=ac.createGain();master.connect(ac.destination);vol();play();timer=setInterval(play,MEL[$('#mel').value].every)}
function stop(){clearInterval(timer);master?.disconnect()}
const prefs=store.get('scarlet-audio')||{};if(prefs.v!=null)$('#vol').value=prefs.v;if(prefs.m!=null)$('#mel').value=prefs.m;
const save=()=>store.set('scarlet-audio',{v:$('#vol').value,m:$('#mel').value});
$('#snd').onclick=e=>{on=!on;$('#audio').classList.toggle('on',on);e.target.textContent='♪ '+(on?'вкл':'выкл');e.target.setAttribute('aria-pressed',on);on?start():stop()};
$('#vol').oninput=()=>{vol();save()};$('#mel').onchange=()=>{save();if(on){stop();start()}};
/* menu, search, checklist, share */
$('#burger').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
document.addEventListener('input',e=>{if(e.target.type!=='search')return;const q=e.target.value.toLowerCase(),p=e.target.closest('.page');let n=0;p.querySelectorAll('.find').forEach(f=>{f.hidden=!f.textContent.toLowerCase().includes(q);if(!f.hidden)n++});p.querySelector('.none').hidden=n>0});
document.addEventListener('change',e=>{if(!e.target.closest('.chk'))return;const all=$$('.chk input'),ok=all.every(c=>c.checked);$('#go').classList.toggle('glow',ok);$('#ready').textContent=ok?'Ты готов. Открывай тикет в Discord.':`Отмечено ${all.filter(c=>c.checked).length} из ${all.length}.`});
document.addEventListener('click',e=>{const b=e.target.closest('.share');if(b){const url=location.href;const fail=()=>{b.textContent=url;getSelection().selectAllChildren(b)};
  navigator.clipboard?navigator.clipboard.writeText(url).then(()=>b.textContent='Ссылка скопирована',fail):fail()}
 if(on&&e.target.closest('a,button,summary'))tone(880,.12,.06,'square')});

build();if(!still)requestAnimationFrame(loop);sky(0);
if(isView){addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||!e.data?.scarlet)return;const y=scrollY;closeFly();C=e.data.scarlet;build();scrollTo(0,y)});parent.postMessage('scarlet-ready','*')}
})();
