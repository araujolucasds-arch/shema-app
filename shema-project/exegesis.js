/* Shema — Dossiê Exegético */
(function(){
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let draft=null,busy=false,targetStudyId=null;
 function modal(){
  let el=$('#exegesisModal');if(el)return el;
  document.body.insertAdjacentHTML('beforeend',`
   <div class="exegesis-backdrop" id="exegesisModal" hidden>
    <section class="exegesis-modal" role="dialog" aria-modal="true" aria-labelledby="exegesisTitle">
     <header class="exegesis-modal-head"><div><span class="eyebrow">SHEMA · LABORATÓRIO BÍBLICO</span><h2 id="exegesisTitle">Dossiê exegético</h2><p>Pesquisa aprofundada para compreender o texto antes de transformá-lo em mensagem.</p></div><button type="button" class="exegesis-close" data-exegesis-close aria-label="Fechar">×</button></header>
     <form id="exegesisForm" class="exegesis-form">
      <div class="exegesis-fields">
       <label>Título do estudo<input class="field" id="exegesisStudyTitle" maxlength="180" required placeholder="Ex.: A esperança no caminho de Emaús"></label>
       <label>Passagem bíblica<input class="field" id="exegesisReference" maxlength="180" required placeholder="Ex.: Lucas 24:13-35"></label>
       <label>Ênfase da pesquisa<select class="field" id="exegesisApproach"><option value="completa">Exegese completa da perícope</option><option value="literaria">Estrutura e análise literária</option><option value="historica">Contexto histórico-cultural</option><option value="linguistica">Análise de hebraico ou grego</option><option value="teologica">Síntese teológica e canônica</option></select></label>
       <label>Pergunta ou foco adicional <span>(opcional)</span><textarea class="field textarea" id="exegesisFocus" rows="2" maxlength="1200" placeholder="O que você deseja investigar com mais atenção?"></textarea></label>
      </div>
      <div class="exegesis-method"><strong>Critérios de pesquisa</strong><span>Contexto histórico-literário · intenção do autor · estrutura · idiomas originais · conexões canônicas · teologia cristocêntrica · aplicação pastoral</span></div>
      <div class="exegesis-status" id="exegesisStatus" aria-live="polite"></div>
      <div class="exegesis-result" id="exegesisResult" hidden></div>
      <section class="exegesis-lab" id="exegesisLab" hidden>
       <div class="exegesis-lab-head"><div><strong>Ferramentas de aprofundamento</strong><small>Investigue dimensões específicas da passagem e registre os resultados no mesmo estudo.</small></div></div>
       <div class="exegesis-lab-controls"><label for="exegesisTool">Área de investigação</label>
        <select class="field" id="exegesisTool"><option value="atlas">Atlas bíblico — lugares, rotas e geografia</option><option value="historical">Contexto histórico, cultural e geográfico</option><option value="archaeology">História e arqueologia bíblica</option><option value="languages">Hebraico e grego — análise lexical e sintática</option><option value="connections">Conexões bíblicas e intertextualidade</option><option value="review">Revisor exegético — testar a interpretação</option><option value="sources">Fontes, evidências e bibliografia</option><option value="theology">Síntese teológica e cristocêntrica</option></select>
        <button type="button" class="btn btn-primary" id="exegesisToolRun">Investigar esta área ↗</button>
       </div><div class="exegesis-tool-status" id="exegesisToolStatus" aria-live="polite"></div><div class="exegesis-tool-results" id="exegesisToolResults"></div>
      </section>
      <footer class="exegesis-actions"><button type="button" class="btn btn-ghost" data-exegesis-close>Fechar</button><button type="submit" class="btn btn-primary" id="exegesisGenerate">Gerar dossiê <span>↗</span></button><button type="button" class="btn btn-primary" id="exegesisSave" hidden>Salvar no acervo <span>✓</span></button><button type="button" class="btn btn-primary" id="exegesisToSermon" hidden>Preparar sermão <span>↗</span></button></footer>
     </form>
    </section>
   </div>`);
  return $('#exegesisModal');
 }
 function markdown(raw){return typeof window.renderAssistantMarkdown==='function'?window.renderAssistantMarkdown(raw):'<p>'+esc(raw).replace(/\n/g,'<br>')+'</p>';}
 function dossierSections(raw,edits={},notes={},evidence={},sectionSources={}){
  const source=String(raw||'').trim();
  if(!source)return '<div class="exegesis-rendered"></div>';
  const lines=source.split(/\r?\n/),headingIndexes=[];
  lines.forEach((line,index)=>{if(/^\s{0,3}#{1,3}\s+\S/.test(line))headingIndexes.push(index);});
  let numbered=false;
  if(headingIndexes.length<2){
   const numberedIndexes=[];
   lines.forEach((line,index)=>{if(/^\s*(?:\*\*)?\d{1,2}[.)]\s+.{4,140}?(?:\*\*)?\s*$/.test(line))numberedIndexes.push(index);});
   if(numberedIndexes.length>=5){numbered=true;headingIndexes.push(...numberedIndexes);}
  }
  if(headingIndexes.length<2)return '<div class="exegesis-rendered">'+markdown(source)+'</div>';
  headingIndexes.sort((a,b)=>a-b);
  const sections=[];
  const preface=lines.slice(0,headingIndexes[0]).join('\n').trim();
  if(preface)sections.push({title:'Introdução',body:preface});
  headingIndexes.forEach((lineIndex,index)=>{
   const line=lines[lineIndex];
   const title=numbered?line.trim().replace(/^\s*(?:\*\*)?\d{1,2}[.)]\s+/,'').replace(/(?:\*\*)?\s*$/,''):line.trim().replace(/^\s{0,3}#{1,3}\s+/,'').replace(/\s+#+\s*$/,'');
   const end=headingIndexes[index+1]??lines.length;
   const body=lines.slice(lineIndex+1,end).join('\n').trim();
   sections.push({title:title||('Seção '+(index+1)),body});
  });
  return '<div class="exegesis-sections"><div class="exegesis-sections-intro"><strong>'+sections.length+' seções de análise</strong><span>Edite o conteúdo, registre observações e vincule evidências em cada etapa.</span></div>'+sections.map((section,index)=>{const key=String(index),body=Object.prototype.hasOwnProperty.call(edits,key)?edits[key]:section.body;return '<details class="exegesis-section-card" data-dossier-section="'+key+'" '+(index===0?'open':'')+'><summary><span class="exegesis-section-number">'+String(index+1).padStart(2,'0')+'</span><span class="exegesis-section-title">'+esc(section.title)+'</span><span class="exegesis-section-chevron">＋</span></summary><div class="exegesis-section-content"><div class="exegesis-section-preview">'+(body?markdown(body):'<p>Esta seção não trouxe conteúdo nesta geração.</p>')+'</div><label class="exegesis-edit-label">Editar conteúdo da seção<textarea class="field textarea exegesis-section-editor" data-section-editor="'+key+'" rows="7">'+esc(body||'')+'</textarea></label><div class="exegesis-personal-fields"><label>Minhas observações<textarea class="field textarea" data-section-note="'+key+'" rows="2" placeholder="Dúvidas, reflexões e aplicações...">'+esc(notes[key]||'')+'</textarea></label><div class="exegesis-personal-field-grid"><label>Evidência bíblica / versículos<input class="field" data-section-evidence="'+key+'" value="'+esc(evidence[key]||'')+'" placeholder="Ex.: Lucas 24:25-27"></label><label>Fonte / página / localização<input class="field" data-section-source="'+key+'" value="'+esc(sectionSources[key]||'')+'" placeholder="Autor, obra, p. 42 ou URL"></label></div></div></div></details>';}).join('')+'</div>';
 }
 function status(msg,kind=''){const e=$('#exegesisStatus');if(e){e.className='exegesis-status '+kind;e.textContent=msg;}}
 function close(){const e=$('#exegesisModal');if(e)e.hidden=true;document.body.classList.remove('exegesis-open');draft=null;busy=false;}
 function show(){modal().hidden=false;document.body.classList.add('exegesis-open');}
 function safeResearchUrl(value){try{const u=new URL(String(value||''));if(!['http:','https:'].includes(u.protocol))return '';u.hash='';if(u.pathname.length>1)u.pathname=u.pathname.replace(/\/+$/,'');return u.toString();}catch(_){return '';}}
 function evidenceGuide(){return '<section class="exegesis-evidence-guide"><div class="exegesis-evidence-head"><strong>Como avaliar esta pesquisa</strong><span>Quatro níveis que não devem ser confundidos</span></div><div class="exegesis-evidence-grid"><article><b>01 · Evidência textual</b><p>O que está explícito no texto: palavras, estrutura, contexto e dados observáveis.</p></article><article><b>02 · Interpretação</b><p>O sentido mais provável à luz do gênero, contexto e intenção do autor.</p></article><article><b>03 · Inferência</b><p>Conclusão plausível que vai além do que o texto declara diretamente; exige cautela.</p></article><article><b>04 · Aplicação</b><p>Implicação pastoral atual, derivada do sentido do texto e não imposta a ele.</p></article></div><p class="exegesis-evidence-note">A IA pode organizar e sugerir essas categorias, mas não substitui a conferência do texto bíblico, das fontes originais e das obras citadas.</p></section>';}
 function collectStudyAnnotations(){
  if(!draft)return;
  draft.title=$('#exegesisStudyTitle')?.value.trim()||draft.title;
  draft.reference=$('#exegesisReference')?.value.trim()||draft.reference;
  draft.sectionEdits={};draft.sectionNotes={};draft.sectionEvidence={};draft.sectionSources={};
  document.querySelectorAll('#exegesisResult [data-section-editor]').forEach(el=>{draft.sectionEdits[el.dataset.sectionEditor]=el.value;});
  document.querySelectorAll('#exegesisResult [data-section-note]').forEach(el=>{draft.sectionNotes[el.dataset.sectionNote]=el.value;});
  document.querySelectorAll('#exegesisResult [data-section-evidence]').forEach(el=>{draft.sectionEvidence[el.dataset.sectionEvidence]=el.value;});
  document.querySelectorAll('#exegesisResult [data-section-source]').forEach(el=>{draft.sectionSources[el.dataset.sectionSource]=el.value;});
  document.querySelectorAll('#exegesisResult [data-source-review],#exegesisToolResults [data-source-review]').forEach(el=>{draft.sourceReview[el.dataset.sourceReview]=el.value;});
  document.querySelectorAll('#exegesisToolResults [data-research-editor]').forEach(el=>{const item=draft.deepResearch?.[Number(el.dataset.researchEditor)];if(item)item.answer=el.value;});
  document.querySelectorAll('#exegesisToolResults [data-research-note]').forEach(el=>{const item=draft.deepResearch?.[Number(el.dataset.researchNote)];if(item)item.personalNotes=el.value;});
 }
 function revisionHistoryMarkup(items){
  const history=Array.isArray(items)?items:[];
  if(!history.length)return '<section class="exegesis-revision-history"><strong>Histórico de versões</strong><p>As versões anteriores aparecerão aqui depois que você salvar alterações em um estudo existente.</p></section>';
  return '<section class="exegesis-revision-history"><div class="exegesis-revision-head"><strong>Histórico de versões</strong><span>'+history.length+' registro(s)</span></div>'+history.slice().reverse().map((item,index)=>'<article class="exegesis-revision-item"><div><strong>Versão anterior</strong><small>'+esc(item.savedAt?new Date(item.savedAt).toLocaleString('pt-BR'):'Data não registrada')+'</small><p>'+esc(item.title||'Estudo')+' · '+esc(item.reference||'')+'</p></div><button type="button" class="btn btn-ghost" data-study-revision-restore="'+(history.length-1-index)+'">Restaurar</button></article>').join('')+'</section>';
 }
 function restoreStudyRevision(index){
  const item=draft?.revisionHistory?.[Number(index)];if(!item)return;
  if(!window.confirm('Restaurar esta versão? O conteúdo atual continuará preservado no histórico quando você salvar.'))return;
  draft={...draft,title:item.title||draft.title,reference:item.reference||draft.reference,answer:item.dossier||'',citations:item.citations||[],deepResearch:item.deepResearch||[],sectionEdits:item.sectionEdits||{},sectionNotes:item.sectionNotes||{},sectionEvidence:item.sectionEvidence||{},sectionSources:item.sectionSources||{},sourceReview:item.sourceReview||{},revisionHistory:draft.revisionHistory||[],generatedAt:item.generatedAt||null};
  $('#exegesisStudyTitle').value=draft.title;$('#exegesisReference').value=draft.reference;
  $('#exegesisResult').innerHTML=evidenceGuide()+dossierSections(draft.answer,draft.sectionEdits,draft.sectionNotes,draft.sectionEvidence,draft.sectionSources)+citationMarkup(draft.citations,draft.sourceReview)+revisionHistoryMarkup(draft.revisionHistory);
  renderDeepResearch(draft.deepResearch);status('Versão anterior carregada. Salve as alterações para torná-la a versão atual.','success');
 }
 function citationMarkup(items,review={}){
  const safe=(Array.isArray(items)?items:[]).map(x=>({...x,url:safeResearchUrl(x?.url)})).filter(x=>x.url);
  if(!safe.length)return '<div class="exegesis-no-citations">Nenhuma fonte externa verificável foi retornada nesta geração. Confira referências bibliográficas antes de citar.</div>';
  return '<section class="exegesis-citations"><h3>Fontes e links da pesquisa</h3><p class="exegesis-citation-disclaimer">Os links foram retornados pela pesquisa automatizada. Classifique cada fonte somente após conferir a página original; o padrão é pendente de conferência.</p>'+safe.map(x=>'<div class="exegesis-source-row"><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer"><span>'+esc(x.title||x.url)+'</span><small>'+esc(x.url)+'</small> ↗</a><label>Classificação<select class="field" data-source-review="'+esc(x.url)+'"><option value="pending" '+((review[x.url]||'pending')==='pending'?'selected':'')+'>Pendente de conferência</option><option value="consulted" '+(review[x.url]==='consulted'?'selected':'')+'>Conferida e consultada</option><option value="recommended" '+(review[x.url]==='recommended'?'selected':'')+'>Leitura recomendada</option><option value="not_relevant" '+(review[x.url]==='not_relevant'?'selected':'')+'>Não relevante</option></select></label></div>').join('')+'</section>';
 }
 function startNew(study){
  modal();draft=null;targetStudyId=study?.id||null;$('#exegesisTitle').textContent=study?'Ampliar pesquisa':'Novo dossiê exegético';
  $('#exegesisStudyTitle').value=study?.title||'';$('#exegesisReference').value=study?.passage_reference||'';
  $('#exegesisFocus').value='';$('#exegesisApproach').value='completa';
  $('#exegesisResult').hidden=true;$('#exegesisResult').innerHTML='';$('#exegesisLab').hidden=true;$('#exegesisToolResults').innerHTML='';$('#exegesisToolStatus').textContent='';
  $('#exegesisSave').hidden=true;$('#exegesisToSermon').hidden=true;$('#exegesisGenerate').hidden=false;$('#exegesisGenerate').disabled=false;
  $('#exegesisGenerate').textContent='Gerar dossiê';status(study?'A pesquisa será anexada ao estudo existente.':'A pesquisa será salva como um novo estudo na sua biblioteca.');show();
 }
 function viewSaved(id){
  const study=(cloudStudies||[]).find(x=>String(x.id)===String(id)),data=study?.research_data||study?.researchData||{};
  if(!study||!data.dossier)return;
  targetStudyId=study.id;draft={studyId:study.id,title:study.title,reference:study.passage_reference,answer:data.dossier,citations:data.citations||[],deepResearch:Array.isArray(data.deepResearch)?data.deepResearch:[],sectionEdits:data.sectionEdits||{},sectionNotes:data.sectionNotes||{},sectionEvidence:data.sectionEvidence||{},sectionSources:data.sectionSources||{},sourceReview:data.sourceReview||{},generatedAt:data.generatedAt||null,revisionHistory:Array.isArray(data.revisionHistory)?data.revisionHistory:[]};
  modal();$('#exegesisTitle').textContent=study.title;
  $('#exegesisStudyTitle').value=study.title||'';$('#exegesisReference').value=study.passage_reference||'';
  $('#exegesisResult').innerHTML=evidenceGuide()+dossierSections(data.dossier,draft.sectionEdits,draft.sectionNotes,draft.sectionEvidence,draft.sectionSources)+citationMarkup(data.citations||[],draft.sourceReview)+revisionHistoryMarkup(draft.revisionHistory);
  $('#exegesisResult').hidden=false;renderDeepResearch(draft.deepResearch);$('#exegesisLab').hidden=false;$('#exegesisGenerate').hidden=false;$('#exegesisSave').hidden=false;$('#exegesisSave').textContent='Salvar alterações';$('#exegesisToSermon').hidden=false;
  $('#exegesisGenerate').textContent='Gerar novamente';
  status(data.generatedAt?'Dossiê salvo · '+new Date(data.generatedAt).toLocaleString('pt-BR'):'Dossiê salvo no acervo.');show();
 }
 function promptFor(title,ref,approach,focus){
  const focusMap={completa:'Faça uma exegese completa e equilibrada da perícope.',literaria:'Dê ênfase ao gênero, delimitação, contexto literário, estrutura, coesão, fluxo argumentativo e recursos retóricos.',historica:'Dê ênfase ao contexto histórico, social, político, geográfico, religioso e cultural, distinguindo dados estabelecidos de hipóteses.',linguistica:'Dê ênfase ao hebraico ou grego: termos-chave, forma lexical, significado contextual, morfologia e sintaxe verificáveis.',teologica:'Dê ênfase à teologia bíblica, intertextualidade, unidade canônica, cristologia e implicações para a igreja.'};
  return 'Elabore um DOSSIÊ EXEGÉTICO aprofundado para "'+title+'" sobre '+ref+'.\n\n'+(focusMap[approach]||focusMap.completa)+'\n\nOrganize em seções com títulos Markdown:\n1. Delimitação da perícope e observações textuais relevantes.\n2. Contexto histórico, cultural, geográfico e religioso, indicando grau de certeza.\n3. Contexto literário: livro, autoria/data quando debatidas, audiência, propósito, contexto imediato e estrutura do livro.\n4. Estrutura da passagem e progressão do argumento ou narrativa.\n5. Exegese por unidades ou versículos, sem fragmentar artificialmente.\n6. Idiomas originais: termos realmente relevantes, forma original, transliteração, significado contextual, morfologia e sintaxe; não use etimologia popular.\n7. Variantes textuais relevantes e verificáveis.\n8. Intertextualidade e conexões bíblicas explicadas em contexto.\n9. Síntese teológica e leitura cristocêntrica sem alegorias forçadas.\n10. Perspectiva pentecostal responsável: ação do Espírito quando fundamentada no texto e no cânon.\n11. Ideia exegética central e proposição teológica em uma frase.\n12. Implicações pastorais e aplicações contemporâneas derivadas do sentido original.\n13. Caminhos para pregação expositiva: movimentos homiléticos, transições e riscos interpretativos.\n14. Limites da pesquisa e questões para investigação posterior.\n15. Bibliografia e fontes acadêmicas/institucionais realmente consultadas, com título, autor/instituição e URL.\n\nRegras: português brasileiro; priorize intenção do autor e contexto histórico-literário; diferencie sempre (A) EVIDÊNCIA TEXTUAL — observação verificável no texto, com referência precisa; (B) INTERPRETAÇÃO — explicação do sentido no contexto; (C) INFERÊNCIA — conclusão plausível que não é declarada diretamente; (D) APLICAÇÃO — implicação pastoral derivada do sentido original. Não apresente inferência como fato nem aplicação como significado original. Ao final, inclua uma MATRIZ DE RASTREABILIDADE em tabela com afirmação central, categoria (evidência/interpretação/inferência/aplicação), apoio textual específico, fonte externa (se houver) e grau de confiança (alto/médio/baixo), usando não localizado quando faltar sustentação. Diferencie fontes citadas/consultadas na resposta de leituras recomendadas para aprofundamento. Só chame uma fonte de consultada se a resposta realmente a utilizou; se não houver confirmação, identifique como link sugerido ou não verificado. Não invente dados históricos, arqueológicos, geográficos, linguísticos, citações, páginas, URLs ou consensos. Se algo não puder ser verificado, declare a limitação.\n\n'+(focus?'FOCO ADICIONAL DO PESQUISADOR: '+focus:'');
 }
 async function generate(e){
  e.preventDefault();if(busy)return;
  if(!window.SHEMA_DB?.configured||!activeUser){status('Entre na sua conta para gerar e salvar um dossiê.','error');window.SHEMA_AUTH_OPEN?.();return;}
  const title=$('#exegesisStudyTitle').value.trim(),reference=$('#exegesisReference').value.trim();
  if(!title||!reference){status('Informe o título e a passagem bíblica.','error');return;}
  busy=true;const btn=$('#exegesisGenerate');btn.disabled=true;btn.textContent='Pesquisando…';
  $('#exegesisSave').hidden=true;$('#exegesisResult').hidden=true;
  status('Analisando a passagem, verificando o contexto e reunindo fontes. Isso pode levar alguns instantes.','loading');
  try{
   const result=await window.SHEMA_DB.askAssistant({prompt:promptFor(title,reference,$('#exegesisApproach').value,$('#exegesisFocus').value.trim()),taskType:'research',history:[],context:{passageReference:reference,studyTitle:title}});
   draft={studyId:targetStudyId||null,title,reference,answer:result.answer||'',citations:Array.isArray(result.citations)?result.citations:[],deepResearch:draft?.deepResearch||[],sectionEdits:{},sectionNotes:{},sectionEvidence:{},sectionSources:{},sourceReview:draft?.sourceReview||{},revisionHistory:draft?.revisionHistory||[],generatedAt:new Date().toISOString()};$('#exegesisLab').hidden=false;renderDeepResearch(draft.deepResearch);
   if(!draft.answer)throw new Error('A pesquisa não retornou conteúdo.');
   $('#exegesisResult').innerHTML=evidenceGuide()+dossierSections(draft.answer,draft.sectionEdits,draft.sectionNotes,draft.sectionEvidence,draft.sectionSources)+citationMarkup(draft.citations,draft.sourceReview);
   $('#exegesisResult').hidden=false;$('#exegesisSave').hidden=false;
   status('Pesquisa concluída. Revise o conteúdo antes de salvar.','success');
  }catch(err){status(err?.message||'Não foi possível concluir a pesquisa.','error');}
  finally{busy=false;btn.disabled=false;btn.textContent='Gerar novamente';}
 }
 function normalizeResearchUrl(value){try{const u=new URL(String(value||''));if(!['http:','https:'].includes(u.protocol))return '';u.hash='';if(u.pathname.length>1)u.pathname=u.pathname.replace(/\/+$/,'');return u.toString();}catch(_){return '';}}
 async function registerBibliography(studyId){
  const all=[...(draft.citations||[]),...(draft.deepResearch||[]).flatMap(item=>(item.citations||[]).map(ref=>({...ref,researchModule:item.type||'research'})))];
  const unique=[...new Map(all.map(ref=>{const url=normalizeResearchUrl(ref?.url);return [url,url?{...ref,url}:null];}).filter(([url,ref])=>url&&ref)).values()];
  if(!unique.length)return {created:0,linked:0,skipped:0,failed:0};
  let sources=[],citations=[];try{[sources,citations]=await Promise.all([window.SHEMA_DB.loadSources(),window.SHEMA_DB.loadSourceCitations({studyId})]);}catch(err){console.warn('Shema bibliography preload failed',err);return {created:0,linked:0,skipped:0,failed:unique.length,warning:true};}
  let created=0,linked=0,skipped=0,failed=0;
  for(const ref of unique){const url=ref.url,classification=draft.sourceReview?.[url]||'pending';if(classification==='pending'||classification==='not_relevant'){skipped++;continue;}let source=sources.find(item=>normalizeResearchUrl(item.url)===url);try{
   if(!source){source=await window.SHEMA_DB.createSource({title:String(ref.title||url).slice(0,500),source_type:'website',url,personal_notes:classification==='consulted'?'Fonte conferida e marcada como consultada pelo usuário no dossiê exegético.':'Fonte marcada pelo usuário como leitura recomendada; ainda não deve ser citada como consultada.'});sources.unshift(source);created++;}
   if(typeof libraryData!=='undefined'){libraryData.sources=libraryData.sources||[];if(!libraryData.sources.some(item=>String(item.id)===String(source.id)))libraryData.sources.unshift(source);}
   if(classification!=='consulted'){skipped++;continue;}
   if(citations.some(item=>String(item.source_id)===String(source.id)&&String(item.study_id)===String(studyId))){skipped++;continue;}
   const citation=await window.SHEMA_DB.createSourceCitation({sourceId:source.id,studyId,note:'Fonte conferida e marcada como consultada pelo usuário. Registre página, capítulo ou trecho específico antes de utilizá-la em trabalho acadêmico.'});citations.unshift(citation);linked++;if(typeof libraryData!=='undefined'){libraryData.citations=libraryData.citations||[];libraryData.citations.unshift(citation);}
  }catch(err){console.warn('Shema bibliography item skipped',url,err);failed++;}}
  return {created,linked,skipped,failed,warning:failed>0};
 }
 async function save(){
  if(!draft?.answer)return;collectStudyAnnotations();const btn=$('#exegesisSave');btn.disabled=true;btn.textContent='Salvando…';
  try{
   const existing=draft.studyId?(cloudStudies||[]).find(x=>String(x.id)===String(draft.studyId)):null;
   const old=existing?.research_data||existing?.researchData||{};
   const bodyForIndex=[draft.answer,...Object.values(draft.sectionEdits||{}),...Object.values(draft.sectionNotes||{}),...Object.values(draft.sectionEvidence||{}),...Object.values(draft.sectionSources||{}),...(draft.deepResearch||[]).flatMap(item=>[item.answer||'',item.personalNotes||''])].join(' ');
   const bookPattern='Gênesis|Êxodo|Levítico|Números|Deuteronômio|Josué|Juízes|Rute|1 Samuel|2 Samuel|1 Reis|2 Reis|1 Crônicas|2 Crônicas|Esdras|Neemias|Ester|Jó|Salmos?|Provérbios|Eclesiastes|Isaías|Jeremias|Lamentações|Ezequiel|Daniel|Oseias|Joel|Amós|Obadias|Jonas|Miqueias|Naum|Habacuque|Sofonias|Ageu|Zacarias|Malaquias|Mateus|Marcos|Lucas|João|Atos|Romanos|1 Coríntios|2 Coríntios|Gálatas|Efésios|Filipenses|Colossenses|1 Tessalonicenses|2 Tessalonicenses|1 Timóteo|2 Timóteo|Tito|Filemom|Hebreus|Tiago|1 Pedro|2 Pedro|1 João|2 João|3 João|Judas|Apocalipse';
   const referencePattern=new RegExp('(?:'+bookPattern+')\\s+\\d{1,3}:\\d{1,3}(?:\\s*[-–]\\s*\\d{1,3})?','gi'),references=[];
   let refMatch;while((refMatch=referencePattern.exec(bodyForIndex))&&references.length<120){if(!references.some(value=>value.toLocaleLowerCase('pt-BR')===refMatch[0].toLocaleLowerCase('pt-BR')))references.push(refMatch[0]);}
   const researchIndex={version:1,modules:(draft.deepResearch||[]).map(item=>({type:item.type||'research',title:item.title||toolTitles[item.type]||'Pesquisa complementar',generatedAt:item.generatedAt||null,citationCount:(item.citations||[]).length})),references,bibliography:[...(draft.citations||[]),...(draft.deepResearch||[]).flatMap(item=>item.citations||[])].filter(item=>normalizeResearchUrl(item.url)).map(item=>({title:item.title||'Fonte sem título',url:normalizeResearchUrl(item.url),classification:draft.sourceReview?.[normalizeResearchUrl(item.url)]||'pending'}))};researchIndex.bibliography=[...new Map(researchIndex.bibliography.map(item=>[item.url,item])).values()];const revisionHistory=Array.isArray(old.revisionHistory)?old.revisionHistory.slice():[];
   const previousState={title:existing?.title||draft.title,reference:existing?.passage_reference||draft.reference,dossier:old.dossier||'',citations:old.citations||[],deepResearch:old.deepResearch||[],sectionEdits:old.sectionEdits||{},sectionNotes:old.sectionNotes||{},sectionEvidence:old.sectionEvidence||{},sectionSources:old.sectionSources||{},sourceReview:old.sourceReview||{},generatedAt:old.generatedAt||null};
   const nextState={title:draft.title,reference:draft.reference,dossier:draft.answer,citations:draft.citations||[],deepResearch:draft.deepResearch||[],sectionEdits:draft.sectionEdits||{},sectionNotes:draft.sectionNotes||{},sectionEvidence:draft.sectionEvidence||{},sectionSources:draft.sectionSources||{},sourceReview:draft.sourceReview||{},generatedAt:draft.generatedAt||null};
   const comparable=state=>JSON.stringify({...state,generatedAt:null});
   if(existing&&previousState.dossier&&comparable(previousState)!==comparable(nextState))revisionHistory.push({...previousState,savedAt:existing.updated_at||old.generatedAt||new Date().toISOString()});
   while(revisionHistory.length>12)revisionHistory.shift();
   draft.revisionHistory=revisionHistory;
   const payload={title:draft.title,passageReference:draft.reference,studyType:'exegetical',summary:draft.answer.slice(0,1800),researchData:{...old,dossier:draft.answer,citations:draft.citations,deepResearch:draft.deepResearch||[],sectionEdits:draft.sectionEdits||{},sectionNotes:draft.sectionNotes||{},sectionEvidence:draft.sectionEvidence||{},sectionSources:draft.sectionSources||{},sourceReview:draft.sourceReview||{},revisionHistory,researchIndex,generatedAt:draft.generatedAt,formatVersion:6}};
   const saved=existing?await window.SHEMA_DB.updateStudy(existing.id,payload):await window.SHEMA_DB.createStudy(payload);
   cloudStudies=cloudStudies||[];cloudStudies=cloudStudies.filter(x=>String(x.id)!==String(saved.id));cloudStudies.unshift(saved);
   draft.studyId=saved.id;
   const bibliography=await registerBibliography(saved.id);
   const message=bibliography.warning?'Dossiê salvo com '+bibliography.linked+' referência(s) vinculada(s); '+bibliography.failed+' falha(s) de sincronização. Confira o acervo.':'Dossiê salvo. '+bibliography.created+' fonte(s) nova(s), '+bibliography.linked+' referência(s) vinculada(s) e '+bibliography.skipped+' vínculo(s) já existente(s).';
   status(message+' Você pode transformar a pesquisa em uma mensagem.','success');btn.hidden=false;btn.disabled=false;btn.textContent='Salvar alterações';$('#exegesisGenerate').hidden=true;$('#exegesisToSermon').hidden=false;
   $('#exegesisResult').innerHTML=evidenceGuide()+dossierSections(draft.answer,draft.sectionEdits,draft.sectionNotes,draft.sectionEvidence,draft.sectionSources)+citationMarkup(draft.citations,draft.sourceReview)+revisionHistoryMarkup(draft.revisionHistory);renderDeepResearch(draft.deepResearch);if(typeof window.toast==='function')window.toast('Dossiê, observações e bibliografia salvos no acervo.');window.SHEMA_CONNECTIONS?.refresh?.();window.SHEMA_RESEARCH?.refresh?.();
  }catch(err){status('Não foi possível salvar: '+(err?.message||'erro de conexão'),'error');btn.disabled=false;btn.textContent='Tentar salvar novamente';}
 }

 const toolTitles={atlas:'Atlas bíblico: lugares, regiões e rotas',historical:'Contexto histórico, cultural e geográfico',archaeology:'História e arqueologia bíblica',languages:'Hebraico e grego',connections:'Referências cruzadas e intertextualidade',review:'Revisão crítica da exegese',sources:'Fontes, evidências e bibliografia',theology:'Síntese teológica e cristocêntrica'};
 function renderDeepResearch(items){
  const root=$('#exegesisToolResults');if(!root)return;
  root.innerHTML=(Array.isArray(items)?items:[]).map((item,index)=>'<details class="exegesis-tool-card" '+(index===0?'open':'')+' data-research-card="'+index+'"><summary><span>'+esc(toolTitles[item.type]||item.title||'Investigação complementar')+'</span><small>'+(item.generatedAt?new Date(item.generatedAt).toLocaleDateString('pt-BR'):'')+'</small></summary><div class="exegesis-rendered exegesis-research-preview">'+markdown(item.answer||'')+'</div><label class="exegesis-edit-label">Editar investigação<textarea class="field textarea" data-research-editor="'+index+'" rows="8">'+esc(item.answer||'')+'</textarea></label><label class="exegesis-edit-label">Minhas observações<textarea class="field textarea" data-research-note="'+index+'" rows="2" placeholder="Anotações pessoais sobre esta investigação...">'+esc(item.personalNotes||'')+'</textarea></label>'+citationMarkup(item.citations||[],draft?.sourceReview||[])+'</details>').join('');
 }
 function toolPrompt(type){
  const common='Passagem: '+draft.reference+'. Título: '+draft.title+'.\n\nDossiê exegético de base:\n'+draft.answer.slice(0,3800)+'\n\nPROTOCOLO DE RASTREABILIDADE: classifique afirmações como evidência textual (com referência precisa), interpretação (sentido contextual), inferência (conclusão não declarada diretamente) ou aplicação (implicação pastoral). Não misture categorias. Inclua uma matriz com afirmação, categoria, evidência bíblica específica, fonte externa e confiança. Separe links efetivamente citados na resposta de recomendações para leitura. Não invente fontes, páginas, dados ou citações; marque como não verificado quando necessário.';
  const prompts={
   atlas:"Pesquise a geografia bíblica da passagem. Identifique lugares relevantes, nomes antigos, identificação moderna quando segura, região histórica, relevo, hidrografia e importância estratégica. Organize tabela com local, referência bíblica, localização, relevância narrativa e grau de confiança. Descreva rotas e distâncias apenas quando verificáveis; não invente coordenadas. Diferencie locais consensuais de identificações disputadas. Inclua fontes e URLs; declare lacunas.\\n\\n"+common,
   historical:'Investigue contexto histórico, cultural, social, político, religioso e geográfico. Separe fatos estabelecidos, hipóteses e debates. Explique como cada dado ilumina o sentido original. Não invente dados arqueológicos, datas ou costumes. Inclua fontes consultadas com URL.\\n\\n'+common,
   archaeology:"Investigue evidências arqueológicas relacionadas à passagem: sítios, inscrições, artefatos, estratos, datação e método quando disponíveis. Explique contexto de descoberta, interpretação acadêmica, limites probatórios e debates. Distinga evidência direta, contexto comparativo e hipótese. Não invente achados, datas ou consenso. Cite instituições e publicações acadêmicas com URLs verificáveis. Se não houver relação arqueológica direta, declare isso.\\n\\n"+common,
   languages:'Analise os idiomas originais somente onde contribuam para interpretar a passagem. Informe forma original, transliteração, lema, morfologia, sintaxe e faixa semântica contextual. Compare usos relevantes no livro e no corpus bíblico. Não invente parsing, raízes ou significados. Diferencie dado lexical de interpretação; declare limites de verificação. Inclua fontes consultadas com URL.\n\n'+common,
   connections:'Construa um estudo de referências cruzadas da passagem. Organize cada relação por referência bíblica, classificação (citação explícita, alusão provável, eco verbal/literário, paralelo narrativo ou temático-canônico), evidência textual concreta, contexto da passagem relacionada e contribuição para a interpretação do texto-base. Indique grau de confiança e explique quando a relação for apenas temática. Priorize conexões sustentadas por vocabulário, estrutura, sequência narrativa ou uso canônico demonstrável. Não confunda semelhança de palavras com dependência literária, não force tipologia e não liste versículos sem explicar a relação. Inclua fontes verificáveis quando disponíveis.\n\n'+common,
   review:'Atue como revisor exegético rigoroso. Teste a interpretação à luz do texto, contexto imediato, estrutura, gênero, intenção autoral, dados históricos e idiomas originais. Identifique afirmações sem evidência, saltos lógicos, anacronismos, alegorias/tipologias forçadas, aplicações desconectadas, pontos fortes, divergências legítimas e perguntas abertas. Para cada problema, cite a afirmação, explique o problema e proponha revisão. Não trate tradição denominacional como consenso universal.\n\n'+common,
   sources:'Audite as fontes e evidências necessárias para sustentar o dossiê. Pesquise fontes primárias, instituições acadêmicas, editoras reconhecidas, léxicos e comentários especializados. Organize bibliografia comentada com autor/instituição, título, tipo de fonte, URL e afirmação que pode sustentar. Separe fontes efetivamente consultadas de recomendações para consulta posterior. Nunca invente livros, autores, páginas, URLs ou citações. Aponte afirmações sem sustentação.\n\n'+common,
   theology:"Elabore uma síntese teológica da passagem em seu contexto imediato e no cânon bíblico. Distinga a ênfase do autor, os temas do livro e a síntese canônica. Analise a relação com Cristo sem forçar alegorias ou tipologias. Quando o texto sustentar, explore implicações pneumatológicas e pentecostais com cuidado exegético, sem impor conclusões denominacionais. Diferencie consenso, posições interpretativas e inferências. Termine com aplicações pastorais decorrentes do sentido do texto. Cite fontes verificáveis e URLs quando disponíveis.\\n\\n"+common
  };return prompts[type]||prompts.historical;
 }
 async function runTool(){
  if(!draft?.answer||busy)return;
  if(!window.SHEMA_DB?.configured||!activeUser){status('Entre na sua conta para investigar e salvar.','error');window.SHEMA_AUTH_OPEN?.();return;}
  const type=$('#exegesisTool').value,btn=$('#exegesisToolRun'),label=toolTitles[type]||type;
  busy=true;btn.disabled=true;btn.textContent='Investigando…';$('#exegesisToolStatus').textContent='Analisando '+label.toLowerCase()+' em relação ao dossiê atual…';
  try{
   const result=await window.SHEMA_DB.askAssistant({prompt:toolPrompt(type),taskType:type==='review'?'review':'research',history:[],context:{passageReference:draft.reference,studyTitle:draft.title,materialText:draft.answer.slice(0,3900)}});
   if(!result.answer)throw new Error('A investigação não retornou conteúdo.');
   const item={id:type+'-'+Date.now(),type,title:label,answer:result.answer,citations:Array.isArray(result.citations)?result.citations:[],generatedAt:new Date().toISOString()};
   draft.deepResearch=[...(draft.deepResearch||[]).filter(x=>x.type!==type),item];
   draft.citations=[...new Map([...(draft.citations||[]),...item.citations].map(x=>[x.url,x])).values()];
   renderDeepResearch(draft.deepResearch);$('#exegesisToolStatus').textContent='Investigação concluída. Salve o dossiê para registrar esta seção e as fontes na Biblioteca.';$('#exegesisSave').hidden=false;
   if(typeof window.toast==='function')window.toast(label+' concluído.');
  }catch(err){$('#exegesisToolStatus').textContent='Não foi possível concluir: '+(err?.message||'erro inesperado');}
  finally{busy=false;btn.disabled=false;btn.textContent='Investigar esta área ↗';}
 }
 function parseSermonStructure(raw){
  const source=String(raw||'').trim();
  const unfenced=source.replace(/^(?:\x60){3}(?:json)?\s*/i,'').replace(/\s*(?:\x60){3}$/,'').trim();
  const first=unfenced.indexOf('{'),last=unfenced.lastIndexOf('}');
  if(first<0||last<=first)return null;
  try{
   const parsed=JSON.parse(unfenced.slice(first,last+1));
   if(!parsed||typeof parsed!=='object'||!Array.isArray(parsed.points))return null;
   const clean=value=>typeof value==='string'?value.trim():'';
   const points=parsed.points.map(point=>({title:clean(point?.title),verse:clean(point?.verse),explanation:clean(point?.explanation),illustration:clean(point?.illustration),application:clean(point?.application)})).filter(point=>point.title||point.explanation||point.application);
   if(!points.length)return null;
   return {title:clean(parsed.title),reference:clean(parsed.reference),centralIdea:clean(parsed.centralIdea),proposition:clean(parsed.proposition),objective:clean(parsed.objective),introduction:clean(parsed.introduction),points,conclusion:clean(parsed.conclusion),appeal:clean(parsed.appeal),manuscript:clean(parsed.manuscript),traceability:clean(parsed.traceability)};
  }catch(_){return null;}
 }
 function asyncSermonDevelopment(structure){
  return (structure.points||[]).map((point,index)=>[(index+1)+'. '+(point.title||'Divisão '+(index+1)),point.verse?'Texto: '+point.verse:'',point.explanation?'Exposição: '+point.explanation:'',point.illustration?'Ilustração/conexão: '+point.illustration:'',point.application?'Aplicação: '+point.application:''].filter(Boolean).join('\n')).join('\n\n');
 }
 async function prepareSermon(){
  if(!draft?.answer||busy)return;
  if(!window.SHEMA_DB?.configured||!activeUser){status('Entre na sua conta para criar e salvar o sermão.','error');return;}
  collectStudyAnnotations();
  busy=true;const btn=$('#exegesisToSermon');btn.disabled=true;btn.textContent='Preparando mensagem…';
  status('Convertendo o estudo em divisões homiléticas editáveis e preservando as fontes.','loading');
  const editedSections=Object.entries(draft.sectionEdits||{}).map(([key,value])=>'Seção '+(Number(key)+1)+':\n'+value).join('\n\n');
  const personalNotes=Object.entries(draft.sectionNotes||{}).filter(([,value])=>String(value||'').trim()).map(([key,value])=>'Observação da seção '+(Number(key)+1)+': '+value).join('\n');
  const evidence=Object.entries(draft.sectionEvidence||{}).filter(([,value])=>String(value||'').trim()).map(([key,value])=>'Evidência bíblica da seção '+(Number(key)+1)+': '+value).join('\n');
  const sources=Object.entries(draft.sectionSources||{}).filter(([,value])=>String(value||'').trim()).map(([key,value])=>'Fonte complementar da seção '+(Number(key)+1)+': '+value).join('\n');
  const research=(draft.deepResearch||[]).map(item=>'INVESTIGAÇÃO: '+(item.title||toolTitles[item.type]||item.type)+'\n'+(item.answer||'')+'\nAnotações: '+(item.personalNotes||'')).join('\n\n');
  const allCitations=[...(draft.citations||[]),...(draft.deepResearch||[]).flatMap(item=>(item.citations||[]).map(ref=>({...ref,researchModule:item.type||'pesquisa complementar'})))];
  const bibliography=[...new Map(allCitations.filter(ref=>ref?.url).map(ref=>[ref.url,ref])).values()].map(ref=>{const state=draft.sourceReview?.[ref.url]||'pending';const label=({consulted:'CONFERIDA E CONSULTADA PELO PESQUISADOR',recommended:'LEITURA RECOMENDADA — AINDA NÃO CONSULTADA',not_relevant:'MARCADA COMO NÃO RELEVANTE',pending:'PENDENTE DE CONFERÊNCIA'})[state]||'PENDENTE DE CONFERÊNCIA';return 'FONTE: '+(ref.title||'Sem título')+' | '+ref.url+' | STATUS: '+label;}).join('\n');
  const material=[draft.answer,editedSections,personalNotes,evidence,sources,research,'CLASSIFICAÇÃO DAS FONTES E BIBLIOGRAFIA:\n'+(bibliography||'Nenhuma fonte externa registrada.')].filter(Boolean).join('\n\n').slice(0,8500);
  try{
   const sermonInstruction='Converta o dossiê exegético em um sermão EXPOSITIVO e retorne EXCLUSIVAMENTE um objeto JSON válido, sem Markdown, sem cercas de código e sem texto antes ou depois. Use exatamente este formato: {"title":"...","reference":"...","centralIdea":"...","proposition":"...","objective":"...","introduction":"...","points":[{"title":"...","verse":"...","explanation":"...","illustration":"...","application":"..."}],"conclusion":"...","appeal":"...","manuscript":"...","traceability":"..."}. O array points deve conter de 2 a 5 divisões homiléticas derivadas da estrutura e progressão da perícope, não de tópicos genéricos. Em cada divisão, exponha o sentido no contexto, evidências textuais precisas, conexões bíblicas relevantes e aplicação pastoral. Cada divisão DEVE conter uma illustration útil e específica: desenvolva uma analogia explicativa, uma situação cotidiana plausível, uma imagem concreta ou uma conexão bíblica pertinente que ilumine o argumento do texto e prepare a aplicação. Não dependa exclusivamente de histórias presentes no dossiê. Quando criar um cenário didático, deixe claro que é uma ilustração hipotética; não o apresente como fato, testemunho, estatística ou citação real. Não invente acontecimentos históricos nem atribua frases a pessoas. Nunca deixe illustration vazia: se não houver narrativa documentada, use uma analogia simples, fiel ao sentido da passagem e sem alegações factuais. Não invente histórias, citações, dados históricos, palavras originais ou conteúdo de fontes. Diferencie evidência textual, interpretação, inferência e aplicação. Respeite rigorosamente o status bibliográfico: somente fontes marcadas como conferidas e consultadas podem ser descritas como consultadas; recomendadas são sugestões futuras; pendentes não sustentam afirmações; não relevantes devem ser ignoradas. A proposição deve expressar a ideia central em uma frase comunicável. O objetivo descreve a resposta esperada dos ouvintes. A conclusão deve ser cristocêntrica e o apelo coerente com a passagem, sem promessas que o texto não sustente. Considere uma abordagem pentecostal responsável. Em traceability, identifique o estudo de origem e diferencie fontes consultadas, recomendadas e pendentes. manuscript deve ser um manuscrito integrado e revisável, não repetir metadados JSON.\n\nDOSSIÊ E MATERIAIS DE APOIO:\n';
   const sermonMaterialLimit=Math.max(0,5900-sermonInstruction.length-'\n\nDOSSIÊ E MATERIAIS DE APOIO:\n'.length);
   const sermonPrompt=sermonInstruction+'\n\nDOSSIÊ E MATERIAIS DE APOIO:\n'+material.slice(0,sermonMaterialLimit);
   const result=await window.SHEMA_DB.askAssistant({taskType:'generate',history:[],prompt:sermonPrompt,context:{passageReference:draft.reference,studyTitle:draft.title,materialText:material.slice(0,3900)}});
   if(!result.answer)throw new Error('A IA não retornou a estrutura do sermão.');
   const structure=parseSermonStructure(result.answer),fallback=!structure;
   const manuscript=structure?.manuscript||result.answer,development=structure?asyncSermonDevelopment(structure):result.answer;
   const saved=await window.SHEMA_DB.createSermon({title:structure?.title||('Mensagem expositiva: '+draft.title),reference:structure?.reference||draft.reference,type:'Expositiva',theme:structure?.centralIdea||draft.title,note:structure?.objective||'Preparado a partir do dossiê exegético salvo no Shema.',proposition:structure?.proposition||'',introduction:structure?.introduction||'',development,conclusion:structure?.conclusion||'',appeal:structure?.appeal||'',manuscript,privateNotes:'Dossiê de origem: '+draft.title+' ('+draft.reference+').'+(structure?.traceability?'\n\nRastreabilidade:\n'+structure.traceability:'')});
   let linked=true,createdPoints=0;
   try{
    await window.SHEMA_DB.createSermonSection({sermonId:saved.id,sectionType:'note',title:'Estudo de origem',content:JSON.stringify({studyId:draft.studyId||null,title:draft.title,reference:draft.reference,formatVersion:6,linkedAt:new Date().toISOString(),source:'exegesis-dossier',sourceSnapshot:{dossier:draft.answer,sectionEdits:draft.sectionEdits||{},sectionNotes:draft.sectionNotes||{},sectionEvidence:draft.sectionEvidence||{},sectionSources:draft.sectionSources||{},sourceReview:draft.sourceReview||{},citations:draft.citations||[],deepResearch:draft.deepResearch||[],generatedAt:draft.generatedAt||null}}),sortOrder:-1,isPrivate:false});
    if(structure){for(let index=0;index<structure.points.length;index++){const point=structure.points[index];await window.SHEMA_DB.createSermonSection({sermonId:saved.id,sectionType:'point',title:point.title||'Divisão '+(index+1),content:JSON.stringify({verse:point.verse,explanation:point.explanation,illustration:point.illustration,application:point.application}),sortOrder:index,isPrivate:false});createdPoints++;}}
   }catch(linkError){linked=false;console.warn('Shema sermon source/points creation issue',linkError);}
   sermons.unshift({...saved,points:[]});close();if(typeof window.renderPage==='function')window.renderPage('sermoes');
   if(typeof window.toast==='function'){if(fallback)window.toast(linked?'Sermão criado. A resposta foi preservada no manuscrito, mas a IA não retornou divisões estruturadas; você poderá organizá-las no construtor.':'Sermão criado, mas houve uma falha ao salvar o vínculo ou as divisões.');else window.toast(linked?'Sermão criado com '+createdPoints+' divisões editáveis e vínculo ao estudo de origem.':'Sermão criado, mas houve uma falha ao salvar o vínculo ou todas as divisões.');}
  }catch(err){status('Não foi possível preparar o sermão: '+(err?.message||'erro'),'error');btn.disabled=false;btn.textContent='Tentar novamente';}
  finally{busy=false;}
 }

 function enhance(){
  const heading=$('#view .page-heading');
  if(heading&&heading.querySelector('h1')?.textContent.trim()==='Laboratório bíblico'&&!heading.querySelector('[data-exegesis-open]')){
   const actions=document.createElement('div');actions.className='exegesis-heading-actions';actions.innerHTML='<button type="button" class="btn btn-primary" data-exegesis-open>✧ Novo dossiê exegético</button>';heading.appendChild(actions);
  }
  document.querySelectorAll('#view .sermon-card').forEach(card=>{
   const open=card.querySelector('[data-action="open-study"]');if(!open||card.querySelector('[data-exegesis-study]'))return;
   const study=(cloudStudies||[]).find(x=>String(x.id)===String(open.dataset.id));if(!study)return;
   const data=study.research_data||study.researchData||{},b=document.createElement('button');
   b.type='button';b.className='text-link';b.dataset.exegesisStudy=study.id;b.textContent=data.dossier?'Ver dossiê exegético →':'Gerar dossiê exegético →';
   card.querySelector('.sermon-meta')?.appendChild(b);
  });
 }
 document.addEventListener('change',e=>{const select=e.target.closest('[data-source-review]');if(!select)return;document.querySelectorAll('[data-source-review]').forEach(other=>{if(other.dataset.sourceReview===select.dataset.sourceReview)other.value=select.value;});});
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-exegesis-close]')||e.target.id==='exegesisModal'){close();return;}
  if(e.target.closest('[data-exegesis-open]')){startNew(null);return;}
  const b=e.target.closest('[data-exegesis-study]');if(b){const s=(cloudStudies||[]).find(x=>String(x.id)===String(b.dataset.exegesisStudy));const d=s?.research_data||s?.researchData||{};d.dossier?viewSaved(s.id):startNew(s);}
  const revision=e.target.closest('[data-study-revision-restore]');if(revision){restoreStudyRevision(revision.dataset.studyRevisionRestore);return;}
  if(e.target.closest('#exegesisToolRun'))runTool();
  if(e.target.closest('#exegesisSave'))save();
  if(e.target.closest('#exegesisToSermon'))prepareSermon();
 });
 document.addEventListener('submit',e=>{if(e.target.id==='exegesisForm')generate(e);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#exegesisModal')?.hidden)close();});
 window.SHEMA_EXEGESIS={viewSaved,startNew};
 function init(){const root=$('#view');if(!root)return;new MutationObserver(enhance).observe(root,{childList:true,subtree:true});enhance();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();