(()=>{
const KEY='scarlet-draft',$=s=>document.querySelector(s),base=JSON.stringify(window.SCARLET);
let D=JSON.parse(base);
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.base===base)D=d.data}catch{}
const view=$('#view');
const send=()=>view.contentWindow.postMessage({scarlet:D},location.origin==='null'?'*':location.origin);
let t;function changed(){clearTimeout(t);t=setTimeout(()=>{send();try{localStorage.setItem(KEY,JSON.stringify({base,data:D}));say('Черновик сохранён в этом браузере.')}catch{say('Черновик не помещается в браузер. Скачай файл, чтобы не потерять.')}},350)}
addEventListener('message',e=>{if(e.source===view.contentWindow&&e.data==='scarlet-ready')send()});
view.onload=send;
function say(m){$('#say').textContent=m}
function el(tag,attrs={},...kids){const n=Object.assign(document.createElement(tag),attrs);n.append(...kids);return n}
function field(label,node,hint){return el('label',{className:'f'},el('b',{textContent:label}),...(hint?[el('small',{textContent:hint})]:[]),node)}
function input(key,type='text'){const n=el('input',{type,value:D[key]||''});n.oninput=()=>{D[key]=n.value;changed()};return n}
function lines(key,sep='\n'){const n=el('textarea',{rows:sep==='\n'?5:9,value:(D[key]||[]).join(sep)});n.oninput=()=>{D[key]=n.value.split(sep==='\n'?'\n':/\n\s*\n/).map(s=>s.trim()).filter(Boolean);changed()};return n}
function shrink(file,max,type,done){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=el('canvas',{width:i.width*k,height:i.height*k});c.getContext('2d').drawImage(i,0,0,c.width,c.height);done(c.toDataURL(type,.8))};i.onerror=()=>say('Это не картинка. Выбери PNG или JPG.');i.src=r.result};r.readAsDataURL(file)}
function rows(box,key,fields,add){box.textContent='';(D[key]||[]).forEach((item,i)=>{const card=el('div',{className:'card'});
  if(item.src)card.append(el('img',{src:item.src,alt:''}));
  for(const[f,name,big]of fields){const n=el(big?'textarea':'input',{value:item[f]||'',placeholder:name,ariaLabel:name});n.oninput=()=>{item[f]=n.value;changed()};card.append(n)}
  card.append(el('button',{textContent:'Убрать',onclick:()=>{D[key].splice(i,1);changed();rows(box,key,fields,add)}}));box.append(card)});
 if(add)box.append(el('button',{textContent:add,onclick:()=>{D[key].unshift(key==='news'?{date:new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}).replace(' г.',''),title:'',text:''}:{q:'',a:''});rows(box,key,fields,add);changed()}}))}
function form(){const f=$('#form');f.textContent='';
 const state=el('select');for(const[v,n]of[['soon','Скоро открытие'],['open','Заявки открыты'],['run','История идёт'],['dead','Мир погиб']])state.append(new Option(n,v));state.value=D.state;state.onchange=()=>{D.state=state.value;changed()};
 const logo=el('input',{type:'file',accept:'image/*'});logo.onchange=()=>logo.files[0]&&shrink(logo.files[0],320,'image/png',u=>{D.logo=u;changed()});
 const pics=el('input',{type:'file',accept:'image/*',multiple:true}),g=el('div');
 pics.onchange=()=>{[...pics.files].forEach(x=>shrink(x,1280,'image/jpeg',u=>{D.gallery.push({src:u,caption:''});rows(g,'gallery',[['caption','Подпись']]);changed()}));pics.value=''};
 const sec=(title,...kids)=>{const d=el('details',{},el('summary',{textContent:title}),...kids);f.append(d);return d};
 const news=el('div'),faq=el('div');
 sec('Состояние и главный экран',field('Состояние мира',state),field('Дата открытия',input('openDate','datetime-local'),'Пусто — отсчёта нет. Время считается по часам гостя.'),field('Фраза под названием',input('intro')),field('Ссылка на Discord',input('discord','url')),field('Логотип',logo),el('button',{textContent:'Убрать логотип',onclick:()=>{D.logo='';changed()}})).open=true;
 sec('Книга летописца',field('Страницы',lines('story','\n\n'),'Пустая строка начинает новую страницу.'),field('Места на планете',lines('places'),'По одному в строке, не больше шести.'));
 sec('Правила',field('Правила',lines('rules'),'Одно правило в строке.'));
 sec('Вопросы',faq);sec('Новости',news);
 sec('Дорожная карта',field('Готово',lines('done')),field('Делается',lines('doing')),field('Позже',lines('later')));
 sec('Летопись',field('Прошедшие миры',lines('worlds'),'Один мир в строке.'),field('Зал памяти',lines('memory'),'Одно имя или запись в строке.'));
 sec('Галерея',field('Добавить картинки',pics,'Сжимаются автоматически.'),g);
 rows(faq,'faq',[['q','Вопрос'],['a','Ответ',1]],'Добавить вопрос');rows(news,'news',[['date','Дата'],['title','Заголовок'],['text','Текст',1]],'Добавить новость');rows(g,'gallery',[['caption','Подпись']])}
const file=()=>'window.SCARLET = '+JSON.stringify(D,null,1)+';\n';
$('#dl').onclick=()=>{const a=el('a',{href:URL.createObjectURL(new Blob([file()],{type:'text/javascript'})),download:'content.js'});document.body.append(a);a.click();a.remove();say('Замени content.js на GitHub этим файлом. Если скачивание не началось, нажми «Скопировать».')};
$('#cp').onclick=()=>{const fail=()=>{const n=$('#raw');n.hidden=false;n.value=file();n.select();say('Выделенный текст скопируй вручную.')};navigator.clipboard?navigator.clipboard.writeText(file()).then(()=>say('Скопировано. Вставь вместо всего в content.js.'),fail):fail()};
let armed=0;$('#rs').onclick=()=>{if(Date.now()-armed>4000){armed=Date.now();say('Нажми «Сбросить» ещё раз, чтобы стереть черновик.');return}try{localStorage.removeItem(KEY)}catch{}D=JSON.parse(base);form();send();say('Черновик сброшен.')};
$('#mob').onclick=e=>{const m=view.classList.toggle('mobile');e.target.textContent=m?'Вид: телефон':'Вид: компьютер'};
form();
})();
