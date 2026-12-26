/* Laboratório de tabelas-verdade: digite uma fórmula, veja a tabela resolvida ou preencha você mesmo,
   confira com correção visual e baixe o trabalho em Word (.doc) */
const LAB_KEY = 'devquest.lab';
let LAB = { q0:'', ok:{}, cls:{}, items:[], name:'', q1:'', q2:'', q3:'', concl:'', fill:{}, mode:{}, checked:{} };
try { const o = JSON.parse(localStorage.getItem(LAB_KEY) || '{}'); ['items','name','q0','q1','q2','q3','concl'].forEach(k=>{ if(o[k]!==undefined) LAB[k]=o[k]; }); } catch(e){}
const labSave = () => { try { localStorage.setItem(LAB_KEY, JSON.stringify({items:LAB.items,name:LAB.name,q0:LAB.q0,q1:LAB.q1,q2:LAB.q2,q3:LAB.q3,concl:LAB.concl})); } catch(e){} };

function labNorm(s){
  return s.replace(/<->|<=>/g,'↔').replace(/->|=>/g,'→').replace(/\bnot\b|\bnão\b|~|!/gi,'¬').replace(/\band\b|&&|&|\^/gi,'∧').replace(/\be\b/g,'∧').replace(/\bor\b|\bou\b|\|\||\|/gi,'∨')
   .replace(/\s+/g,'').replace(/\[/g,'(').replace(/\]/g,')').toUpperCase();
}
function labParse(src){
  const t=[...labNorm(src)]; let i=0; const warn=[]; const peek=()=>t[i], nx=()=>t[i++];
  function iff(){ let l=imp(), n=0; while(peek()==='↔'){ nx(); l={op:'↔',l,r:imp()}; if(++n>1) warn.push('vários ↔ seguidos: use parênteses'); } return l; }
  function imp(){ let l=ao(), n=0; while(peek()==='→'){ nx(); l={op:'→',l,r:ao()}; if(++n>1) warn.push('vários → seguidos: use parênteses'); } return l; }
  function ao(){ let l=nt(); const ops=new Set(); while(peek()==='∧'||peek()==='∨'){ const o=nx(); ops.add(o); l={op:o,l,r:nt()}; } if(ops.size>1) warn.push('mistura ∧ e ∨ sem parênteses: use parênteses para deixar a ordem clara'); return l; }
  function nt(){ const c=nx(); if(c==='¬') return {op:'¬',a:nt()}; if(c==='('){ const v=iff(); if(nx()!==')') throw new Error('Faltou fechar um parêntese.'); return v; } if(c && /[A-Z]/.test(c)) return {op:'var',n:c}; throw new Error(c ? `Símbolo inesperado: "${c}".` : 'A fórmula terminou antes da hora.'); }
  if(!t.length) throw new Error('Digite uma fórmula.');
  const ast=iff(); if(i<t.length) throw new Error(`Sobrou "${t.slice(i).join('')}" no final: confira parênteses e conectivos.`);
  return { ast, warn:[...new Set(warn)] };
}
function labStr(n,top){ if(n.op==='var') return n.n; if(n.op==='¬') return '¬'+labStr(n.a,false); const s=labStr(n.l,false)+' '+n.op+' '+labStr(n.r,false); return top ? s : '('+s+')'; }
function labEv(n,e){ switch(n.op){ case 'var': return e[n.n]; case '¬': return !labEv(n.a,e); case '∧': return labEv(n.l,e)&&labEv(n.r,e); case '∨': return labEv(n.l,e)||labEv(n.r,e); case '→': return !labEv(n.l,e)||labEv(n.r,e); case '↔': return labEv(n.l,e)===labEv(n.r,e); } }
function labModel(src){
  const {ast,warn}=labParse(src), vars=[...new Set(labNorm(src).match(/[A-Z]/g)||[])].sort();
  if(vars.length>4) throw new Error('Use no máximo 4 proposições (16 linhas).');
  const cols=[], seen=new Set();
  (function walk(n){ if(n.op==='var') return; if(n.l){ walk(n.l); walk(n.r); } else walk(n.a); const s=labStr(n,n===ast); if(!seen.has(s)){ seen.add(s); cols.push({s,n}); } })(ast);
  if(!cols.length) cols.push({s:ast.n,n:ast});
  const rows=[]; for(let r=0;r<(1<<vars.length);r++){ const env={}; vars.forEach((v,k)=>env[v]=!((r>>(vars.length-1-k))&1)); rows.push({env, vals:cols.map(c=>!!labEv(c.n,env))}); }
  const fin=rows.map(r=>r.vals[r.vals.length-1]), cls=fin.every(Boolean)?0:fin.every(x=>!x)?1:2;
  return { warn, vars, cols, rows, cls, title:labStr(ast,true) };
}
const LAB_CLS = ['Tautologia (todas as linhas são V)','Contradição (todas as linhas são F)','Contingência (há linhas V e linhas F)'];
const labVF = x => x ? 'V' : 'F';
const labCombo = (m,r) => m.vars.map(v=>labVF(r.env[v])).join('');
function labCases(m){ const t=[],f=[]; m.rows.forEach(r=>(r.vals[r.vals.length-1]?t:f).push(labCombo(m,r))); return {t,f}; }
function labSafe(src){ try{ return labModel(src); }catch(e){ return null; } }

/* ---------- tela ---------- */
function openLab(preset){
  run=null; closeGlossary(); view='lab';
  if(preset===true){ ['¬P','P → Q','(P ∧ Q) ∨ ¬P'].forEach(s=>{ if(!LAB.items.some(x=>labSafe(x)&&labSafe(x).title===s)) LAB.items.push(s); }); labSave(); }
  labRender(); window.scrollTo(0,0);
}
function labIns(sym){ const i=$('#labin'); if(!i) return; const a=i.selectionStart??i.value.length, b=i.selectionEnd??a; i.value=i.value.slice(0,a)+sym+i.value.slice(b); i.focus(); i.setSelectionRange(a+sym.length,a+sym.length); }
function labAdd(){
  const i=$('#labin'), v=i.value.trim(); const err=$('#laberr'); err.textContent='';
  try{ const m=labModel(v); if(!LAB.items.includes(m.title)) LAB.items.push(m.title); labSave(); i.value=''; labRender(); }
  catch(e){ err.textContent='⚠️ '+e.message; }
}
function labCls(k,i){ const s=LAB.items[k]; if(LAB.checked[s]) return; LAB.cls[s]=i; labRender(); }
function labDel(k){ const s=LAB.items[k]; LAB.items.splice(k,1); delete LAB.fill[s]; delete LAB.mode[s]; delete LAB.checked[s]; labSave(); labRender(); }
function labMode(k,m){ const s=LAB.items[k]; LAB.mode[s]=m; if(m==='fill'){ const mod=labModel(s); LAB.fill[s]=mod.rows.map(()=>mod.cols.map(()=>null)); LAB.checked[s]=false; } labRender(); }
function labTog(k,i,j){ const s=LAB.items[k]; if(LAB.checked[s]) return; const f=LAB.fill[s]; f[i][j]= f[i][j]===null ? true : f[i][j]===true ? false : null; const b=$(`#lf${k}_${i}_${j}`); b.textContent=f[i][j]===null?'?':labVF(f[i][j]); b.className='tgl'+(f[i][j]===null?'':f[i][j]?' v':' f'); }
function labCheck(k){ const s=LAB.items[k], f=LAB.fill[s]; if(f.some(r=>r.some(x=>x===null))) return toast('Preencha todas as células (clique em ? para alternar V/F).'); LAB.checked[s]=true; { const mm=labModel(s); LAB.ok[s]=f.every((r,i)=>r.every((x,j)=>x===mm.rows[i].vals[j])); } labRender(); }
function labTable(m,k){
  const s=LAB.items[k], fill=LAB.mode[s]==='fill', f=LAB.fill[s], chk=LAB.checked[s];
  let h=`<div style="overflow:auto"><table class="tt ttx"><thead><tr>${m.vars.map(v=>`<th>${esc(v)}</th>`).join('')}${m.cols.map((c,j)=>`<th class="${j===m.cols.length-1?'res':''}">${esc(c.s)}</th>`).join('')}</tr></thead><tbody>`;
  m.rows.forEach((r,i)=>{ h+=`<tr>${m.vars.map(v=>`<td>${labVF(r.env[v])}</td>`).join('')}${r.vals.map((val,j)=>{
    const last=j===m.cols.length-1?' res':'';
    if(!fill) return `<td class="${last} ${val?'cv':'cf'}">${labVF(val)}</td>`;
    const mine=f&&f[i]?f[i][j]:null;
    if(!chk) return `<td class="${last}"><button class="tgl${mine===null?'':mine?' v':' f'}" id="lf${k}_${i}_${j}" onclick="labTog(${k},${i},${j})">${mine===null?'?':labVF(mine)}</button></td>`;
    const bad=mine!==val; return `<td class="${last} ${bad?'cbad':'cok'}">${labVF(mine)}${bad?`<small> ✗ certo: ${labVF(val)}</small>`:' ✓'}</td>`; }).join('')}</tr>`; });
  return h+'</tbody></table></div>';
}
function labCard(s,k){
  let m; try{ m=labModel(s); }catch(e){ return `<div class="card"><b>${esc(s)}</b> <small>fórmula inválida</small> <button class="btn sec" onclick="labDel(${k})">Remover</button></div>`; }
  if(!LAB.mode[s]){ LAB.mode[s]='fill'; LAB.fill[s]=m.rows.map(()=>m.cols.map(()=>null)); LAB.checked[s]=false; }
  const fill=LAB.mode[s]==='fill', chk=LAB.checked[s], cs=labCases(m);
  let ok=0,tot=0; if(fill&&chk) LAB.fill[s].forEach((r,i)=>r.forEach((x,j)=>{ tot++; if(x===m.rows[i].vals[j]) ok++; }));
  let h=`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(m.title)}</h3><button class="btn sec" onclick="labDel(${k})">Remover</button></div>
   <div class="row" style="margin:8px 0"><button class="btn ${fill?'sec':''}" onclick="labMode(${k},'solved')">👁️ Ver resolvida</button><button class="btn ${fill?'':'sec'}" onclick="labMode(${k},'fill')">✍️ Preencher eu mesmo</button></div>`;
  if(m.warn.length) h+=`<div class="note" style="background:#3a2f10;border-color:#e0a800">⚠️ ${esc(m.warn.join('; '))}.</div>`;
  h+=labTable(m,k);
  if(fill&&!chk) h+=`<p class="sub" style="margin-bottom:4px"><b>Classifique a proposição</b> (a resposta só aparece depois de verificar):</p><div class="row">${['Tautologia','Contradição','Contingência'].map((n,i)=>`<button class="btn ${LAB.cls[s]===i?'':'sec'}" style="padding:6px 12px" onclick="labCls(${k},${i})">${n}</button>`).join('')}</div><div class="row"><button class="btn" onclick="labCheck(${k})">Verificar minha tabela</button></div><p class="sub">Clique em <b>?</b> para alternar V/F. Resolva coluna por coluna, da esquerda para a direita.</p>`;
  if(fill&&chk) h+=`<p class="sub"><b>${ok === tot ? '✅ Perfeito!' : `Você acertou ${ok} de ${tot} células.`}</b> As células vermelhas mostram o valor certo. <button class="btn sec" onclick="labMode(${k},'fill')">Tentar de novo</button></p>`;
  if(!fill||chk){ const f=cs.f.length?cs.f.join(', '):'nenhuma', t=cs.t.length?cs.t.join(', '):'nenhuma';
    h+=`<div class="note"><b>Classificação:</b> ${LAB_CLS[m.cls]}.${fill&&chk?(LAB.cls[s]===undefined?' (você não classificou)':LAB.cls[s]===m.cls?' ✅ Você acertou a classificação.':' ❌ Você marcou '+['Tautologia','Contradição','Contingência'][LAB.cls[s]]+'.'):''}<br><b>Linhas (${m.vars.join('')}) com resultado V:</b> ${t}. <b>Com resultado F:</b> ${f}.</div>`; }
  return h+'</div>';
}
function labDraft(){
  const find=t=>LAB.items.map(labSafe).find(m=>m&&m.title===t), imp=find('P → Q'), c3=find('(P ∧ Q) ∨ ¬P'), last=LAB.items.map(labSafe).filter(Boolean).pop();
  const d={};
  d.q0 = imp ? 'Na implicação P → Q: linha VV (P verdadeira, Q verdadeira) = '+labVF(imp.rows[0].vals[0])+'; linha VF = '+labVF(imp.rows[1].vals[0])+'; linha FV = '+labVF(imp.rows[2].vals[0])+'; linha FF = '+labVF(imp.rows[3].vals[0])+'. Portanto a implicação é verdadeira nos casos VV, FV e FF e falsa somente no caso VF (P verdadeira e Q falsa).' : '';
  d.q1='Uma tautologia é uma proposição composta que é verdadeira em todas as combinações possíveis de valores de verdade de suas proposições simples. Na tabela-verdade, isso aparece como uma coluna final com V em todas as linhas. Exemplo: P ∨ ¬P.';
  d.q2='A implicação P → Q é falsa somente quando P é verdadeira e Q é falsa (linha V, F). Nos demais casos (VV, FV e FF) ela é verdadeira; quando o antecedente P é falso, a implicação é verdadeira por convenção, pois a "promessa" não chegou a ser testada.';
  d.q3 = c3 ? `A proposição (P ∧ Q) ∨ ¬P é uma ${['tautologia','contradição','contingência'][c3.cls]}: seus resultados, nas linhas VV, VF, FV e FF, são ${c3.rows.map(r=>labVF(r.vals[r.vals.length-1])).join(', ')}. ${imp&&JSON.stringify(imp.rows.map(r=>r.vals[r.vals.length-1]))===JSON.stringify(c3.rows.map(r=>r.vals[r.vals.length-1]))?'Esses resultados coincidem com os de P → Q, portanto as duas proposições são logicamente equivalentes.':''}` : (last ? `A proposição ${last.title} é uma ${['tautologia','contradição','contingência'][last.cls]}.` : '');
  d.concl='Nesta aula prática construí tabelas-verdade para proposições simples e compostas, listando todas as combinações de valores de verdade e resolvendo cada operação em uma coluna. Observei que a classificação em tautologia, contradição ou contingência depende apenas da coluna final, e que o condicional só é falso quando o antecedente é verdadeiro e o consequente é falso. Também verifiquei que fórmulas diferentes podem ter a mesma tabela (equivalência lógica), o que ajuda a simplificar condições em programas e circuitos.';
  return d;
}
function labFillDraft(){ const d=labDraft(); ['q0','q1','q2','q3','concl'].forEach(k=>{ if(!LAB[k].trim()) LAB[k]=d[k]; }); labSave(); labRender(); toast('Rascunho preenchido: revise e reescreva com suas palavras.'); }
function labText(k,v){ LAB[k]=v; labSave(); }
function labRender(){
  const sym=['¬','∧','∨','→','↔','(',')','P','Q','R','A','B','C'].map(s=>`<button class="btn sec" style="padding:6px 12px" onclick="labIns('${s}')">${s}</button>`).join('');
  let h=`<div class="row" style="justify-content:space-between"><h2 style="margin:0">📝 Laboratório de tabelas-verdade</h2><button class="btn sec" onclick="view='map';render()">← Voltar ao mapa</button></div>
  <p class="sub">Digite uma fórmula, veja a tabela resolvida passo a passo ou <b>preencha você mesmo</b> e receba a correção visual. No final, baixe seu trabalho em Word.</p>
  <div class="card"><div class="term"><input id="labin" placeholder="Ex.: (P ∧ Q) ∨ ¬P   (aceita ->, &, |, ~ também)" autocomplete="off" onkeydown="if(event.key==='Enter')labAdd()"><button class="btn" onclick="labAdd()">Adicionar</button></div>
  <div class="row" style="margin-top:8px">${sym}</div><div id="laberr" class="sub" style="color:var(--bad)"></div>
  <div class="row"><button class="btn sec" onclick="openLab(true)">📋 Carregar o roteiro da Aula prática (¬P, P→Q, (P∧Q)∨¬P)</button></div>
  <p class="sub">Ordem de resolução: parênteses, ¬, ∧/∨, →, ↔. Até 4 proposições (16 linhas).</p></div>`;
  h+= LAB.items.length ? LAB.items.map(labCard).join('') : '<p class="sub">Nenhuma fórmula ainda. Adicione uma acima ou carregue o roteiro da aula prática.</p>';
  { const ms=LAB.items, ck=t=>{ const k=ms.findIndex(s=>{ const m=labSafe(s); return m&&m.title===t; }); return k>=0&&LAB.ok[ms[k]]; }, allCls=ms.length>0&&ms.every(s=>LAB.cls[s]!==undefined&&LAB.checked[s]);
    const li=(ok,t)=>'<li>'+(ok?'✅':'⬜')+' '+t+'</li>';
    h+='<div class="card"><b>Checklist do roteiro</b><ul style="list-style:none;padding-left:0;margin:8px 0">'+li(ck('¬P'),'Tabela verdade para ¬P construída corretamente')+li(ck('P → Q')&&LAB.q0.trim().length>0,'Tabela de P→Q correta e casos da implicação (V/F) identificados')+li(ck('(P ∧ Q) ∨ ¬P'),'Tabela de (P∧Q)∨(¬P) construída corretamente')+li(allCls,'Todas as proposições classificadas (tautologia, contradição ou contingência)')+'</ul><span class="sub">Marca sozinho quando você acerta a tabela (Verificar) e responde o campo dos casos de P→Q.</span></div>'; }
  h+=`<div class="card"><h3 style="margin-top:0">Trabalho da aula prática (Word)</h3><p class="sub">Responda às perguntas "Avaliando os resultados" e escreva a conclusão. O botão de rascunho sugere um texto-base; <b>revise e reescreva com suas palavras</b>.</p>
  <label class="sub">Seu nome</label><input id="labname" class="labta" value="${esc(LAB.name)}" oninput="labText('name',this.value)" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:#080c14;color:inherit">
  ${[['q0','Atividade 3: para P → Q, em quais casos a implicação é verdadeira e em quais é falsa?'],['q1','1. Qual é a principal característica de uma tautologia?'],['q2','2. Em quais condições uma implicação lógica P→Q é falsa?'],['q3','3. Qual é o comportamento lógico da proposição (P∧Q)∨(¬P)?'],['concl','Texto conclusivo']].map(([k,l])=>`<label class="sub" style="display:block;margin-top:10px">${l}</label><textarea rows="4" oninput="labText('${k}',this.value)" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:#080c14;color:inherit;font:inherit">${esc(LAB[k])}</textarea>`).join('')}
  <div class="row" style="margin-top:12px"><button class="btn sec" onclick="labFillDraft()">✨ Preencher rascunho</button><button class="btn" onclick="labDoc()">⬇️ Baixar Word (.doc)</button></div></div>`;
  $('#app').innerHTML=h;
}

/* ---------- exportação para Word ---------- */
function labDoc(){
  const ms=LAB.items.map(labSafe).filter(Boolean);
  if(!ms.length) return toast('Adicione pelo menos uma fórmula.');
  const br=s=>esc(s).replace(/\n/g,'<br>'), td='style="border:1px solid #000;padding:4px 8px;text-align:center"', th='style="border:1px solid #000;padding:4px 8px;background:#d9e2f3"';
  const tbl=m=>`<table style="border-collapse:collapse;margin:8px 0"><tr>${m.vars.map(v=>`<th ${th}>${esc(v)}</th>`).join('')}${m.cols.map(c=>`<th ${th}>${esc(c.s)}</th>`).join('')}</tr>${m.rows.map(r=>`<tr>${m.vars.map(v=>`<td ${td}>${labVF(r.env[v])}</td>`).join('')}${r.vals.map(x=>`<td ${td}>${labVF(x)}</td>`).join('')}</tr>`).join('')}</table>`;
  const sec=ms.map((m,i)=>{ const c=labCases(m); return `<h3>3.${i+1} Tabela-verdade de ${esc(m.title)}</h3>${tbl(m)}<p><b>Classificação:</b> ${LAB_CLS[m.cls]}.</p><p>Resultado verdadeiro (V) nas linhas ${c.t.length?c.t.join(', '):'nenhuma'}; falso (F) nas linhas ${c.f.length?c.f.join(', '):'nenhuma'} (linhas na ordem ${m.vars.join('')}).</p>`; }).join('');
  const resumo=`<table style="border-collapse:collapse"><tr><th ${th}>Proposição</th><th ${th}>Classificação</th></tr>${ms.map(m=>`<tr><td ${td}>${esc(m.title)}</td><td ${td}>${['Tautologia','Contradição','Contingência'][m.cls]}</td></tr>`).join('')}</table>`;
  const impl=ms.find(m=>m.title==='P → Q'), implTxt=impl?`<p>Para a proposição P → Q: ${impl.rows.map(r=>`${labCombo(impl,r)} = ${labVF(r.vals[r.vals.length-1])}`).join('; ')}. A implicação é falsa somente na linha VF.</p>`:'';
  const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Aula prática</title><style>body{font-family:Arial;font-size:12pt;line-height:1.4}h1,h2,h3{font-family:Arial}</style></head><body>
  <h1 style="text-align:center">Aula prática: Analisando proposições com tabela verdade</h1>
  <p style="text-align:center">Disciplina: Lógica e Matemática Computacional<br>Unidade 4 · Aula 4: Aplicações da tabela verdade<br>${LAB.name?'Aluno(a): '+esc(LAB.name):''}</p>
  <h2>1 Objetivos</h2><p>Compreender a construção de tabelas-verdade para proposições simples e compostas; explorar os conceitos de operador de negação, implicação lógica e as classificações de tautologia, contradição e contingência; identificar propriedades e padrões lógicos em proposições.</p>
  <h2>2 Procedimentos</h2><p>Para cada proposição, listei todas as combinações de valores de verdade das proposições simples (2ⁿ linhas, começando por V), calculei o valor de cada operação em uma coluna e analisei a coluna final para classificar a proposição.</p>
  <h2>3 Resultados</h2>${sec}${implTxt}${LAB.q0.trim()?'<h3>Casos da implicação P → Q</h3><p>'+br(LAB.q0)+'</p>':''}<h3>Classificação das proposições</h3>${resumo}
  <h2>4 Avaliando os resultados</h2><p><b>1. Qual é a principal característica de uma tautologia?</b><br>${br(LAB.q1)}</p><p><b>2. Em quais condições uma implicação lógica P→Q é falsa?</b><br>${br(LAB.q2)}</p><p><b>3. Qual é o comportamento lógico da proposição (P∧Q)∨(¬P)?</b><br>${br(LAB.q3)}</p>
  <h2>5 Conclusão</h2><p>${br(LAB.concl)}</p>
  <h2>Referências</h2><p>BISPO FILHO, C. A. F.; CASTANHEIRA, L. B.; SOUZA FILHO, O. M. <b>Introdução à lógica matemática</b>. São Paulo: Cengage Learning, 2017.</p><p>FAJARDO, R. <b>Lógica matemática</b>. 1. ed. São Paulo: Edusp, 2017.</p><p>SANTOS, M. da S. dos et al. <b>Lógica computacional</b>. Grupo A, 2021.</p>
  </body></html>`;
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['﻿'+html],{type:'application/msword'})); a.download='Aula_pratica_tabela_verdade.doc'; document.body.appendChild(a); a.click(); a.remove(); toast('Arquivo gerado: abra no Word e revise.');
}
