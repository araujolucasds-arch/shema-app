/* Shema — conexões navegáveis do acervo */
(function(){
 'use strict';
 let selectedKey='',searchTerm='',mountedPanel=null;
 const norm=s=>String(s||'').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const themeTerms=[
  {name:'Cristologia',terms:['jesus','cristo','messias','encarnacao','cruz','ressurreicao','filho de deus','cordeiro']},
  {name:'Pneumatologia',terms:['espirito santo','pentecostes','dons espirituais','batismo no espirito','profecia','avivamento']},
  {name:'Escatologia',terms:['escatologia','segunda vinda','parusia','juizo final','novo ceu','nova terra','fim dos tempos']},
  {name:'Hermenêutica',terms:['hermeneutica','exegese','interpretacao','contexto literario','genero literario','hebraico','grego','pericope']},
  {name:'Aliança e promessa',terms:['alianca','promessa','abrãao','abraao','dav i','reino de deus','historia da redencao','tipologia']},
  {name:'Discipulado',terms:['discipulado','santificacao','obediencia','formacao espiritual','maturidade','vida crista']},
  {name:'Igreja e missão',terms:['igreja','missao','evangelizacao','apostolos','grande comissao','ministerio']},
  {name:'Oração e espiritualidade',terms:['oracao','jejum','adoracao','louvor','devocional','salmos','espiritualidade']}
 ];
 const rows=()=>typeof libraryEntries==='function'?(libraryEntries()||[]):[];
 const key=row=>String(row.kind)+':'+String(row.id);
 function raw(row){
  const data=typeof libraryData!=='undefined'?libraryData:{};
  const groups={studies:typeof cloudStudies!=='undefined'?cloudStudies:[],sermons:typeof sermons!=='undefined'?sermons:[],notes:[...(data.studyNotes||[]),...(data.bibleNotes||[])],bookmarks:data.bookmarks||[],sources:data.sources||[],citations:data.citations||[]};
  return (groups[row.kind]||[]).find(x=>String(x.id)===String(row.id))||{};
 }
 function passage(row){
  if(['studies','sermons','notes','bookmarks'].includes(row.kind)){
   const r=raw(row),value=r.passage_reference||r.base_reference||r.reference||'';
   const normalized=norm(value);return normalized==='passagem nao definida'?'':normalized;
  }
  return '';
 }
 function themes(row){
  const r=raw(row),body=norm([row.title,row.summary,row.reference,r.content,r.objective,r.note,r.theme,r.historical_context,r.literary_context,r.theological_context,r.development,r.research_data?.dossier,r.researchData?.dossier,(r.research_data?.deepResearch||r.researchData?.deepResearch||[]).map(x=>x.answer||'').join(' ')].filter(Boolean).join(' '));
  return themeTerms.filter(t=>t.terms.some(term=>body.includes(norm(term)))).map(t=>t.name);
 }
 function referencesIn(row){
  const r=raw(row),body=[row.title,row.summary,r.content,r.objective,r.note,r.theme,r.development,r.research_data?.dossier,r.researchData?.dossier,(r.research_data?.deepResearch||r.researchData?.deepResearch||[]).map(x=>x.answer||'').join(' ')].filter(Boolean).join(' ');
  const books='Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|1 Samuel|2 Samuel|1 Reis|2 Reis|1 Crônicas|2 Crônicas|Esdras|Neemias|Ester|Jó|Salmos?|Provérbios|Eclesiastes|Isaías|Jeremias|Lamentações|Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|Zacarias|Malaquias|Mateus|Marcos|Lucas|João|Atos|Romanos|1 Coríntios|2 Coríntios|Gálatas|Efésios|Filipenses|Colossenses|1 Tessalonicenses|2 Tessalonicenses|1 Timóteo|2 Timóteo|Tito|Filemom|Hebreus|Tiago|1 Pedro|2 Pedro|1 João|2 João|3 João|Judas|Apocalipse';
  const re=new RegExp('(?:'+books+')\\s+\\d{1,3}:\\d{1,3}(?:\\s*[-–]\\s*\\d{1,3})?','gi'),out=[];let m;
  while((m=re.exec(body))&&out.length<10){if(!out.some(x=>norm(x)===norm(m[0])))out.push(m[0]);}
  return out;
 }
 function linksFor(target,all){
  const links=[],targetRaw=raw(target),targetPassage=passage(target),targetThemes=themes(target);
  function add(row,type,reason,score){if(!row||key(row)===key(target)||links.some(x=>key(x.row)===key(row)))return;links.push({row,type,reason,score});}
  if(target.kind==='notes'&&targetRaw.study_id){const study=all.find(x=>x.kind==='studies'&&String(x.id)===String(targetRaw.study_id));if(study)add(study,'registro','Anotação vinculada diretamente a este estudo',100);}
  if(target.kind==='citations'){
   if(targetRaw.source_id){const source=all.find(x=>x.kind==='sources'&&String(x.id)===String(targetRaw.source_id));if(source)add(source,'registro','Fonte bibliográfica desta citação',110);}
   if(targetRaw.study_id){const study=all.find(x=>x.kind==='studies'&&String(x.id)===String(targetRaw.study_id));if(study)add(study,'registro','Estudo ao qual a citação foi vinculada',110);}
   if(targetRaw.sermon_id){const sermon=all.find(x=>x.kind==='sermons'&&String(x.id)===String(targetRaw.sermon_id));if(sermon)add(sermon,'registro','Sermão ao qual a citação foi vinculada',110);}
  }
  all.forEach(row=>{
   const r=raw(row);
   if(row.kind==='citations'&&(String(r.study_id||'')===String(target.id)||String(r.sermon_id||'')===String(target.id)||String(r.source_id||'')===String(target.id)))add(row,'registro','Citação bibliográfica vinculada a este material ou fonte',105);
   if(row.kind==='notes'&&r.study_id&&target.kind==='studies'&&String(r.study_id)===String(target.id))add(row,'registro','Anotação vinculada a este estudo',100);
   const p=passage(row);
   if(targetPassage&&p&&p===targetPassage)add(row,'passagem','Mesma referência bíblica registrada',80);
   const shared=targetThemes.filter(t=>themes(row).includes(t));
   if(shared.length)add(row,'tema','Tema em comum: '+shared.slice(0,2).join(' e '),20+shared.length);
  });
  return links.sort((a,b)=>b.score-a.score).slice(0,8);
 }
 function optionsMarkup(all){
  const q=norm(searchTerm);
  return all.filter(r=>!q||norm([r.title,r.reference,r.summary,r.label].join(' ')).includes(q)).slice(0,100).map(r=>'<option value="'+esc(key(r))+'" '+(key(r)===selectedKey?'selected':'')+'>'+esc(r.title||'Sem título')+(r.reference?' · '+esc(r.reference):'')+'</option>').join('');
 }
 function render(){
  const root=document.getElementById('connectionsWorkspace');if(!root)return;
  const all=rows();
  if(!all.length){root.innerHTML='<div class="connections-empty">Adicione estudos, anotações, sermões ou fontes ao seu acervo para começar a construir conexões.</div>';return;}
  let selected=all.find(r=>key(r)===selectedKey)||all[0];selectedKey=key(selected);
  const links=linksFor(selected,all),tagList=themes(selected),refs=referencesIn(selected);
  root.innerHTML='<div class="connections-toolbar"><div><span class="eyebrow">NAVEGAÇÃO DO CONHECIMENTO</span><h3>Parta de um material e descubra o que se conecta a ele</h3><p>As relações são identificadas no seu próprio acervo. Cada conexão informa por que foi sugerida.</p></div><div class="connections-picker"><input id="connectionsSearch" type="search" value="'+esc(searchTerm)+'" placeholder="Filtrar por título ou referência"><select id="connectionsNode" class="field" aria-label="Material de partida">'+optionsMarkup(all)+'</select></div></div><div class="connections-map"><div class="connections-origin"><span class="connections-node-type">'+esc(selected.label||selected.kind)+'</span><strong>'+esc(selected.title||'Sem título')+'</strong><small>'+esc(selected.reference||'Sem referência bíblica registrada')+'</small>'+(tagList.length?'<div class="connections-tags">'+tagList.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':'')+(refs.length?'<div class="connections-reference-area"><small>REFERÊNCIAS MENCIONADAS NO MATERIAL</small><div>'+refs.map(ref=>'<button type="button" data-connection-reference="'+esc(ref)+'">'+esc(ref)+' ↗</button>').join('')+'</div><em>Referências encontradas no conteúdo; não equivalem automaticamente a referências cruzadas.</em></div>':'')+(['studies','sermons','notes','sources','bookmarks'].includes(selected.kind)?'<button type="button" class="connections-open" data-connection-open="'+esc(key(selected))+'">Abrir material ↗</button>':'')+'</div><div class="connections-branch"><span class="connections-branch-line"></span><span>'+links.length+' conexões encontradas</span></div><div class="connections-results">'+(links.length?links.map(link=>'<button type="button" class="connections-node" data-connection-node="'+esc(key(link.row))+'"><span class="connections-node-meta">'+esc(link.type==='registro'?'VÍNCULO REGISTRADO':link.type==='passagem'?'MESMA PASSAGEM':'TEMA EM COMUM')+'</span><strong>'+esc(link.row.title||'Sem título')+'</strong><small>'+esc(link.row.reference||link.row.label||'')+'</small><em>'+esc(link.reason)+'</em></button>').join(''):'<div class="connections-empty">Ainda não há relações identificadas para este material. Cadastre outras notas ou pesquisas sobre a mesma passagem, ou desenvolva temas em comum.</div>')+'</div></div><div class="connections-footnote">O Shema não apresenta estas relações como referências cruzadas canônicas. “Mesma passagem”, “tema em comum” e “vínculo registrado” descrevem critérios diferentes de associação do seu acervo.</div>';
 }
 function inject(){
  const panel=document.querySelector('#view .library-panel');if(!panel)return;
  let area=panel.querySelector('#connectionsArea');
  if(mountedPanel===panel&&area)return;
  if(!area){area=document.createElement('section');area.className='connections-area';area.id='connectionsArea';area.innerHTML='<div class="connections-area-head"><div><span class="eyebrow">MAPA DE CONHECIMENTO</span><h2>Conexões bíblicas</h2><p>Passagens, pesquisas, sermões e fontes em uma rede navegável.</p></div><span class="connections-mark">↗</span></div><div id="connectionsWorkspace"></div>';
   const ask=panel.querySelector('.knowledge-ask'),theme=panel.querySelector('.knowledge-theme-area'),toolbar=panel.querySelector('.library-toolbar');(ask||theme||toolbar)?.after(area);
  }else{const ask=panel.querySelector('.knowledge-ask');if(ask&&area.previousElementSibling!==ask)ask.after(area);}
  mountedPanel=panel;
  render();
 }
 document.addEventListener('input',e=>{if(e.target.id==='connectionsSearch'){searchTerm=e.target.value;const select=document.getElementById('connectionsNode');if(select){const current=selectedKey;select.innerHTML=optionsMarkup(rows());select.value=current;}}});
 document.addEventListener('change',e=>{if(e.target.id==='connectionsNode'){selectedKey=e.target.value;render();}});
 document.addEventListener('click',e=>{
  const reference=e.target.closest('[data-connection-reference]');if(reference){if(typeof openLibraryReference==='function')openLibraryReference(reference.dataset.connectionReference);return;}
  const node=e.target.closest('[data-connection-node]');if(node){selectedKey=node.dataset.connectionNode;render();return;}
  const open=e.target.closest('[data-connection-open]');if(open){const r=rows().find(x=>key(x)===open.dataset.connectionOpen);if(!r)return;if(r.kind==='studies'){const study=(typeof cloudStudies!=='undefined'?cloudStudies:[]).find(x=>String(x.id)===String(r.id)),data=study?.research_data||study?.researchData||{};if(data.dossier&&window.SHEMA_EXEGESIS?.viewSaved)window.SHEMA_EXEGESIS.viewSaved(r.id);else window.openStudyDetail?.(r.id);}else if(r.kind==='sermons')(window.openSermonReader||window.openSermonModal)?.(r.id);else if(r.kind==='notes')window.openLibraryRecord?.(r.label?.startsWith('NOTA BÍBLICA')?'bible-note':'study-note',r.id);else if(r.kind==='sources')window.openLibraryRecord?.('source',r.id);else if(r.kind==='bookmarks')window.openLibraryReference?.(r.reference);}
 });
 const observer=new MutationObserver(inject);
 function init(){const root=document.getElementById('view');if(root){observer.observe(root,{childList:true,subtree:false});inject();}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.SHEMA_CONNECTIONS={refresh:render};
})();