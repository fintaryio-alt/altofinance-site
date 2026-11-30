// ALTO — движок диагностики (шаблон). Скопирован из BAYRIM (v8, 23.11.2026), имя клиента/ключ/форма вынесены в CFG.
// CFG задаётся в data.js, который собирает build.js. Живой опросник BAYRIM этим файлом не затрагивается.
const U={
 ttl:o('Диагностика <span>'+CFG.title+'</span>','<span>'+CFG.title+'</span> диагностикасы'),
 demo:o('Ответы сохраняются автоматически после каждого нажатия. Можно закрыть страницу и продолжить позже с этого же телефона.','Жауаптарыңыз әр басқан сайын өзі сақталады. Бетті жауып, кейін осы телефоннан жалғастыра аласыз.'),
 h:o('Зарабатывает ли ваша клиника?','Клиникаңыз пайда әкеле ме?'),
 lead:o('18 простых вопросов, около 10 минут. По ответам мы покажем, сколько на самом деле зарабатывает клиника и аптека, куда уходят деньги и что с этим делать. Нам важно, как всё устроено на самом деле. Точные цифры не нужны: можно примерно.','18 қарапайым сұрақ, шамамен 10 минут. Жауаптарыңыз бойынша клиника мен дәріхана шын мәнінде қанша пайда әкелетінін, ақша қайда кетіп жатқанын және не істеу керек екенін көрсетеміз. Бізге бәрінің шын мәнінде қалай екені маңызды. Нақты сан міндетті емес — шамамен жазсаңыз жетеді.'),
 r:[o('Нажмите на раздел ниже','Төмендегі бөлімді ашыңыз'),o('Отвечайте кнопками, где можно','Мүмкін жерде батырмамен жауап беріңіз'),o('Не знаете — «Не знаю»','Білмесеңіз — «Білмеймін» батырмасын басыңыз'),o('Прикладывайте файлы, где просят','Сұралған жерде файл тіркеңіз')],
 pick:o('Разделы','Бөлімдер'),
 qs:o('вопросов','сұрақ'),
 none:o('Не начато','Әлі басталмады'),
 sent:o('✓ Отправлено','✓ Жіберілді'),
 cred:o(CFG.partnerRole||'',CFG.partnerRoleKz||CFG.partnerRole||''),
 priv:o('Информация конфиденциальна','Ақпарат құпия сақталады'),
 back:o('← Все разделы','← Барлық бөлімдер'),
 step:o('Шаг {a} из {b}','Қадам: {a} / {b}'),
 who:o('Кто заполняет: имя и должность','Кім толтырып отыр: аты-жөні және лауазымы'),
 whoPh:o('Например: Алмас, собственник','Мысалы: Алмас, клиника иесі'),
 idk:o('Не знаю','Білмеймін'),
 nofile:o('Файла нет','Файл жоқ'),
 ph:o('Ваш ответ','Жауабыңыз'),
 many:o('Можно выбрать несколько','Бірнеше жауап таңдауға болады'),
 upto:o('Выберите до 3','Ең көбі 3 жауап таңдаңыз'),
 why:o('Почему мы об этом спрашиваем','Бұл неге сұралады'),
 att:o('Приложить','Тіркеу'),
 attH:o('Фото, PDF или Excel','Фото, PDF немесе Excel'),
 next:o('Далее','Әрі қарай'),
 prev:o('Назад','Артқа'),
 send:o('Отправить','Жіберу'),
 ans:o('Отвечено {a} из {b}','Жауап берілді: {a} / {b}'),
 fill:o('Ответьте на вопрос или нажмите «Не знаю».','Сұраққа жауап беріңіз немесе «Білмеймін» батырмасын басыңыз.'),
 fillRows:o('Заполните хотя бы одну строку.','Кемінде бір жолды толтырыңыз.'),
 fillWho:o('Укажите имя и должность','Аты-жөніңіз бен лауазымыңызды жазыңыз'),
 phone:o('Телефон для уточнений','Байланыс телефоны'),phonePh:o('+7 7__ ___ __ __'),fillPhone:o('Укажите телефон, чтобы мы могли уточнить напрямую','Сұрақ туындаса, тікелей хабарласуымыз үшін телефон нөмірін жазыңыз'),
 saved:o('Сохранено','Сақталды'),saving:o('Сохраняем…','Сақталып жатыр…'),offline:o('Нет связи — ответы сохранены на телефоне и отправятся сами','Интернет жоқ — жауаптар телефонда сақталды, байланыс пайда болғанда өзі жіберіледі'),
 upl:o('Загружаем…','Жүктеліп жатыр…'),uplErr:o('Файл не загрузился, попробуйте ещё раз','Файл жүктелмеді, қайтадан көріңіз'),uplBig:o('Файл больше 50 МБ — разделите или пришлите частями','Файл 50 МБ-тан үлкен — бірнеше бөлікке бөліп жіберіңіз'),
 thx:o('Спасибо! Ответы отправлены','Рақмет! Жауаптарыңыз жіберілді'),
 thxP:o('Ответы получены ALTO Finance. Мы изучим их и свяжемся с вами, чтобы договориться о созвоне. Ответы можно открыть и дополнить, например дослать файлы.','Жауаптарыңыз ALTO Finance-ке жетті. Біз оларды қарап шығып, қоңырау уақытын келісу үшін өзіңізге хабарласамыз. Жауаптарды қайта ашып, толықтыруға болады, мысалы, файл қосуға.'),
 home:o('К разделам','Бөлімдерге оралу'),
 edit:o('Открыть ответы','Жауаптарды ашу'),
 del:o('Удалить','Өшіру'),
 add:o('+ Добавить: {a}','+ Қосу: {a}'),
};
const KZ_OFF=CFG.kzOff!==false;
let L='ru',view={v:'home'};
const t=(p,v)=>{let s=p[L==='ru'?0:1];if(v)for(const k in v)s=s.replace('{'+k+'}',v[k]);return s};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY=CFG.key;
const REG={};
function allQ(d,fn){d.steps.forEach((s,si)=>s.q.forEach((q,qi)=>fn(si+'-'+qi,q)))}
function blank(){const s={};D.forEach(d=>{const st={who:'',a:{},sums:{},files:{},rows:{},step:0,sent:false};allQ(d,(k,q)=>{if(q.k==='rows')st.rows[k]=JSON.parse(JSON.stringify(q.seed||[{}]));if(q.k==='grid')st.rows[k]={}});s[d.id]=st});return s}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S)S=blank();{const b=blank();D.forEach(d=>{if(!S[d.id])S[d.id]=b[d.id]})}
if(!KZ_OFF){try{L=localStorage.getItem(KEY+'-l')||'ru'}catch(e){}}
const API=CFG.api||'https://app.altofinance.kz/diag/api',FORM=CFG.form;
let DEV=null;try{DEV=localStorage.getItem(CFG.form+'-dev')}catch(e){}
if(!DEV||!/^[a-z0-9]{8,40}$/.test(DEV)){DEV=(Date.now().toString(36)+Math.random().toString(36).slice(2,12)).replace(/[^a-z0-9]/g,'');try{localStorage.setItem(CFG.form+'-dev',DEV)}catch(e){}}
let SYNC='saved',syncT=null,syncing=false,again=false;
function summary(){const o={};D.forEach(d=>{const st=S[d.id],n=doneN(d),m=mains(d).length;if(!n&&!st.who&&!st.sent)return;
 let pt=null;if(d.id==='pts'){const v=st.a['0-0'];if(v!==undefined&&v!=='idk'){const q=d.qk['0-0'];pt=v===q.a.length-1?(st.a['0-0-s0']||'Другая'):t(lab(q.a[v]))}}
 o[d.id]={name:t(d.n),who:st.who||'',phone:st.phone||'',n,m,sent:!!st.sent,step:st.step,point:pt}});return o}
function showSync(){const e=document.getElementById('sv');if(e)e.textContent=SYNC==='off'?t(U.offline):SYNC==='saving'?t(U.saving):'✓ '+t(U.saved);if(e)e.classList.toggle('off',SYNC==='off')}
async function sync(){if(syncing){again=true;return}syncing=true;SYNC='saving';showSync();
 try{const r=await fetch(`${API}/state?f=${FORM}&d=${DEV}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({data:S,summary:summary()})});if(!r.ok)throw 0;SYNC='saved'}
 catch(e){SYNC='off';clearTimeout(syncT);syncT=setTimeout(sync,15000)}
 syncing=false;showSync();if(again){again=false;sync()}}
const queueSync=()=>{clearTimeout(syncT);syncT=setTimeout(sync,700)};
window.addEventListener('online',()=>sync());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}queueSync()};
const app=document.getElementById('app'),foot=document.getElementById('foot'),footIn=document.getElementById('footIn');
const filled=v=>v!==undefined&&v!==null&&v!==''&&!(Array.isArray(v)&&!v.length);
const rowFilled=(row,fields)=>fields.some(f=>f.k!=='file'&&filled(row&&row[f.f]));
const show=(v,on)=>Array.isArray(v)?v.some(x=>on.includes(x)):on.includes(v);
D.forEach(d=>{d.ids={};d.qk={};allQ(d,(k,q)=>{d.qk[k]=q;if(q.id)d.ids[q.id]=k})});
const DD=id=>D.find(x=>x.id===id);
/* условие показа: {q:id,on:[..]} — ответ на вопрос; {q:id,row:i[,f,on]} — строка таблицы заполнена / поле строки; {any:[..]}, {all:[..]} */
function cond(d,st,w){if(!w)return true;
 if(w.any)return w.any.some(x=>cond(d,st,x));if(w.all)return w.all.every(x=>cond(d,st,x));
 const key=d.ids[w.q],q=d.qk[key];if(!q)return true;
 if(w.row!==undefined){const row=(st.rows[key]||{})[w.row]||{};if(w.f){const v=row[w.f];return filled(v)&&(!w.on||show(v,w.on))}return rowFilled(row,q.fields)}
 const v=st.a[key];return filled(v)&&v!=='idk'&&(!w.on||show(v,w.on))}
const lab=x=>Array.isArray(x)?x:x.l;
const optOk=(d,st,x)=>Array.isArray(x)||cond(d,st,x.w);
const visRows=(d,st,q)=>q.rows.map((_,i)=>i).filter(i=>!q.rowWhen||!q.rowWhen[i]||cond(d,st,q.rowWhen[i]));
const qVis=(d,st,q)=>cond(d,st,q.when)&&(q.k!=='grid'||visRows(d,st,q).length>0);
const stepVis=(d,st,si)=>si===0||d.steps[si].q.some(q=>qVis(d,st,q));
const visSteps=(d,st)=>d.steps.map((_,i)=>i).filter(i=>stepVis(d,st,i));
function isAns(d,st,key,q){
 if(q.k==='rows')return(st.rows[key]||[]).some((r,i)=>q.fields.some(f=>f.k!=='file'&&filled(r[f.f])&&!(q.seed&&q.seed[i]&&q.seed[i][f.f]===r[f.f])));
 if(q.k==='grid')return st.a[key]==='idk'||visRows(d,st,q).some(i=>rowFilled((st.rows[key]||{})[i],q.fields));
 if(q.k==='file')return st.a[key]==='idk'||!!(st.files[key]&&st.files[key].length);
 return filled(st.a[key])}
const mains=(d,st=S[d.id])=>{const r=[];visSteps(d,st).forEach(si=>d.steps[si].q.forEach((q,qi)=>{if(qVis(d,st,q))r.push([si+'-'+qi,q])}));return r};
const doneN=d=>mains(d).filter(([k,q])=>isAns(d,S[d.id],k,q)).length;

function home(){view={v:'home'};foot.hidden=true;
 let h=`<div class="demo">${t(U.demo)}</div><div class="hero"><h2>${t(U.h)}</h2><p>${t(U.lead)}</p></div>
 <ol class="rules">${U.r.map(x=>`<li>${t(x)}</li>`).join('')}</ol><p class="lab">${t(U.pick)}</p><div class="deps">`;
 D.forEach(d=>{const st=S[d.id],n=doneN(d),m=mains(d).length;
  h+=`<button class="dep${st.sent?' sent':''}" data-dep="${d.id}"><div><div class="nm">${t(d.n)}</div><div class="mt">${visSteps(d,st).map(i=>t(d.steps[i].n)).join(' · ')}</div></div><div class="bar"><i style="width:${n/m*100}%"></i></div><div class="${st.sent?'ok':'mt'}">${st.sent?t(U.sent):n?t(U.ans,{a:n,b:m}):t(U.none)}</div></button>`});
 h+=`</div><div class="credit"><div class="partners"><div class="alto">A<b>L</b>TO<small>FINANCE</small></div>${CFG.partnerName?`<i class="sep"></i><div class="mm"><b>${esc(CFG.partnerName)}</b><span>${t(U.cred)}</span></div>`:''}</div><div class="lock">${t(U.priv)}</div></div>`;
 app.innerHTML=h;window.scrollTo(0,0)}

let CD=null,CS=null;
const idkBtn=(key,v,label)=>`<button type="button" class="opt idk${v==='idk'?' on':''}" data-key="${key}" data-j="idk">${t(label||U.idk)}</button>`;
function optBtns(a,multi,v,attrs){return a.map((x,j)=>{if(!optOk(CD,CS,x))return'';const on=multi?(Array.isArray(v)&&v.includes(j)):v===j;return`<button type="button" class="opt${on?' on':''}" ${attrs} data-j="${j}">${t(lab(x))}</button>`}).join('')}
function fileBox(fk,label,st){const names=st.files[fk];
 return `<label class="file${names&&names.length?' ok':''}"><input type="file" multiple accept="image/*,.pdf,.xls,.xlsx,.csv,.doc,.docx" data-file="${fk}" id="f-${fk.replace(/[^\w-]/g,'_')}"><span class="ic" aria-hidden="true">${names&&names.length?'✓':'＋'}</span><span><span class="ft">${names&&names.length?esc(names.join(', ')):t(U.att)+(label?': '+t(label):'')}</span><br><span class="fs">${t(U.attH)}</span></span></label>`}
function qBody(q,key,st){REG[key]=q;const v=st.a[key];let h='';
 if(q.h)h+=`<div class="qh">${t(q.h)}</div>`;
 if(q.k==='multi')h+=`<div class="qh">${t(q.max?U.upto:U.many)}</div>`;
 if(q.k==='one'||q.k==='multi')h+=`<div class="opts${q.k==='multi'?' multi':''}">${optBtns(q.a,q.k==='multi',v,`data-key="${key}"`)}${idkBtn(key,v)}</div>`;
 else if(q.k==='num')h+=`<div class="num"><input class="inp" id="i-${key}" inputmode="decimal" placeholder="0" data-key="${key}" value="${v&&v!=='idk'?esc(v):''}">${q.u?`<span class="u">${q.u}</span>`:''}</div><div class="opts solo">${idkBtn(key,v)}</div>`;
 else if(q.k==='txt'){const val=v&&v!=='idk'?esc(v):'',ph=q.ph?t(q.ph):t(U.ph);
  h+=(q.short?`<input class="inp" id="i-${key}" data-key="${key}" placeholder="${ph}" value="${val}">`:`<textarea class="inp" id="i-${key}" data-key="${key}" placeholder="${ph}">${val}</textarea>`)+`<div class="opts solo">${idkBtn(key,v)}</div>`}
 if(q.f||q.k==='file')h+=fileBox(key,q.f,st)+(q.k==='file'?`<div class="opts solo">${idkBtn(key,v,U.nofile)}</div>`:'');
 (q.s||[]).forEach((s,k)=>{if(v!==undefined&&v!=='idk'&&show(v,s.on)){const sk=key+'-s'+k;h+=`<div class="sub"><div class="qt">${t(s.q.t)}</div>${qBody(s.q,sk,st)}</div>`}});
 return h}
function fieldsHTML(q,key,ri,row,st){let h='',half=[];
 const flush=()=>{if(half.length){h+=`<div class="grid2">${half.join('')}</div>`;half=[]}};
 q.fields.forEach(f=>{if(f.show&&!show(row[f.show.f],f.show.on))return;
  const v=row[f.f],at=`data-r="${key}" data-ri="${ri}" data-f="${f.f}"`,id=`r-${key}-${ri}-${f.f}`.replace(/[^\w-]/g,'_');let c='';
  if(f.k==='txt')c=`<input class="inp rf" id="${id}" ${at} placeholder="${f.ph?t(f.ph):''}" value="${esc(v)}">`;
  else if(f.k==='num')c=`<div class="num"><input class="inp rf" id="${id}" inputmode="decimal" ${at} placeholder="0" value="${esc(v)}">${f.u?`<span class="u">${f.u}</span>`:''}</div>`;
  else if(f.k==='one'||f.k==='multi')c=`<div class="opts${f.k==='multi'?' multi':''}">${optBtns(f.a,f.k==='multi',v,at)}</div>`;
  else if(f.k==='file')c=fileBox(`${key}|${ri}|${f.f}`,null,st);
  const el=`<div class="fl"><span>${t(f.t)}</span>${c}</div>`;
  if(f.half)half.push(el);else{flush();h+=el}});
 flush();return h}
function rowsHTML(d,q,key,st){REG[key]=q;let h='';
 if(q.k==='rows'){const rows=st.rows[key];
  rows.forEach((row,ri)=>{h+=`<div class="card rw"><div class="ph"><b>${t(q.item)} ${ri+1}</b>${rows.length>1?`<button type="button" class="del" data-rdel="${key}" data-ri="${ri}">${t(U.del)}</button>`:''}</div>${fieldsHTML(q,key,ri,row,st)}</div>`});
  h+=`<button type="button" class="add" data-radd="${key}">${t(U.add,{a:t(q.item).toLowerCase()})}</button>`}
 else if(q.fields.length===1&&(q.fields[0].k==='txt'||q.fields[0].k==='num')){const rows=st.rows[key],f=q.fields[0];
  h+=`<div class="card"><div class="qt">${t(q.t)}</div><div class="crows"><div class="crow chd"><span></span><span>${t(f.t)}${f.u?', '+f.u:''}</span></div>`+visRows(d,st,q).map(ri=>{const name=q.rows[ri],v=(rows[ri]||{})[f.f],id=`r-${key}-${ri}-${f.f}`.replace(/[^\w-]/g,'_');
   return `<label class="crow"><span>${t(name)}</span><input class="inp rf" id="${id}" data-r="${key}" data-ri="${ri}" data-f="${f.f}"${f.k==='num'?' inputmode="decimal" placeholder="0"':''} value="${esc(v)}"></label>`}).join('')+`</div>${q.none?`<div class="opts solo">${idkBtn(key,st.a[key],q.none)}</div>`:''}</div>`}
 else{const rows=st.rows[key];
  visRows(d,st,q).forEach(ri=>{const name=q.rows[ri],row=rows[ri]||{};h+=`<div class="card rw${rowFilled(row,q.fields)?' has':''}"><div class="ph"><b>${t(name)}</b></div>${fieldsHTML(q,key,ri,row,st)}</div>`});
  if(q.none)h+=`<div class="opts solo" style="margin:-4px 0 12px">${idkBtn(key,st.a[key],q.none)}</div>`}
 return h}

function dept(id,keepScroll){const d=DD(id),st=S[id];view={v:'dep',id};CD=d;CS=st;
 let vs=visSteps(d,st);if(!vs.includes(st.step))st.step=vs.filter(i=>i<st.step).pop()||0;
 const si=st.step,sp=d.steps[si],y=window.scrollY,pos=vs.indexOf(si);
 let h=`<button type="button" class="back" id="back">${t(U.back)}</button><div class="dh"><span class="chip">${t(d.n)}</span><span class="stepn">${t(U.step,{a:pos+1,b:vs.length})}</span></div><div class="dots">${vs.map((s,i)=>`<i class="${i<=pos?'on':''}"></i>`).join('')}</div>
 <div class="st"><h2>${t(sp.n)}</h2>${sp.h?`<p class="sh">${t(sp.h)}</p>`:''}</div>`;
 if(sp.why)h+=`<div class="why"><b>${t(U.why)}</b>${t(WHY)}</div>`;
 if(si===0)h+=`<div class="card" id="c-who"><div class="qt">${t(U.who)}</div><input class="inp" id="who" placeholder="${t(U.whoPh)}" value="${esc(st.who)}"><div class="qt" style="margin:12px 0 8px;font-size:15px">${t(U.phone)}</div><input class="inp" id="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="${t(U.phonePh)}" value="${esc(st.phone||'')}"><div class="err" hidden>${t(U.fillWho)}. ${t(U.fillPhone)}</div></div>`;
 const all=mains(d),total=all.length;let num=all.findIndex(([k])=>k.split('-')[0]==String(si));
 sp.q.forEach((q,qi)=>{const key=si+'-'+qi;if(!qVis(d,st,q))return;num++;
  if(q.k==='rows'||q.k==='grid'){h+=`<div id="c-${key}" class="blk">${rowsHTML(d,q,key,st)}<div class="err" hidden>${t(U.fillRows)}</div></div>`;return}
  h+=`<div class="card" id="c-${key}"><div class="qn">${num} / ${total}</div><div class="qt">${t(q.t)}</div>${qBody(q,key,st)}<div class="err" hidden>${t(U.fill)}</div></div>`});
 app.innerHTML=h;
 const last=pos===vs.length-1;
 footIn.innerHTML=`${pos>0?`<button type="button" class="btn ghost" id="prev">${t(U.prev)}</button>`:''}<div class="pr"><span id="prT"></span> · <span id="sv" class="sv"></span><div class="bar"><i id="prB"></i></div></div><button type="button" class="btn" id="next">${last?t(U.send):t(U.next)}</button>`;
 foot.hidden=false;prog();showSync();
 window.scrollTo(0,keepScroll?y:0);
 if(st._tried===si)validate(false)}
function prog(){const d=DD(view.id),n=doneN(d),m=mains(d).length;document.getElementById('prT').textContent=t(U.ans,{a:n,b:m});document.getElementById('prB').style.width=(m?n/m*100:0)+'%'}
function validate(scroll){const d=DD(view.id),st=S[d.id],si=st.step;let first=null;
 const mark=(c,bad)=>{if(!c)return;c.classList.toggle('miss',bad);const e=c.querySelector(':scope>.err');if(e)e.hidden=!bad;if(bad&&!first)first=c};
 if(si===0)mark(document.getElementById('c-who'),!st.who.trim()||(st.phone||'').replace(/\D/g,'').length<10);
 d.steps[si].q.forEach((q,qi)=>{if(!qVis(d,st,q))return;const key=si+'-'+qi;mark(document.getElementById('c-'+key),!isAns(d,st,key,q))});
 if(first&&scroll)first.scrollIntoView({behavior:'smooth',block:'center'});return!first}
function thanks(id){view={v:'thx',id};foot.hidden=true;
 app.innerHTML=`<div class="thanks"><div class="okc">✓</div><h2>${t(U.thx)}</h2><p>${t(U.thxP)}</p><div class="tbtn"><button type="button" class="btn" id="home">${t(U.home)}</button><button type="button" class="btn ghost" id="edit">${t(U.edit)}</button></div></div>`;window.scrollTo(0,0)}
function render(){document.getElementById('ttl').innerHTML=t(U.ttl);document.documentElement.lang=L==='ru'?'ru':'kk';
 document.querySelectorAll('.lg button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
 if(view.v==='dep')dept(view.id,true);else if(view.v==='thx')thanks(view.id);else home()}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.l){L=b.dataset.l;try{localStorage.setItem(KEY+'-l',L)}catch(_){}render();return}
 if(b.dataset.dep){S[b.dataset.dep].sent?thanks(b.dataset.dep):dept(b.dataset.dep);return}
 if(b.id==='back'||b.id==='home'){home();return}
 const st=view.id&&S[view.id];if(!st)return;
 if(b.id==='edit'){st.step=0;dept(view.id);return}
 if(b.id==='prev'){const vs=visSteps(DD(view.id),st);st.step=vs.filter(i=>i<st.step).pop()||0;save();dept(view.id);return}
 if(b.id==='next'){st._tried=st.step;if(!validate(true))return;const vs=visSteps(DD(view.id),st),nx=vs.find(i=>i>st.step);
  if(nx!==undefined){st.step=nx;save();dept(view.id)}else{st.sent=true;save();thanks(view.id)}return}
 if(b.dataset.radd){st.rows[b.dataset.radd].push({});save();dept(view.id,true);return}
 if(b.dataset.rdel){st.rows[b.dataset.rdel].splice(+b.dataset.ri,1);save();dept(view.id,true);return}
 if(b.dataset.r){const q=REG[b.dataset.r],f=q.fields.find(x=>x.f===b.dataset.f),ri=+b.dataset.ri,j=+b.dataset.j;
  const rows=st.rows[b.dataset.r],row=rows[ri]||(rows[ri]={});let v=row[f.f];
  if(f.k==='multi'){v=Array.isArray(v)?v:[];v=v.includes(j)?v.filter(x=>x!==j):[...v,j]}else v=(v===j?undefined:j);
  row[f.f]=v;save();dept(view.id,true);return}
 if(b.dataset.key){const key=b.dataset.key,q=REG[key],j=b.dataset.j==='idk'?'idk':+b.dataset.j;let v=st.a[key];
  if(q.k==='multi'&&j!=='idk'){v=Array.isArray(v)?v:[];if(v.includes(j))v=v.filter(x=>x!==j);else{if(q.max&&v.length>=q.max)return;v=[...v,j]}}
  else v=(v===j?undefined:j);
  if(v===undefined)delete st.a[key];else st.a[key]=v;save();dept(view.id,true)}});
document.addEventListener('input',e=>{const el=e.target,st=view.id&&S[view.id];if(!st)return;
 if(el.id==='who')st.who=el.value;
 else if(el.id==='phone')st.phone=el.value;
 else if(el.classList.contains('rf')){const rows=st.rows[el.dataset.r],ri=+el.dataset.ri;(rows[ri]||(rows[ri]={}))[el.dataset.f]=el.value}
 else if(el.dataset.key){st.a[el.dataset.key]=el.value;const c=el.closest('.card,.sub'),idk=c&&c.querySelector(`.idk[data-key="${el.dataset.key}"]`);if(idk)idk.classList.remove('on')}
 else return;save();prog()});
document.addEventListener('change',async e=>{const el=e.target;if(el.type!=='file'||!el.dataset.file)return;const id=view.id,st=S[id],fk=el.dataset.file,files=[...el.files];
 const box=el.closest('.file'),ft=box&&box.querySelector('.ft');
 for(const f of files){
  if(f.size>50*1024*1024){if(ft)ft.textContent=t(U.uplBig);continue}
  if(ft)ft.textContent=t(U.upl)+' '+f.name;
  try{const r=await fetch(`${API}/file?f=${FORM}&d=${DEV}`,{method:'POST',headers:{'X-File-Name':encodeURIComponent(f.name),'X-QKey':encodeURIComponent(id+'|'+fk)},body:f});
   if(!r.ok)throw 0;(st.files[fk]=st.files[fk]||[]).push(f.name)}
  catch(_){if(ft)ft.textContent=t(U.uplErr);st._uplErr=fk;save();return}}
 if(st.a[fk]==='idk')delete st.a[fk];save();if(view.id===id)dept(id,true)});
render();
if(Object.values(summary()).length)sync();
