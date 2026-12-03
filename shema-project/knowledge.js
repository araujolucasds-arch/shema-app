/* Shema — Base de conhecimento teológico */
(function(){
 'use strict';
 const themes=[
  {id:'christology',label:'Cristologia',terms:['jesus','cristo','messias','filho de deus','encarna','cruz','ressurrei','senhorio','redenção','redentor','cordeiro']},
  {id:'pneumatology',label:'Pneumatologia',terms:['espírito santo','espírito de deus','pentecost','dons espirituais','batismo no espírito','carism','profecia','línguas','avivamento']},
  {id:'eschatology',label:'Escatologia',terms:['escatolog','segunda vinda','parusia','fim dos tempos','juízo final','ressurreição dos mortos','novo céu','nova terra','apocalipse','reino futuro']},
  {id:'hermeneutics',label:'Hermenêutica',terms:['hermenêut','exegese','interpretação','contexto literário','gênero literário','hebraico','grego','semântica','sintaxe','perícope','hermenêutica']},
  {id:'biblical-theology',label:'Teologia bíblica',terms:['aliança','criação','êxodo','templo','sacerdócio','promessa','história da redenção','tipologia','reino de deus','canon']},
  {id:'discipleship',label:'Discipulado',terms:['discipul','seguimento','santifica','formação espiritual','obediência','caráter cristão','maturidade','vida cristã']},
  {id:'church-mission',label:'Igreja e missão',terms:['igreja','missão','evangeliza','comunidade','igreja primitiva','apostol','ministério','serviço cristão','grande comissão']},
  {id:'prayer',label:'Oração e espiritualidade',terms:['oração','orar','jejum','adoração','louvor','devocional','salmos','intimidade com deus','espiritualidade']}
 ];
 let selectedTheme='all',asking=false;
 const norm=s=>String(s||'').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function textOf(row){
  const sources={studies:cloudStudies||[],notes:[...(libraryData.studyNotes||[]),...(libraryData.bibleNotes||[])],bookmarks:libraryData.bookmarks||[],sources:libraryData.sources||[],citations:libraryData.citations||[],sermons:sermons||[]};
  const item=(sources[row.kind]||[]).find(x=>String(x.id)===String(row.id));
  if(!item)return [row.title,row.reference,row.summary].join(' ');
  if(row.kind==='studies')return [item.title,item.passage_reference,item.summary,item.historical_context,item.literary_context,item.theological_context,item.research_data?.dossier,item.researchData?.dossier,(item.research_data?.deepResearch||item.researchData?.deepResearch||[]).map(x=>x.answer).join(' '),(item.research_data?.deepResearch||item.researchData?.deepResearch||[]).flatMap(x=>x.citations||[]).map(x=>x.title+' '+x.url).join(' '),(item.research_data?.researchIndex?.references||item.researchData?.researchIndex?.references||[]).join(' '),(item.research_data?.researchIndex?.bibliography||item.researchData?.researchIndex?.bibliography||[]).map(x=>x.title+' '+x.url).join(' ')].filter(Boolean).join('\n');
  if(row.kind==='notes')return [item.title,item.passage_reference,item.category,item.content].filter(Boolean).join('\n');
  if(row.kind==='sources')return [item.title,item.authors,item.publisher,item.personal_notes,item.url].filter(Boolean).join('\n');
  if(row.kind==='citations')return [row.title,row.reference,item.locator,item.quotation,item.note].filter(Boolean).join('\n');
  if(row.kind==='sermons')return [item.title,item.reference,item.base_reference,item.theme,item.objective,item.note,item.development,item.manuscript,item.outline].filter(Boolean).join('\n');
  return [row.title,row.reference,row.summary].join(' ');
 }
 function themesFor(row){
  const value=norm(textOf(row)),found=themes.filter(t=>t.terms.some(term=>value.includes(norm(term)))).map(t=>t.id);
  return found;
 }
 function themeLabel(id){return themes.find(t=>t.id===id)?.label||'';}
 function currentRows(){
  const q=norm(document.getElementById('librarySearch')?.value||'');
  return (libraryEntries()||[]).filter(row=>(libraryCategory==='all'||row.kind===libraryCategory)&&(!q||norm([row.title,row.reference,row.summary,row.label,textOf(row)].join(' ')).includes(q))&&(selectedTheme==='all'||themesFor(row).includes(selectedTheme)));
 }
 function renderKnowledgeItems(){
  const root=document.getElementById('libraryResults');if(!root)return;
  const rows=currentRows();
  root.innerHTML=rows.length?rows.map(row=>{
   const tags=themesFor(row).slice(0,3).map(id=>'<span class="knowledge-tag">'+esc(themeLabel(id))+'</span>').join('');
   const study=row.kind==='studies'?(cloudStudies||[]).find(x=>String(x.id)===String(row.id)):null;
   const dossier=(study?.research_data||study?.researchData||{}).dossier;
   return '<article class="library-entry"><div class="library-entry-icon">'+(typeof svg==='function'?svg(row.icon||'bookOpen'):'')+'</div><div class="library-entry-content"><div class="library-entry-meta"><span>'+esc(row.label)+'</span><time>'+(row.date?new Date(row.date).toLocaleDateString('pt-BR'):'')+'</time></div><h3>'+esc(row.title||'Sem título')+'</h3><strong class="library-entry-reference">'+esc(row.reference||'')+'</strong><p>'+esc(row.summary||'')+'</p>'+(tags?'<div class="knowledge-tags">'+tags+'</div>':'')+'<div class="library-entry-actions">'+(row.action==='open-study'?'<button class="text-link" data-action="open-study" data-id="'+esc(row.id)+'">Abrir estudo →</button>':'')+(dossier?'<button class="text-link" data-exegesis-study="'+esc(row.id)+'">Ver dossiê exegético →</button>':'')+(row.action==='open-sermon'?'<button class="text-link" data-action="open-sermon" data-id="'+esc(row.id)+'">Abrir sermão →</button>':row.referenceAction?'<button class="text-link" data-action="library-open-reference" data-reference="'+esc(row.referenceAction)+'">Abrir na Bíblia →</button>':'')+(row.edit?'<button class="text-link" data-library-edit="'+esc(row.edit)+'" data-id="'+esc(row.id)+'">Editar</button>':'')+(row.del?'<button class="text-link danger" data-library-delete="'+esc(row.del)+'" data-id="'+esc(row.id)+'">Excluir</button>':'')+'</div></div></article>';
  }).join(''):'<div class="library-empty"><span>'+(typeof svg==='function'?svg('library'):'')+'</span><strong>Nenhum material encontrado</strong><p>Experimente outro tema, busca ou categoria.</p></div>';
  const count=document.getElementById('knowledgeResultCount');if(count)count.textContent=rows.length+' materiais encontrados';
 }
 function inject(){
  const panel=document.querySelector('#view .library-panel');if(!panel||panel.dataset.knowledgeReady)return;
  panel.dataset.knowledgeReady='1';selectedTheme='all';
  const toolbar=panel.querySelector('.library-toolbar');
  const themeBar=document.createElement('div');themeBar.className='knowledge-theme-area';
  themeBar.innerHTML='<div class="knowledge-theme-heading"><div><span class="eyebrow">MAPA TEMÁTICO</span><strong>Explore seu conhecimento por assunto</strong></div><small>Temas identificados automaticamente a partir dos seus materiais</small></div><div class="knowledge-theme-chips" id="knowledgeThemeChips"><button type="button" class="active" data-knowledge-theme="all">Todos os temas</button>'+themes.map(t=>'<button type="button" data-knowledge-theme="'+t.id+'">'+t.label+'</button>').join('')+'</div>';
  toolbar?.after(themeBar);
  const ask=document.createElement('section');ask.className='knowledge-ask';
  ask.innerHTML='<div class="knowledge-ask-top"><div class="knowledge-ask-icon">✧</div><div><span class="eyebrow">PESQUISA NO SEU ACERVO</span><h3>Pergunte ao seu conhecimento bíblico</h3><p>O Shema consulta seus estudos, anotações, sermões e fontes cadastradas para construir uma resposta fundamentada no que você já pesquisou.</p></div></div><form id="knowledgeAskForm"><textarea id="knowledgeQuestion" rows="2" maxlength="1200" placeholder="Ex.: O que já estudei sobre a obra do Espírito Santo em Atos?"></textarea><div class="knowledge-ask-footer"><span>As respostas distinguem o que está registrado no acervo de possíveis lacunas de pesquisa.</span><button type="submit" class="btn btn-primary" id="knowledgeAskButton">Consultar meu acervo ↗</button></div></form><div class="knowledge-answer" id="knowledgeAnswer" hidden></div>';
  themeBar.after(ask);
  const filters=panel.querySelector('.library-filters');if(filters){const count=document.createElement('span');count.id='knowledgeResultCount';count.className='knowledge-result-count';filters.after(count);}
  renderKnowledgeItems();
 }
 function rankRows(question){
  const tokens=norm(question).split(/[^a-z0-9]+/).filter(t=>t.length>2);
  const stop=new Set(['sobre','para','como','qual','quais','isso','essa','esse','meus','minhas','estudo','estudos','acervo','bíblico','biblico','quero','saber','fale','mostre','tenho','diga','entre','pela','pelo','mais','menos','onde','quando']);
  const useful=tokens.filter(t=>!stop.has(t));
  return (libraryEntries()||[]).map(row=>{
   const hay=norm(textOf(row)),title=norm(row.title+' '+row.reference);
   let score=0;for(const token of useful){if(title.includes(token))score+=4;if(hay.includes(token))score+=Math.min(3,(hay.split(token).length-1));}
   return {row,score,content:textOf(row)};
  }).sort((a,b)=>b.score-a.score||new Date(b.row.date||0)-new Date(a.row.date||0));
 }
 function corpusFor(question){
  const ranked=rankRows(question),chosen=ranked.filter(x=>x.score>0).slice(0,9);
  const items=chosen.length?chosen:ranked.slice(0,5);
  let corpus='';
  for(const x of items){
   const source='[MATERIAL: '+x.row.kind+' | '+x.row.title+' | '+(x.row.reference||'sem referência')+' | ID '+x.row.id+']\n'+x.content.slice(0,Math.max(500,Math.floor(3000/Math.max(1,items.length))))+'\n\n';
   if(corpus.length+source.length>3600)break;corpus+=source;
  }
  return {corpus,items,hasMatches:chosen.length>0,total:(libraryEntries()||[]).length};
 }
 function markdown(raw){
  if(typeof window.renderAssistantMarkdown==='function')return window.renderAssistantMarkdown(raw);
  return '<p>'+esc(raw).replace(/\n/g,'<br>')+'</p>';
 }
 async function ask(event){
  event.preventDefault();if(asking)return;
  const question=document.getElementById('knowledgeQuestion')?.value.trim();if(!question)return;
  if(!window.SHEMA_DB?.configured||!activeUser){toast('Entre na sua conta para consultar o acervo com IA.');window.SHEMA_AUTH_OPEN?.();return;}
  const {corpus,items,hasMatches,total}=corpusFor(question);
  if(!total){toast('Sua biblioteca ainda está vazia. Adicione estudos, notas ou sermões primeiro.');return;}
  asking=true;const btn=document.getElementById('knowledgeAskButton'),answer=document.getElementById('knowledgeAnswer');
  btn.disabled=true;btn.textContent='Analisando materiais…';answer.hidden=false;answer.innerHTML='<div class="knowledge-loading"><span></span> Cruzando suas pesquisas e referências…</div>';
  try{
   const prompt='Você é o pesquisador pessoal do Shema. Responda à pergunta usando PRIORITARIAMENTE o acervo pessoal fornecido abaixo. Não finja ter lido materiais que não aparecem no contexto. Diferencie: (1) o que está explicitamente registrado; (2) sínteses/inferências possíveis a partir dos registros; (3) o que ainda não foi pesquisado ou não pode ser concluído. Ao mencionar uma descoberta, cite o título do material e sua referência bíblica, se houver. Se o acervo não contiver informação suficiente, diga isso claramente e sugira quais materiais ou fontes seriam necessários. Não invente citações, páginas, dados ou posições teológicas atribuídas ao usuário. Não transforme a pesquisa do usuário em consenso acadêmico. Responda em português brasileiro, com organização e profundidade adequadas à pergunta.\n\nPERGUNTA DO USUÁRIO:\n'+question+'\n\nMATERIAIS DO ACERVO ('+items.length+' de '+total+' materiais selecionados por relevância; correspondência lexical: '+(hasMatches?'encontrada':'não encontrada, contexto recente usado')+'):\n'+(corpus||'Nenhum material textual disponível.');
   const result=await window.SHEMA_DB.askAssistant({prompt,taskType:'assist',history:[],context:{}});
   const refs=items.map(x=>'<span class="knowledge-source-chip">'+esc(x.row.title)+(x.row.reference?' · '+esc(x.row.reference):'')+'</span>').join('');
   answer.innerHTML='<div class="knowledge-answer-head"><strong>Resposta baseada no seu acervo</strong><span>'+items.length+' materiais consultados</span></div><div class="knowledge-answer-body">'+markdown(result.answer||'Não foi possível produzir uma resposta.')+'</div><div class="knowledge-sources"><small>MATERIAIS CONSIDERADOS</small><div>'+refs+'</div></div>';
  }catch(err){answer.innerHTML='<div class="knowledge-error">'+esc(err?.message||'Não foi possível consultar o acervo. Tente novamente.')+'</div>';}
  finally{asking=false;btn.disabled=false;btn.textContent='Consultar meu acervo ↗';}
 }
 document.addEventListener('click',event=>{
  const chip=event.target.closest('[data-knowledge-theme]');if(!chip)return;
  selectedTheme=chip.dataset.knowledgeTheme;
  document.querySelectorAll('[data-knowledge-theme]').forEach(x=>x.classList.toggle('active',x===chip));
  renderKnowledgeItems();
 });
 document.addEventListener('input',event=>{if(event.target.id==='librarySearch')renderKnowledgeItems();});
 document.addEventListener('click',event=>{if(event.target.closest('[data-library-filter]'))setTimeout(renderKnowledgeItems,0);});
 document.addEventListener('click',event=>{if(event.target.closest('#knowledgeAskForm button')){}});
 document.addEventListener('submit',event=>{if(event.target.id==='knowledgeAskForm')ask(event);});
 const observer=new MutationObserver(inject);
 function init(){const root=document.getElementById('view');if(root){observer.observe(root,{childList:true,subtree:true});inject();}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.SHEMA_KNOWLEDGE={themes,refresh:renderKnowledgeItems};
})();