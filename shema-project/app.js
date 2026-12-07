const iconPaths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
 search:'<circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/>',
 pen:'<path d="m15 5 4 4M4 20l4.2-.8L20 7.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/><path d="M13 7 17 11"/>',
 library:'<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v16h-4z"/><path d="M5.5 7h1M11.5 7h1M17.5 7h1"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
 sparkles:'<path d="m12 3 1.4 5.1L18 10l-4.6 1.8L12 17l-1.4-5.2L6 10l4.6-1.9L12 3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 3l.7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
 graduation:'<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
 settings:'<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.2 1-1.5 2.6-1.5-.6a8 8 0 0 1-1.5.9l-.3 1.6h-3l-.3-1.6a8 8 0 0 1-1.5-.9l-1.5.6-1.5-2.6 1.2-1a8 8 0 0 1 0-1.8l-1.2-1 1.5-2.6 1.5.6a8 8 0 0 1 1.5-.9l.3-1.6h3l.3 1.6a8 8 0 0 1 1.5.9l1.5-.6 1.5 2.6-1.2 1a8 8 0 0 1 0 1.7Z"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
 refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>',
 arrow:'<path d="M4 12h15M13 6l6 6-6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 bookOpen:'<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 22zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v17h5.5a2.5 2.5 0 0 1 2.5 2z"/>',
 microscope:'<path d="m6 3 5 5-3 3-5-5 3-3ZM11 8l4 4M14 12l-4 4M7 18h12M12 16l3 2M18 13a5 5 0 0 1 2 4v1M4 21h17"/>',
 folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 file:'<path d="M6 3h8l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8 13h8M8 17h8"/>',
 bookmark:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 calendarClock:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 14v3l2 1"/>',
 send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
 quote:'<path d="M4 11h6v9H3v-7c0-5 2-8 7-10M14 11h6v9h-7v-7c0-5 2-8 7-10"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 fileText:'<path d="M6 3h8l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8 13h8M8 17h8"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/>',
 bookMarked:'<path d="M5 3h14v18l-7-4-7 4V3Z"/><path d="M9 8h6"/>',
};
function svg(name){const p=iconPaths[name]||iconPaths.file;return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=svg(el.dataset.icon)});

const initialSermons=[
 {id:1,title:'A mão fiel',reference:'Gênesis 26:1-12',type:'Expositiva',status:'Em construção',date:'26 nov 2026',note:'A fidelidade de Deus no caminho de Isaque.'},
 {id:2,title:'O sepulcro vazio',reference:'Lucas 24:1-12',type:'Expositiva',status:'Concluído',date:'19 nov 2026',note:'A ressurreição como centro da esperança cristã.'},
 {id:3,title:'Deus nos encontra no caminho',reference:'Gênesis 28:10-22',type:'Narrativa',status:'Rascunho',date:'12 nov 2026',note:'Deus encontra Jacó no meio da jornada.'}
];
let sermons=JSON.parse(localStorage.getItem('shema-sermons')||'null')||initialSermons;
let currentPage='inicio';
let activeUser=null;
let cloudStudies=[];
let cloudEvents=[];
let cloudSeries=[];
let editingEventId=null;
let libraryData={bibleNotes:[],bookmarks:[],studyNotes:[],sources:[]};
let libraryCategory='all';
let editingSermonId=null;
let sermonSectionCache=[];
let sermonSeriesCache=[];
let editingStudyId=null;
let assistantHistory=[];
let assistantBusy=false;
let contentDraft=null;
let contentCarouselSlides=[];
let contentCarouselStyle='illustrated';
let contentCarouselRatio='4:5';
let lastAuthUserId='__initial__';
function userDisplayName(){return activeUser?.user_metadata?.display_name||activeUser?.email?.split('@')[0]||'Lucas'}
function updateConnectionStatus(mode,label){const el=document.getElementById('connectionStatus');if(!el)return;el.textContent=label;el.className='cloud-status '+mode}
const view=document.getElementById('view');
const pageNames={inicio:'Início',biblia:'Bíblia',estudo:'Estudo bíblico',sermoes:'Meus sermões',biblioteca:'Biblioteca',agenda:'Agenda',assistente:'Assistente IA',conteudo:'Conteúdo',ensino:'Ensino',diario:'Diário espiritual',configuracoes:'Configurações'};
function pageHeading(title,desc,button=''){return `<div class="page-heading"><div><h1>${title}</h1><p>${desc}</p></div>${button}</div>`}
function button(label,action,icon='plus',cls='btn-primary'){return `<button class="btn ${cls}" data-action="${action}">${svg(icon)}${label}</button>`}
function eventRow(day,dow,title,detail,time){return `<div class="event-row"><div class="event-date"><small>${escapeHTML(dow)}</small><b>${escapeHTML(day)}</b></div><div class="event-info"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(detail)}</small></div><span class="event-time">${escapeHTML(time)}</span></div>`}
function eventDateParts(event){const d=new Date(event.starts_at);return {day:d.toLocaleDateString('pt-BR',{day:'2-digit'}),dow:d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','').toUpperCase(),month:d.toLocaleDateString('pt-BR',{month:'short'}).replace('.','').toUpperCase(),time:d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}}
function eventDisplay(event){const p=eventDateParts(event);return eventRow(p.day,p.dow, event.title, event.location||event.description||'Compromisso ministerial',p.time)}
function sermonCards(){if(!sermons.length)return `<div class="empty-state">${svg('fileText')}<br>Nenhuma mensagem por aqui ainda.<br>Crie seu primeiro sermão para começar.</div>`;return sermons.map(s=>`<article class="sermon-card"><div class="sermon-card-top"><span class="sermon-symbol">${svg('fileText')}</span><span class="status-badge">${escapeHTML(s.status)}</span></div><h3>${escapeHTML(s.title)}</h3><p>${escapeHTML(s.reference||'Texto bíblico não definido')} · ${escapeHTML(s.type)}</p><div class="sermon-meta"><span>${escapeHTML(s.date||'')}</span><div><button class="text-link" data-action="open-sermon" data-id="${s.id}">Abrir →</button><button class="text-link danger" data-library-delete="sermon" data-id="${s.id}">Excluir</button></div></div></article>`).join('')}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function shemaReadingPlanData(){
 try{var active=JSON.parse(localStorage.getItem('shema-active-reading-plan-v1')||'null'),history=JSON.parse(localStorage.getItem('shema-reading-plan-history-v1')||'[]');return{active:active,history:Array.isArray(history)?history:[]}}catch(_){return{active:null,history:[]}}
}
function shemaPlanCounts(plan){var total=(plan.items||[]).reduce(function(n,x){return n+Math.max(0,Number(x.to||x.from||1)-Number(x.from||1)+1)},0),done=(plan.completed||[]).length;return{total:total,done:Math.min(done,total),percent:total?Math.round(Math.min(done,total)/total*100):0}}
function renderHomeReadingPlan(){
 var data=shemaReadingPlanData(),p=data.active;if(!p)p=data.history.find(function(x){return x.status==='paused'||x.status==='active'});if(!p)return '<section class="home-reading-plan panel"><div><span class="eyebrow">PLANOS DE LEITURA</span><h3>Sua próxima jornada começa aqui</h3><p>Escolha um plano ou continue uma leitura organizada por livros.</p></div><button class="btn btn-primary" data-page="biblia">Explorar planos</button></section>';
 var c=shemaPlanCounts(p),status=p.status==='completed'?'Concluído':(p.status==='paused'?'Pausado':'Em andamento');
 return '<section class="home-reading-plan panel"><div class="home-reading-plan-copy"><span class="eyebrow">SEU PLANO DE LEITURA · '+status.toUpperCase()+'</span><h3>'+escapeHTML(p.title)+'</h3><p>'+c.done+' de '+c.total+' capítulos concluídos</p><div class="home-plan-progress"><i style="width:'+c.percent+'%"></i></div></div><button class="btn btn-primary" data-page="biblia">'+(p.status==='completed'?'Ver plano':'Continuar leitura')+' →</button></section>';
}
function renderDiaryReadingPlans(){
 var data=shemaReadingPlanData(),history=data.history.slice(),active=data.active;
 if(active&&!history.some(function(x){return x.id===active.id}))history.unshift(active);
 if(!history.length)return '<section class="panel diary-reading-plans"><div class="toolbar"><div><h2>Planos de leitura</h2><p class="panel-sub">Seus percursos bíblicos e o andamento de cada um.</p></div></div><div class="empty-state">Você ainda não iniciou um plano de leitura. Escolha um na aba Bíblia para acompanhar seu progresso aqui.</div></section>';
 return '<section class="panel diary-reading-plans"><div class="toolbar"><div><h2>Planos de leitura</h2><p class="panel-sub">Acompanhe o progresso e o status das suas jornadas bíblicas.</p></div><span class="status-badge">'+history.length+' plano(s)</span></div><div class="diary-plan-list">'+history.map(function(p){var c=shemaPlanCounts(p),status=p.status==='completed'?'Concluído':(p.status==='paused'?'Pausado':'Em andamento'),cls=p.status==='completed'?'complete':(p.status==='paused'?'paused':'active');return '<article class="diary-plan-card"><div class="diary-plan-card-head"><div><span class="eyebrow">PLANO DE LEITURA</span><h3>'+escapeHTML(p.title)+'</h3></div><span class="diary-plan-status '+cls+'">'+status+'</span></div><div class="diary-plan-progress"><i style="width:'+c.percent+'%"></i></div><div class="diary-plan-meta"><span>'+c.done+' de '+c.total+' capítulos</span><span>'+c.percent+'% concluído</span></div>'+(active&&active.id===p.id?'<button class="text-link" data-page="biblia">Continuar na Bíblia →</button>':(p.status==='completed'?'<small>Jornada finalizada</small>':'<button class="text-link" data-plan-resume="'+escapeHTML(p.id)+'">Retomar plano →</button>'))+'</article>'}).join('')+'</div></section>';
}


const shemaDailyVerses=[
 ['Salmos', 'psalms', 23, 1],['Lamentações','lamentations',3,22],['Filipenses','philippians',4,6],
 ['João','john',15,5],['Romanos','romans',8,28],['Isaías','isaiah',41,10],['Mateus','matthew',11,28],
 ['Salmos','psalms',46,1],['Provérbios','proverbs',3,5],['Josué','joshua',1,9],['2 Coríntios','2-corinthians',12,9],
 ['Hebreus','hebrews',4,16],['Salmos','psalms',121,1],['Romanos','romans',12,2],['João','john',14,27],
 ['Salmos','psalms',37,5],['1 Pedro','1-peter',5,7],['Tiago','james',1,5],['Mateus','matthew',6,33],
 ['Salmos','psalms',119,105],['Gálatas','galatians',5,22],['Efésios','ephesians',2,10],['1 Tessalonicenses','1-thessalonians',5,16],
 ['Salmos','psalms',34,8],['Marcos','mark',10,45],['João','john',11,25],['Deuteronômio','deuteronomy',31,8],
 ['Colossenses','colossians',3,16],['1 Coríntios','1-corinthians',13,13],['Salmos','psalms',30,5],['Apocalipse','revelation',21,4]
];
function shemaLocalDateKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function shemaDayOfYear(){const d=new Date();const start=new Date(d.getFullYear(),0,0);return Math.floor((d-start)/86400000)}
function renderDailyVerse(){
 const cached=(()=>{try{return JSON.parse(localStorage.getItem('shema-daily-verse-v1')||'null')}catch(_){return null}})();
 const dateKey=shemaLocalDateKey();
 const initial=cached&&cached.date===dateKey?cached:null;
 return '<section class="home-daily-verse surface" id="homeDailyVerse" data-date="'+dateKey+'"><div class="daily-verse-art" aria-hidden="true"></div><div class="daily-verse-content"><div class="daily-verse-kicker"><span>✦</span> VERSÍCULO DO DIA <time>'+new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'})+'</time></div><blockquote id="dailyVerseText">'+(initial?escapeHTML(initial.text):'Preparando a leitura de hoje…')+'</blockquote><div class="daily-verse-reference" id="dailyVerseReference">'+(initial?escapeHTML(initial.reference):'')+'</div><div class="daily-verse-footer"><small id="dailyVerseSource">'+(initial?escapeHTML(initial.source||'Almeida Livre · Midvash'):'Fonte bíblica: Almeida Livre · Midvash')+'</small><button class="text-link" id="dailyVerseOpen" data-daily-verse-open="'+(initial?escapeHTML(initial.reference):'')+'" '+(initial?'':'disabled')+'>Ler no contexto →</button></div></div></section>';
}
async function loadDailyVerse(){
 const host=document.getElementById('homeDailyVerse');if(!host)return;
 const dateKey=host.dataset.date, cached=(()=>{try{return JSON.parse(localStorage.getItem('shema-daily-verse-v1')||'null')}catch(_){return null}})();
 if(cached&&cached.date===dateKey){const btn=document.getElementById('dailyVerseOpen');if(btn)btn.dataset.dailyVerseOpen=cached.reference;return;}
 const item=shemaDailyVerses[shemaDayOfYear()%shemaDailyVerses.length],reference=item[0]+' '+item[2]+':'+item[3];
 try{
  const response=await fetch('https://api.midvash.com/v1/almeida-livre/'+encodeURIComponent(item[1])+'/'+item[2]+'?locale=pt-br',{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('Fonte indisponível');
  const payload=await response.json(),verses=payload&&payload.data&&payload.data.verses;
  const text=Array.isArray(verses)?String(verses[item[3]-1]||'').trim():'';
  if(!text)throw new Error('Texto não encontrado');
  const value={date:dateKey,reference:reference,text:text,source:'Almeida Livre · Midvash'};
  try{localStorage.setItem('shema-daily-verse-v1',JSON.stringify(value))}catch(_){}
  const quote=document.getElementById('dailyVerseText'),ref=document.getElementById('dailyVerseReference'),source=document.getElementById('dailyVerseSource'),btn=document.getElementById('dailyVerseOpen');
  if(quote)quote.textContent=text;if(ref)ref.textContent=reference;if(source)source.textContent=value.source;if(btn){btn.dataset.dailyVerseOpen=reference;btn.disabled=false;}
 }catch(_){
  const quote=document.getElementById('dailyVerseText'),ref=document.getElementById('dailyVerseReference'),source=document.getElementById('dailyVerseSource');
  if(quote)quote.textContent='Reserve alguns minutos para ler e meditar na Palavra de Deus.';if(ref)ref.textContent=reference;if(source)source.textContent='Referência sugerida · Conecte-se à internet para carregar o texto.';
  const btn=document.getElementById('dailyVerseOpen');if(btn){btn.dataset.dailyVerseOpen=reference;btn.disabled=false;}
 }
}

let homeModuleCarouselTimer=null;
function initializeHomeModuleCarousel(){
 const host=document.getElementById('homeModuleCarousel');if(!host)return;
 if(homeModuleCarouselTimer){clearInterval(homeModuleCarouselTimer);homeModuleCarouselTimer=null;}
 const cards=Array.from(host.querySelectorAll('[data-module-index]')),dots=Array.from(host.querySelectorAll('[data-module-dot]'));
 if(!cards.length)return;
 let active=0;
 const setActive=function(next){
  active=(next+cards.length)%cards.length;
  cards.forEach(function(card,index){
   let offset=(index-active+cards.length)%cards.length;if(offset>cards.length/2)offset-=cards.length;
   const position=offset===0?'center':offset===1?'right':offset===-1?'left':offset>0?'far-right':'far-left';
   card.dataset.position=position;card.setAttribute('aria-pressed',offset===0?'true':'false');
   card.tabIndex=offset===0?0:-1;
  });
  dots.forEach(function(dot,index){dot.classList.toggle('active',index===active);dot.setAttribute('aria-current',index===active?'true':'false')});
 };
 cards.forEach(function(card,index){card.addEventListener('click',function(){
  if(index!==active){setActive(index);return;}
  if(card.dataset.modulePage)renderPage(card.dataset.modulePage);
  else if(card.dataset.moduleAction==='new-sermon')openSermonModal();
 })});
 host.querySelector('[data-module-prev]')?.addEventListener('click',function(){setActive(active-1)});
 host.querySelector('[data-module-next]')?.addEventListener('click',function(){setActive(active+1)});
 dots.forEach(function(dot){dot.addEventListener('click',function(){setActive(Number(dot.dataset.moduleDot))})});
 setActive(0);
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced){
  let paused=false;
  host.addEventListener('mouseenter',function(){paused=true});
  host.addEventListener('mouseleave',function(){paused=false});
  host.addEventListener('focusin',function(){paused=true});
  host.addEventListener('focusout',function(event){if(!host.contains(event.relatedTarget))paused=false});
  homeModuleCarouselTimer=setInterval(function(){if(!paused&&!document.hidden)setActive(active+1)},3800);
 }
}
function renderHome(){
 const studies=cloudStudies.filter(function(x){var d=x.researchData||x.research_data||{};return !['devotional_entry','prayer_entry','reading_entry'].includes(d.shemaKind)}).slice().sort(function(a,b){return new Date(b.updated_at||b.created_at||0)-new Date(a.updated_at||a.created_at||0)});
 const latestStudy=studies[0],latestSermon=sermons.slice().sort(function(a,b){return new Date(b.updated_at||b.created_at||b.date||0)-new Date(a.updated_at||a.created_at||a.date||0)})[0];
 const records=diaryRecords(),devotionals=records.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='devotional_entry'}).length,prayers=records.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='prayer_entry'}).length,readings=records.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='reading_entry'}).length;
 const studyTitle=latestStudy?escapeHTML(latestStudy.title):'Comece uma nova investigação bíblica';
 const studyRef=latestStudy?escapeHTML(latestStudy.passage_reference||latestStudy.passageReference||'Passagem não definida'):'Escolha uma passagem e aprofunde sua compreensão do texto.';
 const studyAction=latestStudy?'<button class="btn btn-primary" data-action="open-study" data-id="'+escapeHTML(latestStudy.id)+'">Continuar estudo '+svg('arrow')+'</button>':'<button class="btn btn-primary" data-page="estudo">Iniciar estudo '+svg('arrow')+'</button>';
 const planData=shemaReadingPlanData(),plan=planData.active||planData.history.find(function(x){return x.status==='paused'||x.status==='active'});
 return pageHeading('Olá, '+escapeHTML(userDisplayName())+'!','Que a Palavra de Deus guie o seu estudo e o seu ministério hoje.')+
 '<section class="dashboard-grid"><div class="hero-card"><span class="hero-tag"><i></i> '+(latestStudy?'ESTUDO MAIS RECENTE':'LABORATÓRIO BÍBLICO')+'</span><h2>'+studyTitle+'</h2><div class="reference">'+studyRef+'</div>'+studyAction+'</div>'+
 '<div class="right-stack"><section class="surface upcoming"><div class="card-heading"><h3>Próximos compromissos</h3><button class="text-link" data-page="agenda">Ver agenda →</button></div>'+(activeUser?cloudEvents.filter(function(e){return new Date(e.starts_at)>=new Date()}).sort(function(a,b){return new Date(a.starts_at)-new Date(b.starts_at)}).slice(0,3).map(eventDisplay).join(''):'')+'<div class="empty-state" '+(activeUser&&cloudEvents.some(function(e){return new Date(e.starts_at)>=new Date()})?'hidden':'')+'>Nenhum compromisso futuro registrado.</div></section>'+
 '<section class="surface home-ministry-stats" aria-label="Registros do diário espiritual"><div><strong>'+readings+'</strong><small>leituras</small></div><div><strong>'+devotionals+'</strong><small>devocionais</small></div><div><strong>'+prayers+'</strong><small>orações</small></div></section></div></section>'+
 renderHomeReadingPlan()+
 renderDailyVerse()+
 '<section class="home-module-section" aria-label="Módulos do Shema"><div class="home-module-heading"><div><span class="eyebrow">SEU ESPAÇO DE ESTUDO</span><h2>Explore o Shema</h2><p>Ferramentas para ler, investigar, preparar e compartilhar a Palavra.</p></div><span class="home-module-count">06 MÓDULOS</span></div><div class="home-module-carousel" id="homeModuleCarousel"><div class="home-module-stage">'+
 '<button class="home-module-card module-bible" data-module-index="0" data-module-page="biblia" aria-label="Bíblia: leia e compare traduções"><img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">01 / LEITURA</span><span class="module-card-copy"><strong>Bíblia</strong><small>Leia e compare traduções</small></span><span class="module-arrow">↗</span></button>'+
 '<button class="home-module-card module-study" data-module-index="1" data-module-page="estudo" aria-label="Estudo bíblico: investigue o texto em profundidade"><img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">02 / PESQUISA</span><span class="module-card-copy"><strong>Estudo bíblico</strong><small>Investigue o texto em profundidade</small></span><span class="module-arrow">↗</span></button>'+
 '<button class="home-module-card module-sermons" data-module-index="2" data-module-action="new-sermon" aria-label="Sermões: estruture e organize mensagens"><img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">03 / PREPARAÇÃO</span><span class="module-card-copy"><strong>Sermões</strong><small>Estruture e organize mensagens</small></span><span class="module-arrow">↗</span></button>'+
 '<button class="home-module-card module-library" data-module-index="3" data-module-page="biblioteca" aria-label="Biblioteca: reúna estudos e materiais"><img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">04 / REFERÊNCIA</span><span class="module-card-copy"><strong>Biblioteca</strong><small>Reúna estudos e materiais</small></span><span class="module-arrow">↗</span></button>'+
 '<button class="home-module-card module-assistant" data-module-index="4" data-module-page="assistente" aria-label="Assistente IA: desenvolva ideias com apoio contextual"><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">05 / INTELIGÊNCIA</span><span class="module-card-copy"><strong>Assistente IA</strong><small>Desenvolva ideias com apoio contextual</small></span><span class="module-arrow">↗</span></button>'+
 '<button class="home-module-card module-teaching" data-module-index="5" data-module-page="ensino" aria-label="Ensino: organize conteúdos e discipulado"><img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85" alt="" loading="lazy"><span class="module-index">06 / FORMAÇÃO</span><span class="module-card-copy"><strong>Ensino</strong><small>Organize conteúdos e discipulado</small></span><span class="module-arrow">↗</span></button>'+
 '</div><div class="home-module-controls"><button type="button" class="module-control" data-module-prev aria-label="Módulo anterior">←</button><div class="home-module-dots" aria-label="Selecionar módulo"><button type="button" data-module-dot="0" aria-label="Bíblia"></button><button type="button" data-module-dot="1" aria-label="Estudo bíblico"></button><button type="button" data-module-dot="2" aria-label="Sermões"></button><button type="button" data-module-dot="3" aria-label="Biblioteca"></button><button type="button" data-module-dot="4" aria-label="Assistente IA"></button><button type="button" data-module-dot="5" aria-label="Ensino"></button></div><button type="button" class="module-control" data-module-next aria-label="Próximo módulo">→</button></div></div></section>'+
 '<section class="lower-grid"><section class="surface recent-card"><div class="card-heading"><h3>Mensagens recentes</h3><button class="text-link" data-page="sermoes">Ver todas →</button></div><div class="recent-list">'+(sermons.slice(0,3).map(function(s,i){var photos=['https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=720&q=82','https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=720&q=82','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=720&q=82'];return '<article class="recent-item"><div class="recent-thumb"><img src="'+photos[i%photos.length]+'" alt="Imagem ilustrativa para '+escapeHTML(s.title)+'" loading="lazy"><span class="thumb-type">SERMÃO</span></div><div class="recent-body"><strong>'+escapeHTML(s.title)+'</strong><small>'+escapeHTML(s.reference||'Texto bíblico não definido')+'</small></div><button class="text-link" data-action="open-sermon" data-id="'+escapeHTML(s.id)+'">Abrir →</button></article>'}).join('')||'<div class="empty-state">Seus sermões salvos aparecerão aqui.</div>')+'</div></section>'+
 '<aside class="insight-card"><span class="eyebrow">SUA JORNADA</span><span class="spark">'+svg('sparkles')+'</span><blockquote>'+(latestSermon?'Sua mensagem mais recente: '+escapeHTML(latestSermon.title):'Estude a Palavra, registre o que aprende e transforme conhecimento em ensino.')+'</blockquote><small>'+studies.length+' estudo(s) · '+sermons.length+' mensagem(ns) organizados</small></aside></section>';
}
function renderBible(){return `${pageHeading('Bíblia','Leia, pesquise e organize suas anotações em torno das Escrituras.')}
 <section class="panel"><div class="toolbar"><div><h3>Leitura bíblica</h3><p class="panel-sub">Escolha uma tradução e navegue por livro, capítulo e versículo.</p></div><span class="status-badge">Integração bíblica pendente</span></div><div class="book-layout"><aside class="book-select"><h4>ANTIGO TESTAMENTO</h4><button class="active">Gênesis <span>50</span></button><button>Êxodo <span>40</span></button><button>Salmos <span>150</span></button><button>Isaías <span>66</span></button><button class="active" style="background:#e0edcb">NOVO TESTAMENTO</button><button>Mateus <span>28</span></button><button>Marcos <span>16</span></button><button>Lucas <span>24</span></button><button>João <span>21</span></button><button>Romanos <span>16</span></button></aside><div class="scripture-area"><div class="scripture-toolbar"><strong>Lucas · Capítulo 24</strong><select><option>NVI — aguardando integração e licença</option><option>NAA — aguardando integração e licença</option><option>ARA — aguardando integração e licença</option></select></div><div class="chapter-grid">${Array.from({length:24},(_,i)=>`<button class="${i===23?'active':''}">${i+1}</button>`).join('')}</div><div class="scripture-placeholder"><strong>Lucas 24 — Texto bíblico</strong>O texto integral da tradução selecionada será exibido aqui quando a integração com uma fonte bíblica licenciada estiver configurada. Esta demonstração não reproduz uma tradução protegida por direitos autorais.<br><br>Você poderá selecionar versículos, destacar trechos, adicionar notas pessoais e abrir uma pesquisa contextual sem sair da leitura.</div><div style="display:flex;gap:8px;margin-top:13px;flex-wrap:wrap"><button class="btn btn-ghost btn-small" data-action="toast" data-message="Anotações serão habilitadas na próxima etapa.">${svg('pen')} Adicionar anotação</button><button class="btn btn-ghost btn-small" data-page="estudo">${svg('microscope')} Estudar passagem</button></div></div></div></section>`}
const studySections={
 'Visão geral':['Panorama da passagem','Lucas apresenta dois discípulos que deixam Jerusalém depois da morte de Jesus. No caminho, o próprio Cristo se aproxima, ouve suas inquietações e interpreta as Escrituras à luz de sua obra.','A narrativa move-se da frustração ao reconhecimento e, finalmente, ao testemunho.'],
 'Contexto':['Contexto histórico e literário','O episódio está situado no relato da ressurreição, dentro da sequência de acontecimentos do primeiro dia da semana. A narrativa integra a demonstração de que a morte de Jesus não encerrou a missão anunciada por ele.','A leitura deve considerar Lucas 24 como unidade, observando a relação entre o túmulo vazio, o caminho de Emaús e as aparições do Ressuscitado.'],
 'Estrutura':['Progressão narrativa','1. Os discípulos caminham e conversam (13-16). 2. Jesus pergunta e escuta (17-24). 3. Jesus interpreta as Escrituras (25-27). 4. É reconhecido ao partir o pão (28-32). 5. Os discípulos retornam e testemunham (33-35).','Observe a mudança de direção: eles saem de Jerusalém abatidos e retornam com uma notícia que reorganiza sua compreensão.'],
 'Palavras originais':['Observação do texto grego','A análise lexical deve partir da forma presente no texto grego, considerar sua função sintática e observar o uso do termo no próprio contexto lucano.','Nesta versão demonstrativa, as entradas de léxico e gramática ainda não estão conectadas a uma base acadêmica licenciada.'],
 'Conexões':['Conexões bíblicas','A explicação de Jesus relaciona o sofrimento e a glória do Messias ao conjunto das Escrituras. A passagem convida o leitor a observar como Lucas apresenta a continuidade entre promessa e cumprimento.','As conexões precisam ser verificadas em seus contextos originais, evitando associações apenas por semelhança de palavras.'],
 'Aplicação':['Implicações pastorais','A narrativa mostra discípulos que interpretam os acontecimentos sem compreender plenamente o plano de Deus. O encontro com Cristo reposiciona a leitura que fazem da própria realidade.','Aplicação possível: a esperança cristã não depende de compreender imediatamente cada circunstância, mas de reconhecer a centralidade de Cristo e das Escrituras.']
};
function renderStudy(){const mine=cloudStudies.length?`<section class="panel" style="margin-bottom:16px"><div class="card-heading"><h3>Minhas pesquisas</h3><span class="status-badge">Sincronizado</span></div><div class="sermon-list">${cloudStudies.map(st=>`<article class="sermon-card"><span class="status-badge">${escapeHTML(st.status==='completed'?'Concluído':'Em andamento')}</span><h3>${escapeHTML(st.title)}</h3><p>${escapeHTML(st.passage_reference||'Passagem não definida')}</p><div class="sermon-meta"><span>${new Date(st.updated_at).toLocaleDateString('pt-BR')}</span><div><button class="text-link" data-action="open-study" data-id="${st.id}">Abrir pesquisa →</button><button class="text-link danger" data-library-delete="study" data-id="${st.id}">Excluir</button></div></div></article>`).join('')}</div></section>`:'';return `${pageHeading('Laboratório bíblico','Um ambiente de pesquisa para observar, interpretar e aplicar o texto.',button('Nova pesquisa','new-study','plus'))}${mine}<div class="content-grid"><section class="panel"><div class="study-highlight"><span class="eyebrow">EXEMPLO DE ESTUDO</span><h3>Os discípulos no caminho de Emaús</h3><p>Lucas 24:13-35 · Conteúdo demonstrativo</p></div><div class="study-tabs">${Object.keys(studySections).map((t,i)=>`<button class="${i===0?'active':''}" data-study-tab="${t}">${t}</button>`).join('')}</div><div id="studyContent">${studyContent('Visão geral')}</div></section><aside class="panel"><h3>Organização da pesquisa</h3><p class="panel-sub">Materiais vinculados a esta passagem.</p><div class="list-row"><span class="list-icon">${svg('fileText')}</span><span class="list-main"><strong>Notas pessoais</strong><small>3 observações registradas</small></span><span class="list-end">→</span></div><div class="list-row"><span class="list-icon">${svg('bookMarked')}</span><span class="list-main"><strong>Referências cruzadas</strong><small>Conexões a revisar</small></span><span class="list-end">→</span></div><div class="list-row"><span class="list-icon">${svg('library')}</span><span class="list-main"><strong>Fontes consultadas</strong><small>Aguardando integração de fontes</small></span><span class="list-end">→</span></div><div class="callout" style="margin-top:15px"><strong>Nota metodológica</strong><br>O conteúdo exibido é demonstrativo. A versão conectada deverá apresentar fontes, referências e níveis de certeza para cada afirmação de pesquisa.</div></aside></div>`}
function studyContent(tab){let s=studySections[tab];return `<article class="analysis-card"><span class="eyebrow">${tab.toUpperCase()}</span><h4 style="margin-top:8px">${s[0]}</h4><p>${s[1]}</p></article><article class="analysis-card"><h4>Observação para o pesquisador</h4><p>${s[2]}</p></article><div class="tag-list"><span class="tag">Cristologia</span><span class="tag">Ressurreição</span><span class="tag">Escrituras</span><span class="tag">Discipulado</span></div>`}
function renderSermons(){return `${pageHeading('Meus sermões','Organize mensagens, séries e rascunhos em uma biblioteca pessoal.',button('Novo sermão','new-sermon','plus'))}<section class="panel"><div class="toolbar"><div class="input-search">${svg('search')}<input id="sermonFilter" placeholder="Buscar por título ou passagem..."></div><div class="segmented"><button class="active" data-filter="Todos">Todos</button><button data-filter="Em construção">Em construção</button><button data-filter="Concluído">Concluídos</button></div></div><div class="sermon-list" id="sermonList">${sermonCards()}</div></section>`}
function libraryEntries(){
 const entries=[];
 cloudStudies.forEach(x=>entries.push({kind:'studies',label:'ESTUDO BÍBLICO',title:x.title,reference:x.passage_reference||'Passagem não definida',summary:x.summary||x.historical_context||'Pesquisa exegética e observações da passagem.',date:x.updated_at,icon:'microscope',action:'open-study',id:x.id}));
 (libraryData.studyNotes||[]).forEach(x=>entries.push({kind:'notes',label:'NOTA DE ESTUDO · '+(x.category||'observação'),title:x.title||'Observação de pesquisa',reference:x.passage_reference||'',summary:x.content,date:x.updated_at||x.created_at,icon:'pen',action:x.study_id?'open-study':'none',id:x.study_id}));
 (libraryData.bibleNotes||[]).forEach(x=>entries.push({kind:'notes',label:'NOTA BÍBLICA',title:x.title||'Anotação pessoal',reference:x.passage_reference,summary:x.content,date:x.updated_at||x.created_at,icon:'bookOpen',action:'open-reference',referenceAction:x.passage_reference}));
 (libraryData.bookmarks||[]).forEach(x=>entries.push({kind:'bookmarks',label:'PASSAGEM MARCADA',title:x.label||'Passagem importante',reference:x.passage_reference,summary:'Versículo salvo no seu caderno bíblico.',date:x.created_at,icon:'bookmark',action:'open-reference',referenceAction:x.passage_reference}));
 (libraryData.sources||[]).forEach(x=>entries.push({kind:'sources',label:'FONTE BIBLIOGRÁFICA',title:x.title,reference:[x.authors,x.publication_year,x.publisher].filter(Boolean).join(' · '),summary:x.personal_notes||x.url||'Referência bibliográfica cadastrada.',date:x.updated_at||x.created_at,icon:'library',action:x.url?'open-url':'none',url:x.url}));
 sermons.forEach(x=>entries.push({kind:'sermons',label:'SERMÃO',title:x.title,reference:x.base_reference||x.reference||'Texto bíblico não definido',summary:x.objective||x.note||x.theme||'Mensagem da sua biblioteca ministerial.',date:x.updated_at||x.date,icon:'fileText',action:'open-sermon',id:x.id}));
 return entries;
}
function renderLibraryItems(){
 const root=document.getElementById('libraryResults');if(!root)return;
 const query=(document.getElementById('librarySearch')?.value||'').trim().toLocaleLowerCase('pt-BR');
 const entries=libraryEntries().filter(x=>(libraryCategory==='all'||x.kind===libraryCategory)&&(!query||(x.title+' '+x.reference+' '+x.summary+' '+x.label).toLocaleLowerCase('pt-BR').includes(query)));
 root.innerHTML=entries.length?entries.map(x=>`<article class="library-entry"><div class="library-entry-icon">${svg(x.icon)}</div><div class="library-entry-content"><div class="library-entry-meta"><span>${escapeHTML(x.label)}</span><time>${x.date?new Date(x.date).toLocaleDateString('pt-BR'):''}</time></div><h3>${escapeHTML(x.title||'Sem título')}</h3><strong class="library-entry-reference">${escapeHTML(x.reference||'')}</strong><p>${escapeHTML(x.summary||'')}</p><div class="library-entry-actions">${x.action==='open-study'?'<button class="text-link" data-action="open-study" data-id="'+escapeHTML(x.id)+'">Abrir estudo →</button>':x.action==='open-sermon'?'<button class="text-link" data-action="open-sermon" data-id="'+escapeHTML(x.id)+'">Abrir sermão →</button>':x.action==='open-reference'?'<button class="text-link" data-action="library-open-reference" data-reference="'+escapeHTML(x.referenceAction)+'">Abrir na Bíblia →</button>':x.action==='open-url'?'<a class="text-link" href="'+escapeHTML(x.url)+'" target="_blank" rel="noopener noreferrer">Abrir fonte ↗</a>':''}</div></div></article>`).join(''):'<div class="library-empty"><span>'+svg('library')+'</span><strong>Nenhum material encontrado</strong><p>Experimente outra busca ou escolha uma categoria diferente.</p></div>';
}
function renderLibrary(){
 const entries=libraryEntries();
 const categories=[['all','Tudo',entries.length],['studies','Estudos',entries.filter(x=>x.kind==='studies').length],['notes','Anotações',entries.filter(x=>x.kind==='notes').length],['bookmarks','Marcadores',entries.filter(x=>x.kind==='bookmarks').length],['sources','Fontes',entries.filter(x=>x.kind==='sources').length],['sermons','Sermões',entries.filter(x=>x.kind==='sermons').length]];
 return `${pageHeading('Biblioteca','Seu conhecimento bíblico reunido em um só lugar.', '<button class="btn btn-primary" data-action="library-add-source">'+svg('plus')+' Adicionar fonte</button>')}
 <section class="library-overview"><div><span class="eyebrow">ACERVO PESSOAL</span><strong>${entries.length}</strong><small>materiais organizados</small></div><div><span class="eyebrow">PESQUISAS</span><strong>${cloudStudies.length}</strong><small>estudos bíblicos</small></div><div><span class="eyebrow">REFERÊNCIAS</span><strong>${libraryData.bibleNotes.length+libraryData.bookmarks.length}</strong><small>notas e marcações</small></div><div><span class="eyebrow">BIBLIOGRAFIA</span><strong>${libraryData.sources.length}</strong><small>fontes cadastradas</small></div></section>
 <section class="panel library-panel"><div class="library-toolbar"><div><h2>Seu acervo</h2><p class="panel-sub">Pesquise estudos, anotações, passagens marcadas, fontes e mensagens.</p></div><div class="input-search library-search">${svg('search')}<input id="librarySearch" type="search" placeholder="Buscar por título, texto ou referência..."></div></div>
 <div class="library-filters">${categories.map(c=>'<button type="button" class="'+(libraryCategory===c[0]?'active':'')+'" data-library-filter="'+c[0]+'">'+c[1]+' <span>'+c[2]+'</span></button>').join('')}</div><div class="library-results" id="libraryResults"></div></section>`;
}
function renderAgenda(){
 const events=activeUser?cloudEvents:[];
 const series=activeUser?cloudSeries:[];
 const eventCards=events.length?events.map(ev=>{const p=eventDateParts(ev);const linkedSermon=sermons.find(s=>String(s.id)===String(ev.sermon_id||ev.sermonId));const linkedStudy=cloudStudies.find(s=>String(s.id)===String(ev.study_id||ev.studyId));return `<article class="event-card"><div class="event-date"><small>${p.month}</small><b>${p.day}</b></div><div class="event-info"><strong>${escapeHTML(ev.title)}</strong><small>${escapeHTML(ev.location||ev.description||'Compromisso ministerial')}</small><small>${new Date(ev.starts_at).toLocaleDateString('pt-BR',{weekday:'long',hour:'2-digit',minute:'2-digit'})}</small>${linkedSermon?`<button type="button" class="text-link" data-action="open-sermon" data-id="${escapeHTML(linkedSermon.id)}">Mensagem: ${escapeHTML(linkedSermon.title)} →</button>`:''}${linkedStudy?`<button type="button" class="text-link" data-action="open-study" data-id="${escapeHTML(linkedStudy.id)}">Estudo: ${escapeHTML(linkedStudy.title)} →</button>`:''}</div><span class="status-badge">${escapeHTML(({service:'Culto',preaching:'Pregação',teaching:'Ensino',meeting:'Reunião',prayer:'Oração',conference:'Conferência',other:'Outro'})[ev.event_type]||'Compromisso')}</span><div class="event-actions"><button class="text-link" data-event-edit="${escapeHTML(ev.id)}">Editar</button><button class="text-link danger" data-event-delete="${escapeHTML(ev.id)}">Excluir</button></div></article>`}).join(''):'<div class="empty-state">Nenhum compromisso futuro registrado. Adicione um evento para começar sua agenda.</div>';
 const seriesCards=series.length?series.map(s=>{const related=sermons.filter(x=>String(x.series_id||x.seriesId)===String(s.id));return `<article class="series-card"><div><strong>${escapeHTML(s.title)}</strong><p>${escapeHTML(s.description||'Série de mensagens')}</p><small>${related.length} mensagem(ns) vinculada(s)</small></div><div class="series-controls"><label class="series-status">Status<select class="field" data-series-status="${escapeHTML(s.id)}"><option value="planned" ${s.status==='planned'?'selected':''}>Planejada</option><option value="active" ${s.status==='active'?'selected':''}>Em andamento</option><option value="completed" ${s.status==='completed'?'selected':''}>Concluída</option><option value="archived" ${s.status==='archived'?'selected':''}>Arquivada</option></select></label><button type="button" class="text-link danger" data-series-delete="${escapeHTML(s.id)}" ${related.length?'disabled title="Desvincule as mensagens antes de excluir"':''}>Excluir série</button></div></article>`}).join(''):'<div class="empty-state">Nenhuma série criada. Organize mensagens em uma sequência temática ou expositiva.</div>';
 return `${pageHeading('Planejamento ministerial','Organize séries de mensagens, compromissos e materiais vinculados.',`<button class="btn btn-ghost" data-action="new-series">${svg('layers')} Nova série</button><button class="btn btn-primary" data-action="new-event">${svg('plus')} Novo compromisso</button>`)}<section class="panel"><div class="toolbar"><div><h3>Séries de mensagens</h3><p class="panel-sub">Planeje uma sequência e acompanhe seu desenvolvimento.</p></div><span class="status-badge">${series.length} série(s)</span></div><div class="series-list">${seriesCards}</div></section><section class="panel"><div class="toolbar"><div><h3>Agenda ministerial</h3><p class="panel-sub">${activeUser?'Compromissos sincronizados com sua conta.':'Entre para manter sua agenda sincronizada entre dispositivos.'}</p></div><span class="status-badge">${activeUser?'Nuvem':'Modo local'}</span></div><div class="event-list">${eventCards}</div></section>`;
}
function formatAssistantInline(value){return escapeHTML(value).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')}
function renderAnswerNavigation(raw){const headings=String(raw||'').split(/\r?\n/).map(line=>line.trim().match(/^#{1,3}\s+(.+)$/)).filter(Boolean).map(match=>match[1]);if(headings.length<2)return '';return '<nav class="answer-toc" aria-label="Navegar pelo estudo"><span>IR PARA</span>'+headings.map((heading,index)=>'<button type="button" data-answer-section="'+index+'">'+escapeHTML(heading)+'</button>').join('')+'</nav>';}
function renderAssistantMarkdown(raw){
 const lines=String(raw||'').replace(/\\\\([*#>])/g,'$1').split(/\r?\n/),out=[];let paragraph=[],listType=null,inSection=false,sectionIndex=0;
 const closeP=()=>{if(paragraph.length){out.push('<p>'+formatAssistantInline(paragraph.join(' '))+'</p>');paragraph=[];}};
 const closeL=()=>{if(listType){out.push('</'+listType+'>');listType=null;}};
 for(const rawLine of lines){const line=rawLine.trim();if(!line){closeP();closeL();continue;}
  const h=line.match(/^#{1,3}\s+(.+)$/);if(h){closeP();closeL();if(inSection)out.push('</div></details>');out.push('<details class="answer-section" open id="answer-section-'+sectionIndex+'"><summary>'+formatAssistantInline(h[1])+'</summary><div class="answer-section-body">');sectionIndex++;inSection=true;continue;}
  if(/^---+$/.test(line)){closeP();closeL();out.push('<hr>');continue;}
  if(line.startsWith('>')){closeP();closeL();out.push('<blockquote>'+formatAssistantInline(line.replace(/^>\s?/,''))+'</blockquote>');continue;}
  const ol=line.match(/^\d+[.)]\s+(.+)$/),ul=line.match(/^[-•]\s+(.+)$/);if(ol||ul){closeP();const next=ol?'ol':'ul';if(listType!==next){closeL();out.push('<'+next+'>');listType=next;}out.push('<li>'+formatAssistantInline((ol||ul)[1])+'</li>');continue;}
  closeL();paragraph.push(line);
 }closeP();closeL();if(inSection)out.push('</div></details>');return out.join('');
}
function assistantBubble(message){const klass=message.role==='user'?'user':'assistant';if(klass==='user')return '<div class="chat-bubble user">'+escapeHTML(message.content||'').replace(/\n/g,'<br>')+'</div>';return '<article class="chat-bubble assistant answer"><div class="answer-toolbar"><span class="answer-label">SHEMA · ESTUDO</span><button type="button" class="answer-copy" data-copy-answer>'+svg('copy')+' Copiar</button></div>'+renderAnswerNavigation(message.content)+'<div class="answer-content">'+renderAssistantMarkdown(message.content)+'</div><div class="answer-actions"><button type="button" class="answer-action primary" data-assistant-action="outline">'+svg('fileText')+' Transformar em esboço</button><button type="button" class="answer-action" data-assistant-action="lesson">'+svg('bookOpen')+' Preparar aula</button></div></article>';}
let aiMaterialDraft='';
function ensureAiSaveModal(){
 if(document.getElementById('aiSaveBackdrop'))return;
 const wrap=document.createElement('div');wrap.innerHTML=`<div class="modal-backdrop" id="aiSaveBackdrop" hidden><section class="modal ai-save-modal" role="dialog" aria-modal="true" aria-labelledby="aiSaveTitle"><div class="modal-head"><div><span class="eyebrow">ASSISTENTE SHEMA · BIBLIOTECA</span><h2 id="aiSaveTitle">Salvar material</h2><p class="panel-sub">O conteúdo ficará disponível para edição na sua Biblioteca.</p></div><button class="icon-button" type="button" data-ai-save-close aria-label="Fechar">${svg('x')}</button></div><form id="aiSaveForm"><label class="field-label">Título do material<input class="field" id="aiSaveName" required maxlength="180" placeholder="Ex.: A fidelidade de Deus"></label><div class="form-grid"><label class="field-label">Tipo de material<select class="field" id="aiSaveKind"><option value="outline">Esboço de sermão</option><option value="sermon">Sermão</option><option value="study">Estudo bíblico</option></select></label><label class="field-label">Passagem bíblica<input class="field" id="aiSaveReference" maxlength="180" placeholder="Ex.: Gênesis 26:1-12"></label></div><label class="field-label">Conteúdo editável<textarea class="field textarea" id="aiSaveContent" rows="13" required></textarea></label><div class="ai-save-hint">Você poderá abrir este material pela Biblioteca e continuar editando depois de salvá-lo.</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-ai-save-close>Cancelar</button><button type="submit" class="btn btn-primary">Salvar na Biblioteca ${svg('arrow')}</button></div></form></section></div>`;
 document.body.appendChild(wrap.firstElementChild);
 const backdrop=document.getElementById('aiSaveBackdrop');
 backdrop.addEventListener('click',e=>{if(e.target===backdrop||e.target.closest('[data-ai-save-close]'))backdrop.hidden=true;});
 document.getElementById('aiSaveForm').addEventListener('submit',saveAiMaterial);
}
function openAiSaveModal(content){
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para salvar materiais na Biblioteca.');window.SHEMA_AUTH_OPEN?.();return;}
 ensureAiSaveModal();aiMaterialDraft=String(content||'').trim();
 const first=aiMaterialDraft.split(/\r?\n/).map(x=>x.replace(/^#+\s*/, '').trim()).find(Boolean)||'Novo material';
 document.getElementById('aiSaveName').value=first.replace(/[*_]/g,'').slice(0,180);
 const ref=aiMaterialDraft.match(/(?:passagem|texto bíblico|referência)\s*[:—-]\s*([^\n.]+)/i);
 document.getElementById('aiSaveReference').value=ref?.[1]?.trim()||'';
 document.getElementById('aiSaveContent').value=aiMaterialDraft;
 document.getElementById('aiSaveKind').value=/\besboço\b/i.test(first)?'outline':/\bestudo\b/i.test(first)?'study':'outline';
 document.getElementById('aiSaveBackdrop').hidden=false;
 document.getElementById('aiSaveName').focus();
}
async function saveAiMaterial(e){
 e.preventDefault();const form=e.currentTarget,submit=form.querySelector('button[type="submit"]');
 const title=document.getElementById('aiSaveName').value.trim(),reference=document.getElementById('aiSaveReference').value.trim(),content=document.getElementById('aiSaveContent').value.trim(),kind=document.getElementById('aiSaveKind').value;
 if(!title||!content)return;
 submit.disabled=true;submit.textContent='Salvando...';
 try{
  if(!activeUser||!window.SHEMA_DB?.configured)throw new Error('Sua sessão não está disponível. Entre novamente e tente salvar.');
  if(kind==='study'){
   const parts=parseAssistantStudyContent(content);const saved=await window.SHEMA_DB.createStudy({title,passageReference:reference,studyType:'exegetical',status:'in_progress',summary:parts.summary,historicalContext:parts.historical,literaryContext:parts.literary,structureAnalysis:parts.structure,originalLanguages:parts.languages?parts.languages.split('\\n').filter(Boolean):[],biblicalConnections:parts.connections?parts.connections.split('\\n').filter(Boolean):[],theologicalThemes:parts.theology?parts.theology.split('\\n').filter(Boolean):[],pastoralApplication:parts.application,researchData:{origin:'assistant',format:'structured',content,otherContent:parts.other}});
   cloudStudies.unshift(saved);
  }else{
   const saved=await window.SHEMA_DB.createSermon({title,reference,type:'Expositiva',status:'draft',note:kind==='outline'?'Esboço criado com o Assistente Shema.':'Sermão criado com o Assistente Shema.',development:content,manuscript:content});
   sermons.unshift(saved);
  }
  document.getElementById('aiSaveBackdrop').hidden=true;
  toast(kind==='study'?'Estudo salvo na Biblioteca. Você poderá editá-lo em Estudos.':'Material salvo na Biblioteca. Você poderá editá-lo em Sermões.');
  if(currentPage==='biblioteca')renderPage('biblioteca');
 }catch(err){toast('Não foi possível salvar: '+(err.message||'erro'));}
 finally{submit.disabled=false;submit.innerHTML='Salvar na Biblioteca '+svg('arrow');}
}
function renderAssistant(){
 const conversation=assistantHistory.length?assistantHistory.map(assistantBubble).join(''):'<div class="chat-bubble assistant">Olá! Sou o Assistente Shema. Posso pesquisar uma passagem, ajudar a desenvolver uma ideia de sermão, elaborar um material ou revisar um estudo. Por onde começamos?</div>';
 return `${pageHeading('Assistente Shema','Pesquisa, organização e desenvolvimento com inteligência artificial.')}
 <div class="assistant-layout">
  <section class="assistant-box">
   <div class="assistant-head"><div class="assistant-avatar">${svg('sparkles')}</div><div><strong>Assistente Shema</strong><small>Pesquisa bíblica e preparação ministerial · OpenAI</small></div><span class="status-badge" style="margin-left:auto">Server-side</span></div>
   <div class="assistant-controls"><label for="assistantMode">Como deseja trabalhar?</label><select id="assistantMode" class="field"><option value="assist">Conversa e orientação</option><option value="research">Pesquisa aprofundada na web</option><option value="develop">Desenvolver uma ideia</option><option value="generate">Gerar um material completo</option><option value="review">Revisar um texto ou sermão</option></select></div>
   <div class="demo-note">Sua pergunta é enviada à OpenAI por uma função segura no servidor. A chave da API não fica no navegador. As respostas concluídas são salvas no seu histórico privado do Shema. A pesquisa aprofundada usa busca na web e pode gerar custos adicionais de API.</div>
   <div class="chat-area" id="chatArea" role="log" aria-live="polite" aria-label="Histórico da conversa. Use a rolagem para ler as respostas completas." tabindex="0">${conversation}</div>
   <form class="chat-input" id="chatForm"><input id="chatPrompt" maxlength="6000" placeholder="Pergunte sobre uma passagem ou ideia..." autocomplete="off" ${assistantBusy?'disabled':''}><button type="submit" aria-label="Enviar" ${assistantBusy?'disabled':''}>${svg('send')}</button></form>
   <div class="assistant-footnote">Não inclua informações confidenciais de terceiros. Revise referências e interpretações antes de utilizá-las no ensino.</div>
  </section>
  <aside class="panel"><h3>Comece por aqui</h3><p class="panel-sub">Escolha uma tarefa para orientar o assistente.</p><div class="prompt-list"><button class="prompt-chip" data-prompt="Pesquise o contexto histórico-literário de Lucas 24:13-35 e apresente fontes verificáveis.">Pesquisar o contexto de Lucas 24</button><button class="prompt-chip" data-prompt="Ajude-me a desenvolver a proposição central de um sermão expositivo a partir de uma passagem.">Desenvolver a proposição central</button><button class="prompt-chip" data-prompt="Crie um estudo bíblico completo com observação, interpretação e aplicação pastoral para a passagem que vou informar.">Criar um estudo bíblico</button><button class="prompt-chip" data-prompt="Revise meu esboço e identifique afirmações que precisam de fundamentação no texto ou em fontes.">Revisar um esboço</button></div><div class="callout" style="margin-top:17px"><strong>Pesquisa com responsabilidade</strong><br>O assistente distingue observação, interpretação e aplicação. Quando usa busca na web, apresenta links das fontes consultadas. A IA é apoio de pesquisa, não autoridade teológica.</div><div class="ai-model-card"><span class="eyebrow">MODELOS CONFIGURADOS</span><strong>GPT-6.2 Sol</strong><small>Assistência, desenvolvimento e revisão</small><strong>GPT-6.2 Astra</strong><small>Pesquisa aprofundada com busca web</small></div></aside>
 </div>`;
}
function renderComing(title,desc,items){return `${pageHeading(title,desc)}<section class="feature-placeholder"><span class="status-badge">Módulo planejado</span><h3>Um novo espaço para ampliar seu ministério.</h3><p>Esta área faz parte da visão do Shema e será construída depois da base de estudo e preparação bíblica. A estrutura já está prevista no mapa do produto.</p><div class="tag-list">${items.map(x=>`<span class="tag">${x}</span>`).join('')}</div></section>`}
async function exportShemaBackup(buttonEl){
 if(buttonEl){buttonEl.disabled=true;buttonEl.textContent='Preparando backup…';}
 try{
  const cloud=Boolean(activeUser&&window.SHEMA_DB?.configured);
  if(cloud){const synced=await refreshShemaData({quiet:true});if(!synced)throw new Error('A sincronização falhou. Tente novamente antes de exportar para evitar um backup incompleto.');}
  const sermonSections={};
  if(cloud){
   const failures=[];
   for(const sermon of sermons){
    try{const sections=await window.SHEMA_DB.loadSermonSections(sermon.id);if(!Array.isArray(sections))throw new Error('Formato de divisões inválido');sermonSections[String(sermon.id)]=sections;}
    catch(error){failures.push((sermon.title||sermon.id)+': '+(error.message||'falha ao carregar divisões'));}
   }
   if(failures.length)throw new Error('Não foi possível incluir todas as divisões dos sermões. Nenhum backup foi gerado. '+failures.slice(0,3).join(' | '));
  }
  const localKeys=['shema-sermons','shema-bible-personal-v1','shema-bible-reading-history-v1','shema-active-reading-plan-v1','shema-reading-plan-history-v1','shema-reading-plans-v1','shema-verse-annotations-v1','shema-verse-selection-comments-v1','shema-bible-reading-timer-v1','shema-daily-verse-v1','shema-bible-version','shema-bible-location','shema-sermons-backup-before-cloud-migration'];
  const localData={};localKeys.forEach(key=>{const value=localStorage.getItem(key);if(value!==null){try{localData[key]=JSON.parse(value);}catch(_){localData[key]=value;}}});
  const localBibleVersions=window.SHEMA_BIBLE?.exportLocalVersions?await window.SHEMA_BIBLE.exportLocalVersions():[];
  const counts={sermons:sermons.length,sermonSections:Object.values(sermonSections).reduce((n,rows)=>n+rows.length,0),studies:cloudStudies.length,events:cloudEvents.length,sermonSeries:cloudSeries.length,bibleNotes:(libraryData.bibleNotes||[]).length,bibleBookmarks:(libraryData.bookmarks||[]).length,studyNotes:(libraryData.studyNotes||[]).length,sources:(libraryData.sources||[]).length,sourceCitations:(libraryData.citations||[]).length,localStorageKeys:Object.keys(localData).length,importedBibleVersions:localBibleVersions.length};
  const backup={app:'Shema',format:'shema-backup',formatVersion:3,exportedAt:new Date().toISOString(),account:activeUser?{id:activeUser.id,email:activeUser.email}:null,scope:cloud?'cloud-and-local':'local-browser-only',counts:counts,data:{sermons:sermons,sermonSections:sermonSections,studies:cloudStudies,events:cloudEvents,sermonSeries:cloudSeries,library:{bibleNotes:libraryData.bibleNotes||[],bookmarks:libraryData.bookmarks||[],studyNotes:libraryData.studyNotes||[],sources:libraryData.sources||[],citations:libraryData.citations||[]},localStorage:localData,importedBibleVersions:localBibleVersions},limitations:['A restauração adiciona os registros ao conteúdo atual e não substitui nem apaga os dados existentes.','As traduções importadas são incluídas como cópias locais normalizadas; mantenha também os arquivos JSON originais como cópia adicional.']};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');
  anchor.href=url;anchor.download='shema-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(anchor);anchor.click();anchor.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Backup validado e exportado. Guarde também os arquivos JSON das traduções importadas.');
 }catch(error){toast('Não foi possível exportar o backup: '+(error.message||'erro'));}
 finally{if(buttonEl){buttonEl.disabled=false;buttonEl.innerHTML=svg('download')+' Exportar backup JSON';}}
}

async function restoreShemaBackup(file){
 if(!file)throw new Error('Selecione um arquivo de backup.');
 if(file.size>80*1024*1024)throw new Error('O arquivo excede o limite de 80 MB.');
 const raw=JSON.parse(await file.text());
 if(!raw||raw.app!=='Shema'||raw.format!=='shema-backup'||![2,3].includes(Number(raw.formatVersion))||!raw.data)throw new Error('Este arquivo não é um backup Shema compatível.');
 const data=raw.data,local=data.localStorage||{},library=data.library||{};
 for(const key of ['sermons','studies','events','sermonSeries'])if(data[key]!==undefined&&!Array.isArray(data[key]))throw new Error('Lista inválida no backup: '+key+'.');
 for(const key of ['bibleNotes','bookmarks','studyNotes','sources','citations'])if(library[key]!==undefined&&!Array.isArray(library[key]))throw new Error('Lista inválida na biblioteca: '+key+'.');
 if(data.sermonSections!==undefined&&(!data.sermonSections||typeof data.sermonSections!=='object'||Array.isArray(data.sermonSections)))throw new Error('Estrutura de divisões dos sermões inválida.');
 for(const [id,sections] of Object.entries(data.sermonSections||{}))if(!Array.isArray(sections))throw new Error('Divisões inválidas para o sermão '+id+'.');
 const imported=Array.isArray(data.importedBibleVersions)?data.importedBibleVersions:[];
 if(data.importedBibleVersions!==undefined&&!Array.isArray(data.importedBibleVersions))throw new Error('Lista de traduções importadas inválida.');
 const cloud=Boolean(activeUser&&window.SHEMA_DB?.configured);
 const summary='Backup de '+(raw.exportedAt||'data não informada')+'\n\nSermões: '+(data.sermons||[]).length+'\nEstudos: '+(data.studies||[]).length+'\nEventos: '+(data.events||[]).length+'\nSéries: '+(data.sermonSeries||[]).length+'\nAnotações bíblicas: '+(library.bibleNotes||[]).length+'\nMarcadores: '+(library.bookmarks||[]).length+'\nAnotações de estudo: '+(library.studyNotes||[]).length+'\nFontes: '+(library.sources||[]).length+'\nCitações: '+(library.citations||[]).length+'\nTraduções importadas: '+imported.length+'\n\n'+(cloud?'Os registros da nuvem serão adicionados à conta conectada.':'Sem conta conectada: somente dados locais e traduções serão restaurados.');
 if(!window.confirm(summary+'\n\nA restauração adiciona os registros ao conteúdo atual; não apaga os dados existentes.\n\nIMPORTANTE: não selecione o mesmo backup novamente se a restauração for interrompida. Os registros já importados permanecem na conta e uma nova tentativa pode criar duplicatas. Se houver interrupção, pare e confira os dados antes de tentar outra vez.\n\nDeseja continuar?'))return;
 const button=view.querySelector('[data-settings-restore]');if(button){button.disabled=true;button.textContent='Restaurando…';}
 let count={local:0,versions:0,cloud:0};
 try{
  const allowed=['shema-sermons','shema-bible-personal-v1','shema-bible-reading-history-v1','shema-active-reading-plan-v1','shema-reading-plan-history-v1','shema-reading-plans-v1','shema-verse-annotations-v1','shema-verse-selection-comments-v1','shema-bible-reading-timer-v1','shema-daily-verse-v1','shema-bible-version','shema-bible-location','shema-sermons-backup-before-cloud-migration'];
  for(const key of allowed)if(Object.prototype.hasOwnProperty.call(local,key)){
   const incoming=local[key],existingRaw=localStorage.getItem(key);let merged=incoming;
   if(existingRaw!==null){
    let existing;try{existing=JSON.parse(existingRaw)}catch(_){existing=existingRaw}
    if(Array.isArray(existing)&&Array.isArray(incoming)){
     const identity=item=>item&&typeof item==='object'?(item.id||item.slug||item.reference||item.passage_reference||item.date||JSON.stringify(item)):String(item);
     const seen=new Set(existing.map(identity));merged=existing.concat(incoming.filter(item=>{const id=identity(item);if(seen.has(id))return false;seen.add(id);return true;}));
    }else if(existing&&incoming&&typeof existing==='object'&&typeof incoming==='object'&&!Array.isArray(existing)&&!Array.isArray(incoming)){
     merged={...incoming,...existing};
    }else{merged=existing;}
   }
   localStorage.setItem(key,typeof merged==='string'?merged:JSON.stringify(merged));count.local++;
  }
  if(imported.length)count.versions=await window.SHEMA_BIBLE.restoreLocalVersions(imported);
  if(cloud){
   const db=window.SHEMA_DB,seriesMap={},sermonMap={},studyMap={},sourceMap={};
   for(const item of data.sermonSeries||[]){const created=await db.createSermonSeries({title:item.title,description:item.description,status:item.status});seriesMap[item.id]=created.id;count.cloud++;}
   for(const item of data.sermons||[]){const payload={...item,series_id:seriesMap[item.series_id]||null};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);const created=await db.createSermon(payload);sermonMap[item.id]=created.id;count.cloud++;}
   for(const item of data.studies||[]){const payload={...item};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);const created=await db.createStudy(payload);studyMap[item.id]=created.id;count.cloud++;}
   for(const [oldId,sections] of Object.entries(data.sermonSections||{})){const newId=sermonMap[oldId];if(!newId)continue;for(const item of sections||[]){const payload={...item,sermon_id:newId,parent_id:null};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);await db.createSermonSection(payload);count.cloud++;}}
   for(const item of library.sources||[]){const payload={...item};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);const created=await db.createSource(payload);sourceMap[item.id]=created.id;count.cloud++;}
   for(const item of library.studyNotes||[]){const payload={...item,study_id:studyMap[item.study_id]||null};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);if(payload.study_id){await db.createStudyNote(payload);count.cloud++;}}
   for(const item of library.bibleNotes||[]){const payload={...item};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);await db.createBibleNote(payload);count.cloud++;}
   for(const item of library.bookmarks||[]){const payload={...item};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);await db.createBibleBookmark(payload);count.cloud++;}
   for(const item of library.citations||[]){const payload={...item,source_id:sourceMap[item.source_id]||null,study_id:studyMap[item.study_id]||null,sermon_id:sermonMap[item.sermon_id]||null};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);if(payload.source_id){await db.createSourceCitation(payload);count.cloud++;}}
   for(const item of data.events||[]){const payload={...item,sermon_id:sermonMap[item.sermon_id]||null,study_id:studyMap[item.study_id]||null};['id','owner_id','user_id','created_at','updated_at'].forEach(k=>delete payload[k]);await db.createEvent(payload);count.cloud++;}
  }
  if(cloud)await refreshShemaData({quiet:true});
  toast('Restauração concluída: '+count.local+' dados locais, '+count.versions+' traduções e '+count.cloud+' registros da nuvem.');
  renderPage('configuracoes');
 }catch(error){toast('Restauração interrompida após '+count.cloud+' registros: '+(error.message||'erro')+'. Os itens já importados foram mantidos.');}
 finally{const b=view.querySelector('[data-settings-restore]');if(b){b.disabled=false;b.textContent='Restaurar backup JSON';}}
}

function renderSettings(){const email=activeUser?.email||'Nenhuma conta conectada';const accountState=activeUser?'Conta conectada e sincronização disponível':'Modo visitante · dados locais neste navegador';const location=(()=>{try{const x=JSON.parse(localStorage.getItem('shema-bible-location')||'null');return x&&x.book?String(x.book).toUpperCase()+' · capítulo '+x.chapter:'Nenhuma leitura recente registrada'}catch(_){return 'Nenhuma leitura recente registrada'}})();return `<div class="page-heading"><div><h1>Configurações</h1><p>Gerencie sua conta, preferências de leitura, sincronização e segurança.</p></div></div><section class="panel" style="max-width:820px"><span class="eyebrow">PERFIL E ACESSO</span><h3>Conta Shema</h3><div class="list-row"><span class="avatar">${escapeHTML(userDisplayName().slice(0,2).toUpperCase())}</span><span class="list-main"><strong>${escapeHTML(userDisplayName())}</strong><small id="settingsAccountEmail">${escapeHTML(email)} · ${escapeHTML(accountState)}</small></span><button type="button" class="btn btn-ghost" data-settings-account-action>${activeUser?'Sair da conta':'Entrar / criar conta'}</button></div><p class="panel-sub">Sua conta mantém sermões, estudos, agenda e materiais sincronizados. A preferência de leitura fica neste navegador; traduções importadas e planos são sincronizados quando você está conectado.</p></section><section class="panel" style="max-width:820px;margin-top:18px"><span class="eyebrow">PREFERÊNCIAS DO LEITOR</span><h3>Leitura bíblica</h3><div class="form-grid"><label class="field-label">Tradução preferida<select class="field" id="settingsBibleVersion" disabled><option>Carregando versões disponíveis...</option></select></label><div class="field-label">Última posição de leitura<div class="field" id="settingsBibleLocation" style="display:flex;align-items:center;min-height:44px">${escapeHTML(location)}</div></div></div><div class="modal-actions" style="justify-content:flex-start"><button type="button" class="btn btn-primary" data-settings-open-bible>Abrir leitor bíblico</button><span class="panel-sub" id="settingsBibleStatus">A tradução escolhida será salva neste navegador.</span></div></section><section class="panel" style="max-width:820px;margin-top:18px"><span class="eyebrow">SINCRONIZAÇÃO</span><h3>Armazenamento e sincronização</h3><div class="list-row"><span class="list-icon">${svg('cloud')}</span><span class="list-main"><strong>Dados da sua conta</strong><small>Atualize os materiais da nuvem antes de continuar trabalhando.</small></span><button type="button" class="btn btn-ghost" data-settings-sync>Sincronizar agora</button></div><div class="callout" style="margin-top:18px">A sincronização atualiza os dados na nuvem. A exportação cria uma cópia independente para segurança.</div></section><section class="panel" style="max-width:820px;margin-top:18px"><div class="toolbar"><div><span class="eyebrow">SEGURANÇA DOS DADOS</span><h3>Backup dos seus materiais</h3><p class="panel-sub">Exporte sermões, divisões, estudos, agenda, séries, biblioteca e dados locais de leitura em um arquivo JSON.</p></div></div><div class="list-row"><span class="list-icon">${svg('file')}</span><span class="list-main"><strong>Backup completo em JSON</strong><small>Inclui os registros sincronizados e os dados locais disponíveis neste navegador. Inclui cópias normalizadas das traduções importadas. Não inclui senhas, chaves de API nem os arquivos JSON originais dessas traduções.</small></span><button type="button" class="btn btn-primary" data-settings-export>${svg('download')} Exportar backup JSON</button></div><p class="panel-sub" style="margin-top:12px">O arquivo preserva seus registros e preferências. A restauração adiciona os dados ao conteúdo atual e não exclui os registros existentes.</p><div class="list-row" style="margin-top:18px"><span class="list-main"><strong>Restaurar backup JSON</strong><small>Selecione um arquivo Shema v2 ou v3. O sistema valida o conteúdo e pede confirmação antes de importar.</small></span><input type="file" id="settingsBackupFile" accept=".json,application/json" hidden><button type="button" class="btn btn-ghost" data-settings-restore>Restaurar backup JSON</button></div><p class="panel-sub" id="settingsRestoreStatus" style="margin-top:10px">A restauração não substitui os dados atuais.</p></section>`}
function contentSourceText(kind,id){
 const item=(kind==='sermon'?sermons:cloudStudies).find(x=>String(x.id)===String(id));
 if(!item)return '';
 if(kind==='sermon'){
  return [item.title,item.reference||item.base_reference,item.objective,item.theme,item.centralProposition||item.proposition,item.introduction,item.development,item.conclusion,item.appeal,item.manuscript].filter(Boolean).join('\n\n').slice(0,2600);
 }
 const rd=item.research_data||item.researchData||{};
 const dossier=rd.dossier||{};
 const deep=Array.isArray(rd.deepResearch)?rd.deepResearch.map(x=>x.title+'\n'+(x.answer||x.content||'')).join('\n\n'):'';
 return [item.title,item.passage_reference||item.passageReference,item.summary,item.historical_context||item.historicalContext,item.literary_context||item.literaryContext,item.structure_analysis||item.structureAnalysis,(item.original_languages||item.originalLanguages||[]).join('\n'),(item.biblical_connections||item.biblicalConnections||[]).join('\n'),(item.theological_themes||item.theologicalThemes||[]).join('\n'),item.pastoral_application||item.pastoralApplication,JSON.stringify(dossier),deep,rd.content].filter(Boolean).join('\n\n').slice(0,2600);
}
function renderContentStudio(){
 const sermonOptions=sermons.map(s=>'<option value="'+escapeHTML(s.id)+'">'+escapeHTML(s.title)+' · '+escapeHTML(s.reference||'Sem referência')+'</option>').join('');
 const studyOptions=cloudStudies.map(s=>'<option value="'+escapeHTML(s.id)+'">'+escapeHTML(s.title)+' · '+escapeHTML(s.passage_reference||'Sem referência')+'</option>').join('');
 return `${pageHeading('Estúdio de conteúdo','Transforme estudos e mensagens em materiais prontos para comunicar a Palavra.')}<div class="content-studio-grid"><section class="panel content-studio-controls"><div class="card-heading"><div><span class="eyebrow">ORIGEM DO CONTEÚDO</span><h3>Comece com uma mensagem ou estudo</h3></div></div><label class="field-label">Material de origem<select id="contentSourceType" class="field"><option value="sermon">Sermão</option><option value="study">Estudo bíblico</option><option value="manual">Texto próprio</option></select></label><label class="field-label" id="contentSourceWrap">Selecione o material<select id="contentSource" class="field">${sermonOptions}</select></label><label class="field-label">Formato do conteúdo<select id="contentFormat" class="field"><option value="devotional">Devocional</option><option value="reel">Roteiro para Reels / Stories</option><option value="carousel">Carrossel ilustrado para Instagram</option><option value="caption">Legenda para redes sociais</option><option value="article">Artigo ou reflexão</option><option value="group">Material para pequeno grupo</option><option value="newsletter">Texto para newsletter</option></select></label><div class="form-grid"><label class="field-label">Público<select id="contentAudience" class="field"><option>Comunidade da igreja</option><option>Novos convertidos</option><option>Jovens e adolescentes</option><option>Líderes e professores</option><option>Público geral</option></select></label><label class="field-label">Tom<select id="contentTone" class="field"><option value="pastoral e próximo">Pastoral e próximo</option><option value="profundo e didático">Profundo e didático</option><option value="devocional e acolhedor">Devocional e acolhedor</option><option value="direto e provocativo, sem agressividade">Direto e provocativo</option><option value="institucional">Institucional</option></select></label></div><label class="field-label">Orientação adicional<textarea id="contentBrief" class="field textarea" rows="3" placeholder="Ex.: destacar a esperança em Cristo; evitar clichês; duração de até 60 segundos..."></textarea></label><div id="carouselOptions" class="carousel-options" hidden><div class="form-grid"><label class="field-label">Direção visual<select id="carouselStyle" class="field"><option value="illustrated">Ilustrado 2D</option><option value="editorial">Editorial</option><option value="cinematic">Cinematográfico</option></select></label><label class="field-label">Formato<select id="carouselRatio" class="field"><option value="4:5">Vertical 4:5</option><option value="1:1">Quadrado 1:1</option></select></label></div><label class="field-label">Quantidade de páginas<select id="carouselCount" class="field"><option value="6">6 páginas</option><option value="7" selected>7 páginas</option><option value="8">8 páginas</option><option value="9">9 páginas</option></select></label><p class="panel-sub">O Shema criará o roteiro e uma direção de ilustração para cada página. As imagens poderão ser adicionadas e cada página exportada em PNG.</p></div><label class="field-label" id="contentManualWrap" hidden>Texto-base<textarea id="contentManual" class="field textarea" rows="5" placeholder="Cole aqui o sermão, estudo ou ideia que deseja transformar."></textarea></label><button class="btn btn-primary content-generate" id="contentGenerate">${svg('sparkles')} Gerar conteúdo com IA</button><p class="panel-sub">A IA utiliza o material selecionado como base. O resultado será editável e não será salvo automaticamente.</p></section><section class="panel content-studio-output"><div class="toolbar"><div><span class="eyebrow">ÁREA DE CRIAÇÃO</span><h3>Seu conteúdo</h3></div><span class="status-badge" id="contentStatus">Aguardando criação</span></div><div id="contentOutputEmpty" class="content-empty"><span>${svg('layers')}</span><strong>Seu próximo conteúdo começa aqui</strong><p>Escolha um material, defina o formato e gere uma primeira versão para editar.</p></div><div id="contentOutputWrap" hidden><label class="field-label">Título<textarea id="contentTitle" class="field" rows="1" placeholder="Título do conteúdo"></textarea></label><div id="contentCarouselWorkspace" class="content-carousel-workspace" hidden></div><label class="field-label">Conteúdo<textarea id="contentResult" class="field textarea content-result" rows="18" placeholder="O conteúdo gerado aparecerá aqui."></textarea></label><div class="content-output-actions"><button class="btn btn-ghost" id="contentCopy">${svg('copy')} Copiar</button><button class="btn btn-primary" id="contentSave">${svg('library')} Salvar na Biblioteca</button></div></div></section></div>`;
}
function parseCarouselJSON(raw){
 const text=String(raw||'').replace(/^﻿/,'').trim();
 const clean=text.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
 const start=clean.indexOf('{'),end=clean.lastIndexOf('}');
 if(start<0||end<start)throw new Error('A IA não retornou a estrutura do carrossel. Gere novamente.');
 const data=JSON.parse(clean.slice(start,end+1));
 if(!Array.isArray(data.slides)||!data.slides.length)throw new Error('O roteiro não contém páginas válidas.');
 return data;
}
function renderCarouselWorkspace(){
 const host=document.getElementById('contentCarouselWorkspace');if(!host)return;
 const ratio=contentCarouselRatio==='1:1'?'1 / 1':'4 / 5';
 host.innerHTML='<div class="carousel-workspace-head"><div><span class="eyebrow">CARROSSEL EDITÁVEL</span><h3>'+escapeHTML(contentDraft?.title||'Novo carrossel')+'</h3><p class="panel-sub">'+contentCarouselSlides.length+' páginas · '+(contentCarouselStyle==='illustrated'?'Ilustrado 2D':contentCarouselStyle==='editorial'?'Editorial':'Cinematográfico')+'</p></div><div class="carousel-head-actions"><button class="btn btn-ghost" id="carouselGenerateAll">Gerar ilustrações</button><button class="btn btn-primary" id="carouselExportAll">Exportar páginas PNG</button></div></div><div class="carousel-slide-grid">'+contentCarouselSlides.map((slide,index)=>'<article class="carousel-slide-editor"><div class="carousel-slide-preview" style="aspect-ratio:'+ratio+';--slide-bg:'+['#e8d9bd','#dce5df','#e8d4c8','#d8e1ed'][index%4]+'"><div class="carousel-slide-art">'+(slide.image?'<img src="'+slide.image+'" alt="Ilustração da página '+(index+1)+'">':'<span class="carousel-art-symbol">✳</span><small>ÁREA DA ILUSTRAÇÃO</small>')+'</div><span class="carousel-slide-kicker">'+escapeHTML(slide.kicker||'SHEMA · REFLEXÃO BÍBLICA')+'</span><h4>'+escapeHTML(slide.title||'Título da página')+'</h4><p>'+escapeHTML(slide.text||'Texto da página')+'</p><small class="carousel-slide-reference">'+escapeHTML(slide.reference||'')+'</small><span class="carousel-slide-number">'+String(index+1).padStart(2,'0')+' / '+String(contentCarouselSlides.length).padStart(2,'0')+'</span></div><div class="carousel-slide-fields"><label class="field-label">Título<input class="field" data-slide-field="title" data-slide-index="'+index+'" value="'+escapeHTML(slide.title||'')+'"></label><label class="field-label">Texto<textarea class="field textarea" rows="3" data-slide-field="text" data-slide-index="'+index+'">'+escapeHTML(slide.text||'')+'</textarea></label><label class="field-label">Referência bíblica<input class="field" data-slide-field="reference" data-slide-index="'+index+'" value="'+escapeHTML(slide.reference||'')+'"></label><label class="field-label">Direção da ilustração<textarea class="field textarea" rows="2" readonly>'+escapeHTML(slide.imagePrompt||'Ilustração relacionada ao tema desta página.')+'</textarea></label><label class="field-label">Imagem da página<input class="field" type="file" accept="image/*" data-slide-image="'+index+'"></label><div class="carousel-slide-actions"><button class="btn btn-ghost" data-copy-image-prompt="'+index+'">Copiar prompt</button><button class="btn btn-ghost" data-generate-slide="'+index+'">Gerar arte</button><button class="btn btn-ghost" data-export-slide="'+index+'">Baixar PNG</button></div></div></article>').join('')+'</div>';
 host.querySelectorAll('[data-slide-field]').forEach(input=>input.addEventListener('input',()=>{const i=Number(input.dataset.slideIndex);contentCarouselSlides[i][input.dataset.slideField]=input.value;const preview=host.querySelectorAll('.carousel-slide-preview')[i];const field=input.dataset.slideField;const target=field==='title'?preview.querySelector('h4'):field==='text'?preview.querySelector('p'):preview.querySelector('.carousel-slide-reference');if(target)target.textContent=input.value;}));
 host.querySelectorAll('[data-slide-image]').forEach(input=>input.addEventListener('change',()=>{const file=input.files?.[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Selecione um arquivo de imagem.');return}const reader=new FileReader();reader.onload=()=>{contentCarouselSlides[Number(input.dataset.slideImage)].image=reader.result;renderCarouselWorkspace()};reader.readAsDataURL(file)}));
 host.querySelectorAll('[data-copy-image-prompt]').forEach(button=>button.addEventListener('click',async()=>{const p=contentCarouselSlides[Number(button.dataset.copyImagePrompt)].imagePrompt||'';try{await navigator.clipboard.writeText(p);toast('Direção visual copiada.')}catch(_){toast('Não foi possível copiar o prompt.')}})); host.querySelector('#carouselGenerateAll')?.addEventListener('click',()=>generateCarouselIllustrations());
 host.querySelectorAll('[data-generate-slide]').forEach(button=>button.addEventListener('click',async()=>{
  if(button.disabled)return;button.disabled=true;button.textContent='Gerando...';
  try{await generateCarouselIllustration(Number(button.dataset.generateSlide));}
  catch(error){reportCarouselImageError(error,Number(button.dataset.generateSlide));}
  finally{button.disabled=false;button.textContent='Gerar arte';}
 }));

 host.querySelectorAll('[data-export-slide]').forEach(button=>button.addEventListener('click',()=>exportCarouselSlide(Number(button.dataset.exportSlide))));
 host.querySelector('#carouselExportAll')?.addEventListener('click',async()=>{for(let i=0;i<contentCarouselSlides.length;i++){await exportCarouselSlide(i);await new Promise(resolve=>setTimeout(resolve,350))}toast('Exportação das páginas iniciada.')});
}
function isCarouselQuotaError(error){
 return Number(error?.status)===429||error?.code==='IMAGE_BILLING_REQUIRED'||error?.code==='IMAGE_QUOTA_EXCEEDED'||/cota.*(gemini|imagem)|free tier|billing|limite.*requisições/i.test(String(error?.message||''));
}
function reportCarouselImageError(error,index){
 const status=document.getElementById('contentStatus');
 const message=isCarouselQuotaError(error)
  ? 'A geração de imagens está bloqueada pela cota do projeto Gemini. Confira o faturamento e a chave usada pelo Shema no Google AI Studio.'
  : (error?.message||'Não foi possível gerar esta ilustração.');
 if(status)status.textContent='Página '+(index+1)+': '+message;
 toast(message);
}
async function generateCarouselIllustration(index){
 const slide=contentCarouselSlides[index];if(!slide)return;
 const status=document.getElementById('contentStatus');if(status)status.textContent='Gerando ilustração '+(index+1)+' de '+contentCarouselSlides.length+'...';
 const styles={
  illustrated:'Ilustração editorial 2D cristã, desenho manual expressivo, contornos orgânicos, pintura digital com textura de papel e pincel, personagens humanos acolhedores e expressivos, paleta rica e harmoniosa, composição narrativa contemporânea.',
  editorial:'Ilustração editorial sofisticada, formas gráficas, composição minimalista, texturas de impressão, paleta limitada e contraste elegante, linguagem visual de revista cultural.',
  cinematic:'Arte bíblica cinematográfica, iluminação dramática natural, profundidade atmosférica, paleta quente, composição de filme, realismo pictórico e emoção contida.'
 };
 const prompt='Crie uma ilustração vertical para uma página de carrossel cristão. Estilo visual: '+styles[contentCarouselStyle]+'. Cena específica: '+(slide.imagePrompt||slide.title||'Cena bíblica simbólica')+'. A imagem deve comunicar visualmente a ideia sem depender de palavras. Mantenha a mesma linguagem artística e coerência de personagens com as demais páginas do carrossel. Deixe áreas de respiro para que o texto seja diagramado depois. Não desenhe letras, palavras, números, versículos, logotipos nem marcas d’água. Evite aparência plástica, estereótipos e anacronismos bíblicos.';
 try{
  const result=await window.SHEMA_DB.generateCarouselImage({prompt,aspectRatio:contentCarouselRatio==='1:1'?'1:1':'4:5'});
  slide.image=result.dataUrl;
  const card=document.querySelectorAll('.carousel-slide-editor')[index],art=card?.querySelector('.carousel-slide-art');
  if(art)art.innerHTML='<img src="'+result.dataUrl+'" alt="Ilustração gerada para a página '+(index+1)+'">';
  if(status)status.textContent='Ilustração '+(index+1)+' de '+contentCarouselSlides.length+' pronta';
  return result;
 }catch(error){
  if(status)status.textContent=isCarouselQuotaError(error)
   ? 'A geração foi bloqueada: a cota de imagens do Gemini está zerada para este projeto.'
   : 'Falha ao gerar a ilustração: '+(error?.message||'erro desconhecido');
  throw error;
 }
}
async function generateCarouselIllustrations(){
 if(!contentCarouselSlides.length)return;
 const button=document.getElementById('carouselGenerateAll');if(button)button.disabled=true;
 let done=0,failed=0,quotaBlocked=false;
 try{
  for(let i=0;i<contentCarouselSlides.length;i++){
   if(contentCarouselSlides[i].image){done++;continue}
   try{
    await generateCarouselIllustration(i);done++;
   }catch(error){
    failed++;
    if(isCarouselQuotaError(error)){quotaBlocked=true;break;}
   }
  }
 }finally{if(button)button.disabled=false;}
 const status=document.getElementById('contentStatus');
 if(quotaBlocked){
  const message='O Gemini está sem cota de imagens neste projeto. O roteiro foi criado, mas as ilustrações não podem ser geradas até liberar o acesso pago/cota no Google AI Studio.';
  if(status)status.textContent=message;
  toast(message);
 }else if(failed){
  if(status)status.textContent=done+' ilustrações prontas · '+failed+' falharam';
  toast('Algumas ilustrações não foram geradas. Você pode tentar novamente.');
 }else{
  if(status)status.textContent='Todas as '+done+' ilustrações foram geradas';
  toast('Ilustrações geradas para todas as páginas.');
 }
}

async function exportCarouselSlide(index){
 const slide=contentCarouselSlides[index];if(!slide)return;
 const canvas=document.createElement('canvas'),size=contentCarouselRatio==='1:1'?1080:1080,height=contentCarouselRatio==='1:1'?1080:1350;canvas.width=size;canvas.height=height;
 const ctx=canvas.getContext('2d');const palettes=[['#eadfc9','#29251f'],['#dce7e2','#203a39'],['#ead7cc','#3b2825'],['#dce3ef','#20324b']];const colors=palettes[index%palettes.length];
 ctx.fillStyle=colors[0];ctx.fillRect(0,0,size,height);
 if(slide.image){try{const img=new Image();img.src=slide.image;await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject});const scale=Math.max(size/img.width,height/img.height),w=img.width*scale,h=img.height*scale;ctx.globalAlpha=.82;ctx.drawImage(img,(size-w)/2,(height-h)/2,w,h);ctx.globalAlpha=1;ctx.fillStyle='rgba(20,18,16,.42)';ctx.fillRect(0,0,size,height)}catch(_){}}
 else{const grad=ctx.createLinearGradient(0,0,size,height);grad.addColorStop(0,colors[0]);grad.addColorStop(1,index%2?'#aebdb7':'#c8a98c');ctx.fillStyle=grad;ctx.fillRect(0,0,size,height);ctx.globalAlpha=.18;ctx.fillStyle='#fff';for(let n=0;n<9;n++){ctx.beginPath();ctx.arc((n*173)%size,(n*239)%height,100+(n%3)*45,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
 ctx.fillStyle='#ed7b35';ctx.fillRect(76,82,66,7);
 ctx.fillStyle=slide.image?'#fff':colors[1];ctx.font='700 26px Arial';ctx.fillText((slide.kicker||'SHEMA · REFLEXÃO BÍBLICA').toUpperCase().slice(0,48),78,145);
 ctx.font='700 76px Arial';wrapCanvasText(ctx,slide.title||'',78,Math.round(height*.55),size-156,88);
 ctx.font='400 38px Arial';wrapCanvasText(ctx,slide.text||'',78,Math.round(height*.69),size-156,53);
 ctx.font='600 26px Arial';ctx.fillText((slide.reference||'').slice(0,80),78,height-130);
 ctx.font='700 23px Arial';ctx.fillText('SHEMA  ·  ESTUDE. PREPARE. ENSINE.',78,height-65);
 ctx.fillStyle=slide.image?'#fff':colors[1];ctx.font='600 22px Arial';ctx.textAlign='right';ctx.fillText(String(index+1).padStart(2,'0')+' / '+String(contentCarouselSlides.length).padStart(2,'0'),size-78,height-65);
 const link=document.createElement('a');link.download='shema-carrossel-'+String(index+1).padStart(2,'0')+'.png';link.href=canvas.toDataURL('image/png');link.click();
}
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight){const words=String(text||'').split(/\s+/);let line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight}else line=test}if(line)ctx.fillText(line,x,y)}
async function generateContentAsset(){
 if(!activeUser){toast('Entre na sua conta para gerar conteúdo com IA.');window.SHEMA_AUTH_OPEN?.();return}
 const kind=document.getElementById('contentSourceType').value,format=document.getElementById('contentFormat').value;
 const source=kind==='manual'?document.getElementById('contentManual').value.trim():contentSourceText(kind,document.getElementById('contentSource').value);
 if(!source){toast(kind==='manual'?'Insira um texto-base.':'Selecione um material com conteúdo salvo.');return}
 const formats={devotional:'Devocional com título, texto bíblico, reflexão, aplicação prática e oração final.',reel:'Roteiro audiovisual de até 60 segundos, com gancho inicial, desenvolvimento, aplicação, frase final e sugestões visuais breves.',carousel:'Carrossel de 7 a 9 telas, cada tela com título curto e texto conciso, encerrando com aplicação e chamada para interação.',caption:'Legenda para rede social com abertura forte, desenvolvimento, aplicação e convite à reflexão, sem excesso de hashtags.',article:'Artigo/reflexão com título, subtítulos, desenvolvimento bíblico consistente e conclusão pastoral.',group:'Material para pequeno grupo com objetivo, abertura, leitura bíblica, explicação, 4 perguntas de discussão, aplicação e oração.',newsletter:'Texto editorial para newsletter, com título, introdução, desenvolvimento e conclusão.'};
 const prompt='Crie o seguinte material: '+formats[format]+'\nPúblico: '+document.getElementById('contentAudience').value+'. Tom: '+document.getElementById('contentTone').value+'.\nOrientação adicional: '+(document.getElementById('contentBrief').value.trim()||'Nenhuma')+'.\n\nUse o texto-base como fundamento. Preserve a intenção do autor, o contexto e o sentido da passagem. Não invente fatos históricos, citações, referências bíblicas, palavras originais ou detalhes narrativos. Diferencie aplicação contemporânea da explicação do texto. Mantenha Cristo no centro quando o texto permitir, com sensibilidade pastoral e atenção à atuação do Espírito Santo quando fundamentada. Evite linguagem artificial, clichês, exageros e frases genéricas. Responda em português brasileiro.\n\nTEXTO-BASE:\n'+source.slice(0,Math.max(500,5600-1600));
 const btn=document.getElementById('contentGenerate');btn.disabled=true;btn.textContent='Gerando conteúdo...';document.getElementById('contentStatus').textContent='Trabalhando...';
 try{const slideCount=Number(document.getElementById('carouselCount')?.value||7);const carouselPrompt=format==='carousel'?'\n\nENTREGUE EXCLUSIVAMENTE JSON válido, sem markdown, neste formato: {"title":"...","slides":[{"kicker":"...","title":"...","text":"...","reference":"...","imagePrompt":"..."}]}. Gere exatamente '+slideCount+' páginas. Cada página deve ter título curto, texto de no máximo 35 palavras, referência quando aplicável e descrição visual específica. A primeira página é um gancho forte; as páginas centrais desenvolvem a ideia; a última conclui com aplicação e convite à reflexão. A direção visual deve ser consistente, com personagens recorrentes quando necessário, sem letras ou palavras dentro das imagens. Não invente detalhes bíblicos.' : '';const finalPrompt=prompt+carouselPrompt;const result=await window.SHEMA_DB.askAssistant({prompt:finalPrompt,taskType:'generate',history:[],context:{sourceType:kind,format,sourceTitle:kind==='manual'?'Texto próprio':(kind==='sermon'?sermons:cloudStudies).find(x=>String(x.id)===String(document.getElementById('contentSource').value))?.title||'',passageReference:kind==='sermon'?sermons.find(x=>String(x.id)===String(document.getElementById('contentSource').value))?.reference||'':kind==='study'?cloudStudies.find(x=>String(x.id)===String(document.getElementById('contentSource').value))?.passage_reference||'':''}});contentDraft={format,kind,sourceId:document.getElementById('contentSource').value,answer:result.answer||'',model:result.model||'',citations:result.citations||[]};document.getElementById('contentTitle').value=(contentDraft.answer.match(/^#?\s*(.{4,90})/m)||[])[1]?.replace(/^#+\s*/,'').trim()||'Novo conteúdo';document.getElementById('contentResult').value=contentDraft.answer;document.getElementById('contentOutputEmpty').hidden=true;document.getElementById('contentOutputWrap').hidden=false;document.getElementById('contentStatus').textContent='Rascunho editável';if(format==='carousel'){const data=parseCarouselJSON(contentDraft.answer);contentCarouselSlides=data.slides;contentCarouselStyle=document.getElementById('carouselStyle')?.value||'illustrated';contentCarouselRatio=document.getElementById('carouselRatio')?.value||'4:5';contentDraft.title=data.title||document.getElementById('contentTitle').value;document.getElementById('contentTitle').value=contentDraft.title;document.getElementById('contentCarouselWorkspace').hidden=false;document.getElementById('contentResult').value=contentCarouselSlides.map((slide,i)=>(i+1)+'. '+slide.title+'\n'+slide.text+'\n'+(slide.reference||'')).join('\n\n');const resultLabel=document.getElementById('contentResult').closest('.field-label');if(resultLabel)resultLabel.hidden=true;renderCarouselWorkspace();await generateCarouselIllustrations();}else{document.getElementById('contentCarouselWorkspace').hidden=true;const resultLabel=document.getElementById('contentResult').closest('.field-label');if(resultLabel)resultLabel.hidden=false;}toast(format==='carousel'?'Roteiro do carrossel gerado. Adicione ou substitua as ilustrações e exporte as páginas.':'Conteúdo gerado. Revise antes de salvar.')}catch(err){document.getElementById('contentStatus').textContent='Falha na geração';toast('Não foi possível gerar: '+(err.message||'erro'))}finally{btn.disabled=false;btn.innerHTML=svg('sparkles')+' Gerar conteúdo com IA'}
}
async function saveContentAsset(){
 if(!contentDraft)return;const title=document.getElementById('contentTitle').value.trim(),content=document.getElementById('contentResult').value.trim();if(!title||!content){toast('Preencha o título e o conteúdo antes de salvar.');return}
 const btn=document.getElementById('contentSave');btn.disabled=true;try{const sourceItem=contentDraft.kind==='manual'?null:(contentDraft.kind==='sermon'?sermons:cloudStudies).find(x=>String(x.id)===String(contentDraft.sourceId));const reference=contentDraft.kind==='sermon'?sourceItem?.reference||'':contentDraft.kind==='study'?sourceItem?.passage_reference||'':'';const saved=await window.SHEMA_DB.createStudy({title,passageReference:reference,studyType:'content',status:'completed',summary:content.slice(0,12000),researchData:{origin:'content-studio',format:contentDraft.format,sourceType:contentDraft.kind,sourceId:contentDraft.sourceId||null,sourceTitle:sourceItem?.title||'Texto próprio',content,citations:contentDraft.citations,model:contentDraft.model,slides:contentDraft.format==='carousel'?contentCarouselSlides.map(({kicker,title,text,reference,imagePrompt})=>({kicker,title,text,reference,imagePrompt})):undefined}});cloudStudies.unshift(saved);toast('Conteúdo salvo na Biblioteca. Ele ficará disponível em Estudos.')}catch(err){toast('Não foi possível salvar: '+(err.message||'erro'))}finally{btn.disabled=false}
}
let activeTeachingCourseId=null;
function teachingRecords(){return cloudStudies.filter(function(s){var d=s.researchData||s.research_data||{};return d.shemaKind==='discipleship_course'||d.shemaKind==='discipleship_lesson'})}
function teachingCourses(){return teachingRecords().filter(function(s){return (s.researchData||s.research_data||{}).shemaKind==='discipleship_course'})}
function teachingLessons(id){return teachingRecords().filter(function(s){var d=s.researchData||s.research_data||{};return d.shemaKind==='discipleship_lesson'&&String(d.courseId)===String(id)}).sort(function(a,b){return new Date(a.created_at||a.createdAt||0)-new Date(b.created_at||b.createdAt||0)})}
function renderTeaching(){var courses=teachingCourses(),selected=courses.find(function(c){return String(c.id)===String(activeTeachingCourseId)})||courses[0]||null;if(selected)activeTeachingCourseId=selected.id;var cards=courses.map(function(c){var d=c.researchData||c.research_data||{};return '<button class="teaching-course-card '+(selected&&String(selected.id)===String(c.id)?'active':'')+'" data-course-select="'+escapeHTML(c.id)+'"><span class="eyebrow">'+escapeHTML(d.audience||'TRILHA DE APRENDIZAGEM')+'</span><strong>'+escapeHTML(c.title)+'</strong><small>'+escapeHTML(c.passage_reference||'Sem texto-base')+' · '+teachingLessons(c.id).length+' aula(s)</small></button>'}).join('');var lessonHtml=selected?teachingLessons(selected.id).map(function(l,i){var d=l.researchData||l.research_data||{};return '<article class="teaching-lesson-card"><b class="teaching-lesson-number">'+(i+1)+'</b><div class="teaching-lesson-main"><strong>'+escapeHTML(l.title)+'</strong><small>'+escapeHTML(l.passage_reference||'Sem referência')+' · '+escapeHTML(d.duration||'45 minutos')+'</small><p>'+escapeHTML(d.objective||l.summary||'Aula em desenvolvimento').slice(0,180)+'</p></div><select class="field lesson-progress" data-lesson-progress="'+escapeHTML(l.id)+'"><option value="in_progress" '+(l.status==='in_progress'?'selected':'')+'>Em preparação</option><option value="completed" '+(l.status==='completed'?'selected':'')+'>Concluída</option><option value="archived" '+(l.status==='archived'?'selected':'')+'>Arquivada</option></select><button class="icon-button" data-lesson-edit="'+escapeHTML(l.id)+'">'+svg('edit')+'</button><button class="icon-button" data-lesson-delete="'+escapeHTML(l.id)+'">'+svg('trash')+'</button></article>'}).join(''):'';var head=selected?'<div class="teaching-course-heading"><div><span class="eyebrow">TRILHA DE APRENDIZAGEM</span><h2>'+escapeHTML(selected.title)+'</h2><p>'+escapeHTML(selected.summary||'')+'</p><small>Texto-base: '+escapeHTML(selected.passage_reference||'A definir')+'</small></div><div class="teaching-course-actions"><button class="btn btn-ghost" data-course-edit="'+selected.id+'">Editar</button><button class="btn btn-ghost" data-course-delete="'+selected.id+'">Excluir</button></div></div><div class="toolbar teaching-lessons-toolbar"><div><h3>Plano de aulas</h3><p class="panel-sub">Sequência didática da trilha selecionada.</p></div><button class="btn btn-primary" data-lesson-new="'+selected.id+'">'+svg('plus')+' Nova aula</button></div><div class="teaching-lesson-list">'+(lessonHtml||'<div class="empty-state">Adicione a primeira aula desta trilha.</div>')+'</div>':'<div class="content-empty"><strong>Selecione ou crie uma trilha</strong><p>Organize aulas e encontros em jornadas de aprendizagem.</p></div>';return pageHeading('Ensino e discipulado','Organize trilhas de aprendizagem, aulas bíblicas e pequenos grupos.',button('Nova trilha','new-teaching-course','plus'))+'<div class="teaching-layout"><aside class="panel"><h3>Trilhas de aprendizagem</h3><div class="teaching-course-list">'+(cards||'<div class="empty-state">Nenhuma trilha criada.</div>')+'</div></aside><section class="panel teaching-main">'+head+'</section></div>'}
function openTeachingEditor(kind,id,courseId){var existing=id?teachingRecords().find(function(x){return String(x.id)===String(id)}):null;var d=existing?(existing.researchData||existing.research_data||{}):{};var isCourse=kind==='course';var course=teachingCourses().find(function(x){return String(x.id)===String(courseId||d.courseId)});var overlay=document.createElement('div');overlay.className='modal-backdrop teaching-editor-backdrop';overlay.innerHTML='<section class="modal teaching-editor"><div class="modal-head"><div><span class="eyebrow">SHEMA · ENSINO</span><h2>'+(existing?'Editar':'Criar')+(isCourse?' trilha':' aula')+'</h2></div><button class="icon-button" type="button" data-teaching-close>×</button></div><form id="teachingEditorForm"><label class="field-label">Título<input class="field" name="title" required maxlength="240" value="'+escapeHTML(existing?existing.title:'')+'"></label><div class="form-grid"><label class="field-label">Texto bíblico<input class="field" name="reference" value="'+escapeHTML(existing?existing.passage_reference||'':'')+'" placeholder="Ex.: Efésios 2:1-10"></label><label class="field-label">Público-alvo<input class="field" name="audience" value="'+escapeHTML(d.audience||'')+'" placeholder="Ex.: Novos convertidos"></label></div><label class="field-label">'+(isCourse?'Descrição e propósito':'Objetivo de aprendizagem')+'<textarea class="field textarea" name="objective" rows="3">'+escapeHTML(existing?existing.summary||'':d.objective||'')+'</textarea></label>'+(isCourse?'<label class="field-label">Duração estimada<input class="field" name="duration" value="'+escapeHTML(d.duration||'8 encontros')+'"></label>':'<label class="field-label">Duração<input class="field" name="duration" value="'+escapeHTML(d.duration||'45 minutos')+'"></label><label class="field-label">Conteúdo / roteiro<textarea class="field textarea" name="content" rows="9">'+escapeHTML(d.content||existing&&existing.summary||'')+'</textarea></label><label class="field-label">Perguntas para discussão<textarea class="field textarea" name="questions" rows="4">'+escapeHTML((d.questions||[]).join('\n'))+'</textarea></label><label class="field-label">Atividade prática<textarea class="field textarea" name="activity" rows="3">'+escapeHTML(d.activity||'')+'</textarea></label><button type="button" class="btn btn-ghost" id="teachingGenerateAI">'+svg('sparkles')+' Gerar plano de aula com IA</button>')+'<div class="modal-actions"><button type="button" class="btn btn-ghost" data-teaching-close>Cancelar</button><button class="btn btn-primary" type="submit">Salvar</button></div></form></section>';view.appendChild(overlay);function close(){overlay.remove()}overlay.querySelectorAll('[data-teaching-close]').forEach(function(b){b.addEventListener('click',close)});overlay.addEventListener('click',function(e){if(e.target===overlay)close()});overlay.querySelector('form').addEventListener('submit',async function(e){e.preventDefault();var fd=new FormData(e.target);var objective=String(fd.get('objective')||'').trim();var data=isCourse?{shemaKind:'discipleship_course',audience:String(fd.get('audience')||''),duration:String(fd.get('duration')||''),description:objective,progress:'Planejada'}:{shemaKind:'discipleship_lesson',courseId:courseId||d.courseId,duration:String(fd.get('duration')||''),objective:objective,content:String(fd.get('content')||''),questions:String(fd.get('questions')||'').split('\n').map(function(x){return x.trim()}).filter(Boolean),activity:String(fd.get('activity')||'')};var payload={title:String(fd.get('title')||'').trim(),passageReference:String(fd.get('reference')||'').trim()||null,studyType:'other',status:existing?existing.status:'in_progress',summary:objective||String(fd.get('content')||''),researchData:data};try{var saved=existing?await window.SHEMA_DB.updateStudy(existing.id,payload):await window.SHEMA_DB.createStudy(payload);cloudStudies=existing?cloudStudies.map(function(x){return String(x.id)===String(existing.id)?saved:x}):[saved].concat(cloudStudies);activeTeachingCourseId=isCourse?saved.id:(courseId||d.courseId);close();renderPage('ensino');toast(isCourse?'Trilha salva.':'Aula salva.')}catch(err){toast('Não foi possível salvar: '+(err.message||'erro'))}});if(!isCourse)overlay.querySelector('#teachingGenerateAI').addEventListener('click',async function(){
 var fd=new FormData(overlay.querySelector('form')),name=String(fd.get('title')||'').trim(),ref=String(fd.get('reference')||'').trim();
 if(!name){toast('Informe o título da aula primeiro.');return}
 var btn=overlay.querySelector('#teachingGenerateAI');btn.disabled=true;btn.textContent='Gerando plano...';
 try{
  var prompt='Você é um assistente pedagógico bíblico. Crie um plano de aula para ensino e discipulado. Título: '+name+'. Texto-base: '+ref+'. Objetivo informado: '+String(fd.get('objective')||'')+'. Público: '+String(fd.get('audience')||course&&course.researchData&&course.researchData.audience||'Comunidade cristã')+'. Duração: '+String(fd.get('duration')||'45 minutos')+'.\n\nResponda EXCLUSIVAMENTE com um objeto JSON válido, sem markdown e sem texto antes ou depois, usando exatamente estas chaves: objective (string: objetivo de aprendizagem claro), introduction (string: introdução e contextualização), teaching_points (array de 3 a 5 objetos com title e explanation), questions (array de 4 a 6 perguntas para discussão), activity (string: atividade prática), application (string: aplicação pastoral e conclusão). Não misture perguntas nem atividade dentro de teaching_points. Seja fiel ao texto bíblico, diferencie interpretação de aplicação, mantenha Cristo no centro quando o texto permitir, considere a ação do Espírito Santo com fundamento bíblico e não invente citações ou referências. Português brasileiro.';
  var result=await window.SHEMA_DB.askAssistant({prompt:prompt.slice(0,5600),taskType:'generate',history:[],context:{passageReference:ref,studyTitle:name}});
  var raw=String(result.answer||'').trim(),jsonText=raw.replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,'').trim(),plan=null;
  try{plan=JSON.parse(jsonText)}catch(parseError){var first=jsonText.indexOf('{'),last=jsonText.lastIndexOf('}');if(first>=0&&last>first){try{plan=JSON.parse(jsonText.slice(first,last+1))}catch(ignore){}}}
  var contentField=overlay.querySelector('[name="content"]'),questionsField=overlay.querySelector('[name="questions"]'),activityField=overlay.querySelector('[name="activity"]'),objectiveField=overlay.querySelector('[name="objective"]');
  if(plan&&typeof plan==='object'){
   if(plan.objective)objectiveField.value=String(plan.objective);
   var points=Array.isArray(plan.teaching_points)?plan.teaching_points.map(function(p,i){return (i+1)+'. '+String(p.title||'Ponto de ensino')+'\n'+String(p.explanation||'')}).join('\n\n'):'';
   contentField.value=[plan.introduction?'INTRODUÇÃO E CONTEXTO\n'+plan.introduction:'',points?'DESENVOLVIMENTO\n'+points:'',plan.application?'APLICAÇÃO E CONCLUSÃO\n'+plan.application:''].filter(Boolean).join('\n\n');
   questionsField.value=Array.isArray(plan.questions)?plan.questions.map(function(q,i){return (i+1)+'. '+String(q)}).join('\n'):String(plan.questions||'');
   activityField.value=String(plan.activity||'');
  }else{
   function extractSection(text,labels){var lines=text.split(/\r?\n/),capturing=false,out=[];for(var i=0;i<lines.length;i++){var line=lines[i].trim(),normalized=line.replace(/^#+\s*/,'').replace(/[*:：]/g,'').toLowerCase();if(labels.some(function(x){return normalized===x||normalized.indexOf(x+' ')===0})){capturing=true;continue}if(capturing&&/^(#{1,4}\s*)?(objetivo|introdução|introducao|contexto|desenvolvimento|pontos de ensino|perguntas|perguntas para discussão|atividade prática|atividade|aplicação|aplicacao|conclusão|conclusao)\b/i.test(line)){break}if(capturing)out.push(lines[i])}return out.join('\n').trim()}
   var q=extractSection(raw,['perguntas','perguntas para discussão','questões para discussão']),act=extractSection(raw,['atividade prática','atividade']);var intro=extractSection(raw,['introdução','introducao','contexto']),dev=extractSection(raw,['desenvolvimento','pontos de ensino']),appl=extractSection(raw,['aplicação','aplicacao','conclusão','conclusao']),obj=extractSection(raw,['objetivo','objetivo de aprendizagem']);
   if(!q&&!act&&!dev){throw new Error('A resposta não veio estruturada. Tente gerar novamente.')}
   if(obj)objectiveField.value=obj;
   contentField.value=[intro?'INTRODUÇÃO E CONTEXTO\n'+intro:'',dev?'DESENVOLVIMENTO\n'+dev:'',appl?'APLICAÇÃO E CONCLUSÃO\n'+appl:''].filter(Boolean).join('\n\n')||raw;
   questionsField.value=q;activityField.value=act;
  }
  toast('Plano organizado nos campos correspondentes. Revise e salve.');
 }catch(err){toast('Falha ao gerar plano estruturado: '+(err.message||'erro'))}
 finally{btn.disabled=false;btn.innerHTML=svg('sparkles')+' Gerar plano de aula com IA'}
})}
async function deleteTeachingRecord(id,kind){var item=teachingRecords().find(function(x){return String(x.id)===String(id)});if(!item||!confirm('Excluir '+(kind==='course'?'esta trilha e suas aulas vinculadas?':'esta aula')+'?'))return;try{if(kind==='course'){var children=teachingLessons(id);for(var i=0;i<children.length;i++)await window.SHEMA_DB.deleteStudy(children[i].id);await window.SHEMA_DB.deleteStudy(id);activeTeachingCourseId=null}else await window.SHEMA_DB.deleteStudy(id);cloudStudies=cloudStudies.filter(function(x){var d=x.researchData||x.research_data||{};return String(x.id)!==String(id)&&!(kind==='course'&&String(d.courseId)===String(id))});renderPage('ensino');toast('Registro excluído.')}catch(err){toast('Não foi possível excluir: '+(err.message||'erro'))}}
async function updateTeachingProgress(id,status){var item=teachingRecords().find(function(x){return String(x.id)===String(id)});if(!item)return;try{var saved=await window.SHEMA_DB.updateStudy(id,{status:status});cloudStudies=cloudStudies.map(function(x){return String(x.id)===String(id)?saved:x});toast('Progresso atualizado.')}catch(err){toast('Falha ao atualizar: '+(err.message||'erro'))}}


window.addEventListener('shema:bible-reading-finished',async function(event){
 var detail=event.detail||{},passages=Array.isArray(detail.passages)?detail.passages:[];
 if(!detail.seconds||!passages.length){toast('Nenhum capítulo foi registrado nesta sessão.');return;}
 var minutes=Math.max(1,Math.round(detail.seconds/60)),date=new Date(detail.startedOn||Date.now()).toISOString().slice(0,10);
 var refs=passages.map(function(p){return p.reference}).filter(Boolean);
 var title='Leitura bíblica · '+refs.slice(0,2).join(', ')+(refs.length>2?' + '+(refs.length-2)+' capítulo(s)':'');
 var content='Capítulos lidos:\n'+refs.map(function(r){return '• '+r}).join('\n')+'\n\nTempo total: '+minutes+' minuto(s).';
 var payload={title:title,passageReference:refs.join('; '),studyType:'devotional',status:'completed',summary:content,researchData:{shemaKind:'reading_entry',entryDate:date,minutes:minutes,seconds:detail.seconds,content:content,passages:passages,version:detail.version,startedOn:detail.startedOn,endedOn:detail.endedOn,source:'bible_reader_timer'}};
 try{
  if(window.SHEMA_DB&&window.SHEMA_DB.configured){
   var saved=await window.SHEMA_DB.createStudy(payload);cloudStudies=[saved].concat(cloudStudies);
   toast('Sessão salva em Diário espiritual → Leituras ('+minutes+' min).');
  }else{
   var local=JSON.parse(localStorage.getItem('shema-bible-reading-history-v1')||'[]');
   local.unshift(Object.assign({id:'local-reading-'+Date.now(),created_at:new Date().toISOString()},payload));
   localStorage.setItem('shema-bible-reading-history-v1',JSON.stringify(local));
   toast('Sessão salva neste navegador. Conecte sua conta para sincronizar na nuvem.');
  }
 }catch(error){toast('Não foi possível salvar a leitura: '+(error.message||'erro'))}
});
let activeDiaryFilter='all';
function diaryRecords(){var cloud=cloudStudies.filter(function(s){var d=s.researchData||s.research_data||{};return ['devotional_entry','prayer_entry','reading_entry'].includes(d.shemaKind)});var local=[];try{local=JSON.parse(localStorage.getItem('shema-bible-reading-history-v1')||'[]')}catch(_){}return cloud.concat(local.filter(function(x){return !cloud.some(function(c){return String(c.id)===String(x.id)})}))}
function diaryDate(item){var d=item.researchData||item.research_data||{};return d.entryDate||item.created_at||item.createdAt||''}
function renderDiary(){
 var all=diaryRecords().sort(function(a,b){return new Date(diaryDate(b))-new Date(diaryDate(a))});
 var devotionals=all.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='devotional_entry'});
 var prayers=all.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='prayer_entry'});
 var readings=all.filter(function(x){return (x.researchData||x.research_data||{}).shemaKind==='reading_entry'});
 var list=all.filter(function(x){var d=x.researchData||x.research_data||{};return activeDiaryFilter==='all'||d.shemaKind===activeDiaryFilter});
 var cards=list.map(function(x){var d=x.researchData||x.research_data||{},kind=d.shemaKind,label=kind==='devotional_entry'?'DEVOCIONAL':kind==='prayer_entry'?'DIÁRIO DE ORAÇÃO':'LEITURA BÍBLICA',date=diaryDate(x)?new Date(diaryDate(x)+'T12:00:00').toLocaleDateString('pt-BR'):'',summary=d.reflection||d.content||x.summary||'';return '<article class="diary-entry-card"><div class="diary-entry-top"><span class="eyebrow">'+label+'</span><time>'+escapeHTML(date)+'</time></div><h3>'+escapeHTML(x.title)+'</h3><strong class="diary-reference">'+escapeHTML(x.passage_reference||'')+'</strong><p>'+escapeHTML(summary).slice(0,260)+(summary.length>260?'…':'')+'</p>'+(kind==='prayer_entry'?'<span class="diary-prayer-status '+(d.prayerStatus==='answered'?'answered':'')+'">'+(d.prayerStatus==='answered'?'Respondida':'Em oração')+'</span>':'')+'<div class="diary-entry-actions">'+(x.passage_reference?'<button class="text-link" data-diary-open-reading="'+escapeHTML(x.passage_reference)+'">Abrir na Bíblia →</button>':'')+'<button class="text-link" data-diary-edit="'+escapeHTML(x.id)+'">Editar</button><button class="text-link danger" data-diary-delete="'+escapeHTML(x.id)+'">Excluir</button></div></article>'}).join('');
 var filters=[['all','Todos'],['devotional_entry','Devocionais'],['prayer_entry','Orações'],['reading_entry','Leituras']];
 var plansSection=renderDiaryReadingPlans();
 return pageHeading('Diário espiritual','Registre sua caminhada com Deus, suas orações e o progresso na Palavra.', '<button class="btn btn-ghost" data-diary-new="reading_entry">'+svg('bookOpen')+' Registrar leitura</button><button class="btn btn-ghost" data-diary-new="prayer_entry">'+svg('send')+' Nova oração</button><button class="btn btn-primary" data-diary-new="devotional_entry">'+svg('plus')+' Novo devocional</button>')+
 plansSection+'<section class="diary-stats"><article class="panel"><span class="eyebrow">DEVOCIONAIS</span><strong>'+devotionals.length+'</strong><small>reflexões registradas</small></article><article class="panel"><span class="eyebrow">ORAÇÕES</span><strong>'+prayers.length+'</strong><small>'+prayers.filter(function(x){return (x.researchData||x.research_data||{}).prayerStatus==='answered'}).length+' respondidas</small></article><article class="panel"><span class="eyebrow">LEITURAS</span><strong>'+readings.length+'</strong><small>sessões de leitura</small></article></section>'+
 '<section class="panel diary-panel"><div class="toolbar"><div><h2>Sua jornada</h2><p class="panel-sub">Um histórico pessoal de reflexão, oração e leitura bíblica.</p></div><span class="status-badge">'+all.length+' registro(s)</span></div><div class="diary-filters">'+filters.map(function(f){return '<button type="button" class="'+(activeDiaryFilter===f[0]?'active':'')+'" data-diary-filter="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div><div class="diary-entry-list">'+(cards||'<div class="empty-state">Nenhum registro nesta categoria. Comece anotando uma reflexão, uma oração ou sua leitura de hoje.</div>')+'</div></section>';
}
function openDiaryEditor(kind,id){
 var existing=id?diaryRecords().find(function(x){return String(x.id)===String(id)}):null;
 var old=existing?(existing.researchData||existing.research_data||{}):{};
 kind=existing?old.shemaKind:kind;
 var labels={devotional_entry:'Devocional',prayer_entry:'Oração',reading_entry:'Leitura bíblica'};
 var date=old.entryDate||new Date().toISOString().slice(0,10);
 var overlay=document.createElement('div');overlay.className='modal-backdrop diary-editor-backdrop';
 var fields=kind==='devotional_entry'
 ?'<label class="field-label">Passagem bíblica<input class="field" name="reference" value="'+escapeHTML(existing&&existing.passage_reference||'')+'" placeholder="Ex.: Salmo 23"></label><label class="field-label">O que o texto me ensinou?<textarea class="field textarea" name="reflection" rows="6">'+escapeHTML(old.reflection||existing&&existing.summary||'')+'</textarea></label><label class="field-label">Gratidão e oração<textarea class="field textarea" name="gratitude" rows="3">'+escapeHTML(old.gratitude||'')+'</textarea></label><label class="field-label">Aplicação para hoje<textarea class="field textarea" name="application" rows="3">'+escapeHTML(old.application||'')+'</textarea></label>'
 :kind==='prayer_entry'
 ?'<label class="field-label">Motivo / pessoa / situação<input class="field" name="reference" value="'+escapeHTML(existing&&existing.passage_reference||'')+'" placeholder="Assunto da oração (opcional)"></label><label class="field-label">Registro de oração<textarea class="field textarea" name="content" rows="7">'+escapeHTML(old.content||existing&&existing.summary||'')+'</textarea></label><label class="field-label">Status<select class="field" name="prayerStatus"><option value="ongoing" '+(old.prayerStatus!=='answered'?'selected':'')+'>Em oração</option><option value="answered" '+(old.prayerStatus==='answered'?'selected':'')+'>Respondida</option></select></label><label class="field-label">Como percebi a resposta? (opcional)<textarea class="field textarea" name="answerNotes" rows="3">'+escapeHTML(old.answerNotes||'')+'</textarea></label>'
 :'<label class="field-label">Passagem lida<input class="field" name="reference" required value="'+escapeHTML(existing&&existing.passage_reference||'')+'" placeholder="Ex.: João 1–3"></label><label class="field-label">Tempo de leitura (minutos)<input class="field" type="number" min="1" max="600" name="minutes" value="'+escapeHTML(old.minutes||'15')+'"></label><label class="field-label">Anotações da leitura<textarea class="field textarea" name="content" rows="5">'+escapeHTML(old.content||existing&&existing.summary||'')+'</textarea></label>';
 overlay.innerHTML='<section class="modal diary-editor"><div class="modal-head"><div><span class="eyebrow">SHEMA · JORNADA PESSOAL</span><h2>'+(existing?'Editar':'Novo registro')+' · '+labels[kind]+'</h2></div><button class="icon-button" type="button" data-diary-close>×</button></div><form id="diaryEntryForm"><label class="field-label">Título<input class="field" name="title" required maxlength="240" value="'+escapeHTML(existing&&existing.title||'')+'" placeholder="'+(kind==='devotional_entry'?'Ex.: Aprendendo a descansar':kind==='prayer_entry'?'Ex.: Família e direção':'Ex.: Leitura da manhã')+'"></label><label class="field-label">Data<input class="field" type="date" name="entryDate" required value="'+escapeHTML(date)+'"></label>'+fields+'<div class="modal-actions"><button class="btn btn-ghost" type="button" data-diary-close>Cancelar</button><button class="btn btn-primary" type="submit">Salvar registro</button></div></form></section>';
 view.appendChild(overlay);
 function close(){overlay.remove()}
 overlay.querySelectorAll('[data-diary-close]').forEach(function(b){b.addEventListener('click',close)});
 overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
 overlay.querySelector('#diaryEntryForm').addEventListener('submit',async function(e){
  e.preventDefault();var fd=new FormData(e.target),title=String(fd.get('title')||'').trim(),reference=String(fd.get('reference')||'').trim(),data={...old,shemaKind:kind,entryDate:String(fd.get('entryDate')||date)};
  if(kind==='devotional_entry'){data.reflection=String(fd.get('reflection')||'').trim();data.gratitude=String(fd.get('gratitude')||'').trim();data.application=String(fd.get('application')||'').trim()}
  else if(kind==='prayer_entry'){data.content=String(fd.get('content')||'').trim();data.prayerStatus=String(fd.get('prayerStatus')||'ongoing');data.answerNotes=String(fd.get('answerNotes')||'').trim()}
  else{data.content=String(fd.get('content')||'').trim();data.minutes=Math.max(1,Math.min(600,Number(fd.get('minutes')||15)))}
  var summary=kind==='devotional_entry'?data.reflection:kind==='prayer_entry'?data.content:data.content;
  var payload={title:title,passageReference:reference||null,studyType:'devotional',status:'in_progress',summary:summary,researchData:data};
  var submit=e.submitter; if(submit)submit.disabled=true;
  try{var isLocalReading=existing&&String(existing.id).indexOf('local-reading-')===0;
  if(isLocalReading){var localRows=[];try{localRows=JSON.parse(localStorage.getItem('shema-bible-reading-history-v1')||'[]')}catch(_){}var localIndex=localRows.findIndex(function(x){return String(x.id)===String(existing.id)});var localSaved=Object.assign({},existing,payload,{researchData:data,research_data:data,updated_at:new Date().toISOString()});if(localIndex>=0)localRows[localIndex]=localSaved;else localRows.unshift(localSaved);localStorage.setItem('shema-bible-reading-history-v1',JSON.stringify(localRows))}
  else{var saved=existing?await window.SHEMA_DB.updateStudy(existing.id,payload):await window.SHEMA_DB.createStudy(payload);cloudStudies=existing?cloudStudies.map(function(x){return String(x.id)===String(existing.id)?saved:x}):[saved].concat(cloudStudies)}
  close();renderPage('diario');toast('Registro salvo na sua jornada.')}
  catch(err){if(submit)submit.disabled=false;toast('Não foi possível salvar: '+(err.message||'erro'))}
 });
}
async function deleteDiaryEntry(id){
 var item=diaryRecords().find(function(x){return String(x.id)===String(id)});if(!item||!confirm('Excluir este registro do diário?'))return;
 try{
  if(String(id).indexOf('local-reading-')===0){var localRows=[];try{localRows=JSON.parse(localStorage.getItem('shema-bible-reading-history-v1')||'[]')}catch(_){}localStorage.setItem('shema-bible-reading-history-v1',JSON.stringify(localRows.filter(function(x){return String(x.id)!==String(id)})))}
  else{await window.SHEMA_DB.deleteStudy(id);cloudStudies=cloudStudies.filter(function(x){return String(x.id)!==String(id)})}
  renderPage('diario');toast('Registro excluído.')
 }catch(err){toast('Não foi possível excluir: '+(err.message||'erro'))}
}

function renderPage(page){currentPage=page;if(page==='biblioteca')libraryCategory='all';document.getElementById('currentSection').textContent=pageNames[page]||'Início';document.querySelectorAll('.nav-item,.mobile-tab').forEach(b=>b.classList.toggle('active',b.dataset.page===page));document.getElementById('sidebar').classList.remove('open');const renders={inicio:renderHome,biblia:()=>{const html=window.SHEMA_BIBLE.render();setTimeout(()=>window.SHEMA_BIBLE.initialize(),0);return html},estudo:renderStudy,sermoes:renderSermons,biblioteca:renderLibrary,agenda:renderAgenda,assistente:renderAssistant,conteudo:renderContentStudio,ensino:renderTeaching,diario:renderDiary,configuracoes:renderSettings};view.innerHTML=(renders[page]||renderHome)();bindViewEvents();if(page==='inicio'){initializeHomeModuleCarousel();loadDailyVerse()}}
function bindViewEvents(){
 if(!view.dataset.libraryDelegation){view.dataset.libraryDelegation='1';view.addEventListener('click',event=>{const n=event.target.closest('[data-library-new]');if(n){openLibraryRecord(n.dataset.libraryNew);return;}const edit=event.target.closest('[data-library-edit]');if(edit){openLibraryRecord(edit.dataset.libraryEdit,edit.dataset.id);return;}const del=event.target.closest('[data-library-delete]');if(del){deleteLibraryRecord(del.dataset.libraryDelete,del.dataset.id);return;}const study=event.target.closest('[data-action="open-study"]');if(study){openStudyDetail(study.dataset.id);return;}const sermon=event.target.closest('[data-action="open-sermon"]');if(sermon){openSermonModal(sermon.dataset.id);return;}const reference=event.target.closest('[data-action="library-open-reference"]');if(reference){openLibraryReference(reference.dataset.reference);return;}if(event.target.closest('[data-library-close]')){closeLibraryRecord();return;}});view.addEventListener('submit',event=>{if(event.target.id==='libraryRecordForm')saveLibraryRecord(event);});}
 view.querySelector('[data-settings-restore]')?.addEventListener('click',()=>view.querySelector('#settingsBackupFile')?.click());
 view.querySelector('#settingsBackupFile')?.addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;const status=view.querySelector('#settingsRestoreStatus');if(status)status.textContent='Arquivo selecionado: '+file.name;try{await restoreShemaBackup(file);}catch(error){toast('Não foi possível restaurar: '+(error.message||'arquivo inválido'));}finally{e.target.value='';}});
 view.querySelectorAll('[data-diary-new]').forEach(b=>b.addEventListener('click',()=>openDiaryEditor(b.dataset.diaryNew)));
 view.querySelectorAll('[data-diary-edit]').forEach(b=>b.addEventListener('click',()=>openDiaryEditor(null,b.dataset.diaryEdit)));
 view.querySelectorAll('[data-diary-delete]').forEach(b=>b.addEventListener('click',()=>deleteDiaryEntry(b.dataset.diaryDelete)));
 view.querySelectorAll('[data-daily-verse-open]').forEach(b=>b.addEventListener('click',()=>{const reference=b.dataset.dailyVerseOpen;if(!reference)return;renderPage('biblia');setTimeout(()=>window.SHEMA_BIBLE?.openReference(reference),0)}));
 view.querySelectorAll('[data-diary-open-reading]').forEach(b=>b.addEventListener('click',()=>{const reference=b.dataset.diaryOpenReading;renderPage('biblia');setTimeout(()=>window.SHEMA_BIBLE?.openReference(reference),0)}));
 view.querySelectorAll('[data-diary-filter]').forEach(b=>b.addEventListener('click',()=>{activeDiaryFilter=b.dataset.diaryFilter;renderPage('diario')}));
 view.querySelectorAll('[data-action="new-teaching-course"]').forEach(b=>b.addEventListener('click',()=>openTeachingEditor('course')));
 view.querySelectorAll('[data-course-select]').forEach(b=>b.addEventListener('click',()=>{activeTeachingCourseId=b.dataset.courseSelect;renderPage('ensino')}));
 view.querySelectorAll('[data-course-edit]').forEach(b=>b.addEventListener('click',()=>openTeachingEditor('course',b.dataset.courseEdit)));
 view.querySelectorAll('[data-course-delete]').forEach(b=>b.addEventListener('click',()=>deleteTeachingRecord(b.dataset.courseDelete,'course')));
 view.querySelectorAll('[data-lesson-new]').forEach(b=>b.addEventListener('click',()=>openTeachingEditor('lesson',null,b.dataset.lessonNew)));
 view.querySelectorAll('[data-lesson-edit]').forEach(b=>b.addEventListener('click',()=>openTeachingEditor('lesson',b.dataset.lessonEdit)));
 view.querySelectorAll('[data-lesson-delete]').forEach(b=>b.addEventListener('click',()=>deleteTeachingRecord(b.dataset.lessonDelete,'lesson')));
 view.querySelectorAll('[data-lesson-progress]').forEach(b=>b.addEventListener('change',()=>updateTeachingProgress(b.dataset.lessonProgress,b.value)));
 view.querySelectorAll('[data-plan-resume]').forEach(b=>b.addEventListener('click',()=>{window.SHEMA_BIBLE?.resumePlan(b.dataset.planResume);renderPage('biblia')}));
 view.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>renderPage(b.dataset.page)));
 view.querySelectorAll('[data-action="new-sermon"]').forEach(b=>b.addEventListener('click',()=>openSermonModal()));
 view.querySelectorAll('[data-action="new-study"]').forEach(b=>b.addEventListener('click',openStudyModal));
 view.querySelectorAll('[data-action="toast"]').forEach(b=>b.addEventListener('click',()=>toast(b.dataset.message||'Recurso em desenvolvimento.')));
 view.querySelectorAll('[data-study-tab]').forEach(b=>b.addEventListener('click',()=>{view.querySelectorAll('[data-study-tab]').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('studyContent').innerHTML=studyContent(b.dataset.studyTab)}));


 view.querySelectorAll('[data-action="new-event"]').forEach(b=>b.addEventListener('click',()=>openEventModal()));
 view.querySelectorAll('[data-action="new-series"]').forEach(b=>b.addEventListener('click',createSeries));
 view.querySelectorAll('[data-event-edit]').forEach(b=>b.addEventListener('click',()=>openEventModal(b.dataset.eventEdit)));
 view.querySelectorAll('[data-event-delete]').forEach(b=>b.addEventListener('click',()=>deleteEvent(b.dataset.eventDelete)));
 view.querySelectorAll('[data-series-status]').forEach(b=>b.addEventListener('change',()=>updateSeriesStatus(b.dataset.seriesStatus,b.value)));view.querySelectorAll('[data-series-delete]').forEach(b=>b.addEventListener('click',()=>deleteSermonSeries(b.dataset.seriesDelete)));
 const librarySearch=document.getElementById('librarySearch');if(librarySearch)librarySearch.addEventListener('input',renderLibraryItems);
 view.querySelectorAll('[data-library-filter]').forEach(b=>b.addEventListener('click',()=>{libraryCategory=b.dataset.libraryFilter;view.querySelectorAll('[data-library-filter]').forEach(x=>x.classList.toggle('active',x===b));renderLibraryItems()}));
 view.querySelectorAll('[data-action="library-add-source"]').forEach(b=>b.addEventListener('click',addLibrarySource));
 view.querySelectorAll('[data-settings-account-action]').forEach(b=>b.addEventListener('click',()=>{if(activeUser){if(confirm('Deseja sair da sua conta Shema?'))window.SHEMA_DB.signOut().catch(err=>toast(err.message||'Não foi possível sair da conta.'))}else window.SHEMA_AUTH_OPEN?.()}));
 const bibleVersionSelect=document.getElementById('settingsBibleVersion');
 if(bibleVersionSelect){bibleVersionSelect.disabled=true;window.SHEMA_BIBLE?.getSettings().then(settings=>{if(!document.getElementById('settingsBibleVersion'))return;bibleVersionSelect.innerHTML=settings.versions.map(v=>'<option value="'+escapeHTML(v.slug)+'">'+escapeHTML(v.name)+(v.local?' · Importada':'')+'</option>').join('');bibleVersionSelect.value=settings.version;bibleVersionSelect.disabled=false;const loc=document.getElementById('settingsBibleLocation');if(loc)loc.textContent=settings.location||'Nenhuma leitura recente registrada';}).catch(err=>{bibleVersionSelect.innerHTML='<option value="">Não foi possível carregar as versões</option>';const status=document.getElementById('settingsBibleStatus');if(status)status.textContent=err.message||'Abra o leitor bíblico para carregar o catálogo.'})}
 bibleVersionSelect?.addEventListener('change',async()=>{bibleVersionSelect.disabled=true;const status=document.getElementById('settingsBibleStatus');if(status)status.textContent='Aplicando tradução...';try{await window.SHEMA_BIBLE.setVersion(bibleVersionSelect.value);if(status)status.textContent='Tradução atualizada e salva neste navegador.';toast('Tradução bíblica preferida atualizada.')}catch(err){if(status)status.textContent=err.message||'Não foi possível alterar a tradução.';toast('Não foi possível alterar a tradução.')}finally{bibleVersionSelect.disabled=false}});
 view.querySelectorAll('[data-settings-open-bible]').forEach(b=>b.addEventListener('click',()=>renderPage('biblia')));
 view.querySelectorAll('[data-settings-sync]').forEach(b=>b.addEventListener('click',()=>refreshShemaData()));
 view.querySelectorAll('[data-settings-export]').forEach(b=>b.addEventListener('click',()=>exportShemaBackup(b)));

 renderLibraryItems();
 const contentType=document.getElementById('contentSourceType');if(contentType){const refresh=()=>{const kind=contentType.value,select=document.getElementById('contentSource'),wrap=document.getElementById('contentSourceWrap'),manual=document.getElementById('contentManualWrap');wrap.hidden=kind==='manual';manual.hidden=kind!=='manual';select.innerHTML=(kind==='study'?cloudStudies:sermons).map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.title)+'</option>').join('')||'<option value="">Nenhum material disponível</option>'};contentType.addEventListener('change',refresh);refresh();const formatSelect=document.getElementById('contentFormat'),carouselOptions=document.getElementById('carouselOptions');const updateCarouselOptions=()=>{if(carouselOptions)carouselOptions.hidden=formatSelect.value!=='carousel'};formatSelect?.addEventListener('change',updateCarouselOptions);updateCarouselOptions();document.getElementById('contentGenerate')?.addEventListener('click',generateContentAsset);document.getElementById('contentSave')?.addEventListener('click',saveContentAsset);document.getElementById('contentCopy')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.getElementById('contentResult').value);toast('Conteúdo copiado.')}catch(err){toast('Não foi possível copiar automaticamente.')}});}
 const filter=document.getElementById('sermonFilter');
 if(filter)filter.addEventListener('input',()=>{const q=filter.value.toLowerCase();document.querySelectorAll('#sermonList .sermon-card').forEach((card,i)=>{const s=sermons[i];card.style.display=s&&(s.title+' '+s.reference).toLowerCase().includes(q)?'':'none'})});
 view.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{view.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('#sermonList .sermon-card').forEach((card,i)=>card.style.display=(b.dataset.filter==='Todos'||sermons[i]?.status===b.dataset.filter)?'':'none')}));
 view.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('chatPrompt').value=b.dataset.prompt;document.getElementById('chatPrompt').focus()}));
 const chatArea=document.getElementById('chatArea');if(chatArea&&!chatArea.dataset.actionsBound){chatArea.dataset.actionsBound='1';chatArea.addEventListener('click',async event=>{const copy=event.target.closest('[data-copy-answer]');if(copy){try{const content=copy.closest('.answer')?.querySelector('.answer-content')?.innerText||'';await navigator.clipboard.writeText(content);copy.textContent='Copiado';setTimeout(()=>{copy.innerHTML=svg('copy')+' Copiar'},1500)}catch(err){toast('Não foi possível copiar automaticamente.')}return;}const sectionNav=event.target.closest('[data-answer-section]');if(sectionNav){const target=sectionNav.closest('.answer')?.querySelector('#answer-section-'+sectionNav.dataset.answerSection);if(target){target.open=true;target.scrollIntoView({behavior:'smooth',block:'start'});}return;}const save=event.target.closest('[data-save-ai-material]');if(save){const article=save.closest('.answer');openAiSaveModal(article?.querySelector('.answer-content')?.innerText||'');return;}const action=event.target.closest('[data-assistant-action]');if(action){const task=action.dataset.assistantAction;const input=document.getElementById('chatPrompt');const mode=document.getElementById('assistantMode');if(!input)return;mode.value=task==='outline'?'develop':'generate';input.value=task==='outline'?'Com base na pesquisa bíblica imediatamente anterior, transforme o conteúdo em um esboço de sermão expositivo. Preserve a tese central, apresente introdução, contexto, divisões derivadas do texto, explicação, aplicações pastorais e conclusão cristocêntrica. Não invente informações que não estejam fundamentadas.':'Com base na pesquisa bíblica imediatamente anterior, prepare uma aula bíblica estruturada para ensino, com objetivo, introdução, desenvolvimento em tópicos, perguntas para discussão, aplicações e conclusão. Preserve a fidelidade ao texto.';document.getElementById('chatForm')?.requestSubmit();}});}
 const chat=document.getElementById('chatForm');
 if(chat)chat.addEventListener('submit',sendAssistantMessage);
}
async function sendAssistantMessage(e){
 e.preventDefault();
 if(assistantBusy)return;
 const input=document.getElementById('chatPrompt');
 const prompt=input?.value.trim();
 if(!prompt)return;
 if(!activeUser){toast('Entre na sua conta para utilizar o Assistente Shema.');window.SHEMA_AUTH_OPEN?.();return;}
 const taskType=document.getElementById('assistantMode')?.value||'assist';
 assistantHistory.push({role:'user',content:prompt});
 assistantHistory=assistantHistory.slice(-8);
 const area=document.getElementById('chatArea');
 area?.insertAdjacentHTML('beforeend',assistantBubble({role:'user',content:prompt})+'<div class="chat-bubble assistant ai-loading" id="assistantPending"><span class="loading-dots"><i></i><i></i><i></i></span> Preparando uma resposta fundamentada...</div>');
 input.value='';
 input.disabled=true;
 const submit=e.submitter||e.currentTarget.querySelector('button[type="submit"]');
 if(submit)submit.disabled=true;
 assistantBusy=true;
 if(area)area.scrollTop=area.scrollHeight;
 try{
  const result=await window.SHEMA_DB.askAssistant({prompt,taskType,history:assistantHistory.slice(0,-1)});
  assistantHistory.push({role:'assistant',content:result.answer});
  assistantHistory=assistantHistory.slice(-8);
  const citations=Array.isArray(result.citations)?result.citations:[];
  const citationsHtml=citations.length?`<div class="assistant-citations"><strong>Fontes consultadas</strong>${citations.map(source=>`<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.title||source.url)} ↗</a>`).join('')}</div>`:'';
  const usage=result.usage?.totalTokens?`<small class="assistant-meta">${escapeHTML(result.model||'OpenAI')} · ${result.usage.totalTokens} tokens${result.historySaved?' · salvo no histórico':''}</small>`:`<small class="assistant-meta">${escapeHTML(result.model||'OpenAI')}${result.historySaved?' · salvo no histórico':''}</small>`;
  const bubble='<article class="chat-bubble assistant answer"><div class="answer-toolbar"><span class="answer-label">SHEMA · ESTUDO</span><button type="button" class="answer-copy" data-copy-answer>'+svg('copy')+' Copiar</button></div>'+renderAnswerNavigation(result.answer)+'<div class="answer-content">'+renderAssistantMarkdown(result.answer)+'</div>'+citationsHtml+'<div class="answer-actions"><button type="button" class="answer-action primary" data-save-ai-material>'+svg('library')+' Salvar na Biblioteca</button><button type="button" class="answer-action" data-assistant-action="outline">'+svg('fileText')+' Transformar em esboço</button><button type="button" class="answer-action" data-assistant-action="lesson">'+svg('graduation')+' Preparar aula</button></div><div class="answer-footer">'+usage+'</div></article>';
  if(currentPage==='assistente'){
   const pending=document.getElementById('assistantPending');
   if(pending)pending.outerHTML=bubble;
   else renderPage('assistente');
  }
 }catch(err){
  const message=err?.message||'Não foi possível concluir a solicitação.';
  const pending=document.getElementById('assistantPending');
  if(pending)pending.outerHTML=`<div class="chat-bubble assistant ai-error">${escapeHTML(message)}</div>`;
  else if(currentPage==='assistente')renderPage('assistente');
  toast(message);
 }finally{
  assistantBusy=false;
  if(currentPage==='assistente'){
   const currentInput=document.getElementById('chatPrompt');
   const currentButton=document.querySelector('#chatForm button[type="submit"]');
   if(currentInput)currentInput.disabled=false;
   if(currentButton)currentButton.disabled=false;
   const currentArea=document.getElementById('chatArea');
   if(currentArea)currentArea.scrollTop=currentArea.scrollHeight;
  }
 }
}

function sermonPointMarkup(point={},index=0){
 let data={};try{data=typeof point.content==='string'?JSON.parse(point.content):point.content||{};}catch(_){data={explanation:point.content||''};}
 return `<article class="sermon-point-card" data-section-id="${escapeHTML(point.id||'')}">
  <div class="sermon-point-top"><strong>DIVISÃO ${index+1}</strong><div class="sermon-point-actions"><button type="button" class="text-link" data-move-sermon-point="-1" aria-label="Mover divisão para cima" title="Mover para cima">↑</button><button type="button" class="text-link" data-move-sermon-point="1" aria-label="Mover divisão para baixo" title="Mover para baixo">↓</button><button type="button" class="text-link" data-remove-sermon-point>Remover</button></div></div>
  <label class="field-label">Título da divisão<input class="field" data-point-title value="${escapeHTML(point.title||'')}" placeholder="Ex.: Jesus se aproxima dos discípulos"></label>
  <label class="field-label">Versículos / movimento do texto<input class="field" data-point-verse value="${escapeHTML(data.verse||'')}" placeholder="Ex.: vv. 13-24"></label>
  <label class="field-label">Exposição e interpretação<textarea class="field textarea" data-point-explanation rows="3" placeholder="O que o texto afirma? Como o contexto e a estrutura sustentam essa leitura?">${escapeHTML(data.explanation||'')}</textarea></label>
  <label class="field-label">Ilustração / conexão pastoral<textarea class="field textarea" data-point-illustration rows="2" placeholder="Uma imagem, narrativa ou conexão que esclareça o ponto.">${escapeHTML(data.illustration||'')}</textarea></label>
  <label class="field-label">Aplicação<textarea class="field textarea" data-point-application rows="2" placeholder="Resposta prática que nasce do sentido do texto.">${escapeHTML(data.application||'')}</textarea></label>
 </article>`;
}
function renderSermonPoints(points){const root=document.getElementById('sermonPoints');if(!root)return;root.innerHTML=(points||[]).map((point,i)=>sermonPointMarkup(point,i)).join('');}
function collectSermonPoints(){return [...document.querySelectorAll('#sermonPoints .sermon-point-card')].map(card=>({id:card.dataset.sectionId||null,title:card.querySelector('[data-point-title]')?.value.trim()||'',verse:card.querySelector('[data-point-verse]')?.value.trim()||'',explanation:card.querySelector('[data-point-explanation]')?.value.trim()||'',illustration:card.querySelector('[data-point-illustration]')?.value.trim()||'',application:card.querySelector('[data-point-application]')?.value.trim()||''})).filter(point=>point.title||point.explanation||point.application);}
async function populateSermonBuilder(found){
 const series=document.getElementById('sermonSeries'),study=document.getElementById('sermonSourceStudy');
 series.innerHTML='<option value="">Sem série vinculada</option>';study.innerHTML='<option value="">Nenhum estudo vinculado como contexto</option>';
 if(activeUser&&window.SHEMA_DB?.configured){
  try{sermonSeriesCache=await window.SHEMA_DB.loadSermonSeries();series.innerHTML+=[...sermonSeriesCache].map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.title)+'</option>').join('');}
  catch(err){console.warn('Não foi possível carregar séries',err);}
 }
 study.innerHTML+=[...cloudStudies].map(x=>'<option value="'+escapeHTML(x.id)+'">'+escapeHTML(x.title)+' · '+escapeHTML(x.passage_reference||'')+'</option>').join('');
 if(found?.seriesId||found?.series_id)series.value=found.seriesId||found.series_id;
 const linkedStudy=sermonSectionCache.find(x=>x.section_type==='note'&&x.title==='Estudo de origem');
 if(linkedStudy){try{study.value=JSON.parse(linkedStudy.content||'{}').studyId||'';}catch(_){study.value='';}}
 renderSermonPoints(sermonSectionCache.filter(x=>x.section_type==='point'||(!x.section_type&&!x.sectionType)));
}
async function openSermonModal(id=null){
 editingSermonId=id;sermonSectionCache=[];
 const form=document.getElementById('newSermonForm');form.reset();
 const found=id!==null?sermons.find(x=>String(x.id)===String(id)):null;
 document.getElementById('modalEyebrow').textContent=found?'EDITAR MENSAGEM':'NOVA MENSAGEM';
 document.getElementById('modalTitle').textContent=found?'Editar sermão':'Criar sermão';
 document.getElementById('sermonTitle').value=found?.title||'';
 document.getElementById('sermonReference').value=found?.reference||'';
 document.getElementById('sermonType').value=found?.type||'Expositiva';
 document.getElementById('sermonStatus').value=found?.status||'Em construção';
 document.getElementById('sermonNote').value=found?.note||found?.objective||'';
 document.getElementById('sermonTheme').value=found?.theme||'';
 document.getElementById('sermonProposition').value=found?.proposition||found?.central_proposition||'';
 document.getElementById('sermonIntroduction').value=found?.introduction||'';
 document.getElementById('sermonDevelopment').value=found?.development||'';
 document.getElementById('sermonConclusion').value=found?.conclusion||'';
 document.getElementById('sermonAppeal').value=found?.appeal||'';
 document.getElementById('sermonManuscript').value=found?.manuscript||'';
 document.getElementById('sermonPrivateNotes').value=found?.privateNotes||found?.private_notes||'';
 if(found?.id&&activeUser&&window.SHEMA_DB?.configured){try{sermonSectionCache=await window.SHEMA_DB.loadSermonSections(found.id);}catch(err){toast('Não foi possível carregar as divisões: '+err.message);}}
 else if(Array.isArray(found?.points))sermonSectionCache=found.points;
 if(found?.sourceStudy){sermonSectionCache.push({section_type:'note',title:'Estudo de origem',content:JSON.stringify({studyId:found.sourceStudy.id,title:found.sourceStudy.title,reference:found.sourceStudy.reference})});}
 await populateSermonBuilder(found);
 document.getElementById('modalBackdrop').hidden=false;
 document.getElementById('sermonTitle').focus();
}
function closeModal(){document.getElementById('modalBackdrop').hidden=true;editingSermonId=null}
function openStudyModal(){document.getElementById('newStudyForm').reset();document.getElementById('studyModalBackdrop').hidden=false;document.getElementById('studyTitle').focus()}
function closeStudyModal(){document.getElementById('studyModalBackdrop').hidden=true}
function parseAssistantStudyContent(content){
 const source=String(content||'').replace(/\r/g,'').trim();
 const keys=['summary','historical','literary','structure','languages','connections','theology','application','other'];
 const sections=Object.fromEntries(keys.map(key=>[key,[]]));
 const classify=heading=>{
  const h=String(heading||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^\d+[.)\s-]*/,'').replace(/[*_#]/g,'').trim();
  if(/contexto historico|historico|cultural|geogra|autor|data|destinatario|ambiente|politico|social/.test(h))return'historical';
  if(/contexto literario|literario|genero|forma literaria|estrutura literaria|contexto canonico/.test(h))return'literary';
  if(/estrutura|progressao|divis|movimento|esboco|organizacao do texto|unidade literaria/.test(h))return'structure';
  if(/hebraico|grego|idioma|lingua original|termo original|analise lexical|morfolog|sintaxe|gramatica|vocabul/.test(h))return'languages';
  if(/referencia cruzada|conex(?:ao|oes) biblic|intertext|antigo testamento|novo testamento|paralelo biblico|citacao biblica|eco biblico/.test(h))return'connections';
  if(/teolog|cristolog|pneumatolog|doutrina|temas biblicos|temas centrais|soteriolog|escatolog/.test(h))return'theology';
  if(/aplicacao|implicacao|pratica pastoral|vida crista|desdobramento pastoral|aplicacao pratica/.test(h))return'application';
  if(/resumo|visao geral|introducao|passagem|texto biblico|observacao inicial|ideia central|tema central/.test(h))return'summary';
  if(/conclusao|consideracoes finais|sintese|observacoes finais|bibliografia|fontes/.test(h))return'other';
  return null;
 };
 let current='summary',buffer=[],recognized=0;
 const flush=()=>{const value=buffer.join('\n').trim();if(value)sections[current].push(value);buffer=[];};
 const headingLine=line=>{
  let s=line.trim();
  s=s.replace(/^#{1,6}\s*/,'').replace(/^>\s*/,'').replace(/^[-*+]\s+/,'');
  s=s.replace(/^\d+[.)]\s*/,'');
  s=s.replace(/^\*\*(.*?)\*\*\s*:?\s*$/,'$1').replace(/^__(.*?)__\s*:?\s*$/,'$1');
  s=s.replace(/^\*\*(.*?)\*\*:\s*$/,'$1').replace(/^__(.*?)__:\s*$/,'$1');
  if(s.length>110)return null;
  return s.replace(/[:：]\s*$/,'').trim();
 };
 for(const raw of source.split('\n')){
  const line=raw.trim();
  if(!line){buffer.push(raw);continue;}
  // Primeiro trata títulos com conteúdo na mesma linha, antes de testar títulos isolados.
  const inline=line.match(/^\s*(?:#{1,6}\s*)?(?:\d+[.)]\s*)?(?:\*\*|__)(.{2,100}?)(?::(?:\*\*|__)|(?:\*\*|__))\s*:?[ \t]*(.*)$/);
  if(inline){
   const inlineCategory=classify(inline[1]);
   if(inlineCategory){flush();current=inlineCategory;recognized++;if(inline[2])buffer.push(inline[2]);continue;}
  }
  const plain=line.match(/^\s*(?:\d+[.)]\s*)?([\p{L}][\p{L}\s,()/–—-]{2,75}):\s+(.+)$/u);
  if(plain){
   const plainCategory=classify(plain[1]);
   if(plainCategory){flush();current=plainCategory;recognized++;buffer.push(plain[2]);continue;}
  }
  const heading=headingLine(line);
  const category=heading&&classify(heading);
  if(category){flush();current=category;recognized++;continue;}
  buffer.push(raw);
 }
 flush();
 const result={};for(const key of keys)result[key]=sections[key].join('\n\n').trim();
 if(recognized===0){result.summary=source;result.other='';}
 return result;
}
function openStudyDetail(id){
 const study=cloudStudies.find(x=>String(x.id)===String(id));if(!study)return;
 editingStudyId=study.id;
 const rd=study.research_data||study.researchData||{};
 const parsed=parseAssistantStudyContent(rd.content||study.summary||'');
 const val=(field,legacy)=>study[legacy]||study[field]||parsed[field]||'';
 const listValue=(snake,camel,parsedKey)=>{const value=study[snake]??study[camel];if(Array.isArray(value)&&value.length)return value.join('\n');if(typeof value==='string'&&value.trim())return value;return parsed[parsedKey]||'';};
 document.getElementById('studyDetailTitle').textContent=study.title;
 document.getElementById('studyDetailReference').textContent=study.passage_reference||study.passageReference||'Passagem não definida';
 document.getElementById('studyDetailName').value=study.title||'';
 document.getElementById('studyDetailSummary').value=val('summary','summary');
 document.getElementById('studyDetailHistorical').value=val('historical','historical_context');
 document.getElementById('studyDetailLiterary').value=val('literary','literary_context');
 document.getElementById('studyDetailStructure').value=val('structure','structure_analysis');
 document.getElementById('studyDetailLanguages').value=listValue('original_languages','originalLanguages','languages');
 document.getElementById('studyDetailConnections').value=listValue('biblical_connections','biblicalConnections','connections');
 document.getElementById('studyDetailTheology').value=listValue('theological_themes','theologicalThemes','theology');
 document.getElementById('studyDetailApplication').value=val('application','pastoral_application');
 document.getElementById('studyDetailOther').value=parsed.other||rd.otherContent||'';
 const studyReference=study.passage_reference||study.passageReference||'';
 const relatedEvents=cloudEvents.filter(function(event){return String(event.study_id||event.studyId||'')===String(study.id)});
 const relatedHost=document.getElementById('studyRelatedEvents');
 if(relatedHost){
  relatedHost.innerHTML=relatedEvents.length
   ? '<strong>Compromissos relacionados</strong>'+relatedEvents.map(function(event){const linked=sermons.find(function(item){return String(item.id)===String(event.sermon_id||event.sermonId||'')});return '<div class="study-related-event"><span>'+escapeHTML(event.title)+' · '+new Date(event.starts_at).toLocaleDateString('pt-BR')+'</span>'+(linked?'<button type="button" class="text-link" data-related-sermon="'+escapeHTML(linked.id)+'">Abrir mensagem →</button>':'')+'<button type="button" class="text-link" data-related-event="'+escapeHTML(event.id)+'">Ver compromisso →</button></div>'}).join('')
   : '<small>Nenhum compromisso da agenda está vinculado a este estudo ainda. Você pode fazer essa conexão ao criar ou editar um compromisso.</small>';
  relatedHost.querySelectorAll('[data-related-sermon]').forEach(function(button){button.addEventListener('click',function(){closeStudyDetail();openSermonModal(button.dataset.relatedSermon)})});
  relatedHost.querySelectorAll('[data-related-event]').forEach(function(button){button.addEventListener('click',function(){closeStudyDetail();openEventModal(button.dataset.relatedEvent)})});
 }
 const openBibleButton=document.getElementById('studyOpenBible');
 if(openBibleButton){openBibleButton.disabled=!studyReference;openBibleButton.onclick=function(){if(studyReference){closeStudyDetail();openLibraryReference(studyReference)}}}
 const createSermonButton=document.getElementById('studyCreateSermon');
 if(createSermonButton)createSermonButton.onclick=function(){createSermonFromStudy(study.id)};
 document.querySelectorAll('#studyDetailForm details.study-section-card').forEach((card,i)=>card.open=i===0);
 document.getElementById('studyDetailBackdrop').hidden=false;
}
function closeStudyDetail(){document.getElementById('studyDetailBackdrop').hidden=true;editingStudyId=null}
async function createSermonFromStudy(studyId){
 const study=cloudStudies.find(function(item){return String(item.id)===String(studyId)});
 if(!study)return;
 closeStudyDetail();
 await openSermonModal();
 const reference=study.passage_reference||study.passageReference||'';
 document.getElementById('sermonTitle').value='Mensagem: '+study.title;
 document.getElementById('sermonReference').value=reference;
 document.getElementById('sermonTheme').value=study.title||'';
 document.getElementById('sermonSourceStudy').value=String(study.id);
 document.getElementById('sermonNote').value=study.pastoral_application||study.pastoralApplication||'';
 document.getElementById('sermonType').value='Expositiva';
 document.getElementById('sermonTitle').focus();
 toast('Estudo vinculado. A estrutura do sermão pode ser construída a partir desta pesquisa.');
}
function openEventModal(eventId=null){if(!activeUser){toast('Entre na sua conta para salvar compromissos.');window.SHEMA_AUTH_OPEN?.();return}editingEventId=eventId;const form=document.getElementById('newEventForm');form.reset();const now=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);document.getElementById('eventStartsAt').value=now;const sermonSelect=document.getElementById('eventSermon'),studySelect=document.getElementById('eventStudy');sermonSelect.innerHTML='<option value="">Nenhuma mensagem vinculada</option>'+sermons.map(s=>'<option value="'+escapeHTML(s.id)+'">'+escapeHTML(s.title)+'</option>').join('');studySelect.innerHTML='<option value="">Nenhum estudo vinculado</option>'+cloudStudies.map(s=>'<option value="'+escapeHTML(s.id)+'">'+escapeHTML(s.title)+'</option>').join('');const found=eventId?cloudEvents.find(x=>String(x.id)===String(eventId)):null;document.getElementById('eventModalTitle').textContent=found?'Editar compromisso':'Novo compromisso';if(found){document.getElementById('eventTitle').value=found.title||'';document.getElementById('eventType').value=found.event_type||'service';document.getElementById('eventLocation').value=found.location||'';document.getElementById('eventStartsAt').value=new Date(found.starts_at).toLocaleString('sv-SE',{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone}).replace(' ','T').slice(0,16);document.getElementById('eventEndsAt').value=found.ends_at?new Date(found.ends_at).toLocaleString('sv-SE',{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone}).replace(' ','T').slice(0,16):'';document.getElementById('eventDescription').value=found.description||'';sermonSelect.value=found.sermon_id||found.sermonId||'';studySelect.value=found.study_id||found.studyId||'';}document.getElementById('eventModalBackdrop').hidden=false;document.getElementById('eventTitle').focus()}
function closeEventModal(){document.getElementById('eventModalBackdrop').hidden=true;editingEventId=null}
async function createSeries(){if(!activeUser){toast('Entre na sua conta para criar séries.');window.SHEMA_AUTH_OPEN?.();return}const title=window.prompt('Nome da série de mensagens:');if(!title?.trim())return;const description=window.prompt('Descrição ou propósito da série (opcional):')||'';try{const saved=await window.SHEMA_DB.createSermonSeries({title:title.trim(),description:description.trim()||null,status:'planned'});cloudSeries.unshift(saved);renderPage('agenda');toast('Série criada. Agora você pode vinculá-la aos sermões.')}catch(err){toast('Não foi possível criar a série: '+(err.message||'erro'))}}
async function updateSeriesStatus(id,status){try{const updated=await window.SHEMA_DB.updateSermonSeries(id,{status});cloudSeries=cloudSeries.map(s=>String(s.id)===String(id)?updated:s);toast('Status da série atualizado.')}catch(err){toast('Não foi possível atualizar a série: '+(err.message||'erro'));renderPage('agenda')}}
async function deleteEvent(id){const event=cloudEvents.find(x=>String(x.id)===String(id));if(!event||!window.confirm('Excluir o compromisso “'+event.title+'”?'))return;try{await window.SHEMA_DB.deleteEvent(id);cloudEvents=cloudEvents.filter(x=>String(x.id)!==String(id));renderPage('agenda');toast('Compromisso excluído.')}catch(err){toast('Não foi possível excluir: '+(err.message||'erro'))}}
async function deleteSermonSeries(id){
 const series=cloudSeries.find(x=>String(x.id)===String(id));if(!series)return;
 const linked=sermons.filter(x=>String(x.series_id||x.seriesId)===String(id));
 if(linked.length){toast('Desvincule primeiro as mensagens desta série para evitar perder associações.');return;}
 if(!window.confirm('Excluir a série “'+series.title+'”? Esta ação não pode ser desfeita.'))return;
 try{await window.SHEMA_DB.deleteSermonSeries(id);cloudSeries=cloudSeries.filter(x=>String(x.id)!==String(id));renderPage('agenda');toast('Série excluída.')}
 catch(err){toast('Não foi possível excluir a série: '+(err.message||'erro'))}
}
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
async function sermonFileToPayload(file){
 const allowed=['image/jpeg','image/png','image/webp','application/pdf'];
 let mimeType=file.type||'';
 if(file.name.toLowerCase().endsWith('.pdf'))mimeType='application/pdf';
 if(!allowed.includes(mimeType))throw new Error('Formato não suportado: '+file.name);
 let blob=file;
 if(mimeType.startsWith('image/')){
  const image=await createImageBitmap(file);
  const max=1800,scale=Math.min(1,max/Math.max(image.width,image.height));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
  blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));mimeType='image/jpeg';image.close?.();
 }
 if(blob.size>4*1024*1024)throw new Error(file.name+' excede 4 MB. Reduza o PDF ou envie menos páginas.');
 const buffer=await blob.arrayBuffer(),bytes=new Uint8Array(buffer);let binary='';
 for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
 return {name:file.name,mimeType,data:btoa(binary)};
}
async function readSermonSourceFiles(){
 const input=document.getElementById('sermonSourceFiles'),files=[...(input?.files||[])],button=document.getElementById('sermonReadSource'),status=document.getElementById('sermonImportStatus');
 if(!files.length){toast('Selecione fotos ou um PDF primeiro.');return;}
 if(files.length>6){toast('Envie no máximo 6 arquivos por vez.');return;}
 if(files.some(file=>file.type==='application/pdf'||file.name.toLowerCase().endsWith('.pdf'))&&files.length>1){toast('Envie o PDF sozinho ou selecione somente imagens em sequência.');return;}
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para ler suas anotações.');window.SHEMA_AUTH_OPEN?.();return;}
 button.disabled=true;button.textContent='Lendo material...';status.textContent='Preparando arquivos para leitura...';
 try{
  const payload=[];for(let i=0;i<files.length;i++){status.textContent='Preparando '+(i+1)+' de '+files.length+': '+files[i].name;payload.push(await sermonFileToPayload(files[i]));}
  status.textContent='Reconhecendo escrita, tópicos e referências bíblicas...';
  const result=await window.SHEMA_DB.transcribeSermonNotes({files:payload});
  const review=document.getElementById('sermonSourceReview'),transcript=document.getElementById('sermonSourceTranscript');
  transcript.value=result.transcription;review.hidden=false;status.textContent='Leitura concluída. Revise a transcrição antes de organizar.';
  review.scrollIntoView({behavior:'smooth',block:'nearest'});
  toast('Anotações reconhecidas. Confira a transcrição.');
 }catch(error){status.textContent=error.message||'Não foi possível ler os arquivos.';toast(status.textContent);}
 finally{button.disabled=false;button.textContent='Ler minhas anotações';}
}
function parseSermonImportJSON(raw){
 const text=String(raw||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
 try{return JSON.parse(text)}catch(_){const match=text.match(/\{[\s\S]*\}/);if(match)return JSON.parse(match[0]);throw new Error('A IA não retornou uma estrutura válida. Tente novamente.')}
}
async function transformSermonSource(){
 const transcript=document.getElementById('sermonSourceTranscript')?.value.trim(),mode=document.getElementById('sermonTransformMode').value,button=document.getElementById('sermonTransformSource'),status=document.getElementById('sermonImportStatus');
 if(!transcript){toast('A transcrição está vazia. Leia ou cole suas anotações primeiro.');return;}
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para organizar o material.');return;}
 const labels={organize:'ORGANIZAR SEM ACRESCENTAR',develop:'ORGANIZAR E DESENVOLVER',expository:'TRANSFORMAR EM SERMÃO EXPOSITIVO'};
 const rules={
  organize:'Organize e estruture apenas o conteúdo que está presente na transcrição. Corrija somente erros de transcrição evidentes. Não acrescente explicações, argumentos, ilustrações, aplicações ou referências que não estejam nas anotações. Quando faltar informação, deixe o campo vazio ou marque como ponto a confirmar.',
  develop:'Preserve as ideias, ênfases e intenção do pregador. Organize a progressão, desenvolva explicações e aplicações pastorais que decorram do material e do texto bíblico. Identifique acréscimos da IA em linguagem explícita dentro dos campos, sem atribuí-los ao manuscrito original.',
  expository:'Use as anotações como ponto de partida para construir um sermão expositivo. Identifique a passagem e a tese quando houver base suficiente; respeite gênero, contexto histórico-literário, estrutura e intenção autoral. Derive divisões da progressão da perícope. Preserve ideias do pregador quando compatíveis com o texto e sinalize tensões, lacunas e informações a confirmar. Não invente referências, dados históricos, palavras originais ou detalhes bíblicos.'
 };
 const reference=document.getElementById('sermonReference').value.trim(),type=document.getElementById('sermonType').value;
 const prompt='Você é um assistente de organização homilética. MODO: '+labels[mode]+'. '+rules[mode]+'\n\nTipo de mensagem selecionado: '+type+'. Referência informada no formulário: '+(reference||'Não informada; só proponha uma se estiver claramente nas anotações.')+'.\n\nRetorne EXCLUSIVAMENTE JSON válido com esta estrutura: {"title":"...","reference":"...","theme":"...","proposition":"...","objective":"...","introduction":"...","points":[{"title":"...","verse":"...","explanation":"...","illustration":"...","application":"..."}],"development":"...","conclusion":"...","appeal":"...","manuscript":"...","reviewNotes":"..."} . O campo reviewNotes deve registrar dúvidas, referências a confirmar e quais partes foram desenvolvidas pela IA. Se o modo for organizar sem acrescentar, não preencha campos com conteúdo inventado. Não invente detalhes do texto bíblico.\n\nTRANSCRIÇÃO ORIGINAL REVISADA PELO USUÁRIO:\n'+transcript.slice(0,4200);
 if(prompt.length>5700)throw new Error('O material ficou extenso demais. Reduza a transcrição para organizar.');
 button.disabled=true;button.textContent='Organizando...';status.textContent='Estruturando o material sem perder a intenção original...';
 try{
  const result=await window.SHEMA_DB.askAssistant({prompt,taskType:'generate',history:[],context:{passageReference:reference,materialText:transcript.slice(0,3900)}});
  const draft=parseSermonImportJSON(result.answer||'');
  const fields=[['sermonTitle','title'],['sermonReference','reference'],['sermonTheme','theme'],['sermonProposition','proposition'],['sermonNote','objective'],['sermonIntroduction','introduction'],['sermonDevelopment','development'],['sermonConclusion','conclusion'],['sermonAppeal','appeal'],['sermonManuscript','manuscript']];
  fields.forEach(([id,key])=>{const el=document.getElementById(id);if(el&&draft[key]&&(!el.value.trim()||['sermonTitle','sermonReference','sermonTheme','sermonProposition','sermonNote','sermonIntroduction','sermonDevelopment','sermonConclusion','sermonAppeal','sermonManuscript'].includes(id)))el.value=draft[key]});
  renderSermonPoints(Array.isArray(draft.points)?draft.points:[]);
  const notes=document.getElementById('sermonPrivateNotes'),sourceNote='\n\n--- TRANSCRIÇÃO ORIGINAL DAS ANOTAÇÕES ---\n'+transcript;
  if(!notes.value.includes('TRANSCRIÇÃO ORIGINAL DAS ANOTAÇÕES'))notes.value=(notes.value.trim()+sourceNote).trim();
  if(draft.reviewNotes)notes.value+='\n\n--- REVISÃO DA IA ---\n'+draft.reviewNotes;
  status.textContent='Material organizado. Revise cada campo e confirme as observações antes de salvar.';
  toast('Sermão organizado. Revise a estrutura antes de salvar.');
 }catch(error){status.textContent=error.message||'Não foi possível organizar o material.';toast(status.textContent);}
 finally{button.disabled=false;button.textContent='Organizar e preencher o sermão';}
}
async function generateSermonStructure(){
 const button=document.getElementById('sermonGenerateAI'),reference=document.getElementById('sermonReference').value.trim(),type=document.getElementById('sermonType').value;
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para usar o assistente de construção.');return;}
 if(!reference){toast('Informe primeiro o texto bíblico.');document.getElementById('sermonReference').focus();return;}
 const studyId=document.getElementById('sermonSourceStudy').value,study=cloudStudies.find(x=>String(x.id)===String(studyId));
 const studyResearch=study?.research_data||study?.researchData||{};
 const studyData=study?JSON.stringify({studyId:study.id,title:study.title,reference:study.passage_reference||study.passageReference,summary:study.summary,historicalContext:study.historical_context||study.historicalContext,literaryContext:study.literary_context||study.literaryContext,structure:study.structure_analysis||study.structureAnalysis,originalLanguages:study.original_languages||study.originalLanguages,connections:study.biblical_connections||study.biblicalConnections,theology:study.theological_themes||study.theologicalThemes,application:study.pastoral_application||study.pastoralApplication,dossier:studyResearch.dossier||'',editedSections:studyResearch.sectionEdits||{},personalNotes:studyResearch.sectionNotes||{},biblicalEvidence:studyResearch.sectionEvidence||{},sectionSources:studyResearch.sectionSources||{},sourceReview:studyResearch.sourceReview||{},bibliography:studyResearch.researchIndex?.bibliography||studyResearch.citations||[],deepResearch:studyResearch.deepResearch||[],generatedAt:studyResearch.generatedAt||null,formatVersion:studyResearch.formatVersion||null}).slice(0,9000):'Nenhum estudo complementar selecionado.';
 const promptBase=`Construa uma proposta de sermão ${type} sobre ${reference}. Use o estudo fornecido como apoio, priorizando as seções revisadas e evidências vinculadas. Trate anotações pessoais como hipóteses pastorais, não como evidência textual. Preserve a distinção entre evidência, interpretação, inferência e aplicação. Se encontrar conflito entre a pesquisa e o texto bíblico, sinalize-o no conteúdo em vez de perpetuar o erro. Não invente detalhes do texto. Respeite gênero literário, contexto histórico-literário, estrutura e intenção autoral. Para sermão expositivo, derive as divisões da progressão real da perícope; para os demais tipos, respeite o método correspondente. Mantenha interpretação cristocêntrica sem alegorias forçadas, aplicações pastorais decorrentes da exegese e atenção à atuação do Espírito Santo quando o texto sustentar. Não crie citações, dados históricos, palavras originais ou referências inexistentes. Evite clichês e frases genéricas. Entregue APENAS JSON válido, sem markdown, com esta estrutura exata: {"theme":"...","proposition":"...","objective":"...","introduction":"...","points":[{"title":"...","verse":"...","explanation":"...","illustration":"...","application":"..."}],"development":"...","conclusion":"...","appeal":"...","manuscript":"..."}. Produza de 2 a 4 divisões, com explicação textual consistente e aplicação específica. O manuscrito é opcional e pode ser curto; priorize uma estrutura sólida e editável.`;
 const studyHeader='\n\nESTUDO DE APOIO:\n';
 const studyBudget=Math.max(0,5600-promptBase.length-studyHeader.length);
 const prompt=promptBase+studyHeader+studyData.slice(0,studyBudget);
 if(prompt.length>6000)throw new Error('A solicitação ultrapassou o limite seguro de caracteres.');
 button.disabled=true;const old=button.textContent;button.textContent='Construindo...';
 try{
  const result=await window.SHEMA_DB.askAssistant({prompt,taskType:'generate',history:[],context:{passageReference:reference,studyTitle:study?.title||'',sourceStudyId:study?.id||null,materialText:studyData.slice(0,3900)}});
  let raw=String(result.answer||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim(),draft;
  try{draft=JSON.parse(raw);}catch(_){const match=raw.match(/\{[\s\S]*\}/);if(match)draft=JSON.parse(match[0]);else throw new Error('A IA não retornou uma estrutura legível. Tente novamente.');}
  for(const [id,key] of [['sermonTheme','theme'],['sermonProposition','proposition'],['sermonNote','objective'],['sermonIntroduction','introduction'],['sermonDevelopment','development'],['sermonConclusion','conclusion'],['sermonAppeal','appeal'],['sermonManuscript','manuscript']])if(draft[key])document.getElementById(id).value=draft[key];
  renderSermonPoints(Array.isArray(draft.points)?draft.points:[]);
  toast('Estrutura criada. Revise e edite cada divisão antes de salvar.');
 }catch(err){toast('Não foi possível construir o sermão: '+(err.message||'erro de IA'));}
 finally{button.disabled=false;button.textContent=old;}
}
async function saveSermon(e){
 e.preventDefault();
 const points=collectSermonPoints();
 const payload={title:document.getElementById('sermonTitle').value.trim(),reference:document.getElementById('sermonReference').value.trim(),type:document.getElementById('sermonType').value,status:document.getElementById('sermonStatus').value,note:document.getElementById('sermonNote').value.trim(),theme:document.getElementById('sermonTheme').value.trim(),proposition:document.getElementById('sermonProposition').value.trim(),introduction:document.getElementById('sermonIntroduction').value.trim(),development:document.getElementById('sermonDevelopment').value.trim(),conclusion:document.getElementById('sermonConclusion').value.trim(),appeal:document.getElementById('sermonAppeal').value.trim(),manuscript:document.getElementById('sermonManuscript').value.trim(),privateNotes:document.getElementById('sermonPrivateNotes').value.trim(),seriesId:document.getElementById('sermonSeries').value||null,points};
 if(!payload.title)return;
 const submit=e.submitter;if(submit){submit.disabled=true;submit.dataset.originalText=submit.textContent;submit.textContent='Salvando...'}
 try{
  if(activeUser&&window.SHEMA_DB?.configured){
   const saved=editingSermonId?await window.SHEMA_DB.updateSermon(editingSermonId,payload):await window.SHEMA_DB.createSermon(payload);
   const existing=editingSermonId?await window.SHEMA_DB.loadSermonSections(saved.id):[];
   const keep=new Set();
   const selectedStudy=cloudStudies.find(x=>String(x.id)===String(document.getElementById('sermonSourceStudy').value));
   const previousLink=existing.find(x=>x.section_type==='note'&&x.title==='Estudo de origem');if(selectedStudy){const linkPayload={sermonId:saved.id,sectionType:'note',title:'Estudo de origem',content:JSON.stringify({studyId:selectedStudy.id,title:selectedStudy.title,reference:selectedStudy.passage_reference||selectedStudy.passageReference||'',linkedAt:new Date().toISOString(),source:'study-library',sourceSnapshot:(()=>{const rd=selectedStudy.research_data||selectedStudy.researchData||{};return {summary:selectedStudy.summary||'',dossier:rd.dossier||'',sectionEdits:rd.sectionEdits||{},sectionNotes:rd.sectionNotes||{},sectionEvidence:rd.sectionEvidence||{},sectionSources:rd.sectionSources||{},sourceReview:rd.sourceReview||{},citations:rd.citations||[],deepResearch:rd.deepResearch||[],generatedAt:rd.generatedAt||null,formatVersion:rd.formatVersion||null};})()}),sortOrder:-1,isPrivate:false};if(previousLink){await window.SHEMA_DB.updateSermonSection(previousLink.id,linkPayload);keep.add(String(previousLink.id));}else{const link=await window.SHEMA_DB.createSermonSection(linkPayload);keep.add(String(link.id));}}else if(previousLink){keep.add(String(previousLink.id));}
   for(let index=0;index<points.length;index++){
    const point=points[index],sectionPayload={sermonId:saved.id,sectionType:'point',title:point.title||'Divisão '+(index+1),content:JSON.stringify({verse:point.verse,explanation:point.explanation,illustration:point.illustration,application:point.application}),sortOrder:index,isPrivate:false};
    if(point.id&&existing.some(x=>String(x.id)===String(point.id))){await window.SHEMA_DB.updateSermonSection(point.id,sectionPayload);keep.add(String(point.id));}
    else{const created=await window.SHEMA_DB.createSermonSection(sectionPayload);keep.add(String(created.id));}
   }
   for(const old of existing){if(!keep.has(String(old.id)))await window.SHEMA_DB.deleteSermonSection(old.id);}
   const refreshed={...saved,points:(await window.SHEMA_DB.loadSermonSections(saved.id)).filter(x=>!(x.section_type==='note'&&x.title==='Estudo de origem'))};
   if(editingSermonId)sermons=sermons.map(x=>String(x.id)===String(editingSermonId)?refreshed:x);else sermons.unshift(refreshed);
   updateConnectionStatus('','Sincronizado');
  }else{
   const selectedStudy=cloudStudies.find(x=>String(x.id)===String(document.getElementById('sermonSourceStudy').value));const record={...(editingSermonId?sermons.find(x=>String(x.id)===String(editingSermonId))||{}:{}),...payload,sourceStudy:selectedStudy?{id:selectedStudy.id,title:selectedStudy.title,reference:selectedStudy.passage_reference||''}:null,id:editingSermonId||Date.now(),date:new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'})};
   if(editingSermonId)sermons=sermons.map(x=>String(x.id)===String(editingSermonId)?record:x);else sermons.unshift(record);
   localStorage.setItem('shema-sermons',JSON.stringify(sermons));
  }
  document.getElementById('newSermonForm').reset();closeModal();renderPage('sermoes');toast(activeUser?'Mensagem, divisões e estrutura sincronizadas.':'Mensagem salva neste navegador.');
 }catch(err){toast(`Não foi possível salvar integralmente: ${err.message||'erro de conexão'}. Os dados principais podem ter sido gravados; reabra a mensagem para conferir as divisões.`)}
 finally{if(submit){submit.disabled=false;submit.textContent=submit.dataset.originalText||'Salvar mensagem'}}
}
async function saveStudy(e){
 e.preventDefault();
 const payload={title:document.getElementById('studyTitle').value.trim(),passageReference:document.getElementById('studyReference').value.trim(),studyType:document.getElementById('studyType').value};
 if(!payload.title)return;
 try{
  if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para salvar pesquisas na nuvem.');return}
  const saved=await window.SHEMA_DB.createStudy(payload);cloudStudies.unshift(saved);closeStudyModal();renderPage('estudo');toast('Pesquisa criada e sincronizada.');
 }catch(err){toast(`Não foi possível criar o estudo: ${err.message||'erro de conexão'}`)}
}
async function saveStudyDetail(e){e.preventDefault();if(!editingStudyId||!activeUser)return;const submit=e.submitter;if(submit){submit.disabled=true;submit.textContent='Salvando...'}try{const current=cloudStudies.find(x=>String(x.id)===String(editingStudyId))||{};const previous=current.research_data||current.researchData||{};const updated=await window.SHEMA_DB.updateStudy(editingStudyId,{title:document.getElementById('studyDetailName').value.trim(),summary:document.getElementById('studyDetailSummary').value.trim(),historical_context:document.getElementById('studyDetailHistorical').value.trim(),literary_context:document.getElementById('studyDetailLiterary').value.trim(),structure_analysis:document.getElementById('studyDetailStructure').value.trim(),original_languages:document.getElementById('studyDetailLanguages').value.split('\\n').map(x=>x.trim()).filter(Boolean),biblical_connections:document.getElementById('studyDetailConnections').value.split('\\n').map(x=>x.trim()).filter(Boolean),theological_themes:document.getElementById('studyDetailTheology').value.split('\\n').map(x=>x.trim()).filter(Boolean),pastoral_application:document.getElementById('studyDetailApplication').value.trim(),research_data:{...previous,origin:previous.origin||'assistant',format:'structured',otherContent:document.getElementById('studyDetailOther').value.trim()}});cloudStudies=cloudStudies.map(x=>String(x.id)===String(updated.id)?updated:x);closeStudyDetail();renderPage('estudo');toast('Estudo organizado, atualizado e sincronizado.')}catch(err){toast(`Não foi possível atualizar a pesquisa: ${err.message||'erro'}`)}finally{if(submit){submit.disabled=false;submit.textContent='Salvar pesquisa'}}}
async function loadLibraryData(){
 if(!activeUser||!window.SHEMA_DB?.configured){
  try{const local=JSON.parse(localStorage.getItem('shema-bible-personal-v1')||'{}');libraryData={bibleNotes:local.notes||[],bookmarks:local.bookmarks||[],studyNotes:[],sources:[],citations:[]};}catch(_){libraryData={bibleNotes:[],bookmarks:[],studyNotes:[],sources:[],citations:[]};}
  return true;
 }
 try{
  const [bibleNotes,bookmarks,studyNotes,sources,citations]=await Promise.all([window.SHEMA_DB.loadBibleNotes(),window.SHEMA_DB.loadBibleBookmarks(),window.SHEMA_DB.loadStudyNotes(),window.SHEMA_DB.loadSources(),window.SHEMA_DB.loadSourceCitations()]);
  libraryData={bibleNotes:bibleNotes||[],bookmarks:bookmarks||[],studyNotes:studyNotes||[],sources:sources||[],citations:citations||[]};
  return true;
 }catch(err){console.warn('Shema library load failed',err);toast('Não foi possível carregar todo o acervo da biblioteca.');return false;}
}
function openLibraryReference(reference){
 renderPage('biblia');
 window.setTimeout(()=>{const input=document.getElementById('bibleReference');const form=document.getElementById('bibleReferenceForm');if(input&&form){input.value=reference;form.requestSubmit();}},450);
}
async function addLibrarySource(){
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para cadastrar fontes na biblioteca.');window.SHEMA_AUTH_OPEN?.();return;}
 const title=window.prompt('Título da obra ou fonte:');if(!title||!title.trim())return;
 const authors=window.prompt('Autor(es) (opcional):','')||'';
 const year=window.prompt('Ano de publicação (opcional):','')||'';
 const publisher=window.prompt('Editora ou publicação (opcional):','')||'';
 const type=window.prompt('Tipo: book, article, website, commentary, lexicon, grammar, academic_paper ou other','book')||'book';
 const url=window.prompt('URL (opcional):','')||'';
 try{const saved=await window.SHEMA_DB.createSource({title:title.trim(),authors:authors.trim()||null,publication_year:year.trim()?Number(year):null,publisher:publisher.trim()||null,source_type:['book','article','website','commentary','lexicon','grammar','academic_paper','other'].includes(type.trim())?type.trim():'other',url:url.trim()||null});libraryData.sources.unshift(saved);renderPage('biblioteca');toast('Fonte adicionada à biblioteca.');}
 catch(err){toast('Não foi possível salvar a fonte: '+(err.message||'erro'));}
}
async function saveEvent(e){e.preventDefault();if(!activeUser){toast('Entre na sua conta para salvar compromissos.');return}const title=document.getElementById('eventTitle').value.trim();const starts=document.getElementById('eventStartsAt').value;const ends=document.getElementById('eventEndsAt').value;if(!title||!starts)return;if(ends&&new Date(ends)<new Date(starts)){toast('O término precisa ser posterior ao início.');return}const payload={title,event_type:document.getElementById('eventType').value,location:document.getElementById('eventLocation').value.trim()||null,description:document.getElementById('eventDescription').value.trim()||null,starts_at:new Date(starts).toISOString(),ends_at:ends?new Date(ends).toISOString():null,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Sao_Paulo',sermon_id:document.getElementById('eventSermon').value||null,study_id:document.getElementById('eventStudy').value||null};const submit=e.submitter;if(submit){submit.disabled=true;submit.textContent='Salvando...'}try{const saved=editingEventId?await window.SHEMA_DB.updateEvent(editingEventId,payload):await window.SHEMA_DB.createEvent(payload);cloudEvents=editingEventId?cloudEvents.map(x=>String(x.id)===String(editingEventId)?saved:x):[...cloudEvents,saved];cloudEvents.sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));closeEventModal();renderPage('agenda');toast(editingEventId?'Compromisso atualizado.':'Compromisso salvo e sincronizado.')}catch(err){toast(`Não foi possível salvar: ${err.message||'erro'}`)}finally{if(submit){submit.disabled=false;submit.textContent='Salvar compromisso'}}}


let shemaSyncPromise=null,lastShemaSyncAt=0;
async function refreshShemaData(options={}){
 const quiet=Boolean(options.quiet);
 if(shemaSyncPromise)return shemaSyncPromise;
 if(!activeUser||!window.SHEMA_DB?.configured){if(!quiet)toast('Entre na sua conta para sincronizar seus dados.');return false;}
 const buttonEl=document.getElementById('refreshDataButton');
 shemaSyncPromise=(async()=>{
  if(buttonEl){buttonEl.disabled=true;buttonEl.classList.add('is-syncing');buttonEl.setAttribute('aria-busy','true')}
  updateConnectionStatus('','Sincronizando...');
  try{
   let bibleSyncError=null;
   try{
    const bibleResult=await window.SHEMA_BIBLE?.syncCloudData?.();
    if(!bibleResult||bibleResult.planSynced!==true)throw new Error('A sincronização da Bíblia e dos planos não confirmou a conclusão.');
   }catch(syncError){bibleSyncError=syncError;console.warn('[Shema] Falha ao sincronizar Bíblia e planos:',syncError);}
   const [remoteSermons,remoteStudies,remoteEvents,remoteSeries]=await Promise.all([
    window.SHEMA_DB.loadSermons(),window.SHEMA_DB.loadStudies(),window.SHEMA_DB.loadEvents(),window.SHEMA_DB.loadSermonSeries()
   ]);
   sermons=remoteSermons||[];cloudStudies=remoteStudies||[];cloudEvents=remoteEvents||[];cloudSeries=remoteSeries||[];
   const librarySynced=await loadLibraryData();
   lastShemaSyncAt=Date.now();
   const partial=Boolean(bibleSyncError||!librarySynced);
   updateConnectionStatus(partial?'offline':'',partial?'Sincronização parcial':'Sincronizado');
   renderPage(currentPage);
   window.dispatchEvent(new CustomEvent('shema:data-synced',{detail:{at:lastShemaSyncAt,partial}}));
   if(!quiet)toast(partial?'Parte dos dados foi atualizada, mas Bíblia/planos ou biblioteca falharam. Tente sincronizar novamente.':'Seus sermões, estudos, agenda e biblioteca estão atualizados.');
   return !partial;
  }catch(err){
   updateConnectionStatus('offline','Conexão instável');
   if(!quiet)toast('Não foi possível atualizar os dados: '+(err.message||'erro'));
   console.warn('[Shema] sync failed',err);
   return false;
  }finally{
   if(buttonEl){buttonEl.disabled=false;buttonEl.classList.remove('is-syncing');buttonEl.removeAttribute('aria-busy')}
   shemaSyncPromise=null;
  }
 })();
 return shemaSyncPromise;
}

async function applyAuthUser(user){
 const nextId=user?.id||null;
 if(nextId===lastAuthUserId)return;
 lastAuthUserId=nextId;activeUser=user;window.SHEMA_CURRENT_USER=user;
 if(user){
  updateConnectionStatus('','Conectando...');
  try{
   await window.SHEMA_DB.ensureProfile(user);
   try{await window.SHEMA_BIBLE?.syncCloudData?.();}catch(syncError){console.warn('[Shema] Falha ao sincronizar Bíblia e planos:',syncError);toast('Conta conectada, mas os dados da Bíblia não foram totalmente sincronizados.');}
   const [remoteSermons,remoteStudies,remoteEvents,remoteSeries]=await Promise.all([window.SHEMA_DB.loadSermons(),window.SHEMA_DB.loadStudies(),window.SHEMA_DB.loadEvents(),window.SHEMA_DB.loadSermonSeries()]);
   sermons=remoteSermons;
   const localSermonsRaw=localStorage.getItem('shema-sermons');
   if(localSermonsRaw){
    try{
     const localSermons=JSON.parse(localSermonsRaw);
     if(Array.isArray(localSermons)&&localSermons.length){
      const backupKey='shema-sermons-backup-before-cloud-migration';
      if(!localStorage.getItem(backupKey))localStorage.setItem(backupKey,localSermonsRaw);
      const migrationKey='shema-sermon-cloud-migration';
      const migrated=JSON.parse(localStorage.getItem(migrationKey)||'{}');
      for(const localSermon of localSermons){
       const localId=String(localSermon.id);
       if(migrated[localId])continue;
       const reference=localSermon.reference||localSermon.baseReference||'';
       const duplicate=sermons.find(item=>item.title?.trim().toLowerCase()===String(localSermon.title||'').trim().toLowerCase()&&(item.reference||item.baseReference||'').trim().toLowerCase()===reference.trim().toLowerCase());
       if(duplicate){migrated[localId]=duplicate.id;localStorage.setItem(migrationKey,JSON.stringify(migrated));continue;}
       const imported=await window.SHEMA_DB.createSermon(localSermon);
       sermons.unshift(imported);
       migrated[localId]=imported.id;
       localStorage.setItem(migrationKey,JSON.stringify(migrated));
      }
      localStorage.removeItem('shema-sermons');
      localStorage.removeItem(migrationKey);
      sermons=await window.SHEMA_DB.loadSermons();
      toast('Seus sermões locais foram preservados e migrados para sua conta.');
     }
    }catch(migrationError){
     console.error('Shema local sermon migration failed',migrationError);
     toast('A sincronização ocorreu, mas alguns sermões locais ainda precisam ser importados. Uma cópia de segurança foi preservada neste navegador.');
    }
   }
   cloudStudies=remoteStudies;cloudEvents=remoteEvents;cloudSeries=remoteSeries;
   await loadLibraryData();
   updateConnectionStatus('','Sincronizado');
  }catch(err){updateConnectionStatus('offline','Conexão instável');toast(`Conta conectada, mas não foi possível carregar os dados: ${err.message||'erro'}`)}
 }else{
  sermons=JSON.parse(localStorage.getItem('shema-sermons')||'null')||initialSermons;cloudStudies=[];cloudEvents=[];cloudSeries=[];await loadLibraryData();
  updateConnectionStatus('local','Modo local');
 }
 const profileName=document.querySelector('.profile-name');if(profileName)profileName.textContent=userDisplayName();
 const avatar=document.querySelector('.profile-button .avatar');if(avatar)avatar.textContent=userDisplayName().slice(0,2).toUpperCase();
 renderPage(currentPage);
 window.dispatchEvent(new CustomEvent('shema:auth-updated',{detail:{user}}));
}

document.getElementById('refreshDataButton')?.addEventListener('click',()=>refreshShemaData());
document.getElementById('profileButton').addEventListener('click',()=>{if(activeUser){if(confirm('Deseja sair da sua conta Shema?'))window.SHEMA_DB.signOut().catch(err=>toast(err.message))}else window.SHEMA_AUTH_OPEN?.()});
document.getElementById('mainNav').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)renderPage(b.dataset.page)});document.querySelector('.settings-link')?.addEventListener('click',()=>renderPage('configuracoes'));document.getElementById('mobileFooter').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)renderPage(b.dataset.page)});document.getElementById('view').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b&&!b.closest('#mainNav'))renderPage(b.dataset.page)});const mobileMenu=document.getElementById('mobileMenu'),mobileSidebar=document.getElementById('sidebar'),mobileNavBackdrop=document.getElementById('mobileNavBackdrop');
function setMobileNav(open){mobileSidebar.classList.toggle('open',Boolean(open));mobileNavBackdrop.classList.toggle('visible',Boolean(open));mobileMenu.setAttribute('aria-expanded',String(Boolean(open)));mobileMenu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');}
mobileMenu.addEventListener('click',()=>setMobileNav(!mobileSidebar.classList.contains('open')));
mobileNavBackdrop.addEventListener('click',()=>setMobileNav(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobileSidebar.classList.contains('open')){setMobileNav(false);mobileMenu.focus();}});
document.getElementById('mainNav').addEventListener('click',event=>{if(event.target.closest('[data-page]'))setMobileNav(false);});document.getElementById('closeModal').addEventListener('click',closeModal);document.getElementById('cancelModal').addEventListener('click',closeModal);document.getElementById('modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});document.getElementById('newSermonForm').addEventListener('submit',saveSermon);
document.getElementById('addSermonPoint').addEventListener('click',()=>{const points=collectSermonPoints();points.push({title:'',verse:'',explanation:'',illustration:'',application:''});renderSermonPoints(points);});
document.getElementById('sermonPoints').addEventListener('click',e=>{const card=e.target.closest('.sermon-point-card');if(!card)return;const cards=[...document.querySelectorAll('#sermonPoints .sermon-point-card')],index=cards.indexOf(card);const remove=e.target.closest('[data-remove-sermon-point]');if(remove){const points=collectSermonPoints();if(index>=0)points.splice(index,1);renderSermonPoints(points);return;}const move=e.target.closest('[data-move-sermon-point]');if(move){const points=collectSermonPoints(),target=index+Number(move.dataset.moveSermonPoint);if(index<0||target<0||target>=points.length)return;[points[index],points[target]]=[points[target],points[index]];renderSermonPoints(points);}});
document.getElementById('sermonGenerateAI').addEventListener('click',generateSermonStructure);
document.getElementById('sermonReadSource')?.addEventListener('click',readSermonSourceFiles);
document.getElementById('sermonTransformSource')?.addEventListener('click',transformSermonSource);
document.getElementById('sermonSourceFiles')?.addEventListener('change',event=>{const files=[...(event.target.files||[])],list=document.getElementById('sermonSourceFileList');if(!list)return;list.hidden=!files.length;list.innerHTML=files.map(file=>'<span class="sermon-source-file">'+escapeHTML(file.name)+' · '+(file.size/1024/1024).toFixed(1)+' MB</span>').join('');});
document.getElementById('newStudyForm').addEventListener('submit',saveStudy);document.getElementById('closeStudyModal').addEventListener('click',closeStudyModal);document.getElementById('cancelStudyModal').addEventListener('click',closeStudyModal);document.getElementById('studyModalBackdrop').addEventListener('click',e=>{if(e.target.id==='studyModalBackdrop')closeStudyModal()});document.getElementById('studyDetailForm').addEventListener('submit',saveStudyDetail);document.getElementById('closeStudyDetail').addEventListener('click',closeStudyDetail);document.getElementById('cancelStudyDetail').addEventListener('click',closeStudyDetail);document.getElementById('studyDetailBackdrop').addEventListener('click',e=>{if(e.target.id==='studyDetailBackdrop')closeStudyDetail()});document.getElementById('newEventForm').addEventListener('submit',saveEvent);document.getElementById('closeEventModal').addEventListener('click',closeEventModal);document.getElementById('cancelEventModal').addEventListener('click',closeEventModal);document.getElementById('eventModalBackdrop').addEventListener('click',e=>{if(e.target.id==='eventModalBackdrop')closeEventModal()});document.getElementById('globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim()){e.preventDefault();if(window.SHEMA_RESEARCH?.open)window.SHEMA_RESEARCH.open(e.target.value.trim());else{renderPage('biblioteca');const f=document.getElementById('librarySearch');if(f){f.value=e.target.value;f.dispatchEvent(new Event('input'))}}}});document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('globalSearch').focus()}if(e.key==='Escape'){closeModal();closeStudyModal();closeStudyDetail();closeEventModal()}});
renderPage('inicio');
if(window.SHEMA_DB?.configured){updateConnectionStatus('offline','Conectando...');window.SHEMA_DB.ready.then(({user})=>applyAuthUser(user)).catch(err=>{updateConnectionStatus('offline','Sem conexão');toast(`Não foi possível conectar ao Shema: ${err.message||'erro'}`)});window.SHEMA_DB.onAuthChange(user=>applyAuthUser(user));window.addEventListener('online',()=>{if(activeUser)refreshShemaData({quiet:true})});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&activeUser&&Date.now()-lastShemaSyncAt>120000)refreshShemaData({quiet:true})});}else{updateConnectionStatus('local','Modo local')}
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}))}


/* Biblioteca expandida: registros editáveis e citações vinculadas */
let editingLibraryRecord=null;
function libraryEntries(){
 const rows=[];
 cloudStudies.forEach(x=>rows.push({kind:'studies',label:'ESTUDO BÍBLICO',title:x.title,reference:x.passage_reference||'Passagem não definida',summary:x.summary||x.historical_context||'Pesquisa exegética salva',date:x.updated_at,icon:'microscope',action:'open-study',del:'study',id:x.id}));
 (libraryData.studyNotes||[]).forEach(x=>rows.push({kind:'notes',label:'NOTA DE ESTUDO · '+(x.category||'observação'),title:x.title||'Observação',reference:x.passage_reference||'',summary:x.content,date:x.updated_at||x.created_at,icon:'pen',edit:'study-note',del:'study-note',id:x.id}));
 (libraryData.bibleNotes||[]).forEach(x=>rows.push({kind:'notes',label:'NOTA BÍBLICA',title:x.title||'Anotação pessoal',reference:x.passage_reference,summary:x.content,date:x.updated_at||x.created_at,icon:'bookOpen',edit:'bible-note',del:'bible-note',id:x.id}));
 (libraryData.bookmarks||[]).forEach(x=>rows.push({kind:'bookmarks',label:'PASSAGEM MARCADA',title:x.label||'Passagem importante',reference:x.passage_reference,summary:'Passagem salva no caderno bíblico',date:x.created_at,icon:'bookmark',del:'bookmark',id:x.id,referenceAction:x.passage_reference}));
 (libraryData.sources||[]).forEach(x=>rows.push({kind:'sources',label:'FONTE · '+(x.source_type||'book'),title:x.title,reference:[x.authors,x.publication_year,x.publisher].filter(Boolean).join(' · '),summary:x.personal_notes||x.url||'Referência bibliográfica',date:x.updated_at||x.created_at,icon:'library',edit:'source',del:'source',id:x.id}));
 (libraryData.citations||[]).forEach(x=>{const src=libraryData.sources.find(s=>s.id===x.source_id);const study=cloudStudies.find(s=>s.id===x.study_id);const sermon=sermons.find(s=>s.id===x.sermon_id);rows.push({kind:'citations',label:'CITAÇÃO / REFERÊNCIA',title:src?.title||'Fonte',reference:[study?.title,sermon?.title,x.locator].filter(Boolean).join(' · '),summary:x.quotation||x.note||'Referência vinculada',date:x.created_at,icon:'quote',del:'citation',id:x.id});});
 sermons.forEach(x=>rows.push({kind:'sermons',label:'SERMÃO',title:x.title,reference:x.base_reference||x.reference||'',summary:x.objective||x.note||x.theme||'Mensagem ministerial',date:x.updated_at||x.date,icon:'fileText',action:'open-sermon',del:'sermon',id:x.id}));
 return rows.sort((a,b)=>new Date(b.date||0)-new Date(a.date||0));
}
function renderLibraryItems(){
 const root=document.getElementById('libraryResults');if(!root)return;
 const q=(document.getElementById('librarySearch')?.value||'').trim().toLocaleLowerCase('pt-BR');
 const rows=libraryEntries().filter(x=>(libraryCategory==='all'||x.kind===libraryCategory)&&(!q||(x.title+' '+x.reference+' '+x.summary+' '+x.label).toLocaleLowerCase('pt-BR').includes(q)));
 root.innerHTML=rows.length?rows.map(x=>'<article class="library-entry"><div class="library-entry-icon">'+svg(x.icon)+'</div><div class="library-entry-content"><div class="library-entry-meta"><span>'+escapeHTML(x.label)+'</span><time>'+(x.date?new Date(x.date).toLocaleDateString('pt-BR'):'')+'</time></div><h3>'+escapeHTML(x.title||'Sem título')+'</h3><strong class="library-entry-reference">'+escapeHTML(x.reference||'')+'</strong><p>'+escapeHTML(x.summary||'')+'</p><div class="library-entry-actions">'+(x.action==='open-study'?'<button class="text-link" data-action="open-study" data-id="'+x.id+'">Abrir estudo →</button>':x.action==='open-sermon'?'<button class="text-link" data-action="open-sermon" data-id="'+x.id+'">Abrir sermão →</button>':x.referenceAction?'<button class="text-link" data-action="library-open-reference" data-reference="'+escapeHTML(x.referenceAction)+'">Abrir na Bíblia →</button>':'')+(x.edit?'<button class="text-link" data-library-edit="'+x.edit+'" data-id="'+x.id+'">Editar</button>':'')+(x.del?'<button class="text-link danger" data-library-delete="'+x.del+'" data-id="'+x.id+'">Excluir</button>':'')+'</div></div></article>').join(''):'<div class="library-empty"><span>'+svg('library')+'</span><strong>Nenhum material encontrado</strong><p>Experimente outra busca ou categoria.</p></div>';
}
function renderLibrary(){
 const rows=libraryEntries(),cats=[['all','Tudo'],['studies','Estudos'],['notes','Anotações'],['bookmarks','Marcadores'],['sources','Fontes'],['citations','Citações'],['sermons','Sermões']];
 return pageHeading('Biblioteca','Seu conhecimento bíblico reunido, conectado e fácil de reencontrar.','<div class="library-heading-actions"><button class="btn btn-ghost" data-library-new="study-note">'+svg('pen')+' Nova anotação</button><button class="btn btn-ghost" data-library-new="source">'+svg('library')+' Nova fonte</button><button class="btn btn-primary" data-library-new="citation">'+svg('plus')+' Registrar citação</button></div>')+
 '<section class="library-overview"><div><span class="eyebrow">ACERVO PESSOAL</span><strong>'+rows.length+'</strong><small>materiais organizados</small></div><div><span class="eyebrow">PESQUISAS</span><strong>'+cloudStudies.length+'</strong><small>estudos bíblicos</small></div><div><span class="eyebrow">ANOTAÇÕES</span><strong>'+(libraryData.bibleNotes.length+libraryData.studyNotes.length)+'</strong><small>observações salvas</small></div><div><span class="eyebrow">BIBLIOGRAFIA</span><strong>'+libraryData.sources.length+'</strong><small>fontes cadastradas</small></div></section>'+
 '<section class="panel library-panel"><div class="library-toolbar"><div><h2>Seu acervo</h2><p class="panel-sub">Pesquise, edite e conecte suas descobertas bíblicas.</p></div><div class="input-search library-search">'+svg('search')+'<input id="librarySearch" type="search" placeholder="Buscar por título, texto ou referência..."></div></div><div class="library-filters">'+cats.map(c=>'<button type="button" class="'+(libraryCategory===c[0]?'active':'')+'" data-library-filter="'+c[0]+'">'+c[1]+' <span>'+rows.filter(x=>c[0]==='all'||x.kind===c[0]).length+'</span></button>').join('')+'</div><div class="library-results" id="libraryResults"></div></section>'+
 '<div class="modal-backdrop" id="libraryModalBackdrop" hidden><section class="modal library-record-modal" role="dialog" aria-modal="true" aria-labelledby="libraryModalTitle"><div class="modal-head"><div><span class="eyebrow">ACERVO SHEMA</span><h2 id="libraryModalTitle">Novo registro</h2><p class="panel-sub" id="libraryModalSubtitle"></p></div><button type="button" class="icon-button" data-library-close aria-label="Fechar">'+svg('x')+'</button></div><form id="libraryRecordForm"><div id="libraryModalFields"></div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-library-close>Cancelar</button><button type="submit" class="btn btn-primary">Salvar no acervo '+svg('arrow-right')+'</button></div></form></section></div>';
}
async function loadLibraryData(){
 if(!activeUser||!window.SHEMA_DB?.configured){
  try{const local=JSON.parse(localStorage.getItem('shema-bible-personal-v1')||'{}');libraryData={bibleNotes:local.notes||[],bookmarks:local.bookmarks||[],studyNotes:[],sources:[],citations:[]};}
  catch(_){libraryData={bibleNotes:[],bookmarks:[],studyNotes:[],sources:[],citations:[]};}
  return true;
 }
 try{
  const [bibleNotes,bookmarks,studyNotes,sources,citations]=await Promise.all([window.SHEMA_DB.loadBibleNotes(),window.SHEMA_DB.loadBibleBookmarks(),window.SHEMA_DB.loadStudyNotes(),window.SHEMA_DB.loadSources(),window.SHEMA_DB.loadSourceCitations()]);
  libraryData={bibleNotes:bibleNotes||[],bookmarks:bookmarks||[],studyNotes:studyNotes||[],sources:sources||[],citations:citations||[]};
  return true;
 }catch(err){
  console.warn('Shema library load failed',err);
  toast('Não foi possível carregar todo o acervo da biblioteca.');
  return false;
 }
}
function openLibraryRecord(kind,id){
 if(!activeUser||!window.SHEMA_DB?.configured){toast('Entre na sua conta para editar o acervo.');window.SHEMA_AUTH_OPEN?.();return;}
 editingLibraryRecord={kind,id:id||null};let rec=null;
 if(kind==='study-note')rec=id?libraryData.studyNotes.find(x=>x.id===id):null;
 if(kind==='bible-note')rec=id?libraryData.bibleNotes.find(x=>x.id===id):null;
 if(kind==='source')rec=id?libraryData.sources.find(x=>x.id===id):null;
 const f=(label,name,val,ph)=>'<label class="field-label">'+label+'<input class="field" name="'+name+'" value="'+escapeHTML(val||'')+'" placeholder="'+(ph||'')+'"></label>';
 const ta=(label,name,val,rows)=>'<label class="field-label">'+label+'<textarea class="field textarea" name="'+name+'" rows="'+(rows||4)+'">'+escapeHTML(val||'')+'</textarea></label>';
 const title=document.getElementById('libraryModalTitle'),sub=document.getElementById('libraryModalSubtitle'),fields=document.getElementById('libraryModalFields');
 if(kind==='study-note'){title.textContent=rec?'Editar anotação':'Nova anotação de estudo';sub.textContent='Relacione a uma passagem e, se desejar, a uma pesquisa salva.';fields.innerHTML=f('Título','title',rec?.title,'Título da observação')+'<div class="form-grid">'+f('Passagem bíblica','passage_reference',rec?.passage_reference,'Ex.: Marcos 1:1-8')+'<label class="field-label">Categoria<select class="field" name="category">'+[['observation','Observação'],['interpretation','Interpretação'],['application','Aplicação'],['historical','Histórico'],['literary','Literário'],['language','Idioma original'],['theology','Teologia'],['question','Pergunta'],['other','Outro']].map(o=>'<option value="'+o[0]+'" '+((rec?.category||'observation')===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></label></div><label class="field-label">Vincular a estudo (opcional)<select class="field" name="study_id"><option value="">Sem vínculo</option>'+cloudStudies.map(s=>'<option value="'+s.id+'" '+(rec?.study_id===s.id?'selected':'')+'>'+escapeHTML(s.title)+'</option>').join('')+'</select></label>'+ta('Conteúdo','content',rec?.content,6);}
 else if(kind==='bible-note'){title.textContent=rec?'Editar anotação bíblica':'Nova anotação bíblica';sub.textContent='Uma nota diretamente relacionada a uma referência.';fields.innerHTML=f('Título','title',rec?.title,'Título')+f('Passagem','passage_reference',rec?.passage_reference,'Ex.: Romanos 8:1-4')+ta('Anotação','content',rec?.content,6);}
 else if(kind==='source'){title.textContent=rec?'Editar fonte':'Nova fonte bibliográfica';sub.textContent='Cadastre livros, comentários, artigos, léxicos e materiais de pesquisa.';fields.innerHTML=f('Título da obra','title',rec?.title,'Título completo')+f('Autor(es)','authors',rec?.authors,'Autor')+'<div class="form-grid">'+f('Ano','publication_year',rec?.publication_year,'2026')+f('Editora / publicação','publisher',rec?.publisher,'Editora')+'</div><label class="field-label">Tipo<select class="field" name="source_type">'+[['book','Livro'],['article','Artigo'],['website','Site'],['commentary','Comentário bíblico'],['lexicon','Léxico'],['grammar','Gramática'],['academic_paper','Artigo acadêmico'],['other','Outro']].map(o=>'<option value="'+o[0]+'" '+((rec?.source_type||'book')===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></label>'+f('URL','url',rec?.url,'https://')+f('ISBN','isbn',rec?.isbn,'ISBN')+ta('Notas pessoais','personal_notes',rec?.personal_notes,3);}
 else if(kind==='citation'){title.textContent='Registrar citação';sub.textContent='Vincule uma fonte a um estudo ou sermão.';fields.innerHTML='<label class="field-label">Fonte<select class="field" name="source_id" required><option value="">Selecione</option>'+libraryData.sources.map(s=>'<option value="'+s.id+'">'+escapeHTML(s.title)+'</option>').join('')+'</select></label><label class="field-label">Estudo ou sermão<select class="field" name="target_id" required>'+cloudStudies.map(s=>'<option value="study:'+s.id+'">Estudo · '+escapeHTML(s.title)+'</option>').join('')+sermons.map(s=>'<option value="sermon:'+s.id+'">Sermão · '+escapeHTML(s.title)+'</option>').join('')+'</select></label>'+f('Localização na obra','locator','','Ex.: página 42')+ta('Citação / trecho','quotation','',3)+ta('Observação','note','',3);}
 document.getElementById('libraryModalBackdrop').hidden=false;
}
function closeLibraryRecord(){const el=document.getElementById('libraryModalBackdrop');if(el)el.hidden=true;editingLibraryRecord=null;}
async function saveLibraryRecord(e){
 e.preventDefault();if(!editingLibraryRecord)return;const data=new FormData(e.currentTarget),v=n=>String(data.get(n)||'').trim(),kind=editingLibraryRecord.kind,id=editingLibraryRecord.id;
 try{
  if(kind==='study-note'){const p={title:v('title')||null,passage_reference:v('passage_reference')||null,category:v('category'),study_id:v('study_id')||null,content:v('content')};const r=id?await window.SHEMA_DB.updateStudyNote(id,p):await window.SHEMA_DB.createStudyNote(p);libraryData.studyNotes=libraryData.studyNotes.filter(x=>x.id!==r.id);libraryData.studyNotes.unshift(r);}
  else if(kind==='bible-note'){const p={title:v('title')||null,passage_reference:v('passage_reference'),content:v('content')};const r=id?await window.SHEMA_DB.updateBibleNote(id,p):await window.SHEMA_DB.createBibleNote(p);libraryData.bibleNotes=libraryData.bibleNotes.filter(x=>x.id!==r.id);libraryData.bibleNotes.unshift(r);}
  else if(kind==='source'){const year=v('publication_year'),p={title:v('title'),authors:v('authors')||null,publication_year:year?Number(year):null,publisher:v('publisher')||null,source_type:v('source_type'),url:v('url')||null,isbn:v('isbn')||null,personal_notes:v('personal_notes')||null};if(!p.title)throw new Error('Informe o título da fonte.');const r=id?await window.SHEMA_DB.updateSource(id,p):await window.SHEMA_DB.createSource(p);libraryData.sources=libraryData.sources.filter(x=>x.id!==r.id);libraryData.sources.unshift(r);}
  else if(kind==='citation'){const target=v('target_id').split(':');if(!v('source_id')||!target[1])throw new Error('Selecione uma fonte e um destino.');const r=await window.SHEMA_DB.createSourceCitation({sourceId:v('source_id'),studyId:target[0]==='study'?target[1]:null,sermonId:target[0]==='sermon'?target[1]:null,locator:v('locator')||null,quotation:v('quotation')||null,note:v('note')||null});libraryData.citations.unshift(r);}
  closeLibraryRecord();renderPage('biblioteca');toast('Registro salvo e sincronizado.');
 }catch(err){toast('Não foi possível salvar: '+(err.message||'erro'));}
}
async function deleteLibraryRecord(kind,id){
 const labels={study:'este estudo e suas anotações/citações vinculadas',sermon:'esta mensagem e suas divisões/citações vinculadas','study-note':'esta anotação de estudo','bible-note':'esta anotação bíblica',bookmark:'este marcador',source:'esta fonte e suas citações vinculadas',citation:'esta citação'};
 if(!window.confirm('Deseja realmente excluir '+(labels[kind]||'este registro')+'? Esta ação não pode ser desfeita.'))return;
 try{
  if(kind==='study'){await window.SHEMA_DB.deleteStudy(id);cloudStudies=cloudStudies.filter(x=>String(x.id)!==String(id));cloudEvents=cloudEvents.map(x=>String(x.study_id||x.studyId)===String(id)?{...x,study_id:null,studyId:null}:x);}
  else if(kind==='sermon'){await window.SHEMA_DB.deleteSermon(id);sermons=sermons.filter(x=>String(x.id)!==String(id));cloudEvents=cloudEvents.map(x=>String(x.sermon_id||x.sermonId)===String(id)?{...x,sermon_id:null,sermonId:null}:x);}
  else if(kind==='study-note'){await window.SHEMA_DB.deleteStudyNote(id);libraryData.studyNotes=libraryData.studyNotes.filter(x=>String(x.id)!==String(id));}
  else if(kind==='bible-note'){await window.SHEMA_DB.deleteBibleNote(id);libraryData.bibleNotes=libraryData.bibleNotes.filter(x=>String(x.id)!==String(id));}
  else if(kind==='bookmark'){await window.SHEMA_DB.deleteBibleBookmark(id);libraryData.bookmarks=libraryData.bookmarks.filter(x=>String(x.id)!==String(id));}
  else if(kind==='source'){await window.SHEMA_DB.deleteSource(id);libraryData.sources=libraryData.sources.filter(x=>String(x.id)!==String(id));libraryData.citations=libraryData.citations.filter(x=>String(x.source_id)!==String(id));}
  else if(kind==='citation'){await window.SHEMA_DB.deleteSourceCitation(id);libraryData.citations=libraryData.citations.filter(x=>String(x.id)!==String(id));}
  else throw new Error('Tipo de registro não reconhecido.');
  renderPage(currentPage==='sermoes'||currentPage==='estudo'?currentPage:'biblioteca');toast('Registro excluído com sucesso.');
 }catch(err){toast('Não foi possível excluir: '+(err.message||'erro'));}
}
