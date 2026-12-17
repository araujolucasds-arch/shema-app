/* Shema Bible Reader — open translations via Midvash Bible API */
(function () {
  'use strict';

  const API = 'https://api.midvash.com/v1';
  const CACHE_KEY = 'shema-bible-chapters-v1';
  const DEFAULT_VERSION = 'almeida-livre';
  const LOCAL_DB = 'shema-bible-local-v1';
  const LOCAL_STORE = 'versions';
  function openLocalDB() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error('Este navegador não oferece armazenamento local compatível.'));
      const request = indexedDB.open(LOCAL_DB, 1);
      request.onupgradeneeded = function () {
        if (!request.result.objectStoreNames.contains(LOCAL_STORE)) request.result.createObjectStore(LOCAL_STORE, { keyPath: 'slug' });
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error || new Error('Não foi possível abrir o armazenamento local.')); };
    });
  }
  async function localVersionList() {
    const db = await openLocalDB();
    return new Promise(function (resolve, reject) {
      const request = db.transaction(LOCAL_STORE, 'readonly').objectStore(LOCAL_STORE).getAll();
      request.onsuccess = function () { db.close(); resolve(request.result || []); };
      request.onerror = function () { db.close(); reject(request.error); };
    });
  }
  async function saveLocalVersion(version) {
    const db = await openLocalDB();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(LOCAL_STORE, 'readwrite');
      tx.objectStore(LOCAL_STORE).put(version);
      tx.oncomplete = function () { db.close(); resolve(); };
      tx.onerror = function () { db.close(); reject(tx.error || new Error('Falha ao salvar a versão.')); };
      tx.onabort = function () { db.close(); reject(tx.error || new Error('Importação cancelada pelo navegador.')); };
    });
  }
  function asArray(value) {
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') return Object.keys(value).sort(function(a,b){return Number(a)-Number(b);}).map(function(key){return value[key];});
    return [];
  }
  function verseText(verse) {
    if (typeof verse === 'string' || typeof verse === 'number') return String(verse);
    if (!verse || typeof verse !== 'object') return '';
    return String(verse.text || verse.content || verse.verse || verse.value || verse.texto || '');
  }
  function normalizeImportedVersion(raw, fileName) {
    const source = raw && raw.data && !raw.books ? raw.data : raw;
    if (!source || typeof source !== 'object') throw new Error('O JSON não contém um objeto de versão bíblica.');
    const rawBooks = source.books || source.book || source;
    const ptBookNames = {Gen:'Gênesis',Exod:'Êxodo',Lev:'Levítico',Num:'Números',Deut:'Deuteronômio',Josh:'Josué',Judg:'Juízes',Ruth:'Rute', '1Sam':'1 Samuel','2Sam':'2 Samuel','1Kgs':'1 Reis','2Kgs':'2 Reis','1Chr':'1 Crônicas','2Chr':'2 Crônicas',Ezra:'Esdras',Neh:'Neemias',Esth:'Ester',Job:'Jó',Ps:'Salmos',Prov:'Provérbios',Eccl:'Eclesiastes',Song:'Cântico dos Cânticos',Isa:'Isaías',Jer:'Jeremias',Lam:'Lamentações',Ezek:'Ezequiel',Dan:'Daniel',Hos:'Oseias',Joel:'Joel',Amos:'Amós',Obad:'Obadias',Jonah:'Jonas',Mic:'Miqueias',Nah:'Naum',Hab:'Habacuque',Zeph:'Sofonias',Hag:'Ageu',Zech:'Zacarias',Mal:'Malaquias',Matt:'Mateus',Mark:'Marcos',Luke:'Lucas',John:'João',Acts:'Atos',Rom:'Romanos','1Cor':'1 Coríntios','2Cor':'2 Coríntios',Gal:'Gálatas',Eph:'Efésios',Phil:'Filipenses',Col:'Colossenses','1Thess':'1 Tessalonicenses','2Thess':'2 Tessalonicenses','1Tim':'1 Timóteo','2Tim':'2 Timóteo',Titus:'Tito',Phlm:'Filemom',Heb:'Hebreus',Jas:'Tiago','1Pet':'1 Pedro','2Pet':'2 Pedro','1John':'1 João','2John':'2 João','3John':'3 João',Jude:'Judas',Rev:'Apocalipse'};
    const bookEntries = Array.isArray(rawBooks) ? rawBooks : Object.keys(rawBooks).filter(function(k){return !['meta','metadata','version','name','slug','language','license'].includes(k);}).map(function(k){const v=rawBooks[k];return Object.assign({slug:{en:k},name:{en:k}},v);});
    const books = bookEntries.map(function(book, bookIndex) {
      if (!book || typeof book !== 'object') return null;
      const rawChapters = book.chapters || book.chapter || [];
      const chapterMap = {};
      asArray(rawChapters).forEach(function(chapter, index) {
        const chapterNo = Number(chapter && (chapter.chapter || chapter.number) || index + 1);
        const rawVerses = Array.isArray(chapter) ? chapter : (chapter && (chapter.verses || chapter.text || chapter.content)) || [];
        const verses = asArray(rawVerses).map(verseText).filter(Boolean);
        if (chapterNo > 0) chapterMap[chapterNo] = verses;
      });
      let chapters = Object.keys(chapterMap).length ? Array.from({length:Math.max.apply(null,Object.keys(chapterMap).map(Number))},function(_,i){return chapterMap[i+1] || [];}) : [];
      if (!chapters.length && Array.isArray(book.verses)) {
        const grouped = {};
        book.verses.forEach(function(v) {
          const chapterNo = Number(v.chapter || v.chapter_number || 1);
          (grouped[chapterNo] ||= []).push({ n:Number(v.verse || v.verse_number || 0), text:verseText(v) });
        });
        chapters = Object.keys(grouped).sort(function(a,b){return Number(a)-Number(b);}).map(function(n){return grouped[n].sort(function(a,b){return a.n-b.n;}).map(function(v){return v.text;});});
      }
      const slugValue = typeof book.slug === 'string' ? book.slug : (book.slug && (book.slug.en || book.slug['pt-br'])) || book.book || book.id || book.abbreviation || ('book-' + (bookIndex+1));
      const displayName = typeof book.name === 'string' ? book.name : (book.name && (book.name['pt-br'] || book.name.pt || book.name.en)) || book.title || ptBookNames[slugValue] || book.englishName || slugValue;
      if (!chapters.length || !chapters.some(function(ch){return ch.length;})) return null;
      return { id: book.id || slugValue, slug: { en: String(slugValue), 'pt-br': String(slugValue) }, name: { en: String(displayName), 'pt-br': String(displayName) }, testament: ['old','ot'].includes(String(book.testament||'').toLowerCase()) ? 'old' : (['new','nt'].includes(String(book.testament||'').toLowerCase()) ? 'new' : (bookIndex < 39 ? 'old' : 'new')), chapters: chapters.length, localChapters: chapters };
    }).filter(Boolean);
    if (!books.length) throw new Error('Não encontrei livros e capítulos válidos. Use o modelo JSON de versão do Shema.');
    const meta = source.meta || source.metadata || {};
    const rawName = source.name || source.title || meta.name || fileName.replace(/\.json$/i, '');
    const slug = 'local-' + String(source.slug || source.version || rawName).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    return { slug: slug, name: String(rawName), shortName: String(source.shortName || source.abbreviation || rawName), language: source.language || 'pt-br', hasOldTestament: books.some(function(b){return b.testament==='old';}), hasNewTestament: books.some(function(b){return b.testament==='new';}), restricted: false, local: true, license: source.license || meta.license || 'Informação de licença não fornecida no arquivo', copyright: source.copyright || source.attribution || meta.copyright || meta.attribution || '', books: books, importedAt: new Date().toISOString() };
  }
  function setBooksForVersion(version) {
    if (version && version.local) {
      state.books = version.books.map(function(book){return Object.assign({},book,{slug:book.slug || {en:book.id}});});
      if (!state.books.some(function(book){return book.slug.en===state.book;})) state.book=state.books[0].slug.en;
      state.chapter=Math.min(state.chapter, selectedBook() ? selectedBook().chapters : 1);
    } else {
      state.books = state.remoteBooks || state.books;
      if (!state.books.some(function(book){return book.slug.en===state.book;})) state.book='luke';
    }
  }


  const READING_TIMER_KEY='shema-bible-reading-timer-v1';
  let readingTimer=null, readingTimerInterval=null;
  function timerLoad(){try{const raw=JSON.parse(localStorage.getItem(READING_TIMER_KEY)||'null');if(raw&&raw.active)readingTimer=raw;}catch(_){}}
  function timerSave(){try{if(readingTimer)localStorage.setItem(READING_TIMER_KEY,JSON.stringify(readingTimer));else localStorage.removeItem(READING_TIMER_KEY);}catch(_){}}
  function timerElapsed(){return readingTimer?Math.max(0,Number(readingTimer.elapsedMs||0)+(readingTimer.running?Date.now()-Number(readingTimer.startedAt||Date.now()):0)):0;}
  function timerFormat(ms){const t=Math.floor(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return [h,m,s].map(v=>String(v).padStart(2,'0')).join(':');}
  function timerCurrentReference(){const b=selectedBook(),n=b&&b.name&&(b.name['pt-br']||b.name.pt||b.name.en)||state.book;return n+' '+state.chapter;}
  function timerTrackChapter(){if(!readingTimer||!readingTimer.running||!state.verses.length)return;const ref=timerCurrentReference();if(!readingTimer.passages.some(p=>p.reference===ref)){readingTimer.passages.push({reference:ref,version:state.version});timerSave();}}
  function timerTick(){const el=document.getElementById('bibleReadingTimerValue');if(el)el.textContent=timerFormat(timerElapsed());}
  function renderTimerControls(){const host=document.getElementById('bibleReadingTimerControls');if(!host)return;if(!readingTimer){host.innerHTML='<button type="button" class="btn btn-primary btn-small" data-bible-action="timer-start">▶ Iniciar leitura</button>';return;}host.innerHTML='<span class="bible-timer-value" id="bibleReadingTimerValue">'+timerFormat(timerElapsed())+'</span>'+(readingTimer.running?'<button type="button" class="btn btn-ghost btn-small" data-bible-action="timer-pause">Pausar</button>':'<button type="button" class="btn btn-primary btn-small" data-bible-action="timer-start">Continuar</button>')+'<button type="button" class="btn btn-ghost btn-small" data-bible-action="timer-finish">Finalizar e salvar</button>';timerTick();}
  function timerStart(){if(readingTimer&&readingTimer.running)return;if(!readingTimer)readingTimer={active:true,running:false,startedAt:null,elapsedMs:0,startedOn:new Date().toISOString(),passages:[],version:state.version};readingTimer.running=true;readingTimer.startedAt=Date.now();timerTrackChapter();timerSave();if(readingTimerInterval)clearInterval(readingTimerInterval);readingTimerInterval=setInterval(timerTick,1000);renderTimerControls();}
  function timerPause(){if(!readingTimer||!readingTimer.running)return;readingTimer.elapsedMs=timerElapsed();readingTimer.running=false;readingTimer.startedAt=null;timerSave();if(readingTimerInterval)clearInterval(readingTimerInterval);readingTimerInterval=null;renderTimerControls();}
  function timerFinish(){if(!readingTimer)return;if(readingTimer.running){readingTimer.elapsedMs=timerElapsed();readingTimer.running=false;}const finished={seconds:Math.floor(readingTimer.elapsedMs/1000),passages:readingTimer.passages.slice(),startedOn:readingTimer.startedOn,endedOn:new Date().toISOString(),version:readingTimer.version,planId:(activePlan()||{}).id||null};completePlanPassages(finished.passages);readingTimer=null;timerSave();if(readingTimerInterval)clearInterval(readingTimerInterval);readingTimerInterval=null;renderTimerControls();if(finished.seconds>0)window.dispatchEvent(new CustomEvent('shema:bible-reading-finished',{detail:finished}));else if(typeof toast==='function')toast('A sessão foi muito curta e não foi registrada.');}
  timerLoad();
  if(readingTimer&&readingTimer.running){readingTimer.startedAt=Date.now();timerSave();readingTimerInterval=setInterval(timerTick,1000);}


  const PLANS_KEY='shema-reading-plans-v1',ACTIVE_PLAN_KEY='shema-active-reading-plan-v1',MARKS_KEY='shema-verse-annotations-v1';

  const SELECTION_COMMENTS_KEY='shema-verse-selection-comments-v1';
  let selectedTextRange=null;
  function selectionComments(){try{return JSON.parse(localStorage.getItem(SELECTION_COMMENTS_KEY)||'{}')}catch(_){return{}}}
  function selectionKey(){return markKey(currentReference(state.selectedVerse))}
  function selectedRangeComment(){if(!selectedTextRange)return null;const local=(selectionComments()[selectionKey()]||[]).find(x=>x.start===selectedTextRange.start&&x.end===selectedTextRange.end);if(local)return local;const ref=currentReference(state.selectedVerse)+' ['+selectedTextRange.text+']';const note=(state.personalNotes||[]).find(x=>x.reference===ref);return note?{comment:note.content}:null}
  function renderMarkedVerseText(text,verseNo){
    const key=markKey(currentReference(verseNo)),all=verseMarks(),legacy=all[key]||[],ranges=Array.isArray(legacy)?legacy.filter(x=>typeof x==='object'&&x.start!=null):[];
    const points=new Set([0,text.length]);ranges.forEach(x=>{points.add(Math.max(0,Math.min(text.length,x.start)));points.add(Math.max(0,Math.min(text.length,x.end)))});const cuts=Array.from(points).sort((x,y)=>x-y);
    return cuts.slice(0,-1).map((start,i)=>{const end=cuts[i+1];if(end<=start)return'';const kinds=ranges.filter(x=>x.start<end&&x.end>start).map(x=>x.kind);const classes=kinds.map(x=>x==='highlight'?'marked-highlight':x==='underline'?'marked-underline':'marked-circle').join(' ');return '<span'+(classes?' class="'+classes+'"':'')+'>'+escape(text.slice(start,end))+'</span>'}).join('');
  }
  function addSelectionMark(kind){
    if(!selectedTextRange)return;
    const all=verseMarks(),key=selectionKey(),items=all[key]||[],ranges=items.filter(x=>typeof x==='object');
    const exists=ranges.findIndex(x=>x.start===selectedTextRange.start&&x.end===selectedTextRange.end&&x.kind===kind);
    if(exists>=0)ranges.splice(exists,1);else ranges.push({start:selectedTextRange.start,end:selectedTextRange.end,kind:kind,text:selectedTextRange.text});
    all[key]=items.filter(x=>typeof x==='string').concat(ranges);
    try{writeMarks(all,[key]);if(window.getSelection)window.getSelection().removeAllRanges();hideSelectionPopover();selectedTextRange=null;renderReader()}catch(_){toast('Não foi possível salvar a marcação.')}
  }
  async function saveSelectedTextComment(){
    if(!selectedTextRange)return;
    const field=document.querySelector('#bibleSelectionPopover #bibleSelectionPopoverComment')||document.getElementById('bibleSelectionComment'),content=field?field.value.trim():'';
    if(!content){toast('Escreva seu comentário antes de salvar.');return}
    const ref=currentReference(state.selectedVerse)+' ['+selectedTextRange.text+']';
    try{
      const db=window.SHEMA_DB,existing=(state.personalNotes||[]).find(x=>x.reference===ref);
      if(db&&db.configured){
        if(existing&&/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(existing.id)){const saved=await db.updateBibleNote(existing.id,{content:content,translationCode:state.version});existing.content=saved.content}
        else{const saved=await db.createBibleNote({passageReference:ref,translationCode:state.version,title:'Comentário sobre: '+selectedTextRange.text,content:content});state.personalNotes.unshift({id:saved.id,reference:ref,content:saved.content,createdAt:saved.created_at})}
      }else{
        const all=selectionComments(),key=selectionKey(),items=all[key]||[],idx=items.findIndex(x=>x.start===selectedTextRange.start&&x.end===selectedTextRange.end);
        if(idx>=0)items[idx].comment=content;else items.push({start:selectedTextRange.start,end:selectedTextRange.end,text:selectedTextRange.text,comment:content});
        all[key]=items;localStorage.setItem(SELECTION_COMMENTS_KEY,JSON.stringify(all));touchComments([key]);
      }
      toast('Comentário salvo na seleção.');hideSelectionPopover();renderReader();
    }catch(e){toast('Não foi possível salvar: '+e.message)}
  }
  function hideSelectionPopover(){
    const pop=document.getElementById('bibleSelectionPopover');
    if(pop)pop.remove();
  }
  function showSelectionPopover(rect){
    hideSelectionPopover();
    const pop=document.createElement('div');
    pop.id='bibleSelectionPopover';
    pop.className='bible-selection-popover';
    pop.setAttribute('role','group');
    pop.setAttribute('aria-label','Ferramentas do trecho selecionado');
    const savedComment=(selectedRangeComment()||{}).comment||'';
    pop.innerHTML='<div class="bible-selection-popover-head"><span>Trecho selecionado</span><button type="button" aria-label="Fechar ferramentas" data-selection-popover-close>×</button></div>'+
      '<div class="bible-selection-popover-quote">“'+escape(selectedTextRange.text)+'”</div>'+
      '<div class="bible-selection-popover-actions">'+
      '<button type="button" data-selection-mark="highlight">Marca-texto</button>'+
      '<button type="button" data-selection-mark="underline">Sublinhar</button>'+
      '<button type="button" data-selection-mark="circle">Circular</button>'+
      '<button type="button" data-selection-note-toggle>Anotar</button></div>'+
      '<div class="bible-selection-popover-note" hidden><textarea id="bibleSelectionPopoverComment" rows="2" placeholder="Escreva uma observação sobre este trecho...">'+escape(savedComment)+'</textarea>'+
      '<button type="button" class="btn btn-primary btn-small" data-bible-action="selection-comment-save">Salvar anotação</button></div>';
    pop.addEventListener('mousedown',function(e){if(!e.target.closest('textarea'))e.preventDefault();});
    document.body.appendChild(pop);
    const width=Math.min(340,window.innerWidth-24);
    const left=Math.max(12,Math.min(window.innerWidth-width-12,rect.left+(rect.width-width)/2));
    const estimatedHeight=182;
    const top=rect.top>estimatedHeight+18?rect.top-estimatedHeight-10:Math.min(window.innerHeight-estimatedHeight-12,rect.bottom+10);
    pop.style.left=left+'px';
    pop.style.top=Math.max(12,top)+'px';
  }
  function captureTextSelection(event){
    // Interagir com a própria caixa de ferramentas nunca deve recriá-la
    // (isso fazia o clique em Marca-texto/Sublinhar/Circular se perder).
    if(event&&event.target&&event.target.closest&&event.target.closest('#bibleSelectionPopover'))return;
    const active=document.activeElement;if(active&&active.closest&&active.closest('#bibleSelectionPopover'))return;
    const sel=window.getSelection();
    if(!sel||sel.isCollapsed||!sel.rangeCount)return;
    const range=sel.getRangeAt(0),startNode=range.startContainer,endNode=range.endContainer;
    const startEl=startNode.nodeType===1?startNode:startNode.parentElement,endEl=endNode.nodeType===1?endNode:endNode.parentElement;
    const startVerse=startEl&&startEl.closest('.bible-verse-text'),endVerse=endEl&&endEl.closest('.bible-verse-text');
    if(!startVerse||startVerse!==endVerse)return;
    const verseButton=startVerse.closest('[data-bible-verse]'),text=startVerse.textContent||'';
    if(!verseButton||!text)return;
    const beforeStart=range.cloneRange();beforeStart.selectNodeContents(startVerse);beforeStart.setEnd(startNode,range.startOffset);
    const beforeEnd=range.cloneRange();beforeEnd.selectNodeContents(startVerse);beforeEnd.setEnd(endNode,range.endOffset);
    let start=beforeStart.toString().length,end=beforeEnd.toString().length;
    if(end<start){const swap=start;start=end;end=swap;}
    const raw=text.slice(start,end),chosen=raw.trim();
    if(!chosen)return;
    start+=raw.indexOf(chosen);end=start+chosen.length;
    const verseNo=Number(verseButton.dataset.bibleVerse);
    if(selectedTextRange&&selectedTextRange.verse===verseNo&&selectedTextRange.start===start&&selectedTextRange.end===end&&document.getElementById('bibleSelectionPopover'))return;
    selectedTextRange={verse:verseNo,start,end,text:chosen};
    state.selectedVerse=selectedTextRange.verse;
    document.querySelectorAll('.bible-verse.selected').forEach(el=>el.classList.remove('selected'));
    verseButton.classList.add('selected');
    const rect=range.getBoundingClientRect();
    showSelectionPopover(rect.width||rect.height?rect:verseButton.getBoundingClientRect());
  }
  let selectionCaptureTimer=null;
  function scheduleTextSelectionCapture(){
    if(selectionCaptureTimer)clearTimeout(selectionCaptureTimer);
    selectionCaptureTimer=setTimeout(captureTextSelection,90);
  }
  document.addEventListener('mouseup',captureTextSelection);
  document.addEventListener('touchend',scheduleTextSelectionCapture,{passive:true});
  document.addEventListener('selectionchange',scheduleTextSelectionCapture);

  const PRESET_PLANS=[
   {id:'jesus-journey',title:'Conhecendo Jesus',description:'Uma jornada pelos Evangelhos e pela vida de Cristo.',days:21,items:[{book:'matthew',from:1,to:28},{book:'mark',from:1,to:16},{book:'luke',from:1,to:24},{book:'john',from:1,to:21}]},
   {id:'faith-basics',title:'Fundamentos da fé',description:'Salvação, graça, fé e vida cristã.',days:14,items:[{book:'rom',from:1,to:16},{book:'eph',from:1,to:6},{book:'heb',from:1,to:13}]},
   {id:'spirit-life',title:'Vida no Espírito',description:'A pessoa e a atuação do Espírito Santo.',days:10,items:[{book:'john',from:14,to:16},{book:'acts',from:1,to:8},{book:'rom',from:8,to:8},{book:'gal',from:5,to:5},{book:'1cor',from:12,to:14}]},
   {id:'prayer',title:'Uma vida de oração',description:'Salmos e ensinamentos de Jesus sobre oração.',days:12,items:[{book:'ps',from:23,to:27},{book:'ps',from:42,to:43},{book:'matthew',from:6,to:6},{book:'luke',from:11,to:11},{book:'phil',from:4,to:4}]},
   {id:'paul-letters',title:'Cartas de Paulo',description:'Uma rota panorâmica pelas cartas paulinas.',days:30,items:[{book:'rom',from:1,to:16},{book:'1cor',from:1,to:16},{book:'2cor',from:1,to:13},{book:'gal',from:1,to:6},{book:'eph',from:1,to:6},{book:'phil',from:1,to:4},{book:'col',from:1,to:4}]},
   {id:'old-testament',title:'Panorama do Antigo Testamento',description:'Uma introdução à história, poesia e profecia bíblica.',days:30,items:[{book:'gen',from:1,to:50},{book:'exod',from:1,to:20},{book:'ps',from:1,to:10},{book:'isa',from:1,to:12}]}
  ];
  const PLAN_HISTORY_KEY='shema-reading-plan-history-v1';
  const PLAN_SYNC_KEY='shema-reading-plan-sync-updated-v1';
  const ACTIVE_PLAN_SYNC_KEY='shema-active-reading-plan-updated-v1';
  let planCloudSyncTimer=null;
  function readPlans(){try{return JSON.parse(localStorage.getItem(PLANS_KEY)||'[]')}catch(_){return[]}}
  function readPlanHistory(){try{return JSON.parse(localStorage.getItem(PLAN_HISTORY_KEY)||'[]')}catch(_){return[]}}
  function writePlans(v){try{localStorage.setItem(PLANS_KEY,JSON.stringify(v));touchPlanSnapshot();return true}catch(_){return false}}
  function activePlan(){try{return JSON.parse(localStorage.getItem(ACTIVE_PLAN_KEY)||'null')}catch(_){return null}}
  function touchPlanSnapshot(stamp){
    const value=String(stamp||Date.now());
    try{localStorage.setItem(PLAN_SYNC_KEY,value)}catch(_){}
    if(!window.SHEMA_DB?.configured||!window.SHEMA_CURRENT_USER)return;
    if(planCloudSyncTimer)clearTimeout(planCloudSyncTimer);
    planCloudSyncTimer=setTimeout(async function(){
      try{await window.SHEMA_DB.saveBibleReadingData(readPlanSnapshot())}
      catch(error){console.warn('[Shema] Não foi possível sincronizar o plano de leitura:',error)}
    },650);
  }
  function saveActivePlan(v){
    const stamp=Date.now();
    try{
      if(v){v.updatedAt=v.updatedAt||new Date(stamp).toISOString();localStorage.setItem(ACTIVE_PLAN_KEY,JSON.stringify(v))}
      else localStorage.removeItem(ACTIVE_PLAN_KEY);
      localStorage.setItem(ACTIVE_PLAN_SYNC_KEY,String(stamp));
    }catch(_){}
    touchPlanSnapshot(stamp);
  }
  function planMillis(value){
    if(value===null||value===undefined||value==='')return 0;
    const numeric=Number(value);if(Number.isFinite(numeric)&&numeric>100000000000)return numeric;
    const parsed=Date.parse(value);return Number.isFinite(parsed)?parsed:(Number.isFinite(numeric)?numeric:0);
  }
  function planItemMillis(item){return planMillis(item&&(item.updatedAt||item.startedAt||item.createdAt));}
  function mergePlanRows(remoteRows,localRows){
    const merged=new Map();
    (remoteRows||[]).concat(localRows||[]).forEach(function(item){
      if(!item||!item.id)return;
      const previous=merged.get(String(item.id));
      if(!previous||planItemMillis(item)>=planItemMillis(previous))merged.set(String(item.id),item);
    });
    return Array.from(merged.values()).sort(function(a,b){return planItemMillis(b)-planItemMillis(a)});
  }
  function readPlanSnapshot(){
    const current=activePlan();
    return {
      schemaVersion:1,
      plans:readPlans(),
      history:readPlanHistory(),
      activePlan:current,
      activePlanUpdatedAt:localStorage.getItem(ACTIVE_PLAN_SYNC_KEY)||(current?String(planItemMillis(current)):'0'),
      updatedAt:localStorage.getItem(PLAN_SYNC_KEY)||'0'
    };
  }
  function mergePlanSnapshots(local,remote){
    local=local||{};remote=remote||{};
    const localActiveTime=planMillis(local.activePlanUpdatedAt)||planItemMillis(local.activePlan);
    const remoteActiveTime=planMillis(remote.activePlanUpdatedAt)||planItemMillis(remote.activePlan);
    const useRemoteActive=remoteActiveTime>localActiveTime;
    return {
      schemaVersion:1,
      plans:mergePlanRows(remote.plans,local.plans),
      history:mergePlanRows(remote.history,local.history),
      activePlan:useRemoteActive?remote.activePlan:(local.activePlan||(!localActiveTime?remote.activePlan:null)),
      activePlanUpdatedAt:String(Math.max(localActiveTime,remoteActiveTime)),
      updatedAt:String(Math.max(planMillis(local.updatedAt),planMillis(remote.updatedAt),Date.now()))
    };
  }
  function applyPlanSnapshot(snapshot){
    try{
      localStorage.setItem(PLANS_KEY,JSON.stringify(snapshot.plans||[]));
      localStorage.setItem(PLAN_HISTORY_KEY,JSON.stringify(snapshot.history||[]));
      if(snapshot.activePlan)localStorage.setItem(ACTIVE_PLAN_KEY,JSON.stringify(snapshot.activePlan));
      else localStorage.removeItem(ACTIVE_PLAN_KEY);
      localStorage.setItem(ACTIVE_PLAN_SYNC_KEY,String(snapshot.activePlanUpdatedAt||'0'));
      localStorage.setItem(PLAN_SYNC_KEY,String(snapshot.updatedAt||Date.now()));
    }catch(error){console.warn('[Shema] Não foi possível gravar o plano sincronizado:',error)}
  }
  function verseMarks(){try{return JSON.parse(localStorage.getItem(MARKS_KEY)||'{}')}catch(_){return{}}}
  /* ---------- Sincronização das marcações entre aparelhos ----------
     Cada versículo marcado guarda a hora da última mudança; ao sincronizar,
     vence a versão mais recente de cada versículo (inclusive remoções). */
  const MARKS_META_KEY='shema-verse-annotations-meta-v1',COMMENTS_META_KEY='shema-verse-selection-comments-meta-v1';
  let marksPushTimer=null,marksPulling=false,marksLastPull=0;
  function readJSON(k,d){try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(_){return d}}
  function writeMarks(all,changedKeys){
    localStorage.setItem(MARKS_KEY,JSON.stringify(all));
    const meta=readJSON(MARKS_META_KEY,{}),now=Date.now();(changedKeys||[]).forEach(function(k){meta[k]=now});
    localStorage.setItem(MARKS_META_KEY,JSON.stringify(meta));
    scheduleMarksPush();
  }
  function touchComments(changedKeys){
    const meta=readJSON(COMMENTS_META_KEY,{}),now=Date.now();(changedKeys||[]).forEach(function(k){meta[k]=now});
    localStorage.setItem(COMMENTS_META_KEY,JSON.stringify(meta));scheduleMarksPush();
  }
  function packStore(valuesKey,metaKey){
    const values=readJSON(valuesKey,{}),meta=readJSON(metaKey,{}),out={};
    Object.keys(values).concat(Object.keys(meta)).forEach(function(k){if(!out[k])out[k]={v:values[k]||[],t:Number(meta[k]||1)}});
    return out;
  }
  function readMarksSnapshot(){return {schemaVersion:1,marks:packStore(MARKS_KEY,MARKS_META_KEY),comments:packStore(SELECTION_COMMENTS_KEY,COMMENTS_META_KEY),updatedAt:Date.now()}}
  function mergeStore(local,remote){
    const out={};let changed=false;
    Object.keys(local||{}).concat(Object.keys(remote||{})).forEach(function(k){
      const a=(local||{})[k],b=(remote||{})[k];
      if(a&&b){out[k]=Number(b.t)>Number(a.t)?b:a;if(Number(b.t)>Number(a.t)&&JSON.stringify(a.v)!==JSON.stringify(b.v))changed=true}
      else{out[k]=a||b;if(!a)changed=true}
    });
    return {store:out,changed:changed};
  }
  function applyStore(store,valuesKey,metaKey){
    const values={},meta={};
    Object.keys(store).forEach(function(k){const e=store[k];meta[k]=Number(e.t||0);if(Array.isArray(e.v)&&e.v.length)values[k]=e.v});
    localStorage.setItem(valuesKey,JSON.stringify(values));localStorage.setItem(metaKey,JSON.stringify(meta));
  }
  function scheduleMarksPush(){
    if(!window.SHEMA_DB?.configured||!window.SHEMA_CURRENT_USER)return;
    if(marksPushTimer)clearTimeout(marksPushTimer);
    marksPushTimer=setTimeout(function(){pushMarks().catch(function(e){console.warn('[Shema] Não foi possível sincronizar as marcações:',e)})},800);
  }
  async function pushMarks(){
    const db=window.SHEMA_DB;if(!db?.configured||!window.SHEMA_CURRENT_USER||typeof db.saveAppPreference!=='function')return;
    // Antes de enviar, incorpora o que outros aparelhos já mandaram
    const remote=await db.loadAppPreference('bibleMarks');
    const local=readMarksSnapshot();
    const m=mergeStore(local.marks,remote&&remote.marks),c=mergeStore(local.comments,remote&&remote.comments);
    applyStore(m.store,MARKS_KEY,MARKS_META_KEY);applyStore(c.store,SELECTION_COMMENTS_KEY,COMMENTS_META_KEY);
    await db.saveAppPreference('bibleMarks',{schemaVersion:1,marks:m.store,comments:c.store,updatedAt:Date.now()});
    if((m.changed||c.changed)&&document.getElementById('bibleReader'))renderReader();
  }
  async function pullMarks(force){
    const db=window.SHEMA_DB;if(!db?.configured||!window.SHEMA_CURRENT_USER||typeof db.loadAppPreference!=='function'||marksPulling)return false;
    if(!force&&Date.now()-marksLastPull<15000)return false;
    marksPulling=true;marksLastPull=Date.now();
    try{
      const remote=await db.loadAppPreference('bibleMarks');if(!remote)return false;
      const local=readMarksSnapshot();
      const m=mergeStore(local.marks,remote.marks),c=mergeStore(local.comments,remote.comments);
      if(!m.changed&&!c.changed)return false;
      applyStore(m.store,MARKS_KEY,MARKS_META_KEY);applyStore(c.store,SELECTION_COMMENTS_KEY,COMMENTS_META_KEY);
      if(document.getElementById('bibleReader'))renderReader();
      return true;
    }catch(e){console.warn('[Shema] Não foi possível buscar as marcações:',e);return false}
    finally{marksPulling=false}
  }
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')pullMarks(false)});
  window.addEventListener('focus',function(){pullMarks(false)});
  setInterval(function(){if(document.visibilityState==='visible'&&document.getElementById('bibleReader'))pullMarks(false)},45000);
  function markKey(ref){return state.version+'|'+ref}
  function toggleVerseMark(kind){if(!state.selectedVerse)return;const all=verseMarks(),key=markKey(currentReference(state.selectedVerse)),items=all[key]||[];all[key]=items.includes(kind)?items.filter(x=>x!==kind):items.concat(kind);try{writeMarks(all,[key]);renderReader()}catch(_){toast('Não foi possível salvar a marcação.')}}
  function resolvePlanBook(alias){
   const names={gen:'Gênesis',exod:'Êxodo',lev:'Levítico',num:'Números',deut:'Deuteronômio',ps:'Salmos',prov:'Provérbios',isa:'Isaías',jer:'Jeremias',eze:'Ezequiel',dan:'Daniel',matthew:'Mateus',mark:'Marcos',luke:'Lucas',john:'João',acts:'Atos',rom:'Romanos','1cor':'1 Coríntios','2cor':'2 Coríntios',gal:'Gálatas',eph:'Efésios',phil:'Filipenses',col:'Colossenses','1thess':'1 Tessalonicenses','2thess':'2 Tessalonicenses',heb:'Hebreus',jas:'Tiago','1pet':'1 Pedro','2pet':'2 Pedro',rev:'Apocalipse'};
   const wanted=String(alias||'').toLowerCase(),label=names[wanted]||wanted;
   const norm=x=>String(x||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
   return (state.books.find(x=>x.slug&&x.slug.en===alias)||state.books.find(x=>norm(x.name&&(x.name['pt-br']||x.name.pt||x.name.en))===norm(label))||{}).slug?.en||alias;
  }
  function planChapterList(plan){const list=[];(plan.items||[]).forEach(item=>{const book=resolvePlanBook(item.book);for(let n=Number(item.from||1);n<=Number(item.to||item.from||1);n++)list.push({book:book,chapter:n})});return list}
  function planProgress(plan){const all=planChapterList(plan),done=plan.completed||[];return{total:all.length,done:all.filter(x=>done.includes(x.book+':'+x.chapter)).length,next:all.find(x=>!done.includes(x.book+':'+x.chapter))||null}}
  function persistPlanHistory(plan){try{plan.updatedAt=new Date().toISOString();const items=readPlanHistory(),idx=items.findIndex(x=>x.id===plan.id);if(idx>=0)items[idx]=Object.assign({},items[idx],plan);else items.unshift(plan);localStorage.setItem(PLAN_HISTORY_KEY,JSON.stringify(items));touchPlanSnapshot()}catch(_){}}
  function planKey(x){return x.book+':'+x.chapter}
  function planFindIndex(all,book,chapter){return all.findIndex(x=>x.book===book&&Number(x.chapter)===Number(chapter))}
  // Onde o leitor deve voltar: o capítulo em que parou (se ainda não concluído) ou o próximo pendente depois dele.
  function planResumeTarget(plan){const all=planChapterList(plan),done=plan.completed||[],cur=plan.current?planFindIndex(all,plan.current.book,plan.current.chapter):-1;if(cur>=0&&!done.includes(planKey(all[cur])))return all[cur];return(cur>=0?all.slice(cur+1).find(x=>!done.includes(planKey(x))):null)||all.find(x=>!done.includes(planKey(x)))||null}
  function openPlanChapter(target){if(!target)return Promise.resolve();state.book=resolvePlanBook(target.book);state.chapter=Number(target.chapter);state.search='';try{localStorage.setItem('shema-bible-location',JSON.stringify({book:state.book,chapter:state.chapter}))}catch(_){}if(!state.initialized)return Promise.resolve();return loadChapter()}
  // Chamado a cada capítulo aberto: guarda a posição no plano e conclui o capítulo anterior quando a leitura avança em sequência.
  function trackPlanPosition(book,chapter){const p=activePlan();if(!p||p.status!=='active')return;const all=planChapterList(p),idx=planFindIndex(all,book,chapter);if(idx<0)return;const cur=p.current?planFindIndex(all,p.current.book,p.current.chapter):-1;if(cur===idx)return;p.completed=p.completed||[];if(cur>=0&&idx===cur+1&&!p.completed.includes(planKey(all[cur])))p.completed.push(planKey(all[cur]));p.current={book:all[idx].book,chapter:all[idx].chapter};const pr=planProgress(p);p.status=pr.done>=pr.total?'completed':'active';p.updatedAt=new Date().toISOString();saveActivePlan(p);persistPlanHistory(p)}
  function startPlan(plan){const prev=readPlanHistory().find(x=>x.id===plan.id&&x.status!=='completed')||{};const fresh=Object.assign({},prev,plan,{completed:plan.completed||prev.completed||[],current:plan.current||prev.current||null,startedAt:plan.startedAt||prev.startedAt||new Date().toISOString(),status:'active',updatedAt:new Date().toISOString()});saveActivePlan(fresh);persistPlanHistory(fresh);const target=planResumeTarget(fresh);if(!target)return;openPlanChapter(target).then(function(){timerStart();if(state.initialized)renderReader()})}
  function continuePlan(){const p=activePlan();if(!p)return;const all=planChapterList(p),book=(selectedBook()||{}).slug?.en,idx=planFindIndex(all,book,state.chapter);p.completed=p.completed||[];if(idx>=0&&!p.completed.includes(planKey(all[idx])))p.completed.push(planKey(all[idx]));const done=p.completed,n=idx>=0?(all.slice(idx+1).find(x=>!done.includes(planKey(x)))||all.find(x=>!done.includes(planKey(x)))):planResumeTarget(p);p.updatedAt=new Date().toISOString();if(!n){p.status='completed';saveActivePlan(p);persistPlanHistory(p);renderReader();toast('Parabéns! Você concluiu este plano.');return}saveActivePlan(p);persistPlanHistory(p);openPlanChapter(n)}
  function continueActivePlan(){const p=activePlan();if(!p||p.status!=='active')return false;const target=planResumeTarget(p);if(!target)return false;openPlanChapter(target);return true}
  function completePlanPassages(passages){const p=activePlan();if(!p||p.status!=='active')return;const valid=planChapterList(p);(passages||[]).forEach(item=>{const m=String(item.reference||'').match(/^(.*)\s+(\d+)$/);if(!m)return;const book=state.books.find(x=>(x.name&&((x.name['pt-br']||x.name.pt||x.name.en))===m[1]));if(!book)return;const key=book.slug.en+':'+Number(m[2]);if(valid.some(x=>x.book+':'+x.chapter===key)&&!p.completed.includes(key))p.completed.push(key)});const pr=planProgress(p);p.status=pr.done>=pr.total?'completed':'active';p.updatedAt=new Date().toISOString();saveActivePlan(p);persistPlanHistory(p)}
  function renderReadingPlans(){
   const p=activePlan(),pr=p?planProgress(p):null,custom=readPlans();
   const books=state.books.map(x=>{const name=x.name&&(x.name['pt-br']||x.name.pt||x.name.en)||x.slug.en;return '<label class="reading-plan-book"><input type="checkbox" name="planBook" value="'+escape(x.slug.en)+'"><span>'+escape(name)+'</span></label>'}).join('');
   return '<section class="reading-plans-panel panel"><div class="reading-plans-heading"><span class="eyebrow">SUA JORNADA NA PALAVRA</span><h3>Planos de leitura</h3><p>Crie uma sequência pessoal ou escolha um percurso temático.</p></div>'+
    (p?'<div class="active-reading-plan"><div><span class="eyebrow">PLANO EM ANDAMENTO</span><strong>'+escape(p.title)+'</strong><small>'+pr.done+' de '+pr.total+' capítulos concluídos</small><div class="reading-plan-progress"><i style="width:'+Math.round(pr.done/Math.max(1,pr.total)*100)+'%"></i></div></div><div class="reading-plan-actions">'+(pr.next?'<button type="button" class="btn btn-primary btn-small" data-bible-action="plan-next">Próximo capítulo</button>':'<span class="plan-complete-label">Plano concluído</span>')+'<button type="button" class="btn btn-ghost btn-small" data-bible-action="plan-stop">Encerrar plano</button></div></div>':'')+
    '<details class="reading-plan-builder"><summary>＋ Criar meu próprio plano</summary><form id="readingPlanForm"><label class="field-label">Nome do plano<input class="field" name="planTitle" required placeholder="Ex.: Romanos e Efésios"></label><p class="reading-plan-hint">Selecione os livros na ordem desejada. Cada livro será lido do primeiro ao último capítulo.</p><div class="reading-plan-books">'+books+'</div><button class="btn btn-primary btn-small" type="submit">Salvar e iniciar plano</button></form></details>'+
    '<div class="reading-plan-library"><div class="reading-plan-library-head"><strong>Planos temáticos</strong><span>'+PRESET_PLANS.length+' percursos</span></div><div class="reading-plan-cards">'+PRESET_PLANS.map(x=>'<article class="reading-plan-card"><div><strong>'+escape(x.title)+'</strong><p>'+escape(x.description)+'</p><small>'+x.days+' dias sugeridos · '+planChapterList(x).length+' capítulos</small></div><button type="button" class="btn btn-ghost btn-small" data-plan-preset="'+x.id+'">Escolher</button></article>').join('')+custom.map(x=>'<article class="reading-plan-card"><div><strong>'+escape(x.title)+'</strong><p>Plano personalizado</p><small>'+planChapterList(x).length+' capítulos</small></div><button type="button" class="btn btn-ghost btn-small" data-plan-custom="'+escape(x.id)+'">Iniciar</button></article>').join('')+'</div></div></section>';
  }
  function noteForSelectedVerse(){if(!state.selectedVerse)return null;return state.personalNotes.find(x=>x.reference===currentReference(state.selectedVerse))||null}
  async function saveSelectedVerseNote(){if(!state.selectedVerse)return;const ref=currentReference(state.selectedVerse),field=document.getElementById('bibleVerseNote'),content=field?field.value.trim():'';if(!content){toast('Escreva uma observação antes de salvar.');return}try{const old=noteForSelectedVerse(),db=window.SHEMA_DB;if(db&&db.configured){if(old&&/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(old.id)){const saved=await db.updateBibleNote(old.id,{content:content,translationCode:state.version});old.content=saved.content}else{const saved=await db.createBibleNote({passageReference:ref,translationCode:state.version,title:'Anotação bíblica',content:content});state.personalNotes.unshift({id:saved.id,reference:ref,content:saved.content,createdAt:saved.created_at})}}else{const d=personalData(),n=d.notes.find(x=>x.reference===ref);if(n)n.content=content;else d.notes.unshift({id:Date.now().toString(36),reference:ref,content:content,createdAt:new Date().toISOString()});if(!savePersonalData(d))throw new Error('Falha ao salvar no navegador.');state.personalNotes=d.notes}renderReader();toast('Anotação salva.')}catch(e){toast('Não foi possível salvar: '+e.message)}}

  const state = {
    versions: [],
    books: [],
    remoteBooks: [],
    version: DEFAULT_VERSION,
    book: 'luke',
    chapter: 24,
    verses: [],
    copyright: '',
    selectedVerse: null,
    loading: false,
    error: '',
    notice: '',
    search: '',
    initialized: false,
    initPromise: null,
    compareVerses: null,
    compareVersion: '',
    personalNotes: [],
    personalBookmarks: [],
    personalSyncError: '',
    personalCloud: false,
    originalAnalysisKey: '',
    originalAnalysis: null
  };

  function escape(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }


  // Análise lexical do versículo selecionado: cache local para evitar chamadas repetidas.
  const ORIGINAL_LANGUAGE_CACHE_KEY='shema-original-language-analysis-v1';
  function originalLanguageKey(){
    return [state.version,state.book,state.chapter,state.selectedVerse].join(':');
  }
  function originalLanguageCacheRead(){
    try{const data=JSON.parse(localStorage.getItem(ORIGINAL_LANGUAGE_CACHE_KEY)||'{}');return data&&typeof data==='object'?data:{};}
    catch(_){return{};}
  }
  function originalLanguageCacheWrite(key,value){
    try{
      const cache=originalLanguageCacheRead();
      cache[key]={...value,savedAt:new Date().toISOString()};
      const keys=Object.keys(cache).sort((a,b)=>String(cache[a].savedAt||'').localeCompare(String(cache[b].savedAt||'')));
      while(keys.length>100)delete cache[keys.shift()];
      localStorage.setItem(ORIGINAL_LANGUAGE_CACHE_KEY,JSON.stringify(cache));
    }catch(_){/* cache é opcional; a análise continua disponível nesta sessão */}
  }
  function parseOriginalLanguageAnswer(raw){
    let source=String(raw||'').trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,'');
    let data;
    try{data=JSON.parse(source);}catch(_){
      const start=source.indexOf('{'),end=source.lastIndexOf('}');
      if(start<0||end<=start)throw new Error('A análise retornou um formato inesperado.');
      data=JSON.parse(source.slice(start,end+1));
    }
    if(!data||typeof data!=='object')throw new Error('Não foi possível interpretar a análise.');
    const words=(Array.isArray(data.words)?data.words:[]).slice(0,3).map(function(w){
      if(!w||typeof w!=='object')return null;
      const item={
        original:String(w.original||'').trim(),
        transliteration:String(w.transliteration||'').trim(),
        lemma:String(w.lemma||'').trim(),
        morphology:String(w.morphology||'').trim(),
        contextualMeaning:String(w.contextual_meaning||w.contextualMeaning||'').trim(),
        semanticRange:String(w.semantic_range||w.semanticRange||'').trim(),
        relevance:String(w.relevance||'').trim(),
        confidence:String(w.confidence||'').trim()
      };
      return item.original&&item.contextualMeaning?item:null;
    }).filter(Boolean);
    return {languageName:String(data.language_name||data.languageName||data.language||'Idioma original').trim(),summary:String(data.summary||'').trim(),words:words};
  }
  function renderOriginalLanguagePanel(){
    if(!state.selectedVerse)return '';
    const key=originalLanguageKey();
    const analysis=state.originalAnalysisKey===key?state.originalAnalysis:null;
    let body='';
    if(!analysis||analysis.status==='loading'){
      body='<div class="bible-original-loading"><span class="loading-dots"><i></i><i></i><i></i></span><span>Verificando se há termos importantes no idioma original...</span></div>';
    }else if(analysis.status==='error'){
      body='<p class="bible-original-message">'+escape(analysis.message||'Não foi possível analisar este versículo.')+'</p><button type="button" class="btn btn-ghost btn-small" data-bible-action="original-retry">Tentar novamente</button>';
    }else{
      const result=analysis.result||{words:[]};
      body=result.words.length?'<div class="bible-original-words">'+result.words.map(function(w){
        return '<article class="bible-original-word"><div class="bible-original-word-head"><strong dir="auto">'+escape(w.original)+'</strong><span>'+escape(w.transliteration||'')+'</span></div>'+
          (w.lemma?'<small class="bible-original-lemma">Lema: '+escape(w.lemma)+'</small>':'')+
          (w.morphology?'<p class="bible-original-morphology">'+escape(w.morphology)+'</p>':'')+
          '<div class="bible-original-meaning"><b>Sentido neste contexto</b><p>'+escape(w.contextualMeaning)+'</p></div>'+
          (w.semanticRange?'<div class="bible-original-range"><b>Campo de sentido</b><p>'+escape(w.semanticRange)+'</p></div>':'')+
          (w.relevance?'<div class="bible-original-relevance"><b>Por que merece atenção</b><p>'+escape(w.relevance)+'</p></div>':'')+
          (w.confidence?'<small class="bible-original-confidence">Confiança da identificação: '+escape(w.confidence)+'</small>':'')+
        '</article>';
      }).join('')+'</div>':'<p class="bible-original-message">Neste versículo, a análise não identificou um termo original que mereça destaque especial. Isso evita atribuir importância artificial a palavras comuns.</p>';
      body+=(result.summary?'<p class="bible-original-summary">'+escape(result.summary)+'</p>':'')+'<button type="button" class="bible-original-refresh" data-bible-action="original-retry">Refazer análise</button>';
    }
    return '<section class="bible-original-panel" id="bibleOriginalLanguage"><div class="bible-original-panel-head"><div><span class="eyebrow">HEBRAICO · ARAMAICO · GREGO</span><strong>Palavras no original</strong><small>Somente termos que podem fazer diferença na compreensão do versículo.</small></div>'+(analysis&&analysis.status==='ready'?'<span class="bible-original-language">'+escape((analysis.result||{}).languageName||'')+'</span>':'')+'</div>'+body+'<p class="bible-original-disclaimer">Análise linguística assistida por IA. Use como apoio ao estudo e confira termos decisivos em léxicos e gramáticas.</p></section>';
  }

  let originalLanguageAnalysisTimer=null;
  async function loadOriginalLanguageAnalysis(force){
    if(!state.selectedVerse||!state.verses[state.selectedVerse-1])return;
    const key=originalLanguageKey();
    if(!force&&state.originalAnalysisKey===key&&state.originalAnalysis&&state.originalAnalysis.status==='loading')return;
    if(originalLanguageAnalysisTimer){clearTimeout(originalLanguageAnalysisTimer);originalLanguageAnalysisTimer=null;}
    state.originalAnalysisKey=key;
    if(!force){
      const cached=originalLanguageCacheRead()[key];
      if(cached&&Array.isArray(cached.words)){
        state.originalAnalysis={status:'ready',result:cached};
        renderReader();
        return;
      }
    }
    state.originalAnalysis={status:'loading'};
    renderReader();
    const verseText=state.verses[state.selectedVerse-1];
    const book=selectedBook();
    const bookName=book&&book.name&&(book.name['pt-br']||book.name.pt||book.name.en)||state.book;
    const reference=bookName+' '+state.chapter+':'+state.selectedVerse;
    const version=state.versions.find(function(v){return v.slug===state.version;});
    const prompt=[
      'Faça uma análise lexical muito criteriosa do versículo bíblico indicado, usando a língua em que ele foi originalmente escrito.',
      'Identifique se o trecho é hebraico, aramaico ou grego. No Antigo Testamento, não presuma que tudo seja hebraico: reconheça os trechos aramaicos quando aplicável.',
      'A tradução apresentada é uma tradução de chegada; não trate palavras portuguesas como se fossem palavras originais. Reconstrua a forma original somente quando tiver segurança suficiente.',
      'Selecione no máximo três termos. Inclua somente palavras cuja forma, construção, campo semântico, ambiguidade de tradução ou função no argumento realmente contribua para entender este versículo. Não destaque palavras comuns apenas para preencher a resposta.',
      'Para cada termo, informe a forma no texto original, transliteração consistente, lema, morfologia apenas se segura, sentido específico no contexto, campo semântico resumido sem sugerir que todos os sentidos se aplicam simultaneamente, e por que o termo merece atenção neste versículo.',
      'Não cometa falácia etimológica. Não confunda raiz, lema e forma flexionada. Não invente Strong, variantes textuais, dados gramaticais, consenso acadêmico ou citações de léxicos. Se não puder identificar uma palavra com segurança, omita-a. Se nenhuma for realmente importante, retorne words vazio.',
      'Responda exclusivamente com JSON válido, sem Markdown, com esta estrutura exata: {"language_name":"Grego koiné, Hebraico bíblico ou Aramaico bíblico","summary":"síntese curta e prudente","words":[{"original":"forma original","transliteration":"transliteração","lemma":"lema","morphology":"morfologia relevante","contextual_meaning":"sentido neste contexto","semantic_range":"campo semântico resumido","relevance":"por que merece atenção","confidence":"alta, média ou baixa"}]}.',
      'Referência: '+reference+'. Tradução: '+(version?versionName(version):state.version)+'.',
      'Texto traduzido do versículo: “'+verseText+'”'
    ].join('\n\n');
    // Pequeno atraso: evita gastar chamadas de IA quando o usuário percorre vários versículos rapidamente.
    originalLanguageAnalysisTimer=setTimeout(async function(){
      originalLanguageAnalysisTimer=null;
      if(originalLanguageKey()!==key)return;
      try{
        const db=window.SHEMA_DB;
        if(!db||!db.configured||typeof db.askAssistant!=='function')throw new Error('A análise do idioma original exige conexão com sua conta Shema. Entre na sua conta e tente novamente.');
        const response=await db.askAssistant({prompt:prompt,taskType:'lexical',history:[],context:{passageReference:reference,materialText:JSON.stringify({reference:reference,translation:version?versionName(version):state.version,verseText:verseText})}});
        const result=parseOriginalLanguageAnswer(response.answer||response.response||'');
        originalLanguageCacheWrite(key,result);
        if(originalLanguageKey()===key){state.originalAnalysis={status:'ready',result:result};renderReader();}
      }catch(error){
        if(originalLanguageKey()===key){state.originalAnalysis={status:'error',message:error&&error.message?error.message:'Ocorreu um erro ao analisar o idioma original.'};renderReader();}
      }
    },100);
  }

  function cacheRead() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); }
    catch (_) { return {}; }
  }

  function cacheWrite(key, value) {
    try {
      const cache = cacheRead();
      cache[key] = value;
      const keys = Object.keys(cache);
      while (keys.length > 8) delete cache[keys.shift()];
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (_) { /* armazenamento local pode estar indisponível */ }
  }

  async function getJSON(url) {
    const response = await fetch(url, { method: 'GET', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('A fonte bíblica respondeu com HTTP ' + response.status + '.');
    const body = await response.json();
    if (body && body.error) throw new Error(body.error.message || 'Não foi possível consultar a fonte bíblica.');
    return body;
  }

  function versionName(version) {
    return version.localizedNames && (version.localizedNames['pt-br'] || version.localizedNames.pt) ||
      version.name || version.shortName || version.slug;
  }

  function selectedBook() {
    return state.books.find(function (book) {
      return book.slug && (book.slug.en === state.book || book.slug['pt-br'] === state.book);
    }) || state.books[0] || null;
  }

  function chapterCacheKey() {
    const book = selectedBook();
    return state.version + ':' + (book && book.slug ? book.slug.en : state.book) + ':' + state.chapter;
  }


  const PERSONAL_KEY = 'shema-bible-personal-v1';
  function personalData() {
    try { return JSON.parse(localStorage.getItem(PERSONAL_KEY) || '{"notes":[],"bookmarks":[]}'); }
    catch (_) { return { notes: [], bookmarks: [] }; }
  }
  function savePersonalData(data) {
    try { localStorage.setItem(PERSONAL_KEY, JSON.stringify(data)); return true; }
    catch (_) { return false; }
  }
  function currentReference(verseNo) {
    const book = selectedBook();
    const name = book && book.name && (book.name['pt-br'] || book.name.pt || book.name.en) || state.book;
    return name + ' ' + state.chapter + (verseNo ? ':' + verseNo : '');
  }
  async function loadPersonalData() {
    const db = window.SHEMA_DB;
    if (!db || !db.configured) {
      const local = personalData();
      state.personalNotes = local.notes || [];
      state.personalBookmarks = local.bookmarks || [];
      return;
    }
    try {
      const [notes, bookmarks] = await Promise.all([db.loadBibleNotes(), db.loadBibleBookmarks()]);
      state.personalCloud = true;
      state.personalNotes = (notes || []).map(function(n){return {id:n.id,reference:n.passage_reference,content:n.content,title:n.title,translationCode:n.translation_code,createdAt:n.created_at};});
      state.personalBookmarks = (bookmarks || []).map(function(n){return {id:n.id,reference:n.passage_reference,label:n.label,color:n.color,createdAt:n.created_at};});
      const local = personalData();
      const migrationKey = 'shema-bible-personal-migrated-v1';
      const migrated = JSON.parse(localStorage.getItem(migrationKey) || '{"notes":[],"bookmarks":[]}');
      if (!migrated.complete && ((local.notes && local.notes.length) || (local.bookmarks && local.bookmarks.length))) {
        for (const note of (local.notes || [])) {
          if (migrated.notes.indexOf(note.id) !== -1) continue;
          await db.createBibleNote({passageReference:note.reference,content:note.content,translationCode:state.version});
          migrated.notes.push(note.id);
          localStorage.setItem(migrationKey,JSON.stringify(migrated));
        }
        for (const bookmark of (local.bookmarks || [])) {
          if (migrated.bookmarks.indexOf(bookmark.id) !== -1) continue;
          await db.createBibleBookmark({passageReference:bookmark.reference,label:bookmark.label || 'Passagem importante'});
          migrated.bookmarks.push(bookmark.id);
          localStorage.setItem(migrationKey,JSON.stringify(migrated));
        }
        migrated.complete = true;
        localStorage.setItem(migrationKey,JSON.stringify(migrated));
        localStorage.removeItem(PERSONAL_KEY);
        const [freshNotes, freshBookmarks] = await Promise.all([db.loadBibleNotes(), db.loadBibleBookmarks()]);
        state.personalNotes = (freshNotes || []).map(function(n){return {id:n.id,reference:n.passage_reference,content:n.content,title:n.title,translationCode:n.translation_code,createdAt:n.created_at};});
        state.personalBookmarks = (freshBookmarks || []).map(function(n){return {id:n.id,reference:n.passage_reference,label:n.label,color:n.color,createdAt:n.created_at};});
        if (typeof toast === 'function') toast('Suas anotações anteriores foram migradas para a nuvem.');
      }
      state.personalSyncError = '';
    } catch (error) {
      state.personalCloud = false;
      state.personalSyncError = error && error.message ? error.message : 'Não foi possível sincronizar o caderno.';
      const local = personalData();
      if (!state.personalNotes.length) state.personalNotes = local.notes || [];
      if (!state.personalBookmarks.length) state.personalBookmarks = local.bookmarks || [];
    }
  }
  function renderPersonalPanel() {
    const prefix = currentReference().split(':')[0];
    const notes = state.personalNotes.filter(function(n){return n.reference && n.reference.indexOf(prefix)===0;});
    const marks = state.personalBookmarks.filter(function(n){return n.reference && n.reference.indexOf(prefix)===0;});
    return '<div class="bible-personal-panel"><div class="bible-personal-heading"><div><span class="eyebrow">SEU CADERNO BÍBLICO</span><h3>Anotações e marcações</h3></div><span class="bible-personal-count">' + (notes.length + marks.length) + ' registros · ' + (state.personalCloud ? 'na nuvem' : 'neste navegador') + '</span></div>' +
      (state.personalSyncError ? '<p class="bible-personal-warning">Sincronização indisponível: ' + escape(state.personalSyncError) + '</p>' : '') +
      (notes.length ? '<div class="bible-personal-list">' + notes.map(function(n){return '<article class="bible-personal-item"><span class="bible-personal-kind">NOTA · ' + escape(n.reference) + '</span><p>' + escape(n.content) + '</p><button type="button" data-personal-delete="note" data-personal-id="' + escape(n.id) + '">Excluir</button></article>';}).join('') + '</div>' : '<p class="bible-side-muted">Suas observações sobre este capítulo aparecerão aqui.</p>') +
      (marks.length ? '<div class="bible-personal-list">' + marks.map(function(n){return '<article class="bible-personal-item bookmark"><span class="bible-personal-kind">MARCADO · ' + escape(n.reference) + '</span><p>' + escape(n.label || 'Passagem importante') + '</p><button type="button" data-personal-delete="bookmark" data-personal-id="' + escape(n.id) + '">Remover</button></article>';}).join('') + '</div>' : '') + '</div>';
  }
  async function addPersonalRecord(type) {
    if (!state.selectedVerse) return;
    const reference = currentReference(state.selectedVerse);
    const db = window.SHEMA_DB;
    const localMode = !db || !db.configured;
    try {
      if (type === 'note') {
        const content = window.prompt('Anotação para ' + reference + ':');
        if (!content || !content.trim()) return;
        if (localMode) {
          const data = personalData();
          data.notes.unshift({id:Date.now().toString(36),reference:reference,content:content.trim(),createdAt:new Date().toISOString()});
          if (!savePersonalData(data)) throw new Error('O navegador não conseguiu salvar a anotação.');
          state.personalNotes = data.notes;
        } else {
          const saved = await db.createBibleNote({passageReference:reference,translationCode:state.version,content:content.trim()});
          state.personalNotes.unshift({id:saved.id,reference:saved.passage_reference,content:saved.content,createdAt:saved.created_at});
        }
      } else {
        if (state.personalBookmarks.some(function(item){return item.reference===reference;})) {
          if (typeof toast === 'function') toast('Esta passagem já está marcada.');
          return;
        }
        const label = window.prompt('Nome ou assunto desta marcação:', 'Passagem importante');
        if (label === null) return;
        if (localMode) {
          const data = personalData();
          data.bookmarks.unshift({id:Date.now().toString(36),reference:reference,label:label.trim(),createdAt:new Date().toISOString()});
          if (!savePersonalData(data)) throw new Error('O navegador não conseguiu salvar a marcação.');
          state.personalBookmarks = data.bookmarks;
        } else {
          const saved = await db.createBibleBookmark({passageReference:reference,label:label.trim()});
          state.personalBookmarks.unshift({id:saved.id,reference:saved.passage_reference,label:saved.label,createdAt:saved.created_at});
        }
      }
      renderReader();
      if (typeof toast === 'function') toast(type === 'note' ? 'Anotação salva e sincronizada.' : 'Passagem marcada e sincronizada.');
    } catch (error) {
      if (typeof toast === 'function') toast('Não foi possível salvar: ' + error.message);
    }
  }
  async function deletePersonalRecord(type, id) {
    const db = window.SHEMA_DB;
    try {
      if (db && db.configured && /^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)) {
        if (type === 'note') await db.deleteBibleNote(id);
        else await db.deleteBibleBookmark(id);
      } else {
        const data = personalData();
        const key = type === 'note' ? 'notes' : 'bookmarks';
        data[key] = data[key].filter(function(item){return item.id !== id;});
        savePersonalData(data);
      }
      if (type === 'note') state.personalNotes = state.personalNotes.filter(function(item){return item.id !== id;});
      else state.personalBookmarks = state.personalBookmarks.filter(function(item){return item.id !== id;});
      renderReader();
      if (typeof toast === 'function') toast('Registro removido.');
    } catch (error) {
      if (typeof toast === 'function') toast('Não foi possível remover: ' + error.message);
    }
  }
  async function compareCurrentChapter() {
    const select = document.getElementById('bibleCompareVersion');
    const targetSlug = select && select.value;
    if (!targetSlug || targetSlug === state.version) { state.compareVerses = null; renderReader(); return; }
    const target = state.versions.find(function(v){return v.slug===targetSlug;});
    const book = selectedBook();
    if (!target || !book) return;
    try {
      let verses = [];
      if (target.local) {
        const targetBook = target.books.find(function(b){return b.slug.en===state.book;});
        verses = targetBook && targetBook.localChapters[state.chapter-1] || [];
      } else {
        const result = await getJSON(API + '/' + encodeURIComponent(target.slug) + '/' + encodeURIComponent(book.slug.en) + '/' + state.chapter + '?locale=pt-br');
        verses = result.data && result.data.verses || [];
      }
      if (!verses.length) throw new Error('Esta tradução não possui o capítulo selecionado ou não disponibilizou seus versículos.');
      state.compareVersion = targetSlug; state.compareVerses = verses; renderReader();
    } catch (error) { if (typeof toast === 'function') toast('Falha na comparação: ' + error.message); }
  }

  function renderVerseList() {
    const filtered = state.verses.map(function (text, index) {
      return { text: text, number: index + 1 };
    }).filter(function (verse) {
      return !state.search || verse.text.toLocaleLowerCase('pt-BR').includes(state.search.toLocaleLowerCase('pt-BR'));
    });

    if (!filtered.length) {
      return '<div class="bible-empty">Nenhum versículo corresponde à busca neste capítulo.</div>';
    }

    return filtered.map(function (verse) {
      const active = state.selectedVerse === verse.number;
      const mk=verseMarks()[markKey(currentReference(verse.number))]||[];
      return '<button type="button" class="bible-verse' + (active ? ' selected' : '') + (mk.length?' marked-'+mk.join(' marked-'):'') + '" data-bible-verse="' + verse.number + '">' +
        '<span class="bible-verse-number">' + verse.number + '</span>' +
        '<span class="bible-verse-text">' + renderMarkedVerseText(verse.text,verse.number) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderReader() {
    const root = document.getElementById('bibleReader');
    if (!root) return;
    const book = selectedBook();
    const currentVersion = state.versions.find(function (item) { return item.slug === state.version; });
    const selectedText = state.selectedVerse && state.verses[state.selectedVerse - 1];
    const title = book ? ((book.name && (book.name['pt-br'] || book.name.pt || book.name.en)) || book.slug.en) : 'Bíblia';
    const chapterButtons = book ? Array.from({ length: book.chapters }, function (_, index) {
      const chapter = index + 1;
      return '<button type="button" class="' + (chapter === state.chapter ? 'active' : '') + '" data-bible-chapter="' + chapter + '">' + chapter + '</button>';
    }).join('') : '';

    let status = '';
    if (state.notice) status = '<div class="bible-notice">' + escape(state.notice) + '</div>';
    if (state.loading) status = '<div class="bible-state"><span class="loading-dots"><i></i><i></i><i></i></span> Carregando capítulo...</div>';
    else if (state.error) status = '<div class="bible-state bible-error">' + escape(state.error) + '<button type="button" class="btn btn-ghost btn-small" data-bible-action="retry">Tentar novamente</button></div>';
    else if (!state.verses.length) status = '<div class="bible-state">Selecione um livro e capítulo para começar a leitura.</div>';

    root.innerHTML =
      '<div class="bible-reading-timer panel"><div><span class="eyebrow">TEMPO DE LEITURA</span><small>Os capítulos abertos durante a sessão serão registrados automaticamente.</small></div><div id="bibleReadingTimerControls"></div></div>' +
      renderReadingPlans() +
      '<div class="bible-reader-toolbar">' +
        '<label class="bible-control"><span>Tradução</span><select id="bibleVersion" class="field">' +
          state.versions.map(function (version) {
            return '<option value="' + escape(version.slug) + '"' + (version.slug === state.version ? ' selected' : '') + '>' +
              escape(version.shortName ? version.shortName + ' — ' + versionName(version) : versionName(version)) + '</option>';
          }).join('') +
        '</select></label>' +
        '<label class="bible-control"><span>Livro</span><select id="bibleBook" class="field">' +
          state.books.map(function (item) {
            const name = item.name && (item.name['pt-br'] || item.name.pt || item.name.en) || item.slug.en;
            return '<option value="' + escape(item.slug.en) + '"' + (item.slug.en === state.book ? ' selected' : '') + '>' +
              (item.testament === 'old' ? 'AT · ' : 'NT · ') + escape(name) + '</option>';
          }).join('') +
        '</select></label>' +
        '<div class="bible-import-control"><button type="button" class="btn btn-ghost btn-small" data-bible-action="import">＋ Importar versão JSON</button><input id="bibleImportFile" type="file" accept=".json,application/json" hidden><small>Traduções importadas ficam locais e são enviadas à sua conta quando a sessão está ativa</small></div>' +
        '<form id="bibleReferenceForm" class="bible-reference-form"><label class="bible-control"><span>Ir para referência</span><div class="bible-reference-input"><input id="bibleReference" placeholder="Ex.: João 3:16" autocomplete="off"><button type="submit" aria-label="Abrir referência">Ir</button></div></label></form>' +
      '</div>' +
      '<div class="bible-reading-layout">' +
        '<section class="bible-reading-main">' +
          '<div class="bible-chapter-heading"><div><span class="eyebrow">LEITURA BÍBLICA</span><h2>' + escape(title) + ' ' + state.chapter + '</h2><small>' + escape(currentVersion ? versionName(currentVersion) : state.version) + '</small></div>' +
            '<div class="bible-chapter-actions"><button type="button" class="btn btn-ghost btn-small" data-bible-action="previous" ' + (state.loading ? 'disabled' : '') + '>← Anterior</button><button type="button" class="btn btn-ghost btn-small" data-bible-action="next" ' + (state.loading ? 'disabled' : '') + '>Próximo →</button></div>' +
          '</div>' +
          '<div class="chapter-grid bible-chapter-grid">' + chapterButtons + '</div>' +
          '<div class="bible-text-toolbar"><span>' + (state.verses.length ? state.verses.length + ' versículos' : '') + '</span><input id="bibleTextSearch" type="search" placeholder="Buscar neste capítulo..." value="' + escape(state.search) + '"><button type="button" class="btn btn-ghost btn-small" data-bible-action="copy" ' + (!selectedText ? 'disabled' : '') + '>Copiar versículo</button></div>' +
          status +
          '<div class="bible-compare-tools"><div><span class="eyebrow">LEITURA COMPARADA</span><strong>' + (state.compareVerses ? 'Duas traduções lado a lado' : 'Compare outra tradução') + '</strong><small>Leia os mesmos versículos em paralelo.</small></div><div class="bible-compare-controls"><select id="bibleCompareVersion" class="field"><option value="">Escolher tradução</option>' + state.versions.filter(function(v){return v.slug!==state.version;}).map(function(v){return '<option value="' + escape(v.slug) + '"' + (state.compareVersion===v.slug?' selected':'') + '>' + escape(v.shortName || versionName(v)) + '</option>';}).join('') + '</select><button type="button" class="btn btn-primary btn-small" data-bible-action="compare">Comparar</button>' + (state.compareVerses ? '<button type="button" class="btn btn-ghost btn-small" data-bible-action="compare-close">Fechar</button>' : '') + '</div></div>' +
          (state.compareVerses ? '<div class="bible-comparison-shell"><div class="bible-comparison-head"><div><span>TRADUÇÃO PRINCIPAL</span><strong>' + escape(currentVersion ? (currentVersion.shortName || versionName(currentVersion)) : state.version) + '</strong></div><div><span>TRADUÇÃO COMPARADA</span><strong>' + escape((state.versions.find(function(v){return v.slug===state.compareVersion;}) || {}).shortName || versionName(state.versions.find(function(v){return v.slug===state.compareVersion;}) || {slug:state.compareVersion})) + '</strong></div></div><div class="bible-comparison-scroll" id="bibleCompareRows">' + state.verses.map(function(v,i){return '<div class="bible-comparison-row"><button type="button" class="bible-comparison-verse' + (state.selectedVerse===i+1?' selected':'') + '" data-bible-verse="' + (i+1) + '"><b>' + (i+1) + '</b><span>' + escape(v) + '</span></button><button type="button" class="bible-comparison-verse' + (state.selectedVerse===i+1?' selected':'') + '" data-bible-verse="' + (i+1) + '"><b>' + (i+1) + '</b><span>' + escape(state.compareVerses[i] || '—') + '</span></button></div>';}).join('') + '</div><p class="bible-comparison-note">Os versículos correspondentes permanecem alinhados. Selecione qualquer coluna para abrir o versículo no painel lateral.</p></div>' : '<div class="bible-verses" id="bibleVerses">' + (state.loading || state.error ? '' : renderVerseList()) + '</div>') +
          (state.copyright ? '<div class="bible-copyright">' + escape(state.copyright) + '</div>' : '') +
          '<div class="bible-reader-footnote">As versões online exibem os créditos fornecidos pela fonte. Versões importadas são sincronizadas com sua conta Shema quando conectado; offline, permanecem disponíveis neste aparelho. Confira e preserve a licença indicada pelo arquivo de origem.</div>' +
        '</section>' +
        '<aside class="bible-side-panel">' +
          '<div class="bible-side-card"><span class="eyebrow">VERSÍCULO SELECIONADO</span>' +
            (selectedText ? '<h3>' + escape(title) + ' ' + state.chapter + ':' + state.selectedVerse + '</h3><p>“' + escape(selectedText) + '”</p><button type="button" class="btn btn-primary btn-small" data-bible-action="copy">Copiar texto</button>' : '<p class="bible-side-muted">Selecione um versículo no texto para visualizá-lo aqui e copiá-lo.</p>') +
            (selectedText ? renderOriginalLanguagePanel() : '') +
            (selectedText ? '<div class="bible-annotation-tools"><span class="eyebrow">SELEÇÃO E ANOTAÇÕES</span><p class="bible-selection-hint">Selecione uma palavra ou arraste sobre um trecho do versículo. As ferramentas serão aplicadas somente ao texto selecionado.</p>'+(selectedTextRange&&selectedTextRange.verse===state.selectedVerse?'<div class="bible-selection-chip">“'+escape(selectedTextRange.text)+'”</div><div class="bible-selected-actions"><button type="button" class="btn btn-ghost btn-small" data-selection-mark="highlight">Marca-texto</button><button type="button" class="btn btn-ghost btn-small" data-selection-mark="underline">Sublinhar</button><button type="button" class="btn btn-ghost btn-small" data-selection-mark="circle">Circular</button></div><label class="field-label bible-note-label">Comentário sobre a seleção<textarea class="field textarea" id="bibleSelectionComment" rows="4" placeholder="Escreva sua observação sobre estas palavras...">'+escape((selectedRangeComment()||{}).comment||'')+'</textarea></label><button type="button" class="btn btn-primary btn-small" data-bible-action="selection-comment-save">Salvar comentário</button>':'<p class="bible-side-muted">Selecione uma palavra ou trecho do texto para destacar, sublinhar, circular ou comentar.</p>')+'<div class="bible-selected-actions"><button type="button" class="btn btn-ghost btn-small" data-bible-action="note">＋ Anotar versículo</button><button type="button" class="btn btn-ghost btn-small" data-bible-action="bookmark">☆ Marcar versículo</button></div><label class="field-label bible-note-label">Anotação do versículo<textarea class="field textarea" id="bibleVerseNote" rows="3" placeholder="Observação geral sobre o versículo...">'+escape((noteForSelectedVerse()||{}).content||'')+'</textarea></label><button type="button" class="btn btn-primary btn-small" data-bible-action="note-save">Salvar anotação</button></div>' : '') +
          '</div>' +
          '<div class="bible-side-card"><span class="eyebrow">NAVEGAÇÃO</span><p class="bible-side-muted">Escolha qualquer livro e capítulo. A lista de capítulos acompanha automaticamente o livro selecionado.</p><div class="bible-testament-label">ANTIGO TESTAMENTO</div><div class="bible-book-count">' + state.books.filter(function (item) { return item.testament === 'old'; }).length + ' livros</div><div class="bible-testament-label">NOVO TESTAMENTO</div><div class="bible-book-count">' + state.books.filter(function (item) { return item.testament === 'new'; }).length + ' livros</div></div>' +
        '</aside>' +
      '</div>' + renderPersonalPanel();
    // A comparação usa uma única área de rolagem e linhas compartilhadas; os versículos ficam alinhados sem sincronização aproximada.
    renderTimerControls();
  }

  async function loadCatalog() {
    const localVersions = await localVersionList();
    let remoteVersions = [];
    try {
      const results = await Promise.all([
        getJSON(API + '/versions?language=pt-br'),
        getJSON(API + '/books')
      ]);
      remoteVersions = (results[0].data || []).filter(function (item) {
        return item.language === 'pt-br' && item.hasOldTestament && item.hasNewTestament && !item.restricted;
      });
      state.remoteBooks = (results[1].data || []).filter(function (item) {
        return item.slug && item.slug.en && item.chapters > 0;
      });
    } catch (error) {
      state.remoteBooks = [];
      if (!localVersions.length) throw error;
      state.notice = 'Catálogo online indisponível. Suas versões importadas continuam disponíveis localmente.';
    }
    state.versions = remoteVersions.concat(localVersions);
    state.books = state.remoteBooks;
    if (!state.versions.length) throw new Error('Não há versões disponíveis. Importe um arquivo JSON para começar.');
    if (!state.versions.some(function (item) { return item.slug === state.version; })) {
      state.version = state.versions[0].slug;
    }
    setBooksForVersion(state.versions.find(function(v){return v.slug===state.version;}));
  }

  function refreshComparison() {
    if (!state.compareVersion || state.compareVersion === state.version) return;
    const select = document.getElementById('bibleCompareVersion');
    if (select) { select.value = state.compareVersion; compareCurrentChapter(); }
  }

  async function loadChapter() {
    const book = selectedBook();
    if (!book) throw new Error('Não foi possível localizar o livro selecionado.');
    const version = state.versions.find(function(v){return v.slug===state.version;});
    state.selectedVerse = null;
    selectedTextRange = null;
    hideSelectionPopover();
    state.compareVerses = null;
    try { localStorage.setItem('shema-bible-version', state.version); localStorage.setItem('shema-bible-location', JSON.stringify({book:book.slug.en,chapter:state.chapter})); } catch (_) {}
    trackPlanPosition(book.slug.en, state.chapter);
    if (version && version.local) {
      const localBook = version.books.find(function(b){return b.slug.en===state.book;});
      const verses = localBook && localBook.localChapters[state.chapter-1];
      if (!verses) { state.verses=[]; state.error='Este capítulo não existe no arquivo importado.'; state.loading=false; renderReader(); return; }
      state.verses=verses; state.copyright=version.copyright || version.license || 'Versão importada localmente'; state.loading=false; state.error=''; state.notice='Versão importada e armazenada localmente neste navegador.'; renderReader(); timerTrackChapter(); refreshComparison(); return;
    }
    const key = chapterCacheKey();
    try {
      localStorage.setItem('shema-bible-version', state.version);
      localStorage.setItem('shema-bible-location', JSON.stringify({ book: book.slug.en, chapter: state.chapter }));
    } catch (_) { /* preferências locais opcionais */ }
    state.loading = true;
    state.error = '';
    state.notice = '';
    state.selectedVerse = null;
    renderReader();

    const cached = cacheRead()[key];
    if (cached && Array.isArray(cached.verses) && cached.verses.length) {
      state.verses = cached.verses;
      state.copyright = cached.copyright || '';
      state.loading = false;
      renderReader();
      timerTrackChapter();
      refreshComparison();
      return;
    }

    try {
      const result = await getJSON(API + '/' + encodeURIComponent(state.version) + '/' +
        encodeURIComponent(book.slug.en) + '/' + state.chapter + '?locale=pt-br');
      if (!result.data || !Array.isArray(result.data.verses)) {
        throw new Error('A resposta da fonte bíblica veio em um formato inesperado.');
      }
      state.verses = result.data.verses;
      state.copyright = result.meta && result.meta.copyright || '';
      cacheWrite(key, { verses: state.verses, copyright: state.copyright, savedAt: Date.now() });
      state.loading = false;
      renderReader();
      timerTrackChapter();
      refreshComparison();
    } catch (error) {
      state.loading = false;
      if (cached && Array.isArray(cached.verses)) {
        state.verses = cached.verses;
        state.copyright = cached.copyright || '';
        state.notice = 'Sem conexão. Exibindo a cópia salva anteriormente neste dispositivo.';
      } else {
        state.verses = [];
        state.copyright = '';
        state.error = error && error.message ? error.message : 'Não foi possível carregar este capítulo.';
      }
      renderReader();
      if (state.verses.length) { timerTrackChapter(); refreshComparison(); }
    }
  }

  async function initialize() {
    // A navegação entre abas recria o HTML do leitor, mas preserva o estado em memória.
    // Se o catálogo já foi inicializado, reconstruímos a interface em vez de deixá-la no skeleton.
    if (state.initialized) {
      renderReader();
      if (!state.verses.length && !state.loading) return loadChapter();
      return Promise.resolve();
    }
    if (state.initPromise) return state.initPromise;
    state.initPromise = (async function () {
      try {
        await loadCatalog();
        await loadPersonalData();
        try {
          const preferredVersion = localStorage.getItem('shema-bible-version');
          if (preferredVersion && state.versions.some(function (item) { return item.slug === preferredVersion; })) state.version = preferredVersion;
          setBooksForVersion(state.versions.find(function(v){return v.slug===state.version;}));
          const lastLocation = JSON.parse(localStorage.getItem('shema-bible-location') || 'null');
          if (lastLocation && Number.isInteger(lastLocation.chapter) && lastLocation.chapter > 0) {
            const rememberedBook = state.books.find(function (item) { return item.slug.en === lastLocation.book; });
            if (rememberedBook && lastLocation.chapter <= rememberedBook.chapters) {
              state.book = rememberedBook.slug.en;
              state.chapter = lastLocation.chapter;
            }
          }
        } catch (_) { /* preferências locais opcionais */ }
        state.initialized = true;
        await loadChapter();
      } catch (error) {
        state.error = error && error.message ? error.message : 'Não foi possível iniciar o leitor bíblico.';
        state.loading = false;
        state.initPromise = null;
        renderReader();
      }
    })();
    return state.initPromise;
  }

  function moveChapter(direction) {
    const book = selectedBook();
    if (!book) return;
    if (direction > 0 && state.chapter < book.chapters) state.chapter += 1;
    else if (direction < 0 && state.chapter > 1) state.chapter -= 1;
    else {
      const index = state.books.findIndex(function (item) { return item.id === book.id; });
      const next = state.books[index + direction];
      if (!next) return;
      state.book = next.slug.en;
      state.chapter = direction > 0 ? 1 : next.chapters;
    }
    state.search = '';
    loadChapter();
  }

  function render() {
    return '<div class="page-heading"><div><h1>Bíblia</h1><p>Leia e navegue por traduções bíblicas com acesso ao texto por capítulo e versículo.</p></div><span class="status-badge">Leitor conectado</span></div>' +
      '<section class="panel bible-reader-panel"><div id="bibleReader"><div class="bible-state"><span class="loading-dots"><i></i><i></i><i></i></span> Conectando ao catálogo de traduções...</div></div></section>';
  }

  document.addEventListener('change', function (event) {
    if (event.target.id === 'bibleVersion') {
      state.version = event.target.value;
      setBooksForVersion(state.versions.find(function(v){return v.slug===state.version;}));
      if (state.compareVersion === state.version) { state.compareVersion=''; state.compareVerses=null; }
      state.chapter = 1;
      loadChapter();
    } else if (event.target.id === 'bibleBook') {
      state.book = event.target.value;
      state.chapter = 1;
      state.search = '';
      loadChapter();
    }
  });

  document.addEventListener('input', function (event) {
    if (event.target.id === 'bibleTextSearch') {
      state.search = event.target.value;
      const list = document.getElementById('bibleVerses');
      if (list) list.innerHTML = renderVerseList();
    }
  });

  document.addEventListener('submit', async function (event) {
    if (event.target.id !== 'bibleReferenceForm') return;
    event.preventDefault();
    const input = document.getElementById('bibleReference');
    const query = input && input.value.trim();
    if (!query) return;
    try {
      const activeVersion = state.versions.find(function(v){return v.slug===state.version;});
      let parsed = null;
      if (activeVersion && activeVersion.local) {
        const match = query.match(/^(.+?)\\s+(\\d+)(?::(\\d+))?$/);
        if (!match) throw new Error('Use uma referência como João 3 ou João 3:16.');
        const wanted = match[1].trim().toLocaleLowerCase('pt-BR');
        const book = state.books.find(function(item){
          const name = item.name && (item.name['pt-br'] || item.name.pt || item.name.en) || item.slug.en;
          return name.toLocaleLowerCase('pt-BR')===wanted || item.slug.en.toLocaleLowerCase('pt-BR')===wanted;
        });
        if (!book) throw new Error('Não encontrei esse livro na versão importada.');
        parsed = { book:book, chapter:Number(match[2]), verse_start:match[3]?Number(match[3]):null };
      } else {
        const result = await getJSON(API + '/parse?q=' + encodeURIComponent(query) + '&version=' + encodeURIComponent(state.version) + '&locale=pt-br');
        const data = result.data;
        parsed = { book:state.books.find(function(item){return item.id===data.bookId;}), chapter:data.chapter, verse_start:data.verse_start };
      }
      if (!parsed.book) throw new Error('O livro desta referência não está disponível.');
      state.book = parsed.book.slug.en;
      state.chapter = parsed.chapter;
      state.search = '';
      await loadChapter();
      if (parsed.verse_start) {
        state.selectedVerse = parsed.verse_start;
        renderReader();
        const verse = document.querySelector('[data-bible-verse="' + parsed.verse_start + '"]');
        if (verse) verse.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (error) {
      state.error = error && error.message ? error.message : 'Não foi possível interpretar esta referência.';
      renderReader();
    }
  });

  document.addEventListener('change', async function(event) {
    if(event.target.id!=='bibleImportFile') return;
    const file=event.target.files && event.target.files[0]; if(!file) return;
    try {
      if(file.size>40*1024*1024) throw new Error('O arquivo ultrapassa o limite de 40 MB.');
      const raw=JSON.parse(await file.text());
      const version=normalizeImportedVersion(raw,file.name);
      version.updatedAt=new Date().toISOString();
      await saveLocalVersion(version);
      let syncedToCloud=false;
      let syncErrorMessage='';
      if(window.SHEMA_DB?.configured){
        try{
          await window.SHEMA_DB.uploadBibleVersion(version);
          syncedToCloud=true;
        }catch(syncError){
          syncErrorMessage=syncError&&syncError.message?syncError.message:'erro desconhecido ao enviar para a nuvem';
          console.warn('[Shema] Falha ao enviar tradução para a nuvem:',syncError);
        }
      }else{
        syncErrorMessage='o serviço de sincronização não está configurado neste endereço do aplicativo';
      }
      const existing=state.versions.findIndex(function(v){return v.slug===version.slug;});
      if(existing>=0) state.versions[existing]=version; else state.versions.push(version);
      state.version=version.slug; state.books=version.books; state.book=version.books[0].slug.en; state.chapter=1; state.initialized=true;
      try{localStorage.setItem('shema-bible-version',state.version);}catch(_){}
      state.notice=syncedToCloud
        ? 'Versão "'+version.name+'" importada e sincronizada com sua conta Shema.'
        : 'Versão "'+version.name+'" salva neste aparelho, mas não foi sincronizada: '+syncErrorMessage+'. Seus dados locais foram preservados.';
      state.error=''; await loadChapter();
      if(typeof toast==='function') toast(syncedToCloud?'Versão bíblica importada e sincronizada.':'Importação local concluída; sincronização pendente.');
    } catch(error) {
      state.error=error && error.message ? error.message : 'Não foi possível importar este JSON.'; renderReader();
    } finally { event.target.value=''; }
  });

  let planSelectionSequence=0;
  document.addEventListener('change',function(event){const input=event.target;if(input&&input.matches('input[name="planBook"]')){if(input.checked)input.dataset.order=String(++planSelectionSequence);else delete input.dataset.order;}});
  document.addEventListener('submit',function(event){if(event.target.id!=='readingPlanForm')return;event.preventDefault();const f=event.target,title=String(new FormData(f).get('planTitle')||'').trim(),selected=Array.from(f.querySelectorAll('input[name="planBook"]:checked')).sort((a,b)=>Number(a.dataset.order||0)-Number(b.dataset.order||0)).map(x=>x.value);if(!title||!selected.length){toast('Informe um nome e selecione ao menos um livro.');return;}const plan={id:'custom-'+Date.now().toString(36),title:title,description:'Plano personalizado',items:selected.map(book=>({book:book,from:1,to:(state.books.find(x=>x.slug.en===book)||{}).chapters||1})),completed:[]};const all=readPlans();all.push(plan);writePlans(all);startPlan(plan);});
  document.addEventListener('click', function (event) {
    const popClose=event.target.closest('[data-selection-popover-close]');
    if(popClose){hideSelectionPopover();return;}
    const noteToggle=event.target.closest('[data-selection-note-toggle]');
    if(noteToggle){const note=document.querySelector('#bibleSelectionPopover .bible-selection-popover-note');if(note){note.hidden=!note.hidden;if(!note.hidden)note.querySelector('textarea')?.focus();}return;}
    const pop=document.getElementById('bibleSelectionPopover');
    if(pop&&!pop.contains(event.target)&&!event.target.closest('.bible-verse-text'))hideSelectionPopover();
    const verseButton = event.target.closest('[data-bible-verse]');
    if (verseButton && !(window.getSelection()&&!window.getSelection().isCollapsed)) {
      state.selectedVerse = Number(verseButton.dataset.bibleVerse);
      loadOriginalLanguageAnalysis(false);
      return;
    }
    const mark=event.target.closest('[data-verse-mark]');if(mark){toggleVerseMark(mark.dataset.verseMark);return;}
    const selectionMark=event.target.closest('[data-selection-mark]');if(selectionMark){addSelectionMark(selectionMark.dataset.selectionMark);return;}
    const preset=event.target.closest('[data-plan-preset]');if(preset){const p=PRESET_PLANS.find(x=>x.id===preset.dataset.planPreset);if(p)startPlan(p);return;}
    const custom=event.target.closest('[data-plan-custom]');if(custom){const p=readPlans().find(x=>x.id===custom.dataset.planCustom);if(p)startPlan(p);return;}
    if(event.target.closest('[data-bible-action="plan-next"]')){continuePlan();return;}
    if(event.target.closest('[data-bible-action="plan-stop"]')){const p=activePlan();if(p){p.status='paused';p.updatedAt=new Date().toISOString();persistPlanHistory(p)}saveActivePlan(null);renderReader();toast('Plano pausado. Seu progresso foi preservado.');return;}
    const chapterButton = event.target.closest('[data-bible-chapter]');
    if (chapterButton) {
      state.chapter = Number(chapterButton.dataset.bibleChapter);
      state.search = '';
      loadChapter();
      return;
    }
    const personalDelete = event.target.closest('[data-personal-delete]');
    if (personalDelete) {
      deletePersonalRecord(personalDelete.dataset.personalDelete, personalDelete.dataset.personalId);
      return;
    }
    const action = event.target.closest('[data-bible-action]');
    if (!action) return;
    const command = action.dataset.bibleAction;
    if (command === 'timer-start') timerStart();
    else if (command === 'timer-pause') timerPause();
    else if (command === 'timer-finish') timerFinish();
    else if (command === 'note') addPersonalRecord('note');
    else if (command === 'note-save') saveSelectedVerseNote();
    else if (command === 'selection-comment-save') saveSelectedTextComment();
    else if (command === 'bookmark') addPersonalRecord('bookmark');
    else if (command === 'original-retry') loadOriginalLanguageAnalysis(true);
    else if (command === 'compare') compareCurrentChapter();
    else if (command === 'compare-close') { state.compareVerses = null; state.compareVersion = ''; renderReader(); }
    else if (command === 'previous') moveChapter(-1);
    else if (command === 'next') moveChapter(1);
    else if (command === 'retry') { if (state.initialized) loadChapter(); else initialize(); }
    else if (command === 'import') {
      const picker=document.getElementById('bibleImportFile'); if(picker) picker.click();
    } else if (command === 'copy') {
      const text = state.selectedVerse && state.verses[state.selectedVerse - 1];
      if (!text) return;
      const book = selectedBook();
      const name = book && book.name && (book.name['pt-br'] || book.name.pt || book.name.en) || 'Bíblia';
      const value = name + ' ' + state.chapter + ':' + state.selectedVerse + ' — ' + text;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          if (typeof toast === 'function') toast('Versículo copiado.');
        }).catch(function () {
          if (typeof toast === 'function') toast('Não foi possível copiar automaticamente neste navegador.');
        });
      } else if (typeof toast === 'function') {
        toast('A cópia automática não está disponível neste navegador.');
      }
    }
  });

  async function openReference(reference){
    await initialize();
    const form=document.getElementById('bibleReferenceForm'),input=document.getElementById('bibleReference');
    if(!form||!input)throw new Error('O leitor bíblico ainda não está pronto.');
    input.value=String(reference||'').split(';')[0].trim();
    if(input.value)form.requestSubmit();
  }
  async function syncCloudData(){
    const db=window.SHEMA_DB;
    if(!db||!db.configured)return {versions:0,plans:false};
    const [localVersions,remoteFiles,remotePlan]=await Promise.all([
      localVersionList(),db.listBibleVersionFiles(),db.loadBibleReadingData()
    ]);
    const localMap=new Map(localVersions.map(v=>[v.slug,v]));
    const remoteMap=new Map();
    let uploaded=0,downloaded=0;
    for(const file of remoteFiles||[]){
      const slug=String(file.name||'').replace(/\.json$/i,'');
      const local=localMap.get(slug);
      const cloudVersion=local?null:undefined;
      const localStamp=local&&planMillis(local.updatedAt);
      const cloudStamp=planMillis(file.updatedAt);
      if(!local||cloudStamp>localStamp){
        const version=await db.downloadBibleVersion(file.path);
        await saveLocalVersion(version);
        remoteMap.set(version.slug,version);
        downloaded++;
      }else if(localStamp>cloudStamp){
        await db.uploadBibleVersion(local);
        uploaded++;
      }
    }
    const remoteSlugs=new Set((remoteFiles||[]).map(f=>String(f.name||'').replace(/\.json$/i,'')));
    for(const version of localVersions){
      if(!remoteSlugs.has(version.slug)){
        await db.uploadBibleVersion(version);
        uploaded++;
      }
    }
    try{await pushMarks()}catch(e){console.warn('[Shema] Falha ao sincronizar marcações:',e)}
    const merged=mergePlanSnapshots(readPlanSnapshot(),remotePlan||null);
    applyPlanSnapshot(merged);
    await db.saveBibleReadingData(merged);
    if(downloaded){state.initialized=false;state.initPromise=null;}
    return {uploadedVersions:uploaded,downloadedVersions:downloaded,planSynced:true};
  }

  window.SHEMA_BIBLE = { render: render, initialize: initialize, openReference: openReference, syncCloudData: syncCloudData, syncMarks: pushMarks, pullMarks: pullMarks, exportLocalVersions: async function(){return await localVersionList();}, restoreLocalVersions: async function(versions){if(!Array.isArray(versions))throw new Error('Lista de traduções inválida.');for(const version of versions){if(!version||typeof version.slug!=='string'||!Array.isArray(version.books)||!version.books.length)throw new Error('Uma tradução do backup está em formato inválido.');await saveLocalVersion(version);}state.initialized=false;state.initPromise=null;return versions.length;}, getSettings: async function(){await initialize();let location=null;try{location=JSON.parse(localStorage.getItem('shema-bible-location')||'null')}catch(_){}const book=location&&state.books.find(b=>b.slug&&b.slug.en===location.book);const bookName=book&&book.name&&(book.name['pt-br']||book.name.pt||book.name.en)||location?.book;return {versions:state.versions.map(v=>({slug:v.slug,name:versionName(v),local:!!v.local})),version:state.version,location:location&&bookName?bookName+' · capítulo '+location.chapter:null};}, setVersion: async function(slug){await initialize();const version=state.versions.find(v=>v.slug===slug);if(!version)throw new Error('A tradução selecionada não está disponível.');if(state.version===slug)return;state.version=slug;setBooksForVersion(version);state.chapter=1;state.selectedVerse=null;state.compareVersion='';await loadChapter();}, continueActivePlan: continueActivePlan, resumePlan: function(id){const p=JSON.parse(localStorage.getItem('shema-reading-plan-history-v1')||'[]').find(x=>x.id===id);if(p)startPlan(p);} };
})();
