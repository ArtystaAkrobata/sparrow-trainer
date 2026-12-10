/* SPARROW Sport Club — offline v1.1.5. No external libraries, no network calls for user data. */
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => (globalThis.crypto?.randomUUID?.() || ('id'+Date.now()+'-'+Math.random().toString(36).slice(2)));
const today = () => {let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const fmtDate = iso => { if(!iso)return 'bez daty';const [y,m,d]=iso.split('-'); return `${d}.${m}.${y}`; };
const fmtTime = seconds => {seconds=Math.max(0,Math.ceil(seconds));return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;};
const asNum=(v, fallback=0,min=0,max=9999)=>{let n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,Math.round(n))):fallback;};
const has = (value)=>value!==undefined && value!==null;
const I={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2"/>',history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.8 1.8-.06-.06A1.7 1.7 0 0 0 16 18.4a1.7 1.7 0 0 0-1.04 1.56V21H9v-1.04a1.7 1.7 0 0 0-1.04-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.8-1.8.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.04H2v-4h1.04A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88L4.2 7.06l1.8-1.8.06.06A1.7 1.7 0 0 0 8 5.6a1.7 1.7 0 0 0 1.04-1.56V3h5.92v1.04A1.7 1.7 0 0 0 16 5.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.8 1.8-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1.04H22v4h-1.04A1.7 1.7 0 0 0 19.4 15z"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="m15 18-6-6 6-6"/>',arrow:'<path d="m9 18 6-6-6-6"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<path d="m8 5 12 7-12 7z"/>',pause:'<path d="M9 5v14M15 5v14"/>',skip:'<path d="m4 5 9 7-9 7V5zM15 5l7 7-7 7V5z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L9 17l-4 1 1-4z"/>',trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6M10 10v7m4-7v7"/>',timer:'<circle cx="12" cy="13" r="9"/><path d="M12 13V8M9 2h6"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a5 5 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/>',mute:'<path d="M11 5 6 9H3v6h3l5 4zM17 9l5 6m0-6-5 6"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',upload:'<path d="M12 21V9m-5 5 5-5 5 5M4 7V3h16v4"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',layers:'<path d="m12 3-9 5 9 5 9-5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',shield:'<path d="m12 22 8-4V6l-8-4-8 4v12zM9 12l2 2 4-4"/>',offline:'<path d="m2 2 20 20M8 9a8 8 0 0 1 8 0M4 5a15 15 0 0 1 13-2M12 20h.01"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',rotate:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',clipboard:'<rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 4V2h6v2M8 11h8M8 15h8"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v5M12 8h.01"/>'};
const ico = (name,extra='')=>`<svg ${extra} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name]||I.info}</svg>`;
const blankDB=()=>({version:1,plans:[],clients:[],logs:[],events:[],settings:{sound:true,vibration:false,cueVolume:100}});
const DEFAULT_CUE_VOLUME=100, MAX_CUE_VOLUME=400;
const cueVolumeValue=value=>typeof value==='number'&&Number.isFinite(value)?asNum(value,DEFAULT_CUE_VOLUME,0,MAX_CUE_VOLUME):DEFAULT_CUE_VOLUME;
const AUDIO_CUES=["cuePrep","cueGo","cueEnd","cueTicks","cueBetween","cueFinish"];
function normalizeSoundSettings(input){
 const raw=input&&typeof input==='object'?input:{};
 const settings={sound:typeof raw.sound==='boolean'?raw.sound:true,vibration:raw.vibration===true,cueVolume:cueVolumeValue(raw.cueVolume)};
 for(const key of AUDIO_CUES)settings[key]=typeof raw[key]==='boolean'?raw[key]:true;
 return settings;
}
function stopAllSparrowSounds(){
 cancelTimeline();stopVolumePreview();stopFinishSound();stopGoSound();stopPrepVoice();stopEndWorkAudio();stopStationTicks();
}
function preloadEnabledSounds(){
 if(!data.settings.sound)return;
 if(data.settings.cuePrep||data.settings.cueBetween)loadPrepVoice().catch(e=>console.info('Voice countdown unavailable:',e));
 if(data.settings.cueGo)loadGoSound().catch(e=>console.info('GO sound unavailable:',e));
 if(data.settings.cueEnd)loadEndWorkAudio().catch(e=>console.info('End sound unavailable:',e));
 if(data.settings.cueTicks)loadStationTicks().catch(e=>console.info('Clock sound unavailable:',e));
 if(data.settings.cueFinish)loadFinishSound().catch(e=>console.info('Finish sound unavailable:',e));
}
const DEMO_NAMES=['Podciąganie na drążku','Dipy na poręczach','Pompki','Stanie na rękach','Wykroki','Wznosy nóg','Przysiady','Plank'];
const demoPlan=()=>({id:uid(),type:'group',name:'Przykładowy obwód Sparrow',date:today(),clientId:'',warmup:{enabled:true,notes:''},cooldown:{enabled:true,notes:''},exercises:DEMO_NAMES.map(name=>({id:uid(),name,sets:'',reps:'',load:'',note:''})),tabata:{enabled:true,work:60,rest:40,rounds:2,between:120,prep:10},createdAt:Date.now(),updatedAt:Date.now(),demo:true});
const newPlan=(type='group')=>({id:uid(),type,name:'',date:today(),clientId:'',warmup:{enabled:true,notes:''},cooldown:{enabled:true,notes:''},exercises:[{id:uid(),name:'',sets:'',reps:'',load:'',note:''}],tabata:{enabled:type==='group',work:60,rest:40,rounds:2,between:120,prep:10},createdAt:Date.now(),updatedAt:Date.now()});
let dbHandle=null, data=blankDB(), page='home', planId=null, clientId=null, logId=null, draft=null, addingClientInline=false, modal=null, toastTimeout=null, timer=null, ticker=null, wakeLock=null, audioCtx=null, installPrompt=null, storageKind='IndexedDB';
function openDB(){return new Promise((res,rej)=>{let q=indexedDB.open('sparrow-trainer',1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('kv'))q.result.createObjectStore('kv')};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
function dbGet(key){return new Promise((res,rej)=>{let tx=dbHandle.transaction('kv','readonly'),r=tx.objectStore('kv').get(key);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
function dbSet(key,value){return new Promise((res,rej)=>{let tx=dbHandle.transaction('kv','readwrite');tx.objectStore('kv').put(value,key);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);});}
async function save(){try{if(dbHandle) await dbSet('data',data);else localStorage.setItem('sparrow-local-fallback',JSON.stringify(data));return true;}catch(e){console.error(e);alert('Błąd zapisu danych! Wykonaj kopię zapasową i sprawdź miejsce w telefonie.');return false;}}
async function init(){
  try{dbHandle=await openDB();let d=await dbGet('data');if(d&&Array.isArray(d.plans)&&Array.isArray(d.clients)&&Array.isArray(d.logs)){data=d;}else{data=blankDB();data.plans=[demoPlan()];await save();}}
  catch(e){console.warn('IndexedDB unavailable, using local storage',e);storageKind='localStorage';try{const raw=localStorage.getItem('sparrow-local-fallback');if(raw){const obj=JSON.parse(raw);if(obj&&Array.isArray(obj.plans)&&Array.isArray(obj.clients)&&Array.isArray(obj.logs))data=obj;else throw Error('invalid');}else{data=blankDB();data.plans=[demoPlan()];await save();}}catch(e2){data=blankDB();data.plans=[demoPlan()];}}
  data.settings=normalizeSoundSettings(data.settings);
  if(!Array.isArray(data.events))data.events=[];
  await save();
  preloadEnabledSounds();
  render();navigationReady=true;history.replaceState(routeState(0),'');
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(e=>console.info('Offline install unavailable:',e));
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(page==='settings')render();});
  window.addEventListener('online',()=>updateOnline());window.addEventListener('offline',()=>updateOnline());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(timer?.running){requestWake();recoverTimerAudio();}}});
  window.addEventListener('focus',()=>{if(timer?.running)recoverTimerAudio();});
  document.addEventListener('pointerdown',()=>{if(timer?.running&&audioCtx?.state!=='running')recoverTimerAudio();});
}
const findPlan=id=>data.plans.find(p=>p.id===id);
const findClient=id=>data.clients.find(c=>c.id===id);
const findLog=id=>data.logs.find(l=>l.id===id);
const hasLogSnapshot=l=>Array.isArray(l?.snapshot?.exercises);
const planFromLog=l=>hasLogSnapshot(l)?l.snapshot:l?findPlan(l.planId):null;
const logDate=l=>{const d=new Date(l.timestamp);return Number.isFinite(d.getTime())?d.toLocaleString('pl-PL',{dateStyle:'medium',timeStyle:'short'}):'Data nieznana';};
function notify(message){document.querySelector('.toaster')?.remove();let t=document.createElement('div');t.className='toaster';t.role='status';t.textContent=message;document.body.append(t);clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.remove(),3100);}
function updateOnline(){let x=$('#net-state');if(x)x.textContent=navigator.onLine?'Tryb lokalny · gotowy offline':'Offline · dane w telefonie';}

const SPARROW_NAV_KEY='sparrow-navigation-v1';
let navigationReady=false, navigationDepth=0;
const NEW_DRAFT_STORAGE='sparrow-new-plan-drafts-v1';
let newDraftKey=null, draftStorageWarned=false, savingPlan=false;
const newPlanDrafts=new Map();
try{
 const saved=JSON.parse(localStorage.getItem(NEW_DRAFT_STORAGE)||'{}');
 for(const [key,entry] of Object.entries(saved||{})){
  if(typeof entry?.plan?.id==='string'&&Array.isArray(entry.plan.exercises))newPlanDrafts.set(key,{...entry,dirty:true});
 }
}catch(e){console.warn('Nie można odczytać szkiców treningów.',e);}
const draftKeyFor=(type,client='')=>type==='personal'&&client?'personal:'+client:type;
const newPlanLabel=(type,client,label)=>newPlanDrafts.get(draftKeyFor(type,client))?.dirty?'Kontynuuj szkic':label;
function writeNewDrafts(){
 try{
  const pending=[...newPlanDrafts].filter(([,entry])=>entry.dirty);
  if(pending.length)localStorage.setItem(NEW_DRAFT_STORAGE,JSON.stringify(Object.fromEntries(pending)));
  else localStorage.removeItem(NEW_DRAFT_STORAGE);
  return true;
 }catch(e){
  console.warn('Nie można zapisać szkiców treningów.',e);
  if(!draftStorageWarned){draftStorageWarned=true;notify('Nie udało się zapisać szkicu na telefonie. Nie zamykaj aplikacji przed zapisaniem treningu.');}
  return false;
 }
}
function persistDraftChange(){
 if(newDraftKey&&draft){
  newPlanDrafts.set(newDraftKey,{plan:structuredClone(draft),addingClientInline,dirty:true});
  writeNewDrafts();
 }
 rememberRoute();
}
function clearNewDraft(){
 if(newDraftKey&&newPlanDrafts.delete(newDraftKey))writeNewDrafts();
 newDraftKey=null;
}
function routeState(scroll=window.scrollY){
 return {sparrowNav:SPARROW_NAV_KEY,depth:navigationDepth,page,planId,clientId,logId,
  addingClientInline,newDraftKey,modal:modal?structuredClone(modal):null,draft:draft&&!newDraftKey?structuredClone(draft):null,
  scrollY:Math.max(0,Number(scroll)||0)};
}
function rememberRoute(){if(navigationReady)history.replaceState(routeState(),'');}
function pushRoute(){if(navigationReady){navigationDepth++;history.pushState(routeState(0),'');}}
function replaceRoute(){if(navigationReady)history.replaceState(routeState(0),'');}
function backTo(fallback='home'){
 if(navigationReady&&navigationDepth>0){history.back();return;}
 if(modal){modal=null;render();replaceRoute();return;}
 if(page!==fallback)goto(fallback);
}
window.addEventListener('popstate',e=>{
 const target=e.state;
 if(page==='settings'&&target?.page!=='settings')stopVolumePreview();
 if(!target||target.sparrowNav!==SPARROW_NAV_KEY){
  if(page!=='home'){
   if(timer)stopTimer();
   navigationDepth=0;page='home';planId=null;clientId=null;logId=null;draft=null;newDraftKey=null;modal=null;addingClientInline=false;
   history.pushState(routeState(0),'');render();window.scrollTo(0,0);
  }
  return;
 }
 if(timer&&page==='timer'&&target.page!=='timer'){
  if(timer.idx<timer.phases.length&&!confirm('Zakończyć działanie timera i wrócić?')){
   history.pushState(routeState(0),'');return;
  }
  stopTimer();
 }
 navigationDepth=Math.max(0,Number(target.depth)||0);
 page=target.page||'home';
 planId=target.planId||null;clientId=target.clientId||null;logId=target.logId||null;
 draft=target.draft?structuredClone(target.draft):null;
 modal=target.modal?structuredClone(target.modal):null;
 addingClientInline=!!target.addingClientInline;
 newDraftKey=page==='edit'?(target.newDraftKey||null):null;
 if(newDraftKey){
  const entry=newPlanDrafts.get(newDraftKey);
  if(entry?.plan.id===planId&&!findPlan(planId)){draft=structuredClone(entry.plan);addingClientInline=entry.addingClientInline;}
  else{page=newDraftKey.startsWith('personal')?'personal':'group';draft=null;newDraftKey=null;addingClientInline=false;replaceRoute();}
 }
 if(page==='timer'&&!timer){page=findPlan(planId)?'plan':'home';replaceRoute();}
 if(page==='plan'&&!findPlan(planId)){page='home';replaceRoute();}
 if(page==='client'&&!findClient(clientId)){page='clients';replaceRoute();}
 if(page==='history-detail'&&!findLog(logId)){page='history';logId=null;replaceRoute();}
 render();
 requestAnimationFrame(()=>window.scrollTo(0,Math.max(0,Number(target.scrollY)||0)));
});
function goto(dest,id=null){if(dest===page&&!modal&&(dest==='plan'?id===planId:dest==='client'?id===clientId:dest==='history-detail'?id===logId:true))return;if(timer&&page==='timer'&&dest!=='timer'){if(!confirm('Zakończyć uruchomiony timer?'))return;stopTimer();}if(page==='settings'&&dest!=='settings')stopVolumePreview();rememberRoute();page=dest;planId=(dest==='plan'?id:planId);clientId=(dest==='client'?id:clientId);logId=dest==='history-detail'?id:null;draft=null;newDraftKey=null;modal=null;addingClientInline=false;pushRoute();render();window.scrollTo({top:0,behavior:'instant'});}
function shell(content){let isTimer=page==='timer';let navs=[['home','home','Start'],['group','users','Grupowe'],['personal','user','Indywidualne'],['clients','book','Osoby'],['calendar','calendar','Kalendarz'],['history','history','Historia']];let active=['plan','edit','timer'].includes(page)?((page==='edit'?draft?.type:findPlan(planId)?.type)==='personal'?'personal':'group'):page==='history-detail'?'history':page;
return `<div class="app-shell"><header class="shell-head"><div class="brand"><img class="brand-logo" src="./assets/icon-192.svg" alt="Logo Sparrow"><div class="brand-text"><strong>SPARROW</strong><small>SPORT CLUB · PANEL TRENERA</small></div></div><div class="head-actions"><button class="tiny-btn" data-action="goto" data-page="library" aria-label="Biblioteka planów">${ico('book')}</button><button class="tiny-btn" data-action="goto" data-page="settings" aria-label="Ustawienia">${ico('settings')}</button></div></header><main class="main" id="main-view">${content}</main>${!isTimer?`<nav class="bottom-nav" aria-label="Główna nawigacja">${navs.map(([p,ic,label])=>`<button type="button" class="nav-item ${active===p?'active':''}" data-action="goto" data-page="${p}" aria-label="${label}" ${active===p?'aria-current="page"':''}>${ico(ic)}<span>${label}</span></button>`).join('')}</nav>`:''}</div>`;}
function backButton(dest='home'){return `<button class="back" data-action="back" data-fallback="${dest}">${ico('back')} Wróć</button>`;}
function btn(action,title,cl='secondary',attrs=''){return `<button type="button" class="button ${cl}" data-action="${action}" ${attrs}>${title}</button>`;}
function planMeta(p){return `${p.exercises.length} ćw. · ${p.tabata?.enabled?'Tabata':'bez Tabaty'}${p.demo?' · przykład':''}`;}
function planCard(p){return `<div class="card compact"><button type="button" class="list-card" data-action="open-plan" data-id="${esc(p.id)}"><span class="list-icon">${ico(p.type==='group'?'users':'user')}</span><span class="grow"><h3>${esc(p.name||'Plan bez nazwy')}</h3><p>${esc(fmtDate(p.date))} · ${esc(planMeta(p))}${p.clientId?' · '+esc(findClient(p.clientId)?.name||'podopieczny'):''}</p></span><span class="arr">${ico('arrow')}</span></button></div>`;}
function homeRecentRow(p){
 const person=p.clientId?findClient(p.clientId)?.name:null;
 const detail=person||(p.type==='group'?`${p.exercises.length} stanowisk`:`${p.exercises.length} ćwiczeń`);
 return `<div class="home-recent-row"><button type="button" class="home-recent-open" data-action="open-plan" data-id="${esc(p.id)}" aria-label="Otwórz plan: ${esc(p.name||'Plan bez nazwy')}">
  <span class="home-recent-icon" aria-hidden="true">${ico(p.type==='group'?'users':'user')}</span>
  <span class="home-recent-text"><strong>${esc(p.name||'Plan bez nazwy')}</strong><span>${esc(fmtDate(p.date))}<span class="home-meta-divider" aria-hidden="true"> / </span>${esc(detail)}</span></span>
  <span class="home-recent-arrow" aria-hidden="true">${ico('arrow')}</span>
 </button></div>`;
}
function homeView(){
 const plans=[...data.plans].sort((a,b)=>(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0)).slice(0,3);
 const dateLabel=new Intl.DateTimeFormat('pl-PL',{day:'numeric',month:'short'}).format(new Date());
 return `<section class="home-command" aria-labelledby="home-main-title">
  <div class="home-command-top">
  <div class="home-command-copy">
   <span class="home-command-caption">Sparrow Sport Club</span>
   <h1 id="home-main-title">Zaplanuj.<span>Poprowadź.</span></h1>
   <p>Zajęcia, plany i postępy. Wszystko pod ręką.</p>
  </div>
  <div class="home-command-side">
   <div class="home-command-emblem"><img src="./assets/sparrow-badge.svg" alt="Godło Sparrow Sport Club"></div>
   <a class="home-coffee" href="https://buycoffee.to/artystaakrobata" target="_blank" rel="noopener noreferrer" aria-label="Postaw twórcy SPARROW wirtualną kawę (otwiera nową kartę, wymaga internetu)" title="Postaw mi kawę">
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h12v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 10h2a2.5 2.5 0 0 1 0 5h-2M3 21h16M8 3v3m4-3v3"/></svg>
   </a>
  </div>
  </div>
  <div class="home-command-bottom"><span class="home-online"><span class="home-online-dot" aria-hidden="true"></span><span id="net-state">Tryb lokalny · gotowy offline</span></span><time datetime="${today()}">${esc(dateLabel)}</time></div>
 </section>
 <section class="home-modes" aria-labelledby="home-mode-title">
  <div class="home-section-heading"><h2 id="home-mode-title">Wybierz trening</h2></div>
  <div class="home-mode home-mode-group">
   <button class="home-mode-main" type="button" data-action="goto" data-page="group" aria-label="Otwórz trening grupowy">
    <span class="home-mode-icon" aria-hidden="true">${ico('users')}</span>
    <span class="home-mode-copy"><strong>Trening grupowy</strong><span>Obwody, stanowiska i Tabata</span></span>
    <span class="home-mode-arrow" aria-hidden="true">${ico('arrow')}</span>
   </button>
   <div class="home-mode-foot">
    <span class="home-stations" aria-hidden="true">${Array.from({length:8},()=>'<i></i>').join('')}</span>
    <button class="home-mode-new" type="button" data-action="new-plan" data-type="group">${ico('plus')} ${newPlanLabel('group','','Nowy plan')}</button>
   </div>
  </div>
  <div class="home-mode home-mode-personal">
   <button class="home-mode-main" type="button" data-action="goto" data-page="personal" aria-label="Otwórz trening indywidualny">
    <span class="home-mode-icon" aria-hidden="true">${ico('user')}</span>
    <span class="home-mode-copy"><strong>Trening indywidualny</strong><span>Plan i wyniki podopiecznego</span></span>
    <span class="home-mode-arrow" aria-hidden="true">${ico('arrow')}</span>
   </button>
   <div class="home-mode-foot">
    <span class="home-mode-foot-text">Historia i kartoteki osób</span>
    <button class="home-mode-new" type="button" data-action="new-plan" data-type="personal">${ico('plus')} ${newPlanLabel('personal','','Nowy plan')}</button>
   </div>
  </div>
 </section>
 <section class="home-organizer" aria-labelledby="home-organizer-title">
  <div class="home-section-heading"><h2 id="home-organizer-title">Organizacja</h2></div>
  <button class="home-calendar-card" type="button" data-action="goto" data-page="calendar" aria-label="Otwórz kalendarz treningów">
   <span class="home-calendar-icon" aria-hidden="true">${ico('calendar')}</span>
   <span class="home-calendar-copy"><strong>Kalendarz treningów</strong><span>Terminy, obecności i karnety</span></span>
   <span class="home-calendar-arrow" aria-hidden="true">${ico('arrow')}</span>
  </button>
 </section>
 <section class="home-recent" aria-labelledby="home-recent-title">
  <div class="home-section-heading"><h2 id="home-recent-title">Ostatnie plany</h2><button class="home-all" type="button" data-action="goto" data-page="library">Biblioteka ${ico('arrow')}</button></div>
  ${plans.length?`<div class="home-recent-list">${plans.map(homeRecentRow).join('')}</div>`:`<p class="home-recent-empty">Nie ma jeszcze zapisanych planów. Wybierz rodzaj treningu i utwórz pierwszy plan.</p>`}
 </section>`;
}
function listView(type){let group=type==='group',arr=data.plans.filter(p=>p.type===type).sort((a,b)=>(b.date||'').localeCompare(a.date||''));return `<div class="title-row"><div><div class="eyebrow">SPARROW SPORT CLUB</div><h1>${group?'Trening grupowy':'Trening indywidualny'}</h1><div class="sub">${group?'Obwody i lista ćwiczeń':'Plany dopasowane do podopiecznych'}</div></div></div>${btn('new-plan',`${ico('plus')} ${newPlanLabel(type,'','Utwórz nowy plan')}`,'full','data-type="'+type+'"')}<div class="section-title">ZAPISANE PLANY · ${arr.length}</div>${arr.length?arr.map(planCard).join(''):`<div class="card empty">${ico('clipboard')}<strong>Nie ma jeszcze treningów</strong><p>Zapisz pierwszy plan, aby móc do niego wracać.</p></div>`}${!group?`<div class="section-title">PODOPIECZNI</div>${btn('goto',`${ico('users')} Otwórz kartoteki`,'secondary full','data-page="clients"')}`:''}`;}
function libraryView(){
 let arr=[...data.plans].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 return `${backButton('home')}<div class="title-row"><div><h1>Biblioteka planów</h1><div class="sub">Otwieraj, kopiuj i modyfikuj treningi</div></div></div>${arr.length?arr.map(planCard).join(''):'<div class="card empty">Brak zapisanych planów.</div>'}<div class="footnote">Kopia planu jest niezależna od oryginału. Można zmienić datę i ćwiczenia bez utraty poprzedniej wersji.</div>`;
}
function phaseBox(title,desc,notes,ic){return `<div class="card"><div class="phase"><div class="phase-icon">${ico(ic)}</div><div class="grow"><h3>${esc(title)}</h3><p>${desc}</p></div>${ico('check')}</div>${notes?`<div class="bar"></div><p class="sub" style="margin-bottom:0;white-space:pre-wrap">${esc(notes)}</p>`:''}</div>`;}
function planExercises(p,type){return `${p.warmup?.enabled?phaseBox('Rozgrzewka','Etap opcjonalny · bez narzuconej listy',p.warmup.notes,'check'):''}
<div class="card"><div class="row between"><h3 style="margin:0">${type?'Stanowiska / ćwiczenia':'Plan ćwiczeń'}</h3><span class="pill">${p.exercises.length} pozycji</span></div><div class="bar"></div>${p.exercises.map((ex,i)=>`<div class="ex-item"><div class="ex-number">${i+1}</div><div class="ex-info grow"><strong>${esc(ex.name||'Ćwiczenie bez nazwy')}</strong>${ex.sets||ex.reps||ex.load?`<span>${[ex.sets?ex.sets+' serie':'',ex.reps?ex.reps+' powt.':'',ex.load?ex.load:''].filter(Boolean).map(esc).join(' · ')}</span>`:''}${ex.note?`<span style="display:block;white-space:pre-wrap">${esc(ex.note)}</span>`:''}</div></div>`).join('')}</div>
${p.cooldown?.enabled?phaseBox('Rozciąganie','Etap opcjonalny · bez narzuconej listy',p.cooldown.notes,'check'):''}`;}
function planView(){let p=findPlan(planId);if(!p)return `<div class="card empty">Nie znaleziono planu.</div>`;let type=p.type==='group';let t=p.tabata||{};let client=findClient(p.clientId);return `${backButton(type?'group':'personal')}<div class="plan-top"><span class="chip">${ico(type?'users':'user')} ${type?'GRUPOWY':'INDYWIDUALNY'}</span> <span class="chip">${ico('calendar')} ${esc(fmtDate(p.date))}</span><h1>${esc(p.name||'Plan bez nazwy')}</h1>${client?`<div class="sub">Podopieczny: ${esc(client.name)}</div>`:''}<div class="stat-grid"><div class="stat"><strong>${p.exercises.length}</strong><span>ćwiczeń</span></div><div class="stat"><strong>${t.enabled?esc(t.work)+'s':'—'}</strong><span>praca</span></div><div class="stat"><strong>${t.enabled?esc(t.rest)+'s':'—'}</strong><span>przerwa</span></div></div><div class="row wrap">${btn('edit-plan',`${ico('edit')} Edytuj`,'secondary','data-id="'+esc(p.id)+'"')}${btn('clone-plan',`${ico('copy')} Powiel`,'secondary','data-id="'+esc(p.id)+'"')}</div></div>
${planExercises(p,type)}
<div class="card"><div class="row between"><h3 style="margin:0">${ico('timer')} Tabata</h3><span class="chip">${t.enabled?'WŁĄCZONA':'WYŁĄCZONA'}</span></div>${t.enabled?`<p class="sub" style="margin:10px 0">${t.work}s ćwiczenie · ${t.rest}s przerwa · ${t.rounds} obwody · ${t.between}s między obwodami</p>${btn('start-timer',`${ico('play')} Rozpocznij Tabatę`,'full big','data-id="'+esc(p.id)+'"')}`:'<p class="sub" style="margin:12px 0 0">Trening jest listą ćwiczeń. Bez timera i odliczania.</p>'}</div>
${btn('complete-plan',`${ico('check')} Zapisz jako wykonany`,'secondary full','data-id="'+esc(p.id)+'"')}<div style="height:10px"></div>${btn('delete-plan',`${ico('trash')} Usuń plan`,'minor full','data-id="'+esc(p.id)+'"')}`;}
const input = (label,id,value,type='text',attrs='')=>`<div class="field"><label for="${id}">${label}</label><input id="${id}" ${attrs} type="${type}" value="${esc(value)}"></div>`;
function exerciseEdit(ex,i){return `<div class="exercise-edit"><div class="exercise-head"><span class="ex-number">${i+1}</span><strong>Ćwiczenie ${i+1}</strong><button class="mini-ico" data-action="move-ex" data-id="${esc(ex.id)}" data-dir="-1" aria-label="Przenieś w górę" ${i===0?'disabled':''}>${ico('up')}</button><button class="mini-ico" data-action="move-ex" data-id="${esc(ex.id)}" data-dir="1" aria-label="Przenieś w dół">${ico('down')}</button><button class="mini-ico" data-action="remove-ex" data-id="${esc(ex.id)}" aria-label="Usuń ćwiczenie">${ico('trash')}</button></div><div class="field"> <label>Nazwa ćwiczenia</label><input data-ex="${esc(ex.id)}" data-ex-key="name" value="${esc(ex.name)}" placeholder="np. podciąganie na drążku"></div><div class="three-fields"><div class="field"><label>Serie</label><input data-ex="${esc(ex.id)}" data-ex-key="sets" value="${esc(ex.sets)}" placeholder="3"></div><div class="field"><label>Powtórzenia</label><input data-ex="${esc(ex.id)}" data-ex-key="reps" value="${esc(ex.reps)}" placeholder="8"></div><div class="field"><label>Obciążenie</label><input data-ex="${esc(ex.id)}" data-ex-key="load" value="${esc(ex.load)}" placeholder="kg / guma"></div></div><div class="field" style="margin-bottom:0"><label>Uwagi (opcjonalne)</label><input data-ex="${esc(ex.id)}" data-ex-key="note" value="${esc(ex.note)}" placeholder="np. wersja łatwiejsza"></div></div>`;}
function assignTypedClientFromForm(){
 if(!draft || draft.type!=='personal')return null;
 const input=$('#p-client-new');
 const name=(input?.value||'').trim().replace(/\s+/g,' ');
 if(!name)return null;
 let c=data.clients.find(person=>(person.name||'').trim().replace(/\s+/g,' ').toLocaleLowerCase('pl')===name.toLocaleLowerCase('pl'));
 let created=false;
 if(!c){c={id:uid(),name,notes:'',progress:[]};data.clients.push(c);created=true;}
 draft.clientId=c.id;
 const select=$('#p-client');
 if(select){
  if(!Array.from(select.options).some(opt=>opt.value===c.id))select.add(new Option(c.name,c.id));
  select.value=c.id;
 }
 input.value='';delete draft.inlineClientName;
 return {client:c,created};
}
function editorView(){let p=draft;if(!p)return '';let isPersonal=p.type==='personal',fromCalendar=!!p.calendarEventDraft;return `${fromCalendar?btn('cancel-calendar-plan',`${ico('back')} Wróć do kalendarza`,'secondary'):backButton(p.type==='group'?'group':'personal')}<div class="eyebrow">${fromCalendar?'PLAN Z KALENDARZA':'EDYTOR PLANU'}</div><h1>${findPlan(p.id)?'Edytuj trening':'Nowy trening'}</h1><p class="sub">${fromCalendar?'Rozpisz ćwiczenia na '+fmtDate(p.date)+'. Zapis doda plan i trening do kalendarza. Uczestników nie musisz teraz przypisywać.':newDraftKey?'Szkic zapisuje się na tym telefonie. Wybierz „Zapisz trening”, żeby dodać go do planów.':'Zapisz plan — będzie dostępny bez internetu.'}</p><div class="card">
${input('Nazwa treningu','p-name',p.name,'text','data-draft="name" placeholder="np. Środa — kalistenika" maxlength="100"')}
<div class="two-fields"><div class="field"><label for="p-type">Rodzaj treningu</label><select id="p-type" data-draft="type" ${fromCalendar?'disabled':''}><option value="group" ${!isPersonal?'selected':''}>Grupowy</option><option value="personal" ${isPersonal?'selected':''}>Indywidualny</option></select></div>${input('Data','p-date',p.date,'date','data-draft="date"'+(fromCalendar?' readonly':''))}</div>
${isPersonal?`<div class="field"><label for="p-client">Podopieczny (opcjonalnie)</label><select id="p-client" data-draft="clientId"><option value="" ${!addingClientInline&&!p.clientId?'selected':''}>Bez przypisanej osoby</option>${data.clients.map(c=>`<option value="${esc(c.id)}" ${!addingClientInline&&p.clientId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}<option value="__new__" ${addingClientInline?'selected':''}>＋ Dodaj nową osobę…</option></select></div>${addingClientInline?`<div class="field"><label for="p-client-new">Imię i nazwisko nowej osoby</label><input id="p-client-new" type="text" value="${esc(p.inlineClientName||'')}" maxlength="100" autocomplete="name" placeholder="np. Jan Kowalski"><div style="margin-top:9px">${btn('add-client-inline',`${ico('plus')} Dodaj i przypisz do treningu`,'secondary')}</div><p class="footnote" style="margin:8px 0 0">Możesz też po prostu wpisać nazwisko i zapisać trening.</p></div>`:''} `:''}
</div>
<details class="details-box"><summary>${ico('check')} Rozgrzewka <span class="tag">opcjonalnie ${ico('down')}</span></summary><div class="details-inner"><div class="switch-row"><span>Uwzględnij rozgrzewkę w planie</span><input class="switch" aria-label="Rozgrzewka włączona" type="checkbox" data-draft="warmup.enabled" ${p.warmup.enabled?'checked':''}></div><div class="field" style="margin-bottom:0"><label>Notatka (nieobowiązkowa)</label><textarea rows="2" data-draft="warmup.notes" placeholder="Wpisz uwagi do rozgrzewki (opcjonalnie)">${esc(p.warmup.notes)}</textarea></div></div></details>
<div class="section-title">GŁÓWNY PLAN ĆWICZEŃ</div>${p.exercises.map(exerciseEdit).join('')}${btn('add-ex',`${ico('plus')} Dodaj ćwiczenie`,'secondary full')}
<div class="section-title">TIMER / TABATA</div><div class="card"><div class="switch-row"><div><strong>Użyj Tabaty</strong><div class="sub">Można wyłączyć i korzystać z samej listy</div></div><input class="switch" aria-label="Tabata włączona" type="checkbox" data-draft="tabata.enabled" ${p.tabata.enabled?'checked':''}></div><div class="two-fields">${numberField('Praca (sek.)','tabata.work',p.tabata.work,5,600)}${numberField('Przerwa (sek.)','tabata.rest',p.tabata.rest,0,600)}${numberField('Liczba obwodów','tabata.rounds',p.tabata.rounds,1,20)}${numberField('Przerwa między obwodami (sek.)','tabata.between',p.tabata.between,0,1800)}${numberField('Przygotowanie (sek.)','tabata.prep',p.tabata.prep,0,120)}</div><p class="footnote" style="margin-bottom:0">Obwód: każdy uczestnik wykonuje wszystkie stanowiska. Po ostatnim ćwiczeniu zamiast zwykłej przerwy jest przerwa między obwodami. Po ostatnim obwodzie timer kończy pracę.</p></div>
<details class="details-box"><summary>${ico('check')} Rozciąganie <span class="tag">opcjonalnie ${ico('down')}</span></summary><div class="details-inner"><div class="switch-row"><span>Uwzględnij rozciąganie</span><input class="switch" type="checkbox" aria-label="Rozciąganie włączone" data-draft="cooldown.enabled" ${p.cooldown.enabled?'checked':''}></div><div class="field" style="margin-bottom:0"><label>Notatka (nieobowiązkowa)</label><textarea rows="2" data-draft="cooldown.notes">${esc(p.cooldown.notes)}</textarea></div></div></details>
${btn('save-plan',`${ico('check')} ${fromCalendar?'Zapisz plan i trening w kalendarzu':'Zapisz trening'}`,'full big')}
${newDraftKey?`<div style="margin-top:10px">${btn('discard-draft',`${ico('trash')} Usuń szkic`,'minor full')}</div>`:''}`; }
function numberField(label,path,value,min,max){return `<div class="field"><label>${label}</label><input type="number" inputmode="numeric" data-draft="${path}" min="${min}" max="${max}" value="${esc(value)}"></div>`;}
function clientsView(){let arr=[...data.clients].sort((a,b)=>a.name.localeCompare(b.name,'pl'));return `<div class="title-row"><div><div class="eyebrow">TRENINGI INDYWIDUALNE</div><h1>Podopieczni</h1><div class="sub">Wyniki, notatki i historia każdej osoby</div></div></div>${btn('new-client',`${ico('plus')} Dodaj podopiecznego`,'full')}
<div class="section-title">KARTOTEKI · ${arr.length}</div>${arr.length?arr.map(c=>`<div class="card compact"><button class="list-card" data-action="open-client" data-id="${esc(c.id)}"><span class="list-icon">${ico('user')}</span><span class="grow"><h3>${esc(c.name)}</h3><p>${c.progress?.length||0} wpisów postępów · ${data.logs.filter(l=>l.clientId===c.id).length} treningów</p></span>${ico('arrow')}</button></div>`).join(''):'<div class="card empty">'+ico('users')+'<strong>Nie ma jeszcze podopiecznych</strong><p>Dodaj osobę, by prowadzić jej notatki.</p></div>'}<p class="footnote">Dane podopiecznych pozostają tylko w pamięci tego urządzenia. Nie są wysyłane na GitHub ani do chmury.</p>`;}
const progressDrafts=new Map();let progressWriteBusy=false;
function progressForm(c){
 const d=progressDrafts.get(c.id)||{};
 return '<div class="card" id="inline-progress"><div class="field"><label for="inline-progress-note">Notatka trenera</label><textarea id="inline-progress-note" data-progress-field="note" rows="3" placeholder="Co się poprawiło? Co ćwiczyć dalej?">'+esc(d.note||'')+'</textarea></div>'+input('Ćwiczenie / umiejętność (opcjonalnie)','inline-progress-exercise',d.exercise||'','text','data-progress-field="exercise" placeholder="np. Podciąganie, front lever"')+input('Wynik (opcjonalnie)','inline-progress-result',d.result||'','text','data-progress-field="result" placeholder="np. 8 powtórzeń, 15 s, 30 kg"')+btn('save-inline-progress',ico('check')+' Zapisz wpis','full','data-id="'+esc(c.id)+'"')+'</div>';
}
function clientView(){let c=findClient(clientId);if(!c)return `<div class="card empty">Nie znaleziono osoby.</div>`;let plans=data.plans.filter(p=>p.clientId===c.id).sort((a,b)=>b.date.localeCompare(a.date)), logs=data.logs.filter(l=>l.clientId===c.id).sort((a,b)=>b.timestamp-a.timestamp);return `${backButton('clients')}<div class="plan-top"><span class="chip">${ico('user')} PODOPIECZNY</span><h1>${esc(c.name)}</h1>${c.notes?`<p class="sub" style="white-space:pre-wrap">${esc(c.notes)}</p>`:''}<div class="row wrap">${btn('edit-client',`${ico('edit')} Edytuj dane`,'secondary','data-id="'+esc(c.id)+'"')}${btn('add-progress',`${ico('plus')} Dodaj postęp`,'','data-id="'+esc(c.id)+'"')}</div></div>
${billingView(c)}<div class="section-title">POSTĘPY I NOTATKI · ${(c.progress||[]).length}</div>${progressForm(c)}${(c.progress||[]).length?[...c.progress].sort((a,b)=>b.timestamp-a.timestamp).map(x=>`<div class="card"><div class="row between"><strong>${esc(x.exercise||'Notatka trenera')}</strong><button class="mini-ico" data-action="delete-progress" data-id="${esc(c.id)}" data-progress="${esc(x.id)}" aria-label="Usuń wpis">${ico('trash')}</button></div><div class="small muted">${new Date(x.timestamp).toLocaleDateString('pl-PL')}</div>${x.result?`<div class="tag" style="margin:8px 0">${esc(x.result)}</div>`:''}${x.note?`<p style="white-space:pre-wrap;margin:7px 0 0">${esc(x.note)}</p>`:''}</div>`).join(''):'<div class="card empty">Nie zapisano jeszcze postępów.</div>'}
<div class="section-title">PLANY TEJ OSOBY · ${plans.length}</div>${btn('new-plan',`${ico('plus')} ${newPlanLabel('personal',c.id,'Nowy plan dla tej osoby')}`,'secondary full','data-type="personal" data-client="'+esc(c.id)+'"')}${plans.map(planCard).join('')}
<div class="section-title">WYKONANE TRENINGI · ${logs.length}</div>${logs.slice(0,10).map(l=>`<div class="card"><strong>${esc(l.name)}</strong><div class="sub">${new Date(l.timestamp).toLocaleDateString('pl-PL')}</div></div>`).join('')}${btn('delete-client',`${ico('trash')} Usuń kartotekę`,'minor full','data-id="'+esc(c.id)+'"')}`;}
function historyView(){
 const entries=[...data.logs].sort((a,b)=>b.timestamp-a.timestamp);
 return `<div class="title-row"><div><div class="eyebrow">DZIENNIK TRENINGÓW</div><h1>Historia</h1><div class="sub">Dotknij treningu, żeby zobaczyć szczegóły i zapisać kopię.</div></div></div>${entries.length?entries.map(l=>{
  const person=findClient(l.clientId);
  return `<div class="card"><div class="row between"><button type="button" class="list-card grow" style="padding:0;overflow-wrap:anywhere" data-action="open-log" data-id="${esc(l.id)}"><span class="list-icon">${ico(l.type==='group'?'users':'user')}</span><span class="grow"><strong>${esc(l.name||'Trening bez nazwy')}</strong><span class="sub" style="display:block">${esc(logDate(l))} · ${l.type==='group'?'grupowy':'indywidualny'}</span>${person?`<span class="sub" style="display:block">${esc(person.name)}</span>`:''}</span>${ico('arrow')}</button><button type="button" class="mini-ico" data-action="delete-log" data-id="${esc(l.id)}" aria-label="Usuń wpis historii" style="flex:none">${ico('trash')}</button></div><div class="top-progress"><span>${esc(l.exerciseCount)} ćw.</span><span>${l.usedTabata?'Z Tabatą':'Bez Tabaty'}</span></div></div>`;
 }).join(''):`<div class="card empty">${ico('history')}<strong>Historia jest pusta</strong><p>Po treningu wybierz „Zapisz jako wykonany”.</p></div>`}`;
}
function historyDetailView(){
 const l=findLog(logId);
 if(!l)return `${backButton('history')}<div class="card empty">Nie znaleziono wpisu historii.</div>`;
 const p=planFromLog(l), snapshot=hasLogSnapshot(l), person=findClient(l.clientId), group=l.type==='group', t=p?.tabata;
 const attrs='data-id="'+esc(l.id)+'"';
 return `${backButton('history')}<div class="eyebrow">HISTORIA TRENINGU</div>
 <div class="plan-top"><span class="chip">${ico(group?'users':'user')} ${group?'GRUPOWY':'INDYWIDUALNY'}</span><h1>${esc(l.name||'Trening bez nazwy')}</h1>
 <p class="sub">Wykonano ${esc(logDate(l))}${person?' · '+esc(person.name):''}</p>
 ${p?btn('clone-log',`${ico('copy')} ${snapshot?'Powiel trening':'Powiel aktualny plan'}`,'secondary',attrs):''}</div>
 ${!snapshot?`<div class="card"><strong>${p?'Podgląd aktualnego planu':'Brak szczegółów treningu'}</strong><p class="sub" style="margin-bottom:0">${p?'Ten starszy wpis nie zawiera zapisanej listy ćwiczeń. Poniżej aktualna wersja planu.':'Ten starszy wpis nie zawiera listy ćwiczeń, a powiązany plan nie jest dostępny. Zachowało się tylko podsumowanie.'}</p></div>`:''}
 ${p?planExercises(p,group):`<div class="card"><strong>Podsumowanie</strong><div class="top-progress"><span>${esc(l.exerciseCount)} ćw.</span><span>${l.usedTabata?'Z Tabatą':'Bez Tabaty'}</span></div></div>`}
 ${p?`<div class="card"><div class="row between"><h3 style="margin:0">${ico('timer')} Tabata</h3><span class="chip">${t?.enabled?'WŁĄCZONA':'WYŁĄCZONA'}</span></div>${t?.enabled?`<p class="sub" style="margin-bottom:0">${esc(t.work)} s pracy · ${esc(t.rest)} s przerwy · Obwody: ${esc(t.rounds)}<br>${esc(t.between)} s między obwodami · ${esc(t.prep)} s przygotowania</p>`:''}</div>`:''}`;
}
function cueToggle(key,title,description){
 return `<div class="switch-row"><div class="grow"><strong>${esc(title)}</strong><div class="sub">${esc(description)}</div></div><input type="checkbox" class="switch" data-setting="${key}" aria-label="${esc(title)}" ${data.settings[key]?'checked':''}></div>`;
}
function settingsTile(id,icon,title,body,badge=''){
 return `<details class="card settings-tile" id="${id}">
  <summary><span class="settings-tile-icon">${ico(icon)}</span><span class="settings-tile-title">${esc(title)}</span>${badge}<span class="settings-tile-chevron">${ico('down')}</span></summary>
  <div class="settings-tile-body">${body}</div>
 </details>`;
}
function settingsView(){
 const volume=cueVolumeValue(data.settings.cueVolume);
 return `${backButton('home')}
 <div class="title-row"><div><h1>Ustawienia</h1><div class="sub">Dźwięki i wibracje Tabaty</div></div></div>
 ${settingsTile('volume-tile','sound','Głośność sygnałów Tabaty',`
  <input type="range" id="cue-volume" min="0" max="${MAX_CUE_VOLUME}" step="5" value="${volume}" aria-label="Głośność sygnałów Tabaty" aria-valuetext="${volume}%" aria-describedby="cue-volume-help">
  <div class="cue-volume-scale" aria-hidden="true"><span>0%</span><span>100%</span><span>200%</span><span>300%</span><span>${MAX_CUE_VOLUME}%</span></div>
  <p class="sub" id="cue-volume-help">Nagrania są normalizowane, a wyższe ustawienia zwiększają ich głośność z ograniczeniem szczytów. Spotify ma osobną głośność.</p>
  ${btn('preview-cue-volume',`${ico('play')} Odsłuchaj`,'secondary full')}
  ${btn('preview-transition',`${ico('play')} Test końca i startu`,'secondary full')}
  <p class="sub">Włącz Spotify i ustaw głośność muzyki jak na zajęciach. Test odtworzy sygnał końca, następnie startu.</p>
 `,`<span class="pill" id="cue-volume-value">${volume}%</span>`)}
 ${settingsTile('sound-switches','settings','Dźwięki i wibracje',`
  ${cueToggle('sound','Dźwięki','Włącz lub wycisz wszystkie sygnały treningowe.')}
  ${cueToggle('vibration','Wibracje','Działają niezależnie od dźwięków, jeśli pozwala na to Android.')}
 `)}
 ${settingsTile('sound-cues','timer','Poszczególne sygnały',`
  <p class="sub">Zostają wyłącznie wybrane nagrania. Wyłączony sygnał nie zostanie zastąpiony innym.</p>
  ${cueToggle('cuePrep','Przygotowanie · 10–1','Głosowe odliczanie przed rozpoczęciem treningu.')}
  ${cueToggle('cueGo','Start ćwiczenia · GO!','Sygnał na początku każdego ćwiczenia.')}
  ${cueToggle('cueEnd','Koniec ćwiczenia i zmiany stanowiska','Trzy krótkie piknięcia i długi sygnał końcowy.')}
  ${cueToggle('cueTicks','Tykanie zegara','Podczas zmiany stanowiska i przerw między obwodami.')}
  ${cueToggle('cueBetween','Koniec przerwy między obwodami · 10–1','Głosowe odliczanie ostatnich 10 sekund.')}
  ${cueToggle('cueFinish','Koniec całego treningu','Zaakceptowana melodyjna fanfara.')}
 `)}
 ${settingsTile('backup-tile','offline','Kopia zapasowa',`
  <p class="sub">Plany, historia i kartoteki są zapisane na tym telefonie. Eksportuj kopię przed zmianą urządzenia lub usunięciem danych przeglądarki.</p>
  <div class="row wrap">${btn('export',`${ico('download')} Eksportuj kopię`,'secondary')}${btn('import',`${ico('upload')} Przywróć kopię`,'secondary')}</div>
  <input type="file" accept=".json,application/json" id="import-file" hidden>
  <p class="footnote">Plik JSON może zawierać dane podopiecznych — przechowuj go bezpiecznie.</p>
 `)}
 <p class="footnote">Ustawienia dźwięku zapisują się automatycznie. Kopię zapasową warto regularnie zapisywać poza telefonem.</p>`;
}
function durationPhases(p){let tab=p.tabata,phase=[];const n=Math.max(1,p.exercises.length),r=asNum(tab.rounds,2,1,20),work=asNum(tab.work,60,5,600),rest=asNum(tab.rest,40,0,600),between=asNum(tab.between,120,0,1800),prep=asNum(tab.prep,10,0,120);if(prep)phase.push({kind:'prep',label:'Przygotowanie',sec:prep,round:0,station:0});for(let round=1;round<=r;round++){for(let station=1;station<=n;station++){phase.push({kind:'work',label:p.type==='group'?'ĆWICZENIE':'PRACA',sec:work,round,station});if(station<n&&rest>0)phase.push({kind:'rest',label:'ZMIANA STANOWISKA',sec:rest,round,station});}if(round<r&&between>0)phase.push({kind:'between',label:'PRZERWA MIĘDZY OBWODAMI',sec:between,round,station:n});}return phase;}
function timerView(){if(!timer)return '<div class="card empty">Timer jest niedostępny.</div>';let p=findPlan(timer.planId),ph=timer.phases[timer.idx],done=timer.idx>=timer.phases.length;if(!p){return '<div class="card empty">Nie znaleziono planu timera.</div>';}let n=p.exercises.length,sec=done?0:Math.max(0,Math.ceil(timer.remainingMs/1000));let ratio=done?0:Math.max(0,Math.min(100,timer.remainingMs/(ph.sec*1000)*100));return `<div class="row between" style="margin-bottom:11px"><button class="back" data-action="timer-exit">${ico('back')} Zakończ timer</button><span class="chip">${ico('offline')} OFFLINE</span></div><div class="timer-screen"><div class="timer-hero ${done?'done':ph?.kind!=='work'?'rest':''}"><div class="eyebrow">SPARROW / ${esc(p.name)}</div><div class="timer-phase" id="timer-phase">${done?'TRENING ZAKOŃCZONY':esc(ph.label)}</div><div class="timer-number" id="timer-count" role="timer" aria-live="off">${fmtTime(sec)}</div><div class="timer-meta" id="timer-meta">${done?'Wszystkie obwody zakończone':ph.kind==='prep'?'Zajmijcie stanowiska':ph.kind==='between'?`Obwód ${ph.round} zakończony`:`Obwód ${ph.round}/${p.tabata.rounds} · Zmiana ${ph.station}/${n}`}</div><div class="timer-progress"><div class="timer-fill" id="timer-fill" style="width:${ratio}%"></div></div><div class="sub">${done?'Świetna robota!':timer.running?'Odliczanie trwa': 'Pauza'}</div></div>
${done?`${btn('timer-complete',`${ico('check')} Zapisz wykonany trening`,'full big')}<div style="height:12px"></div>${btn('timer-exit',`Wróć do planu`,'secondary full')}`:`<div class="timer-controls">${btn('timer-backphase',`${ico('back')} Wstecz`,'secondary')}${btn('timer-toggle',`${ico(timer.running?'pause':'play')} ${timer.running?'Pauza':'Wznów'}`,'')}${btn('timer-next',`Dalej ${ico('skip')}`,'secondary')}</div>${timerExerciseList(p,ph)}<div class="timer-info"><div><span>Obwód</span><strong>${ph.round||'—'} / ${p.tabata.rounds}</strong></div><div><span>Stanowisko</span><strong>${ph.station||'—'} / ${n}</strong></div></div><div class="card"><div class="row between"><strong>${ico('sound')} Sygnały</strong><span class="data-tag" id="timer-audio-state">${data.settings.sound?'włączone':'wyłączone'}</span></div><p class="sub" id="timer-audio-warning" hidden>Android wstrzymał dźwięk. Wróć do SPARROW lub dotknij ekranu, aby wznowić.</p><p class="sub" style="margin:8px 0 0">${p.type==='group'?'Każdy uczestnik przechodzi na kolejne stanowisko po sygnale. Numer oznacza aktualną zmianę, nie ćwiczenie konkretnej osoby.':`Aktualne ćwiczenie: ${esc(p.exercises[Math.max(0,(ph.station||1)-1)]?.name||'—')}`}</p></div>`}</div>`;}
function timerExerciseList(p,ph){
 const n=p.exercises.length,active=ph.kind==='work'?ph.station:ph.kind==='rest'?Math.min(n,ph.station+1):1,completed=ph.kind==='between'?n:ph.kind==='rest'?ph.station:ph.kind==='work'?ph.station-1:0;
 return '<div class="card timer-exercises"><div class="row between"><strong>'+ico('clipboard')+' Lista ćwiczeń</strong><span class="chip">'+(ph.kind==='work'?'OBWÓD '+ph.round:ph.kind==='between'?'ZMIANA OBWODU':'PRZYGOTOWANIE')+'</span></div><div class="timer-ex-scroll">'+p.exercises.map((ex,i)=>'<div class="timer-ex-row '+(i+1===active?'current':i+1<=completed?'finished':'')+'"><span class="timer-ex-index">'+(i+1<=completed&&i+1!==active?ico('check'):i+1)+'</span><strong>'+esc(ex.name||'Ćwiczenie '+(i+1))+'</strong>'+(i+1===active?'<span class="timer-ex-state">'+(ph.kind==='work'?'TRWA':'NASTĘPNE')+'</span>':'')+'</div>').join('')+'</div>'+(p.type==='group'?'<p class="sub">W obwodzie stacyjnym wyróżniona pozycja to kolejna zmiana; uczestnicy mogą zaczynać na różnych stanowiskach.</p>':'')+'</div>';
}
// Calendar and attendance are local, included in the existing backup.
let calendarDay=today(),calendarMonth=calendarDay.slice(0,7),calendarEventId=null;
const isoDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dateFromISO=s=>new Date(s+'T12:00:00');
const monthLast=s=>{const [y,m]=s.split('-').map(Number);return isoDate(new Date(y,m,0,12));};
const passMonthEnd=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return '';const [y,m,d]=s.split('-').map(Number);return isoDate(new Date(y,m,Math.min(d,new Date(y,m+1,0,12).getDate()),12));};
function updatePassDates(t){const paid=$('#pass-paid'),start=$('#pass-start'),end=$('#pass-end');if(!paid||!start||!end)return;if(t.id==='pass-start'){start.dataset.manual='1';return;}if(t.id==='pass-end'){end.dataset.manual='1';return;}if(t.id==='pass-paid'&&paid.value){if(!start.dataset.manual)start.value=paid.value;if(!end.dataset.manual)end.value=passMonthEnd(paid.value);}}
const findEvent=id=>data.events.find(e=>e.id===id);
const paymentLabel=m=>({multisport:'MultiSport',pass:'Karnet',single:'Jednorazowe',unset:'Nie ustawiono'}[m]||'Nie ustawiono');
function calendarPassUses(id){return data.events.reduce((sum,e)=>sum+(e.attendance||[]).filter(a=>a.passId===id).length,0);}
function passById(id){for(const c of data.clients){const p=(c.passes||[]).find(x=>x.id===id);if(p)return p;}return null;}
function manualPassUses(p){return p?asNum(p.manualUsed,0,0,p.limit):0;}
function usedPass(id){return calendarPassUses(id)+manualPassUses(passById(id));}
function manualPassTarget(p,n){
 const linked=calendarPassUses(p.id),used=linked+manualPassUses(p);
 if(!Number.isInteger(n)||n<1||n>p.limit)return null;
 const target=n===used&&n>linked?n-1:n;
 return target<linked?null:target-linked;
}
function manualPassForDate(c,day){return (c.passes||[]).filter(p=>p.start<=day&&p.end>=day&&manualPassUses(p)>0).sort((a,b)=>a.end.localeCompare(b.end))[0];}
let passWriteBusy=false;
function availablePass(c,day){return (c.passes||[]).filter(p=>p.start<=day&&p.end>=day&&usedPass(p.id)<p.limit).sort((a,b)=>a.end.localeCompare(b.end))[0];}
function billingView(c){
 const method=c.billing||'unset',passes=[...(c.passes||[])].sort((a,b)=>b.start.localeCompare(a.start)),visits=data.events.flatMap(e=>(e.attendance||[]).filter(a=>a.clientId===c.id).map(a=>({event:e,record:a}))).sort((a,b)=>b.event.date.localeCompare(a.event.date));
 return '<div class="section-title">ROZLICZENIA I OBECNOŚCI</div><div class="card"><div class="field"><label for="billing-method">Sposób rozliczenia</label><select id="billing-method">'+['unset','multisport','pass','single'].map(m=>'<option value="'+m+'" '+(m===method?'selected':'')+'>'+paymentLabel(m)+'</option>').join('')+'</select></div>'+btn('billing-save','Zapisz sposób rozliczenia','secondary full','data-id="'+esc(c.id)+'"')+'<div class="section-title">KARNETY / WPŁATY</div>'+btn('pass-new',ico('plus')+' Dodaj opłacony karnet','full','data-id="'+esc(c.id)+'"')+(passes.length?passes.map(p=>{const used=usedPass(p.id),remaining=Math.max(0,p.limit-used),status=today()>p.end?'Wygasł':today()<p.start?'Przyszły':remaining?'Aktywny':'Wykorzystany';return '<div class="pass-record"><div class="row between"><strong>'+esc(p.amount)+' zł · '+status+'</strong><span class="chip">'+remaining+'/'+p.limit+' pozostało</span></div><div class="sub">'+fmtDate(p.start)+' – '+fmtDate(p.end)+' · wpłata '+fmtDate(p.paidDate)+'</div><div class="pass-dots">'+Array.from({length:p.limit},(_,i)=>'<button type="button" class="'+(i<used?'used':'')+'" data-action="pass-mark" data-id="'+esc(c.id)+'" data-pass="'+esc(p.id)+'" data-entry="'+(i+1)+'" aria-label="Wejście '+(i+1)+(i<used?', wykorzystane':', dostępne')+'" aria-pressed="'+(i<used)+'">'+(i+1)+'</button>').join('')+'</div><p class="sub pass-hint">Dotknij numeru, aby ustawić wykorzystane wejścia. Dotknij ostatniego zielonego, aby je cofnąć.</p>'+((calendarPassUses(p.id)||manualPassUses(p))?'<p class="sub pass-hint">Z kalendarza: '+calendarPassUses(p.id)+' · ręcznie: '+manualPassUses(p)+'</p>':'')+(!used?btn('pass-remove','Usuń błędny wpis','secondary','data-id="'+esc(c.id)+'" data-pass="'+esc(p.id)+'"'):'')+'</div>';}).join(''):'<p class="sub">Brak zapisanych wpłat.</p>')+'<div class="section-title">HISTORIA OBECNOŚCI · '+visits.length+'</div>'+visits.map(v=>'<div class="row between pass-visit"><span>'+fmtDate(v.event.date)+' · '+esc(v.event.title)+'</span><span class="chip">'+paymentLabel(v.record.method)+'</span></div>').join('')+'</div>';
}
function calendarView(){
 const [y,m]=calendarMonth.split('-').map(Number),first=new Date(y,m-1,1,12),offset=(first.getDay()+6)%7,days=new Date(y,m,0).getDate(),events=data.events.filter(e=>e.date===calendarDay).sort((a,b)=>a.time.localeCompare(b.time)),label=first.toLocaleDateString('pl-PL',{month:'long',year:'numeric'});
 const monthPaid=data.clients.flatMap(c=>c.passes||[]).filter(p=>p.paidDate?.startsWith(calendarMonth)).reduce((sum,p)=>sum+Number(p.amount||0),0);
 const current=findEvent(calendarEventId);
 return '<div class="title-row"><div><div class="eyebrow">ORGANIZER TRENERA</div><h1>Kalendarz</h1><div class="sub">Zajęcia i obecności</div></div></div><div class="card"><div class="row between"><button class="mini-ico" data-action="cal-prev" aria-label="Poprzedni miesiąc">'+ico('back')+'</button><strong class="calendar-label">'+esc(label)+'</strong><button class="mini-ico" data-action="cal-next" aria-label="Następny miesiąc">'+ico('arrow')+'</button></div><div class="cal-grid">'+['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(d=>'<span class="cal-weekday">'+d+'</span>').join('')+Array.from({length:offset},()=>'<span></span>').join('')+Array.from({length:days},(_,i)=>{const d=calendarMonth+'-'+String(i+1).padStart(2,'0'),count=data.events.filter(e=>e.date===d).length;return '<button class="cal-day '+(d===calendarDay?'selected ':'')+(d===today()?'is-today':'')+'" data-action="cal-day" data-id="'+d+'">'+(i+1)+(count?'<i></i>':'')+'</button>';}).join('')+'</div>'+btn('cal-today','Dzisiaj','secondary full')+'</div><div class="section-title">'+fmtDate(calendarDay)+'</div>'+btn('event-new',ico('plus')+' Zaplanuj trening','full')+(events.length?events.map(e=>'<div class="card"><div class="row between"><div><strong>'+esc(e.time)+' · '+esc(e.title)+'</strong><div class="sub">'+(e.type==='personal'?'Indywidualny':'Grupowy')+' · '+(e.attendance||[]).length+' obecnych</div></div><button class="mini-ico" data-action="event-edit" data-id="'+esc(e.id)+'" aria-label="Edytuj">'+ico('edit')+'</button></div><div class="row wrap">'+btn('event-attendance','Obecności','secondary','data-id="'+esc(e.id)+'"')+(findPlan(e.planId)?btn('open-plan','Otwórz plan','secondary','data-id="'+esc(e.planId)+'"'):'')+(findPlan(e.planId)?.tabata?.enabled?btn('start-timer',ico('play')+' Tabata','','data-id="'+esc(e.planId)+'"'):'')+'</div></div>').join(''):'<div class="card empty">Brak treningów w tym dniu.</div>')+(current&&current.date===calendarDay?attendanceView(current):'')+'<div class="card"><span class="sub">Wpłaty za karnety w tym miesiącu</span><h2>'+monthPaid.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})+' zł</h2></div>';
}
function attendanceView(e){
 const records=e.attendance||[],clients=[...data.clients].sort((a,b)=>a.name.localeCompare(b.name,'pl'));
 return '<div class="card"><div class="row between"><h3>Obecności · '+esc(e.title)+'</h3><button class="mini-ico" data-action="event-attendance-close" aria-label="Zamknij">'+ico('close')+'</button></div><p class="sub">Zaznaczenie obecności wykorzystuje jedno wejście z ważnego karnetu. Ponowne naciśnięcie cofa wpis.</p>'+(clients.length?clients.map(c=>{const a=records.find(x=>x.clientId===c.id),pass=availablePass(c,e.date),manual=manualPassForDate(c,e.date),method=c.billing||'unset',status=a?paymentLabel(a.method):method==='pass'?(manual?'Ręczne wejście do powiązania':pass?'Pozostało '+(pass.limit-usedPass(pass.id))+'/'+pass.limit:'Brak ważnego karnetu'):paymentLabel(method);return '<button class="attendance-row '+(a?'checked':'')+'" data-action="attendance-toggle" data-id="'+esc(e.id)+'" data-client="'+esc(c.id)+'"><span class="attendance-check">'+(a?'✓':'＋')+'</span><span><strong>'+esc(c.name)+'</strong><small>'+esc(status)+'</small></span></button>';}).join(''):'<p class="sub">Dodaj uczestników w zakładce Osoby.</p>')+'</div>';
}
function openLocalModal(m){rememberRoute();modal=m;pushRoute();render();}
function localModal(title,body){return '<div class="modal-wrap"><div class="modal" role="dialog" aria-modal="true"><div class="row between"><h2>'+esc(title)+'</h2><button class="mini-ico" data-action="close-modal" aria-label="Zamknij">'+ico('close')+'</button></div>'+body+'</div></div>';}
function calendarEventForm(){
 return {eventId:modal?.eventId||null,title:$('#event-title').value.trim(),date:$('#event-date').value,time:$('#event-time').value,type:$('#event-type').value,planId:$('#event-plan').value,weeks:asNum($('#event-weeks')?.value||1,1,1,12)};
}
function validEventForm(f){
 const e=findEvent(f.eventId);
 if(!f.title||!f.date||!f.time){notify('Uzupełnij nazwę, datę i godzinę.');return false;}
 if(f.eventId&&!e){notify('Nie znaleziono treningu.');return false;}
 if(e?.attendance?.length&&f.date!==e.date){notify('Nie zmieniaj daty po zapisaniu obecności. Najpierw cofnij obecności.');return false;}
 return true;
}
function startCalendarPlan(){
 const f=calendarEventForm();
 const previous=modal?.form?.planId||findEvent(f.eventId)?.planId||'';
 f.planId=previous;
 if(!validEventForm(f)){$('#event-plan').value=previous;return;}
 const p=newPlan(f.type);p.name=f.title;p.date=f.date;p.calendarEventDraft=f;
 draft=p;planId=p.id;page='edit';modal=null;newDraftKey=null;addingClientInline=false;
 replaceRoute();render();window.scrollTo(0,0);
}
function cancelCalendarPlan(){
 if(!draft?.calendarEventDraft)return;
 if(!confirm('Porzucić niezapisany nowy plan i wrócić do planowania treningu?'))return;
 const f=draft.calendarEventDraft;
 draft=null;newDraftKey=null;addingClientInline=false;page='calendar';modal={kind:'event',eventId:f.eventId,form:f};
 replaceRoute();render();
}
function assignCalendarPlan(f,plan){
 const e=findEvent(f.eventId),oldEvents=structuredClone(data.events),created=[];
 if(e){Object.assign(e,{title:f.title,date:f.date,time:f.time,type:f.type,planId:plan.id});}
 else for(let i=0;i<f.weeks;i++){
  const d=dateFromISO(f.date);d.setDate(d.getDate()+i*7);const date=isoDate(d);
  let id=plan.id;
  if(i>0){const copy=structuredClone(plan);copy.id=uid();copy.date=date;copy.exercises=copy.exercises.map(x=>({...x,id:uid()}));data.plans.push(copy);created.push(copy.id);id=copy.id;}
  data.events.push({id:uid(),title:f.title,date,time:f.time,type:f.type,planId:id,attendance:[]});
 }
 return {oldEvents,created};
}
function calendarModal(){
 const e=findEvent(modal.eventId),f=modal.form||e||{},day=f.date||calendarDay,planOptions='<option value="">Bez planu</option><option value="__new__">＋ Nowy plan – rozpisz ćwiczenia</option>'+data.plans.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===f.planId?'selected':'')+'>'+esc(p.name||'Plan bez nazwy')+'</option>').join('');
 return localModal(e?'Edytuj trening':'Zaplanuj trening',input('Nazwa zajęć','event-title',f.title||'Trening grupowy')+input('Data','event-date',day,'date')+input('Godzina','event-time',f.time||'17:30','time')+'<div class="field"><label>Rodzaj treningu</label><select id="event-type"><option value="group">Grupowy</option><option value="personal" '+(f.type==='personal'?'selected':'')+'>Indywidualny</option></select></div><div class="field"><label for="event-plan">Przypisany plan</label><select id="event-plan">'+planOptions+'</select><p class="sub">Wybierz gotowy plan lub rozpisz nowy na ten dzień. Obecności uzupełnisz na zajęciach.</p></div>'+(!e?input('Powtarzaj co tydzień (liczba tygodni)','event-weeks',f.weeks||1,'number','min="1" max="12"'):'')+btn('event-save','Zapisz trening','full')+(e?btn('event-delete','Usuń trening','secondary full','data-id="'+esc(e.id)+'"'):''));
}
function passModal(c){return localModal('Nowy opłacony karnet',input('Kwota (zł)','pass-amount',100,'number','min="0" step="0.01"')+input('Liczba wejść','pass-limit',4,'number','min="1" max="30"')+input('Data wpłaty','pass-paid',today(),'date')+input('Ważny od','pass-start',today(),'date')+input('Ważny do (włącznie)','pass-end',passMonthEnd(today()),'date')+'<p class="sub">Domyślnie miesiąc od daty wpłaty. Możesz zmienić daty.</p>'+btn('pass-save','Zapisz wpłatę i karnet','full','data-id="'+esc(c.id)+'"'));}
function renderModal(){if(!modal)return '';let c=modal.clientId?findClient(modal.clientId):null;
if(modal.kind==='event')return calendarModal();
 if(modal.kind==='pass'&&c)return passModal(c);
 if(modal.kind==='client'){return `<div class="modal-wrap" id="modal-wrap"><div class="modal" role="dialog" aria-modal="true" aria-label="Podopieczny"><div class="row between"><h2>${c?'Edytuj kartotekę':'Nowy podopieczny'}</h2><button class="mini-ico" data-action="close-modal" aria-label="Zamknij">${ico('close')}</button></div>${input('Imię lub nazwa podopiecznego','client-name',c?.name||'','text','maxlength="100" placeholder="np. Jan Kowalski"') }<div class="field"><label>Notatki ogólne (opcjonalne)</label><textarea id="client-notes" rows="3" placeholder="Cel treningowy, wskazówki">${esc(c?.notes||'')}</textarea></div>${btn('save-client',`${ico('check')} Zapisz`,'full big')}</div></div>`;}
if(modal.kind==='progress'){return `<div class="modal-wrap" id="modal-wrap"><div class="modal" role="dialog" aria-modal="true" aria-label="Dodaj postęp"><div class="row between"><h2>Zapisz postęp</h2><button class="mini-ico" data-action="close-modal">${ico('close')}</button></div><p class="sub">${esc(c?.name)}</p>${input('Ćwiczenie / umiejętność','progress-exercise','','text','placeholder="np. Podciąganie, front lever"')} ${input('Wynik (opcjonalnie)','progress-result','','text','placeholder="np. 8 powtórzeń, 15 s, 30 kg"')}<div class="field"><label>Notatka trenera</label><textarea id="progress-note" rows="3" placeholder="Co się poprawiło? Co ćwiczyć dalej?"></textarea></div>${btn('save-progress',`${ico('check')} Dodaj wpis`,'full big')}</div></div>`;}
return '';}
function render(){let views={home:homeView,group:()=>listView('group'),personal:()=>listView('personal'),library:libraryView,plan:planView,edit:editorView,clients:clientsView,client:clientView,calendar:calendarView,history:historyView,'history-detail':historyDetailView,settings:settingsView,timer:timerView};$('#app').innerHTML=shell((views[page]||homeView)())+renderModal();updateOnline();const list=$('.timer-ex-scroll'),active=list?.querySelector('.current');if(list&&active)list.scrollTop=Math.max(0,active.offsetTop-list.offsetTop-list.clientHeight/2+active.clientHeight/2);}
function setField(root,path,v){let [a,b]=path.split('.');if(b){root[a]||={};root[a][b]=v;}else root[a]=v;}
function updateDraft(target){if(!draft||savingPlan)return;if(target.id==='p-client-new'){draft.inlineClientName=target.value;persistDraftChange();return;}let path=target.dataset.draft;if(path){let v=target.type==='checkbox'?target.checked:target.value;if(target.type==='number')v=asNum(v,0,0,1800);if(path==='clientId'&&v==='__new__')v='';setField(draft,path,v);}if(target.dataset.ex){let ex=draft.exercises.find(e=>e.id===target.dataset.ex);if(ex)ex[target.dataset.exKey]=target.value;}persistDraftChange();}
let savingSnapshot=false;
async function saveSnapshot(p){
 if(savingSnapshot)return false;
 savingSnapshot=true;
 try {
 const {name,type,date,clientId,exercises,warmup,cooldown,tabata}=p;
 const entry={id:uid(),planId:p.id,name,type,clientId:clientId||'',exerciseCount:exercises.length,usedTabata:!!tabata?.enabled,timestamp:Date.now(),
  snapshot:structuredClone({name,type,date,clientId,exercises,warmup,cooldown,tabata})};
 data.logs.push(entry);
 if(await save())return true;
 data.logs=data.logs.filter(l=>l.id!==entry.id);
 return false;
 } finally {savingSnapshot=false;}
}
let copyingPlan=false;
async function copyPlan(p){
 if(!p||copyingPlan)return;
 copyingPlan=true;
 try{
  const copy={...structuredClone(p),id:uid(),name:(p.name||'Trening')+' – kopia',date:today(),createdAt:Date.now(),updatedAt:Date.now(),demo:false};
  copy.clientId=findClient(copy.clientId)?copy.clientId:'';
  copy.exercises=copy.exercises.map(x=>({...x,id:uid()}));
  data.plans.push(copy);
  if(!await save()){data.plans=data.plans.filter(x=>x.id!==copy.id);return;}
  goto('plan',copy.id);
  notify('Utworzono kopię treningu.');
 }finally{copyingPlan=false;}
}
function downloadText(text,filename){let blob=new Blob([text],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);}
// SPARROW Sound Pack 1 — built-in Web Audio, works without downloading audio files.
// Individual cues are intentionally isolated to make swapping them for recorded sounds easy.

// Only SPARROW's cue sources connect to this output. Other apps' music is unaffected.
let cueMasterGain=null,cueMakeupGain=null;
function cueGainStages(volume){
 const linear=cueVolumeValue(volume)/100;
 return [linear===0?0:Math.min(3,linear*1.35),linear<=1?1:1+(linear-1)*.65];
}
function cueOutput(ctx){
 if(cueMasterGain)return cueMasterGain;
 const master=ctx.createGain(), compressor=ctx.createDynamicsCompressor(), makeup=ctx.createGain();
 const guardInput=ctx.createGain(), guard=ctx.createWaveShaper();
 const curve=new Float32Array(2049);
 for(let i=0;i<curve.length;i++){
  const x=8*i/(curve.length-1)-4, a=Math.abs(x);
  curve[i]=a<=.9?x:Math.sign(x)*(.9+.08*(1-Math.exp(-(a-.9)/.08)));
 }
 [master.gain.value,makeup.gain.value]=cueGainStages(data.settings.cueVolume);
 compressor.threshold.value=-15;compressor.knee.value=6;compressor.ratio.value=3;
 compressor.attack.value=.003;compressor.release.value=.10;
 guardInput.gain.value=.48;
 guard.curve=curve;
 master.connect(compressor);compressor.connect(makeup);makeup.connect(guardInput);guardInput.connect(guard);guard.connect(ctx.destination);
 cueMasterGain=master;cueMakeupGain=makeup;
 return master;
}
function applyCueVolume(){
 if(!cueMasterGain)return;
 const [before,after]=cueGainStages(data.settings.cueVolume),now=audioCtx.currentTime;
 cueMasterGain.gain.setTargetAtTime(before,now,.012);
 cueMakeupGain.gain.setTargetAtTime(after,now,.012);
}
function setCueVolume(input){
 const volume=cueVolumeValue(Number(input.value));
 data.settings.cueVolume=volume;
 input.setAttribute('aria-valuetext',volume+'%');
 const value=$('#cue-volume-value');
 if(value)value.textContent=volume+'%';
 applyCueVolume();
}
let volumePreviewId=0,volumePreviewSource=null;const transitionPreviewSources=new Set();
function stopVolumePreview(){
 volumePreviewId++;
 for(const source of transitionPreviewSources){try{source.stop();}catch(e){}}transitionPreviewSources.clear();
 const source=volumePreviewSource;
 volumePreviewSource=null;
 if(source){try{source.stop();}catch(e){}}
}
async function previewCueVolume(){
 stopVolumePreview();
 if(!data.settings.sound){notify('Najpierw włącz dźwięki Tabaty.');return;}
 if(cueVolumeValue(data.settings.cueVolume)===0){notify('Ustaw głośność powyżej 0%, żeby odsłuchać sygnał.');return;}
 const samples=[
  [data.settings.cueGo,loadGoSound,.82],
  [data.settings.cueEnd,loadEndWorkAudio,.95],
  [data.settings.cuePrep||data.settings.cueBetween,loadPrepVoice,1],
  [data.settings.cueFinish,loadFinishSound,.94],
  [data.settings.cueTicks,loadStationTicks,1.65]
 ];
 const sample=samples.find(([enabled])=>enabled);
 if(!sample){notify('Włącz przynajmniej jeden sygnał, żeby go odsłuchać.');return;}
 const id=volumePreviewId,ctx=ensureAudioContext();
 if(!ctx){notify('Ta przeglądarka nie obsługuje dźwięku.');return;}
 try {
  const [,loadSample,level]=sample;
  const [buffer]=await Promise.all([loadSample(),ctx.resume()]);
  if(id!==volumePreviewId||page!=='settings'||$('#volume-tile')?.open===false||!data.settings.sound||!cueVolumeValue(data.settings.cueVolume))return;
  const source=ctx.createBufferSource(),gain=ctx.createGain(),duration=Math.min(4,buffer.duration),start=ctx.currentTime+.012;
  source.buffer=buffer;gain.gain.value=level;
  if(buffer.duration>duration){
   gain.gain.setValueAtTime(level,start+duration-.065);
   gain.gain.linearRampToValueAtTime(0,start+duration);
  }
  source.connect(gain);gain.connect(cueOutput(ctx));
  volumePreviewSource=source;
  source.onended=()=>{if(volumePreviewSource===source)volumePreviewSource=null;};
  source.start(start,0,duration);
 }catch(e){if(id===volumePreviewId)notify('Nie udało się odtworzyć próbki dźwięku.');}
}

async function previewTransition(){
 stopVolumePreview();if(!data.settings.sound||!cueVolumeValue(data.settings.cueVolume)){notify('Włącz dźwięk i ustaw głośność powyżej 0%.');return;}
 const ctx=ensureAudioContext(),id=volumePreviewId;if(!ctx){notify('Brak obsługi dźwięku.');return;}
 try{
  await ctx.resume();
  const [end,go]=await Promise.all([data.settings.cueEnd?loadEndWorkAudio().catch(()=>fallbackCue(ctx,'end')):null,data.settings.cueGo?loadGoSound().catch(()=>fallbackCue(ctx,'work')):null]);
  if(id!==volumePreviewId||page!=='settings'||!data.settings.sound)return;
  if(!end&&!go){notify('Włącz sygnał końca lub startu.');return;}
  let time=ctx.currentTime+.03;
  for(const buffer of [end,go])if(buffer){const source=ctx.createBufferSource();source.buffer=buffer;source.connect(cueOutput(ctx));transitionPreviewSources.add(source);source.onended=()=>transitionPreviewSources.delete(source);source.start(time);time+=buffer.duration+.12;}
 }catch(e){notify('Nie udało się odtworzyć testu dźwięku.');}
}
function ensureAudioContext(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return null;
 if(!audioCtx){audioCtx=new Audio();audioCtx.addEventListener('statechange',()=>{if(audioCtx.state!=='running'){cancelTimeline();}else if(timer?.running){scheduleTimeline();}});}
 return audioCtx;
}

// User-provided spoken countdown: "ten, nine, ... one", precisely aligned
// to the last 10 seconds of the preparation phase.
let prepVoiceBuffer=null,prepVoiceLoading=null,prepVoiceSource=null;
function loadPrepVoice(){
 if(prepVoiceBuffer)return Promise.resolve(prepVoiceBuffer);
 if(prepVoiceLoading)return prepVoiceLoading;
 const ctx=ensureAudioContext();
 if(!ctx)return Promise.reject(Error('Przeglądarka nie obsługuje dźwięku.'));
 prepVoiceLoading=fetch('./assets/prep-countdown-10s.ogg.b64').then(response=>{
  if(!response.ok)throw Error('Nie można pobrać odliczania przygotowania.');
  return response.text();
 }).then(base64=>{
  const text=atob(base64.trim()),bytes=new Uint8Array(text.length);
  for(let i=0;i<text.length;i++)bytes[i]=text.charCodeAt(i);
  return ctx.decodeAudioData(bytes.buffer);
 }).then(buffer=>{prepVoiceBuffer=normalizeCue(buffer);return prepVoiceBuffer;}).catch(err=>{prepVoiceLoading=null;throw err;});
 return prepVoiceLoading;
}
function stopPrepVoice(){
 if(!prepVoiceSource)return;
 try{prepVoiceSource.stop();}catch(e){}
 prepVoiceSource=null;
}
function playPrepVoice(remainingMs=10000,betweenRounds=false){
 if(!data.settings.sound||!(betweenRounds?data.settings.cueBetween:data.settings.cuePrep)||!prepVoiceBuffer)return false;
 const ctx=ensureAudioContext();
 if(!ctx)return false;
 try{
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  stopPrepVoice();
  const remaining=Math.min(10,Math.max(0,remainingMs/1000));
  if(remaining<.15)return false;
  // Offsetting the buffer allows pause/resume to continue with the correct number.
  const offset=Math.max(0,10-remaining);
  const duration=Math.min(remaining,prepVoiceBuffer.duration-offset);
  if(duration<=0)return false;
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=prepVoiceBuffer;
  gain.gain.value=1;
  source.connect(gain);gain.connect(cueOutput(ctx));
  source.onended=()=>{if(prepVoiceSource===source)prepVoiceSource=null;};
  prepVoiceSource=source;
  source.start(ctx.currentTime+.008,offset,duration);
  return true;
 }catch(err){console.warn('Preparation countdown unavailable:',err);return false;}
}
function cuePreparation(remainingMs,phaseSeconds){
 if(!data.settings.sound||!data.settings.cuePrep||remainingMs>10050)return;
 if(playPrepVoice(remainingMs)&&timer)timer.prepVoiceStarted=true;
}

// User-approved end-of-exercise countdown: 3 short beeps + 1 long beep.
// Starts when exactly 3 seconds of work remain; the long beep lands on 0.
let endWorkBuffer=null,endWorkLoading=null,endWorkSource=null;
function loadEndWorkAudio(){
 if(endWorkBuffer)return Promise.resolve(endWorkBuffer);
 if(endWorkLoading)return endWorkLoading;
 const ctx=ensureAudioContext();
 if(!ctx)return Promise.reject(Error('Przeglądarka nie obsługuje dźwięków.'));
 endWorkLoading=fetch('./assets/end-work-game-3plus1.ogg.b64').then(r=>{
  if(!r.ok)throw Error('Nie można pobrać sygnału końca ćwiczenia.');
  return r.text();
 }).then(base64=>{
  const raw=atob(base64.trim()),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return ctx.decodeAudioData(bytes.buffer);
 }).then(buffer=>{endWorkBuffer=normalizeCue(buffer);return endWorkBuffer;}).catch(e=>{endWorkLoading=null;throw e;});
 return endWorkLoading;
}
function stopEndWorkAudio(){
 if(!endWorkSource)return;
 try{endWorkSource.stop();}catch(e){}
 endWorkSource=null;
}
function playEndWorkAudio(remainingMs=3000){
 if(!data.settings.sound||!data.settings.cueEnd||!endWorkBuffer)return false;
 const ctx=ensureAudioContext();
 if(!ctx)return false;
 const remaining=Math.min(3,Math.max(0,remainingMs/1000));
 if(remaining<=.12)return false;
 try{
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  stopEndWorkAudio();
  const offset=Math.max(0,3-remaining);
  const duration=Math.min(endWorkBuffer.duration-offset,remaining+.78);
  if(duration<=0)return false;
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=endWorkBuffer;gain.gain.value=.95;
  source.connect(gain);gain.connect(cueOutput(ctx));
  endWorkSource=source;
  source.onended=()=>{if(endWorkSource===source)endWorkSource=null;};
  source.start(ctx.currentTime+.008,offset,duration);
  return true;
 }catch(e){console.warn('End-work sound unavailable:',e);return false;}
}


// User-provided recording for the start of every work phase.
let goSoundBuffer=null,goSoundLoading=null;
const goSoundSources=new Set();
function loadGoSound(){
 if(goSoundBuffer)return Promise.resolve(goSoundBuffer);
 if(goSoundLoading)return goSoundLoading;
 const ctx=ensureAudioContext();
 if(!ctx)return Promise.reject(Error('Przeglądarka nie obsługuje odtwarzania audio.'));
 goSoundLoading=fetch('./assets/start-work-go.ogg.b64?v=1.0.25').then(r=>{
  if(!r.ok)throw Error('Nie można pobrać nagrania START.');
  return r.text();
 }).then(encoded=>{
  const raw=atob(encoded.trim()),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return ctx.decodeAudioData(bytes.buffer);
 }).then(buffer=>{goSoundBuffer=normalizeCue(buffer);return goSoundBuffer;}).catch(e=>{goSoundLoading=null;throw e;});
 return goSoundLoading;
}
function playGoSound(delay=0){
 if(!data.settings.sound||!data.settings.cueGo||!goSoundBuffer)return false;
 try{
  const ctx=ensureAudioContext();
  if(!ctx)return false;
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=goSoundBuffer;gain.gain.value=.82;
  src.connect(gain);gain.connect(cueOutput(ctx));
  goSoundSources.add(src);
  src.onended=()=>goSoundSources.delete(src);
  src.start(ctx.currentTime+.012+Math.max(0,delay));
  return true;
 }catch(e){console.warn('GO! unavailable',e);return false;}
}
function stopGoSound(){
 for(const source of goSoundSources){try{source.stop();}catch(e){}}
 goSoundSources.clear();
}


// Natural mechanical-clock ticks, user provided. Looped only during station
// changes; the approved 3+1 countdown takes over for the last 3 seconds.
let stationTickBuffer=null,stationTickLoading=null,stationTickSource=null,stationTickGain=null;
function loadStationTicks(){
 if(stationTickBuffer)return Promise.resolve(stationTickBuffer);
 if(stationTickLoading)return stationTickLoading;
 const ctx=ensureAudioContext();
 if(!ctx)return Promise.reject(Error('Przeglądarka nie obsługuje odtwarzania dźwięku.'));
 stationTickLoading=fetch('./assets/station-change-ticking.ogg.b64').then(r=>{
  if(!r.ok)throw Error('Nie można pobrać tykania zegara.');
  return r.text();
 }).then(encoded=>{
  const raw=atob(encoded.trim()),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return ctx.decodeAudioData(bytes.buffer);
 }).then(buffer=>{stationTickBuffer=buffer;return buffer;}).catch(e=>{stationTickLoading=null;throw e;});
 return stationTickLoading;
}
function stopStationTicks(){
 const source=stationTickSource,gain=stationTickGain;
 if(!source)return;
 stationTickSource=null;stationTickGain=null;
 try{
  const ctx=ensureAudioContext(),now=ctx.currentTime;
  if(gain){
   gain.gain.cancelScheduledValues(now);
   gain.gain.setValueAtTime(gain.gain.value,now);
   gain.gain.linearRampToValueAtTime(0,now+.06);
  }
  source.stop(now+.07);
 }catch(e){try{source.stop();}catch(_){}}
}
function playStationTicks(delay=0,preview=false){
 if(!data.settings.sound||!data.settings.cueTicks||!stationTickBuffer)return false;
 if(!preview&&(!timer||!timer.running||!['rest','between'].includes(timer.phases[timer.idx]?.kind)))return false;
 const ctx=ensureAudioContext();
 if(!ctx)return false;
 try{
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  stopStationTicks();
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  const start=ctx.currentTime+.012+Math.max(0,delay);
  source.buffer=stationTickBuffer;
  source.loop=true;
  gain.gain.setValueAtTime(0,ctx.currentTime);
  gain.gain.setValueAtTime(.01,start);
  gain.gain.linearRampToValueAtTime(1.65,start+.06);
  source.connect(gain);gain.connect(cueOutput(ctx));
  stationTickSource=source;stationTickGain=gain;
  source.onended=()=>{if(stationTickSource===source){stationTickSource=null;stationTickGain=null;}};
  source.start(start);
  if(preview)source.stop(start+3.25);
  return true;
 }catch(e){console.warn('Station tick unavailable:',e);return false;}
}
function cueStationTicks(delay=0,remainingMs=null){
 const remaining=remainingMs??Math.max(0,Math.ceil((timer?.deadline??0)-Date.now()));
 const kind=timer?.phases[timer.idx]?.kind;
 const cutoff=kind==='between'?10000:3000;
 if(!['rest','between'].includes(kind)||remaining<=cutoff||!data.settings.sound||!data.settings.cueTicks)return;
 if(playStationTicks(delay))return;
 loadStationTicks().then(()=>{
  const currentKind=timer?.phases[timer.idx]?.kind;
  const currentCutoff=currentKind==='between'?10000:3000;
  if(timer?.running&&data.settings.sound&&data.settings.cueTicks&&['rest','between'].includes(currentKind)&&timer.deadline-Date.now()>currentCutoff&&!stationTickSource)playStationTicks();
 }).catch(e=>console.info('Clock ticks unavailable:',e));
}


// Final celebration cue chosen by the coach, from uploaded "goodresult" audio.
// Independent from the countdown and the general SPARROW Mix.
let finishSoundBuffer=null,finishSoundLoading=null;
const finishSoundSources=new Set();
function loadFinishSound(){
 if(finishSoundBuffer)return Promise.resolve(finishSoundBuffer);
 if(finishSoundLoading)return finishSoundLoading;
 const ctx=ensureAudioContext();
 if(!ctx)return Promise.reject(Error('Przeglądarka nie obsługuje odtwarzania audio.'));
 finishSoundLoading=fetch('./assets/training-complete-goodresult.ogg.b64').then(r=>{
  if(!r.ok)throw Error('Nie można pobrać dźwięku zakończenia treningu.');
  return r.text();
 }).then(encoded=>{
  const raw=atob(encoded.trim()),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return ctx.decodeAudioData(bytes.buffer);
 }).then(buf=>{finishSoundBuffer=normalizeCue(buf);return finishSoundBuffer;}).catch(e=>{finishSoundLoading=null;throw e;});
 return finishSoundLoading;
}
function playFinishSound(delay=0){
 if(!data.settings.sound||!data.settings.cueFinish||!finishSoundBuffer)return false;
 const ctx=ensureAudioContext();
 if(!ctx)return false;
 try{
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=finishSoundBuffer;gain.gain.value=.94;
  src.connect(gain);gain.connect(cueOutput(ctx));
  finishSoundSources.add(src);
  src.onended=()=>finishSoundSources.delete(src);
  src.start(ctx.currentTime+.012+Math.max(0,delay));
  return true;
 }catch(e){console.warn('Finish sound unavailable:',e);return false;}
}
function stopFinishSound(){
 for(const src of finishSoundSources){try{src.stop();}catch(e){}}
 finishSoundSources.clear();
}

function vibrateTimer(kind){
 if(!data.settings.vibration||!('vibrate' in navigator))return;
 try{navigator.vibrate(kind==='done'?[110,110,110]:kind==='end'?[160]:[70]);}catch(e){}
}
// Schedule critical transitions on the audio clock rather than on background JS timers.
const timelineSources=new Set();let timelineOwner=null;
function normalizeCue(buffer){
 let peak=0,sum=0,count=0;
 for(let ch=0;ch<buffer.numberOfChannels;ch++){const a=buffer.getChannelData(ch);for(let i=0;i<a.length;i++){const v=Math.abs(a[i]);peak=Math.max(peak,v);if(v>.015){sum+=v*v;count++;}}}
 const gain=Math.min(8,.96/Math.max(.001,peak),.32/Math.max(.001,Math.sqrt(sum/Math.max(1,count))));
 for(let ch=0;ch<buffer.numberOfChannels;ch++){const a=buffer.getChannelData(ch);for(let i=0;i<a.length;i++)a[i]*=gain;}
 return buffer;
}
function fallbackCue(ctx,kind){
 const sec=kind==='end'?3.65:kind==='done'?.8:.42,rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(sec*rate),rate),a=b.getChannelData(0);
 const notes=kind==='end'?[[0,.15,950],[1,.15,950],[2,.15,950],[3,.6,630]]:kind==='done'?[[0,.23,750],[.28,.45,1100]]:[[0,.38,1450]];
 for(const [offset,len,f] of notes){for(let i=0;i<len*rate;i++){const t=i/rate,index=Math.floor(offset*rate)+i;if(index>=a.length)break;const env=Math.min(1,t/.008,(len-t)/.035);a[index]=.82*Math.max(0,env)*(.8*Math.sin(2*Math.PI*f*t)+.2*Math.sin(4*Math.PI*f*t));}}
 return b;
}
function cancelTimeline(){for(const src of timelineSources){try{src.stop();}catch(e){}}timelineSources.clear();timelineOwner=null;}
function timelineActive(){return timelineOwner===timer&&!!timer&&audioCtx?.state==='running';}
function scheduleTimeline(){
 const ctx=audioCtx;if(!timer?.running||!data.settings.sound||!cueVolumeValue(data.settings.cueVolume)||ctx?.state!=='running'||timelineActive())return;
 cancelTimeline();timelineOwner=timer;
 const now=Date.now(),audioNow=ctx.currentTime;
 function enqueue(buffer,when){
  if(!buffer||when+buffer.duration*1000<=now+35)return;
  const offset=Math.max(0,(now-when)/1000),source=ctx.createBufferSource();
  source.buffer=buffer;source.connect(cueOutput(ctx));timelineSources.add(source);
  source.onended=()=>timelineSources.delete(source);
  source.start(audioNow+Math.max(.015,(when-now)/1000),offset);
 }
 const end=data.settings.cueEnd?(endWorkBuffer||fallbackCue(ctx,'end')):null;
 const go=data.settings.cueGo?(goSoundBuffer||fallbackCue(ctx,'work')):null;
 const finish=data.settings.cueFinish?(finishSoundBuffer||fallbackCue(ctx,'done')):null;
 let deadline=timer.deadline;
 for(let i=timer.idx;i<timer.phases.length;i++){
  const phase=timer.phases[i],next=timer.phases[i+1],countdown=['work','rest'].includes(phase.kind)&&end;
  if(countdown)enqueue(end,deadline-3000);
  const gap=countdown?820:0;
  if(next?.kind==='work')enqueue(go,deadline+gap);
  if(!next)enqueue(finish,deadline+gap);
  if(next)deadline+=next.sec*1000;
 }
}
function recoverTimerAudio(){
 if(!timer?.running||!data.settings.sound)return;
 const ctx=ensureAudioContext();if(!ctx)return;
 if(ctx.state==='running')scheduleTimeline();else ctx.resume().then(()=>{if(timer?.running)scheduleTimeline();}).catch(()=>{});
}
function timerBeep(kind='work',delay=0){
 if((kind==='work'||kind==='done')&&delay===0)vibrateTimer(kind);
 if(!data.settings.sound)return;
 if(kind==='work'&&data.settings.cueGo&&!playGoSound(delay))playFallbackNow('work',delay);
 if(kind==='done'&&data.settings.cueFinish&&!playFinishSound(delay))playFallbackNow('done',delay);
}
function playFallbackNow(kind,delay=0){const ctx=ensureAudioContext();if(!ctx||ctx.state!=='running'||!cueVolumeValue(data.settings.cueVolume))return;const src=ctx.createBufferSource();src.buffer=fallbackCue(ctx,kind);src.connect(cueOutput(ctx));const set=kind==='done'?finishSoundSources:goSoundSources;set.add(src);src.onended=()=>set.delete(src);src.start(ctx.currentTime+.015+delay);}
async function requestWake(){if(!('wakeLock' in navigator)||wakeLock||document.hidden)return;try{wakeLock=await navigator.wakeLock.request('screen');wakeLock.addEventListener('release',()=>wakeLock=null);}catch(e){/* Android/browser may deny */}}
async function releaseWake(){try{await wakeLock?.release();}catch(e){}wakeLock=null;}
function startTimer(p){if(!p||!p.exercises.length||!p.tabata?.enabled){notify('Włącz Tabatę i dodaj ćwiczenia.');return;}timer={planId:p.id,phases:durationPhases(p),idx:0,running:true,remainingMs:0,deadline:0,lastBeepSecond:0,countdownClipPlayed:false,prepVoiceStarted:false};timer.remainingMs=timer.phases[0].sec*1000;timer.deadline=Date.now()+timer.remainingMs;rememberRoute();planId=p.id;page='timer';pushRoute();render();recoverTimerAudio();if(timer.phases[0].kind==='prep')cuePreparation(timer.remainingMs,timer.phases[0].sec);else timerBeep(timer.phases[0].kind);if(data.settings.sound){if(data.settings.cuePrep||data.settings.cueBetween)loadPrepVoice().catch(()=>{});if(data.settings.cueEnd)loadEndWorkAudio().catch(()=>{});if(data.settings.cueGo)loadGoSound().catch(()=>{});if(data.settings.cueFinish)loadFinishSound().catch(()=>{});if(data.settings.cueTicks)loadStationTicks().catch(()=>{});}requestWake();clearInterval(ticker);ticker=setInterval(tick,100);}
function tick(){
 if(!timer||!timer.running)return;
 const now=Date.now();let guard=0;
 if(audioCtx?.state==='running'&&!timelineActive())scheduleTimeline();
 while(timer&&timer.idx<timer.phases.length&&now>=timer.deadline&&guard++<3000){
  const prev=timer.phases[timer.idx];
  if(prev.kind==='prep'||prev.kind==='between')stopPrepVoice();
  if(prev.kind==='rest'||prev.kind==='between')stopStationTicks();
  const owned=timelineActive(),endPlayed=owned?data.settings.cueEnd:timer.countdownClipPlayed;
  timer.idx++;
  if(timer.idx>=timer.phases.length){
   timer.running=false;timer.remainingMs=0;clearInterval(ticker);releaseWake();
   if(prev.kind==='work'||prev.kind==='rest')vibrateTimer('end');
   if(!owned)timerBeep('done',endPlayed?.82:0);else vibrateTimer('done');
   render();return;
  }
  const next=timer.phases[timer.idx];
  timer.deadline+=next.sec*1000;
  timer.lastBeepSecond=0;timer.prepVoiceStarted=false;
  if(now>=timer.deadline){timer.countdownClipPlayed=false;continue;}
  if(prev.kind==='work'||prev.kind==='rest'){
   vibrateTimer('end');
   const delay=endPlayed?.82:0;
   if(next.kind==='rest'||(next.kind==='between'&&next.sec>10))cueStationTicks(delay,next.sec*1000);
   else if(next.kind==='between'){if(playPrepVoice(next.sec*1000,true))timer.prepVoiceStarted=true;}
   else if(next.kind==='prep')cuePreparation(next.sec*1000,next.sec);
   else if(!owned)timerBeep(next.kind,delay);else if(next.kind==='work')vibrateTimer('work');
  }else if(next.kind==='rest'||(next.kind==='between'&&next.sec>10))cueStationTicks(0,next.sec*1000);
  else if(next.kind==='prep')cuePreparation(next.sec*1000,next.sec);
  else if(next.kind==='between'){if(playPrepVoice(next.sec*1000,true))timer.prepVoiceStarted=true;}
  else if(!owned)timerBeep(next.kind);else if(next.kind==='work')vibrateTimer('work');
  timer.countdownClipPlayed=false;render();
 }
 if(!timer||timer.idx>=timer.phases.length)return;
 timer.remainingMs=Math.max(0,timer.deadline-now);
 const remaining=Math.ceil(timer.remainingMs/1000);
 const ph=timer.phases[timer.idx];
 if(ph.kind==='prep'&&!timer.prepVoiceStarted&&timer.remainingMs<=10000&&playPrepVoice(timer.remainingMs))timer.prepVoiceStarted=true;
 if(ph.kind==='between'&&timer.remainingMs<=10000){stopStationTicks();if(!timer.prepVoiceStarted&&playPrepVoice(timer.remainingMs,true))timer.prepVoiceStarted=true;}
 if(ph.kind==='rest'&&timer.remainingMs<=3000)stopStationTicks();
 if((ph.kind==='work'||ph.kind==='rest')&&remaining<=3&&remaining>=1&&remaining!==timer.lastBeepSecond){
  timer.lastBeepSecond=remaining;
  if(!timelineActive()&&!timer.countdownClipPlayed&&data.settings.sound&&data.settings.cueEnd&&playEndWorkAudio(timer.remainingMs))timer.countdownClipPlayed=true;
 }
 const status=$('#timer-audio-state'),warning=$('#timer-audio-warning'),blocked=data.settings.sound&&audioCtx?.state!=='running';
 if(status)status.textContent=!data.settings.sound?'wyłączone':blocked?'wstrzymane':'aktywne';if(warning)warning.hidden=!blocked;
 const n=$('#timer-count'),bar=$('#timer-fill');
 if(n)n.textContent=fmtTime(timer.remainingMs/1000);
 if(bar&&ph)bar.style.width=`${Math.max(0,Math.min(100,timer.remainingMs/(ph.sec*1000)*100))}%`;
}
function timerToggle(){
 if(!timer||timer.idx>=timer.phases.length)return;
 if(timer.running){
  timer.remainingMs=Math.max(0,timer.deadline-Date.now());timer.running=false;
  stopAllSparrowSounds();timer.prepVoiceStarted=false;timer.countdownClipPlayed=false;releaseWake();
 }else{
  timer.running=true;timer.deadline=Date.now()+timer.remainingMs;clearInterval(ticker);ticker=setInterval(tick,100);recoverTimerAudio();
  const phase=timer.phases[timer.idx];
  if(phase.kind==='prep'&&timer.remainingMs<=10000&&playPrepVoice(timer.remainingMs))timer.prepVoiceStarted=true;
  if(phase.kind==='between'&&timer.remainingMs<=10000&&playPrepVoice(timer.remainingMs,true))timer.prepVoiceStarted=true;
  if((phase.kind==='rest'&&timer.remainingMs>3000)||(phase.kind==='between'&&timer.remainingMs>10000))cueStationTicks(0,timer.remainingMs);
  if(!timelineActive()&&['work','rest'].includes(phase.kind)&&timer.remainingMs<=3000&&playEndWorkAudio(timer.remainingMs)){
   timer.countdownClipPlayed=true;timer.lastBeepSecond=Math.ceil(timer.remainingMs/1000);
  }
  requestWake();
 }
 render();
}
function timerMove(dir){
 if(!timer)return;
 timer.idx=Math.min(timer.phases.length,Math.max(0,timer.idx+dir));
 timer.lastBeepSecond=0;stopAllSparrowSounds();timer.prepVoiceStarted=false;timer.countdownClipPlayed=false;
 if(timer.idx===timer.phases.length){
  timer.running=false;timer.remainingMs=0;clearInterval(ticker);releaseWake();timerBeep('done');render();return;
 }
 const ph=timer.phases[timer.idx];
 timer.remainingMs=ph.sec*1000;timer.deadline=Date.now()+timer.remainingMs;recoverTimerAudio();
 if(timer.running){clearInterval(ticker);ticker=setInterval(tick,100);}
 if(ph.kind==='prep')cuePreparation(timer.remainingMs,ph.sec);
 else if(ph.kind==='rest'||(ph.kind==='between'&&timer.remainingMs>10000))cueStationTicks(0,timer.remainingMs);
 else if(ph.kind==='between'){if(playPrepVoice(timer.remainingMs,true))timer.prepVoiceStarted=true;}
 else timerBeep(ph.kind);
 render();
}
function stopTimer(){clearInterval(ticker);stopAllSparrowSounds();timer=null;releaseWake();}
function leaveTimer(){if(timer&&timer.idx<timer.phases.length&&!confirm('Zakończyć działanie timera?'))return;const id=timer?.planId;stopTimer();if(navigationDepth>0){backTo('plan');return;}page='plan';planId=id;replaceRoute();render();}
// Event delegation — views are re-rendered as independent screens.
document.addEventListener('toggle',e=>{if(e.target?.id==='volume-tile'&&!e.target.open)stopVolumePreview();},true);
document.addEventListener('input',e=>{
 if(page==='client'&&e.target?.dataset?.progressField){const field=e.target.dataset.progressField;if(['note','exercise','result'].includes(field)){const d=progressDrafts.get(clientId)||{};d[field]=e.target.value;progressDrafts.set(clientId,d);}return;}
 if(e.target?.id==='cue-volume')setCueVolume(e.target);
 else if(e.target?.matches('[data-draft],[data-ex],#p-client-new'))updateDraft(e.target);
});
document.addEventListener('change',async e=>{
 let t=e.target;
 if(t.id==='event-plan'&&t.value==='__new__'){startCalendarPlan();return;}
 if(['pass-paid','pass-start','pass-end'].includes(t.id)){updatePassDates(t);return;}
 if(t.id==='cue-volume'){setCueVolume(t);await save();return;}
 if(draft&&!savingPlan&&t.matches('[data-draft]')){
  if(t.dataset.draft==='type'){
   addingClientInline=false;
   if(t.value==='group'){draft.clientId='';delete draft.inlineClientName;}
   updateDraft(t);render();
  }else if(t.dataset.draft==='clientId'){
   addingClientInline=t.value==='__new__';
   if(!addingClientInline)delete draft.inlineClientName;
   updateDraft(t);
   render();if(addingClientInline)$('#p-client-new')?.focus();
  }else updateDraft(t);
 }
 if(t.matches('[data-setting]')){
 const key=t.dataset.setting;
 if(key==='sound'||key==='vibration'||AUDIO_CUES.includes(key)){
  data.settings[key]=!!t.checked;
  if(key!=='vibration')stopVolumePreview();
  if(!t.checked){
   if(key==='sound')stopAllSparrowSounds();
   if(key==='cuePrep'||key==='cueBetween')stopPrepVoice();
   if(key==='cueGo')stopGoSound();
   if(key==='cueEnd')stopEndWorkAudio();
   if(key==='cueTicks')stopStationTicks();
   if(key==='cueFinish')stopFinishSound();
  }else preloadEnabledSounds();
  await save();
 }
}
 if(t.id==='import-file'&&t.files[0]){try{let contents=await t.files[0].text(),candidate=JSON.parse(contents);if(!candidate||!Array.isArray(candidate.plans)||!Array.isArray(candidate.clients)||!Array.isArray(candidate.logs)||candidate.version!==1)throw Error('Nieobsługiwany plik kopii.');if(!confirm('Przywrócenie kopii ZASTĄPI wszystkie obecne plany i kartoteki. Czy kontynuować?'))return;data={version:1,plans:candidate.plans,clients:candidate.clients,logs:candidate.logs,events:Array.isArray(candidate.events)?candidate.events:[],settings:normalizeSoundSettings(candidate.settings)};progressDrafts.clear();stopVolumePreview();applyCueVolume();await save();page='home';draft=null;newDraftKey=null;modal=null;replaceRoute();render();notify('Kopia przywrócona.');}catch(err){alert('Nie udało się odczytać kopii: '+err.message);}finally{t.value='';}}
});
document.addEventListener('click',async e=>{let button=e.target.closest('[data-action]');if(!button)return;let a=button.dataset.action,id=button.dataset.id;if(savingPlan)return;try{
 switch(a){
  case 'goto':goto(button.dataset.page,id);break;
   case 'cal-prev':case 'cal-next':{const [y,m]=calendarMonth.split('-').map(Number),d=new Date(y,m-1+(a==='cal-prev'?-1:1),1,12);calendarMonth=isoDate(d).slice(0,7);calendarDay=calendarMonth+'-01';calendarEventId=null;render();break;}
   case 'cal-today':calendarDay=today();calendarMonth=calendarDay.slice(0,7);calendarEventId=null;render();break;
   case 'cal-day':calendarDay=id;calendarEventId=null;render();break;
   case 'event-new':openLocalModal({kind:'event'});break;
   case 'event-edit':openLocalModal({kind:'event',eventId:id});break;
   case 'event-save':{
    if($('#event-plan')?.value==='__new__'){startCalendarPlan();break;}
    const title=$('#event-title').value.trim(),date=$('#event-date').value,time=$('#event-time').value,type=$('#event-type').value,planId=$('#event-plan').value,e=findEvent(modal?.eventId),weeks=asNum($('#event-weeks')?.value||1,1,1,12);
    if(!title||!date||!time){notify('Uzupełnij nazwę, datę i godzinę.');break;}
    if(e?.attendance?.length&&date!==e.date){notify('Nie zmieniaj daty po zapisaniu obecności. Najpierw cofnij obecności.');break;}
    const snapshot=structuredClone(data.events);
    if(e)Object.assign(e,{title,date,time,type,planId});else for(let i=0;i<weeks;i++){const d=dateFromISO(date);d.setDate(d.getDate()+i*7);data.events.push({id:uid(),title,date:isoDate(d),time,type,planId,attendance:[]});}
    if(!await save()){data.events=snapshot;break;}calendarDay=date;calendarMonth=date.slice(0,7);calendarEventId=null;backTo('calendar');notify('Trening zapisany.');break;
   }
   case 'event-delete':{const e=findEvent(id);if(!e||!confirm('Usunąć trening? Zapisane obecności zostaną cofnięte, a wejścia karnetowe przywrócone.'))break;const old=data.events;data.events=data.events.filter(x=>x.id!==id);if(!await save()){data.events=old;break;}calendarEventId=null;backTo('calendar');break;}
   case 'event-attendance':calendarEventId=id;render();break;
   case 'event-attendance-close':calendarEventId=null;render();break;
   case 'attendance-toggle':{
    const e=findEvent(id),c=findClient(button.dataset.client);if(!e||!c)break;
    if(e.date>today()){notify('Obecność można zarejestrować w dniu treningu lub później.');break;}
    const old=[...(e.attendance||[])];e.attendance||=[];const previous=e.attendance.find(x=>x.clientId===c.id);
    if(previous){if(!confirm('Cofnąć obecność i ewentualne wejście z karnetu?'))break;e.attendance=e.attendance.filter(x=>x.clientId!==c.id);}
    else{
     const method=c.billing||'unset';let pass=method==='pass'?availablePass(c,e.date):null,manual=method==='pass'?manualPassForDate(c,e.date):null;
     if(method==='unset'){notify('Ustaw sposób rozliczenia w kartotece uczestnika.');break;}
     let converted=false,oldManual;
     if(manual){
      if(confirm('Czy to wejście zostało już zaznaczone ręcznie? OK: powiąż z obecnością bez naliczania kolejnego wejścia. Anuluj: inne wejście lub rezygnacja.')){
       pass=manual;oldManual=pass.manualUsed;pass.manualUsed=manualPassUses(pass)-1;converted=true;
      }else if(!pass||!confirm('Zarejestrować nowe, dodatkowe wejście?'))break;
     }
     if(method==='pass'&&!pass){notify('Brak ważnego karnetu z wolnym wejściem.');break;}
     e.attendance.push({clientId:c.id,method,passId:pass?.id||null,timestamp:Date.now()});
     if(!await save()){e.attendance=old;if(converted)pass.manualUsed=oldManual;}render();break;
    }
    if(!await save())e.attendance=old;render();break;
   }
   case 'billing-save':{const c=findClient(id);if(!c)break;const old=c.billing;c.billing=$('#billing-method').value;if(!await save()){c.billing=old;render();break;}render();notify('Sposób rozliczenia zapisany.');break;}
   case 'pass-new':openLocalModal({kind:'pass',clientId:id});break;
   case 'pass-save':{
    const c=findClient(id);if(!c)break;const raw=$('#pass-amount').value,amount=Number(raw),limit=Number($('#pass-limit').value),start=$('#pass-start').value,end=$('#pass-end').value,paidDate=$('#pass-paid').value;
    if(!raw||!Number.isFinite(amount)||amount<0||!Number.isInteger(limit)||limit<1||limit>30||!start||!end||!paidDate||end<start||paidDate>today()){notify('Sprawdź kwotę, liczbę wejść i daty.');break;}
    const old=structuredClone(c);c.passes||=[];c.passes.push({id:uid(),amount:Math.round(amount*100)/100,limit,start,end,paidDate});c.billing='pass';
    if(!await save()){Object.assign(c,old);c.passes=old.passes||[];c.billing=old.billing;break;}backTo('client');notify('Wpłata i karnet zapisane.');break;
   }
   case 'pass-mark':{
    if(passWriteBusy)break;
    const c=findClient(id),p=(c?.passes||[]).find(x=>x.id===button.dataset.pass);if(!p)break;
    const target=manualPassTarget(p,Number(button.dataset.entry));
    if(target===null){notify('Wejścia zapisane w kalendarzu cofniesz w obecnościach danego treningu.');break;}
    const old=p.manualUsed;passWriteBusy=true;
    try{p.manualUsed=target;if(!await save())p.manualUsed=old;render();}finally{passWriteBusy=false;}break;
   }
   case 'pass-remove':{const c=findClient(id),passId=button.dataset.pass;if(!c||usedPass(passId)||!confirm('Usunąć błędnie wpisaną wpłatę?'))break;const old=c.passes;c.passes=c.passes.filter(p=>p.id!==passId);if(!await save())c.passes=old;render();break;}

  case 'preview-cue-volume':await previewCueVolume();break;
   case 'preview-transition':await previewTransition();break;
  case 'back':backTo(button.dataset.fallback||'home');break;
  case 'open-plan':goto('plan',id);break;
  case 'cancel-calendar-plan':cancelCalendarPlan();break;
  case 'new-plan':{
   const type=button.dataset.type||'group',client=button.dataset.client||'',key=draftKeyFor(type,client);
   if(page==='edit'&&newDraftKey===key)break;
   rememberRoute();
   newDraftKey=key;
   const entry=newPlanDrafts.get(key);
   const resumed=entry&&!findPlan(entry.plan.id);
   draft=resumed?structuredClone(entry.plan):newPlan(type);
   addingClientInline=!!(resumed&&entry.addingClientInline);
   if(!resumed){
    if(entry){newPlanDrafts.delete(key);writeNewDrafts();}
    draft.clientId=client;
    newPlanDrafts.set(key,{plan:structuredClone(draft),addingClientInline:false,dirty:false});
   }
   planId=draft.id;page='edit';pushRoute();render();window.scrollTo(0,0);break;
  }
  case 'edit-plan':{let p=findPlan(id);if(p){rememberRoute();newDraftKey=null;addingClientInline=false;planId=id;draft=structuredClone(p);page='edit';pushRoute();render();window.scrollTo(0,0);}break;}
  case 'discard-draft':{
   if(!newDraftKey||!draft||!confirm('Usunąć ten szkic treningu?'))break;
   const fallback=draft.type==='personal'?'personal':'group';
   clearNewDraft();draft=null;addingClientInline=false;
   backTo(fallback);break;
  }
  case 'save-plan':{
   if(!draft||savingPlan)return;
   const calendarForm=draft.calendarEventDraft||null;
   if(calendarForm&&!validEventForm(calendarForm))break;
   const name=draft.name.trim(),exercises=draft.exercises.filter(x=>x.name.trim());
   if(!name){alert('Wpisz nazwę treningu.');$('#p-name')?.focus();break;}
   if(!exercises.length){alert('Dodaj przynajmniej jedno ćwiczenie.');break;}
   const typedClient=draft.type==='personal'&&addingClientInline;
   if(typedClient&&!($('#p-client-new')?.value||'').trim()){
    alert('Wpisz imię i nazwisko lub wybierz zapisaną osobę.');$('#p-client-new')?.focus();break;
   }
   savingPlan=true;
   try{
    const previousClientId=draft.clientId,inlineClientName=draft.inlineClientName;
    const assigned=typedClient?assignTypedClientFromForm():null;
    const plan={...structuredClone(draft),name,exercises:structuredClone(exercises),updatedAt:Date.now(),demo:false};
    delete plan.inlineClientName;delete plan.calendarEventDraft;
    if(calendarForm){plan.date=calendarForm.date;plan.type=calendarForm.type;}
    const tab=plan.tabata;
    tab.work=asNum(tab.work,60,5,600);tab.rest=asNum(tab.rest,40,0,600);tab.rounds=asNum(tab.rounds,2,1,20);
    tab.between=asNum(tab.between,120,0,1800);tab.prep=asNum(tab.prep,10,0,120);
    const i=data.plans.findIndex(x=>x.id===plan.id),editing=i>=0,previous=editing?data.plans[i]:null;
    if(editing)data.plans[i]=plan;else data.plans.push(plan);
    const calendarChange=calendarForm?assignCalendarPlan(calendarForm,plan):null;
    if(!await save()){
     if(calendarChange){data.events=calendarChange.oldEvents;data.plans=data.plans.filter(x=>!calendarChange.created.includes(x.id));}
     if(editing)data.plans[i]=previous;else data.plans=data.plans.filter(x=>x.id!==plan.id);
     if(assigned?.created)data.clients=data.clients.filter(x=>x.id!==assigned.client.id);
     if(page==='edit'&&draft?.id===plan.id){draft.clientId=previousClientId;draft.inlineClientName=inlineClientName;render();}
     break;
    }
    if(page!=='edit'||draft?.id!==plan.id){
     for(const [key,entry] of newPlanDrafts)if(entry.plan.id===plan.id){newPlanDrafts.delete(key);writeNewDrafts();render();break;}
     break;
    }
    clearNewDraft();planId=plan.id;draft=null;addingClientInline=false;
    if(calendarForm){calendarDay=calendarForm.date;calendarMonth=calendarDay.slice(0,7);calendarEventId=null;page='calendar';modal=null;replaceRoute();render();notify('Plan i trening zapisane w kalendarzu.');window.scrollTo(0,0);break;}
    if(editing&&navigationDepth>0){notify('Plan zapisany w telefonie.');backTo('plan');}
    else{page='plan';replaceRoute();render();notify('Plan zapisany w telefonie.');window.scrollTo(0,0);}
   }finally{savingPlan=false;}
   break;
  }
  case 'add-ex':if(draft){draft.exercises.push({id:uid(),name:'',sets:'',reps:'',load:'',note:''});persistDraftChange();render();}break;
  case 'remove-ex':if(draft){draft.exercises=draft.exercises.filter(x=>x.id!==id);persistDraftChange();render();}break;
  case 'move-ex':{let i=draft?.exercises.findIndex(x=>x.id===id),j=i+Number(button.dataset.dir);if(i>=0&&j>=0&&j<draft.exercises.length){[draft.exercises[i],draft.exercises[j]]=[draft.exercises[j],draft.exercises[i]];persistDraftChange();render();}break;}
  case 'clone-plan':await copyPlan(findPlan(id));break;
  case 'open-log':if(findLog(id))goto('history-detail',id);break;
  case 'clone-log':await copyPlan(planFromLog(findLog(id)));break;
  case 'delete-plan':{let p=findPlan(id);if(p&&confirm(`Usunąć plan „${p.name}”? Historia wykonanych treningów zostanie zachowana.`)){data.plans=data.plans.filter(x=>x.id!==id);await save();notify('Plan usunięty.');backTo(p.type==='personal'?'personal':'group');}break;}
  case 'complete-plan':{let p=findPlan(id);if(p&&await saveSnapshot(p)){goto('history');notify('Trening dodany do historii.');}break;}
  case 'add-client-inline':{
   const input=$('#p-client-new');
   if(!(input?.value||'').trim()){notify('Wpisz imię i nazwisko osoby.');input?.focus();break;}
   const result=assignTypedClientFromForm();
   if(result){addingClientInline=false;persistDraftChange();if(result.created)await save();render();notify(result.created?'Osoba dodana i przypisana do treningu.':'Wybrano istniejącego podopiecznego.');}
   break;
  }
  case 'new-client':rememberRoute();modal={kind:'client'};pushRoute();render();break;
  case 'open-client':clientId=id;goto('client',id);break;
  case 'edit-client':rememberRoute();modal={kind:'client',clientId:id};pushRoute();render();break;
  case 'close-modal':backTo(modal?.kind==='event'?'calendar':modal?.kind==='pass'?'client':'clients');break;
  case 'save-client':{let name=$('#client-name')?.value.trim(),notes=$('#client-notes')?.value.trim()||'';if(!name){alert('Wpisz imię lub nazwę podopiecznego.');break;}let c=modal?.clientId?findClient(modal.clientId):null,editing=!!c;if(c){c.name=name;c.notes=notes;}else{c={id:uid(),name,notes,progress:[]};data.clients.push(c);}modal=null;clientId=c.id;await save();if(editing&&navigationDepth>0){notify('Kartoteka zapisana.');backTo('client');}else{page='client';replaceRoute();render();notify('Kartoteka zapisana.');}break;}
  case 'add-progress':{
   const form=$('#inline-progress'),note=$('#inline-progress-note');if(form){form.scrollIntoView({behavior:'smooth',block:'center'});note?.focus({preventScroll:true});}break;
  }
  case 'save-inline-progress':{
   const c=findClient(id);if(!c||progressWriteBusy)break;
   const exercise=$('#inline-progress-exercise')?.value.trim()||'',result=$('#inline-progress-result')?.value.trim()||'',note=$('#inline-progress-note')?.value.trim()||'';
   if(!exercise&&!result&&!note){notify('Wpisz notatkę, ćwiczenie lub wynik.');$('#inline-progress-note')?.focus();break;}
   const old=c.progress,entry={id:uid(),exercise,result,note,timestamp:Date.now()};
   progressWriteBusy=true;button.disabled=true;c.progress=[...(c.progress||[]),entry];
   try{if(!await save()){c.progress=old;break;}progressDrafts.delete(c.id);if(page==='client'&&clientId===c.id){render();}notify('Wpis zapisany.');}finally{progressWriteBusy=false;button.disabled=false;}break;
  }
  case 'save-progress':{let c=findClient(modal?.clientId);if(!c)break;let exercise=$('#progress-exercise')?.value.trim()||'',result=$('#progress-result')?.value.trim()||'',note=$('#progress-note')?.value.trim()||'';if(!exercise&&!result&&!note){alert('Wpisz wynik albo notatkę.');break;}c.progress||=[];c.progress.push({id:uid(),exercise,result,note,timestamp:Date.now()});await save();notify('Postęp zapisany.');backTo('client');break;}
  case 'delete-progress':{let c=findClient(id);if(c&&confirm('Usunąć ten wpis postępu?')){c.progress=(c.progress||[]).filter(x=>x.id!==button.dataset.progress);await save();render();}break;}
  case 'delete-client':{let c=findClient(id);if(c&&((c.passes||[]).length||data.events.some(e=>(e.attendance||[]).some(a=>a.clientId===id)))){notify('Nie można usunąć osoby z historią wpłat lub obecności.');break;}if(c&&confirm(`Usunąć kartotekę „${c.name}” i wszystkie notatki o postępach? Plany treningowe zostaną zachowane bez przypisanej osoby.`)){data.clients=data.clients.filter(x=>x.id!==id);progressDrafts.delete(id);data.plans.filter(x=>x.clientId===id).forEach(x=>x.clientId='');await save();page='clients';replaceRoute();render();}break;}
  case 'delete-log':if(confirm('Usunąć ten wpis z historii?')){data.logs=data.logs.filter(x=>x.id!==id);await save();render();}break;
  case 'start-timer':startTimer(findPlan(id));break;
  case 'timer-toggle':timerToggle();break;
  case 'timer-next':timerMove(1);break;
  case 'timer-backphase':timerMove(-1);break;
  case 'timer-exit':leaveTimer();break;
  case 'timer-complete':{let p=timer&&findPlan(timer.planId);if(p&&await saveSnapshot(p)){stopTimer();page='history';logId=null;replaceRoute();render();notify('Trening zapisany w historii.');}break;}
  case 'export':downloadText(JSON.stringify({...data,exportedAt:new Date().toISOString()},null,2),'SPARROW-kopia-'+today()+'.json');notify('Pobrano kopię zapasową.');break;
  case 'import':$('#import-file')?.click();break;
  case 'install':if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;render();}break;
 }
 }catch(err){console.error(err);alert('Wystąpił błąd aplikacji: '+err.message);}
});
window.addEventListener('beforeunload',e=>{if(timer?.running){e.preventDefault();e.returnValue='';}});
init();
