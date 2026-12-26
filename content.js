// Conteúdo do DevQuest. Para adicionar missões, basta incluir objetos aqui.
// Tipos de desafio:
//  choice: {t:'choice', q, code?, o:[opções], a:índice, why}
//  order : {t:'order',  q, l:[linhas na ordem correta], why}
//  type  : {t:'type',   q, pre, rx:[regex], ex:'resposta exemplo', hint, why}
//  bug   : {t:'bug',    q, code:[linhas], a:índice da linha com bug, why}
/* ---------- ferramentas para problemas gerados (números sorteados a cada jogada) ---------- */
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuf = a => a.slice().sort(()=>Math.random()-.5);
const fct = n => n<=1 ? 1 : n*fct(n-1);
const Aa = (n,k) => fct(n)/fct(n-k);
const Cc = (n,k) => fct(n)/(fct(k)*fct(n-k));
const prodTerms = (n,k) => Array.from({length:k},(_,i)=>n-i).join(' · ');
const V = x => x ? 'V' : 'F';

/* Contagem: cada gerador produz um problema novo (contexto e números diferentes) */
const COUNT_GENS = [
 // arranjo simples
 {t:'num', gen:()=>{ const n=R(6,10), k=R(2,3), ans=Aa(n,k);
   const pos = k===2 ? 'o 1º e o 2º lugar' : 'o 1º, o 2º e o 3º lugar';
   return { q: pick([`Uma maratona tem ${n} atletas. De quantas formas podem ser preenchidos ${pos}?`,
                     `${n} tarefas diferentes disputam prioridade na sprint. De quantas formas escolher ${pos} da fila de prioridade?`]),
     ans, hint:'A ordem importa e ninguém repete: A(n,k) = n!/(n−k)!', why:`A(${n},${k}) = ${prodTerms(n,k)} = ${ans}. A cada posição sobra um candidato a menos.`, meta:{kind:'A',n,k} }; }},
 // permutação
 {t:'num', gen:()=>{ const n=R(4,7), ans=fct(n);
   return { q: pick([`Uma playlist tem ${n} músicas diferentes. De quantas ordens ela pode ser tocada, sem repetir nenhuma?`,
                     `Um pipeline tem ${n} etapas independentes e todas devem rodar, uma de cada vez. Quantas ordens de execução existem?`]),
     ans, hint:`Usamos todos os elementos: ${n}!`, why:`P(${n}) = ${n}! = ${prodTerms(n,n)} = ${ans}.`, meta:{kind:'P',n} }; }},
 // combinação
 {t:'num', gen:()=>{ const n=R(6,10), k=R(2,4), ans=Cc(n,k);
   return { q: pick([`Entre ${n} desenvolvedores, escolher ${k} para revisar um pull request (todos com a mesma função). Quantos grupos?`,
                     `Uma loja tem ${n} tipos de cabo e o cliente leva ${k} tipos diferentes. Quantas escolhas possíveis?`]),
     ans, hint:'A ordem NÃO importa: C(n,k) = n!/(k!(n−k)!)', why:`C(${n},${k}) = A(${n},${k})/${k}! = ${Aa(n,k)}/${fct(k)} = ${ans}.`, meta:{kind:'C',n,k} }; }},
 // arranjo com repetição
 {t:'num', gen:()=>{ const n=R(3,6), p=R(3,4), ans=n**p;
   return { q: pick([`Um código de acesso tem ${p} símbolos, cada um escolhido entre ${n} símbolos possíveis (pode repetir). Quantos códigos existem?`,
                     `Um cadeado tem ${p} rodas, e cada roda tem ${n} posições. Quantas combinações do cadeado existem?`]),
     ans, hint:'Cada posição tem n escolhas: n^p', why:`AR(${n},${p}) = ${n}^${p} = ${ans}.`, meta:{kind:'AR',n,p} }; }},
 // anagramas com palavras novas
 {t:'num', gen:()=>{ const w=pick(['PYTHON','DOCKER','GITHUB','LINUX','BANCO','NODE','CLOUD']), ans=fct(w.length);
   return { q:`Quantos anagramas tem a palavra ${w}? (todas as letras são diferentes)`, ans, hint:`${w.length} letras distintas: ${w.length}!`,
     why:`P(${w.length}) = ${w.length}! = ${ans}.`, meta:{kind:'W',w} }; }},
 // torneio: n-1 partidas
 {t:'num', gen:()=>{ const n=R(5,30), ans=n-1;
   return { q:`Um torneio de eliminação simples tem ${n} participantes (quando sobra um jogador, ele avança direto). Quantas partidas são necessárias até sair o campeão?`,
     ans, hint:'Cada partida elimina exatamente 1 jogador.', why:`Precisamos eliminar ${n-1} jogadores, e cada partida elimina um: ${n-1} partidas.`, meta:{kind:'E',n} }; }},
 // todos contra todos: C(n,2)
 {t:'num', gen:()=>{ const n=R(4,12), ans=Cc(n,2);
   return { q: pick([`Em um campeonato de pontos corridos com ${n} times, todos jogam contra todos uma única vez. Quantos jogos há?`,
                     `Uma rede tem ${n} computadores e cada par de computadores é ligado por um cabo. Quantos cabos são necessários?`]),
     ans, hint:'Cada jogo/cabo é um PAR sem ordem: C(n,2)', why:`C(${n},2) = ${n}·${n-1}/2 = ${ans}. (A–B é o mesmo que B–A.)`, meta:{kind:'C',n,k:2} }; }},
 // relação A = C · k!
 {t:'num', gen:()=>{ const n=R(5,9), k=R(2,3), A=Aa(n,k), ans=Cc(n,k);
   return { q:`Sabendo que A(${n},${k}) = ${A}, calcule C(${n},${k}) sem refazer os fatoriais.`, ans, hint:'C = A / k!', why:`C = A/k! = ${A}/${fct(k)} = ${ans}. Cada grupo foi contado k! vezes pelo arranjo.`, meta:{kind:'C',n,k} }; }},
 // princípio multiplicativo com combinações
 {t:'num', gen:()=>{ const a=R(4,6), b=R(3,5), k1=R(2,3), ans=Cc(a,k1)*Cc(b,2);
   return { q:`Uma equipe de suporte tem ${a} analistas e ${b} estagiários. Formar um grupo de plantão com ${k1} analistas e 2 estagiários. Quantos grupos diferentes?`,
     ans, hint:'Escolha os analistas, escolha os estagiários e multiplique.', why:`C(${a},${k1}) · C(${b},2) = ${Cc(a,k1)} · ${Cc(b,2)} = ${ans}.`, meta:{kind:'M',a,b,k1} }; }}
];

/* Qual técnica usar? Cenários novos, com opções embaralhadas a cada vez */
const TECH_WHY = {
 'Combinação':'A ordem não importa: o que vale é QUEM entra no grupo. Use C(n,k).',
 'Arranjo':'Escolhemos só alguns elementos e a ordem/posição importa. Use A(n,k).',
 'Permutação':'Usamos TODOS os elementos e só muda a ordem. Use P(n) = n!.'
};
const TECH_SCN = [
 ['Escolher 3 dos 12 servidores para manutenção (todos recebem a mesma tarefa).','Combinação'],
 ['Definir quais 3 de 8 tickets serão a prioridade 1, 2 e 3.','Arranjo'],
 ['Ordenar todos os 6 módulos de um sistema para definir a ordem de deploy.','Permutação'],
 ['Escolher um comitê de 4 alunos entre 9, sem cargos.','Combinação'],
 ['Atribuir os cargos de presidente, vice e secretário entre 7 candidatos.','Arranjo'],
 ['Embaralhar as 5 etapas de um tutorial em todas as ordens possíveis.','Permutação'],
 ['Escolher 2 sabores de sorvete entre 6 para uma taça.','Combinação'],
 ['Definir a ordem de largada de 8 pilotos.','Permutação']
];
const TECH_CH = TECH_SCN.map(([txt,tec]) => ({ t:'choice', q:'Qual técnica de contagem se aplica? ' + txt,
  gen:()=>{ const o = shuf(['Combinação','Arranjo','Permutação','Arranjo com repetição']); return { o, a:o.indexOf(tec), why: tec+': '+TECH_WHY[tec] }; } }));

/* Mais geradores: fatorial, alocações em duas etapas e formação de duelos */
const FACT_GEN = { t:'num', gen:()=>{ const n=R(4,8); return { q:`Calcule ${n}! (${n} fatorial).`, ans:fct(n), hint:prodTerms(n,n), why:`${n}! = ${prodTerms(n,n)} = ${fct(n)}.`, meta:{kind:'A',n,k:n} }; }};
const ALLOC_GEN = { t:'num', gen:()=>{ const n=R(5,7), ans=Aa(n,2)*Aa(n-2,2);
  return { q:`Uma equipe tem ${n} pessoas. Os projetos X e Y precisam de 2 pessoas cada (as pessoas de um projeto não vão ao outro) e, dentro de cada projeto, a ordem importa porque os dois papéis são distintos. Quantas alocações existem para X e Y?`,
    ans, hint:'Primeiro X: A(n,2). Depois Y, com as que sobraram: A(n−2,2). Multiplique.', why:`A(${n},2) · A(${n-2},2) = ${Aa(n,2)} · ${Aa(n-2,2)} = ${ans}.`, meta:{kind:'AL',n} }; }};
const ALLOC_C_GEN = { t:'num', gen:()=>{ const n=R(5,7), ans=Cc(n,2)*Cc(n-2,2);
  return { q:`Mesma equipe de ${n} pessoas e os projetos X e Y com 2 pessoas cada, mas agora a ordem dentro de cada projeto NÃO importa (os papéis são iguais). Quantas alocações existem?`,
    ans, hint:'Sem ordem: combinações em sequência. C(n,2) · C(n−2,2).', why:`C(${n},2) · C(${n-2},2) = ${Cc(n,2)} · ${Cc(n-2,2)} = ${ans}.`, meta:{kind:'ALC',n} }; }};
const PAIR_SEQ_GEN = { t:'num', gen:()=>{ const n=pick([4,6,8]); let ans=1; const parts=[]; for(let m=n;m>=2;m-=2){ ans*=Cc(m,2); parts.push(`C(${m},2)=${Cc(m,2)}`); }
  return { q:`${n} equipes disputam a 1ª rodada de um campeonato em ${n/2} duelos. De quantas maneiras formar os duelos contando-os em sequência (duelo 1, duelo 2, ...), sem importar a ordem dentro de cada duelo?`,
    ans, hint:'Escolha os pares um a um, com combinações, e multiplique.', why:`${parts.join(' · ')} → produto = ${ans}.`, meta:{kind:'PS',n} }; }};
const PAIR_UNO_GEN = { t:'num', gen:()=>{ const n=pick([4,6,8]); let seq=1; for(let m=n;m>=2;m-=2) seq*=Cc(m,2); const k=n/2, ans=seq/fct(k);
  return { q:`${n} equipes formam ${k} duelos na 1ª rodada. Agora a ordem dos duelos NÃO importa, só quem enfrenta quem. De quantas maneiras? (divida a contagem em sequência por ${k}!)`,
    ans, hint:`Contagem em sequência ÷ ${k}!`, why:`Em sequência são ${seq}; cada conjunto de duelos foi contado ${k}! = ${fct(k)} vezes. ${seq}/${fct(k)} = ${ans}.`, meta:{kind:'PU',n} }; }};
const TECH_SCN2 = [
 ['Escolher 4 dos 10 dados de teste para uma bateria rápida (todos com o mesmo peso).','Combinação'],
 ['Definir a ordem de apresentação de todos os 5 grupos do seminário.','Permutação'],
 ['Escolher o líder e o vice-líder de uma equipe de 9 pessoas.','Arranjo'],
 ['Selecionar 3 dos 7 revisores para avaliar um artigo (sem funções diferentes).','Combinação'],
 ['Organizar os 4 andares de um prédio em ordem de inspeção, visitando todos.','Permutação'],
 ['Atribuir 1º, 2º e 3º prêmios entre 11 inscritos.','Arranjo']
];
const TECH2_CH = TECH_SCN2.map(([txt,tec]) => ({ t:'choice', q:'Qual técnica de contagem se aplica? ' + txt,
  gen:()=>{ const o = shuf(['Combinação','Arranjo','Permutação','Arranjo com repetição']); return { o, a:o.indexOf(tec), why: tec+': '+TECH_WHY[tec] }; } }));

/* Conjuntos: geradores com conjuntos sorteados a cada jogada */
const rs = (min,max,k) => { const p=[]; for(let i=min;i<=max;i++) p.push(i); return shuf(p).slice(0,k).sort((a,b)=>a-b); };
const fs = s => s.length ? '{' + s.join(', ') + '}' : '∅';
const sU = (a,b) => [...new Set(a.concat(b))].sort((x,y)=>x-y);
const sI = (a,b) => a.filter(x=>b.includes(x));
const sD = (a,b) => a.filter(x=>!b.includes(x));
const sX = (a,b) => sU(sD(a,b), sD(b,a));
const SET_OPS = { union:['A ∪ B',sU], inter:['A ∩ B',sI], diffAB:['A − B',sD], diffBA:['B − A',(a,b)=>sD(b,a)], sym:['A Δ B',sX] };
const SET_WHY = {
 union:'A união reúne os elementos que estão em A ou em B (ou nos dois), sem repetir.',
 inter:'A interseção guarda só os elementos comuns aos dois conjuntos.',
 diffAB:'A − B são os elementos de A que NÃO estão em B.',
 diffBA:'B − A são os elementos de B que NÃO estão em A.',
 sym:'A diferença simétrica reúne os elementos que estão em exatamente um dos conjuntos: (A − B) ∪ (B − A).'
};
const twoSets = () => { let A,B; do { A=rs(1,9,R(3,5)); B=rs(1,9,R(3,5)); } while(!(sI(A,B).length && sD(A,B).length && sD(B,A).length)); return [A,B]; };
const SET_OP_GEN = key => ({ t:'choice', gen:()=>{
  const [A,B]=twoSets(), [lab,fn]=SET_OPS[key], right=fs(fn(A,B)), pool=[];
  Object.entries(SET_OPS).forEach(([k,[,f]])=>{ if(k!==key){ const x=fs(f(A,B)); if(x!==right && !pool.includes(x)) pool.push(x); } });
  const wrong = shuf(pool).slice(0,3);
  while(wrong.length<3){ const x=fs(rs(1,9,R(2,4))); if(x!==right && !wrong.includes(x)) wrong.push(x); }
  const o = shuf([right,...wrong]);
  return { q:`Dados A = ${fs(A)} e B = ${fs(B)}, qual é ${lab}?`, o, a:o.indexOf(right), why:`${lab} = ${right}. ${SET_WHY[key]}`, meta:{set:key,A,B} }; }});
const SET_COMP_GEN = { t:'choice', gen:()=>{
  const n=R(8,10), U=Array.from({length:n},(_,i)=>i+1), A=rs(1,n,R(3,5)), comp=sD(U,A), right=fs(comp), wrong=[];
  [fs(A), fs(comp.slice(1)), fs(sU(comp,[A[0]])), fs(sD(U,[A[0]]))].forEach(x=>{ if(x!==right && !wrong.includes(x)) wrong.push(x); });
  while(wrong.length<3){ const x=fs(rs(1,n,R(2,5))); if(x!==right && !wrong.includes(x)) wrong.push(x); }
  const o = shuf([right,...wrong.slice(0,3)]);
  return { q:`Seja U = ${fs(U)} e A = ${fs(A)}. Qual é o complemento A′ (os elementos de U que não estão em A)?`, o, a:o.indexOf(right), why:`A′ = U − A = ${right}.`, meta:{comp:true,n,A} }; }};
const COMPN_GEN = { t:'num', gen:()=>{ const u=R(30,80), a=R(8,25);
  return { q:`Em um universo U com ${u} elementos, o conjunto A tem ${a}. Quantos elementos tem o complemento A′?`, ans:u-a, hint:'|A′| = |U| − |A|', why:`|A′| = ${u} − ${a} = ${u-a}.`, meta:{compn:[u,a]} }; }};
const IE_CTX = [
 ['estudam Python','estudam Java','estudam as duas linguagens','estudam pelo menos uma das duas'],
 ['usam o app','usam o site','usam os dois','usam pelo menos um dos dois'],
 ['têm certificado AWS','têm certificado Azure','têm os dois certificados','têm pelo menos um certificado']
];
const IE_GEN = { t:'num', gen:()=>{
  const c=pick(IE_CTX), x=R(12,25), y=R(10,20), z=R(3,Math.min(x,y)-3), v=pick(['union','onlyA','neither']);
  const base=`Em um grupo, ${x} pessoas ${c[0]}, ${y} ${c[1]} e ${z} ${c[2]}.`;
  if(v==='union') return { q:`${base} Quantas pessoas ${c[3]}?`, ans:x+y-z, hint:'|A ∪ B| = |A| + |B| − |A ∩ B|', why:`Somar ${x} + ${y} conta os ${z} que estão nos dois duas vezes. |A ∪ B| = ${x} + ${y} − ${z} = ${x+y-z}.`, meta:{ie:v,x,y,z} };
  if(v==='onlyA') return { q:`${base} Quantas pessoas ${c[0]}, mas não ${c[1]}?`, ans:x-z, hint:'|A − B| = |A| − |A ∩ B|', why:`Do total de A (${x}) tiramos os ${z} que também estão em B: ${x} − ${z} = ${x-z}.`, meta:{ie:v,x,y,z} };
  const t=x+y-z+R(2,8);
  return { q:`${base} O grupo tem ${t} pessoas no total. Quantas ficam de fora (em nenhum dos dois grupos)?`, ans:t-(x+y-z), hint:'Total − |A ∪ B|', why:`Em pelo menos um grupo: ${x} + ${y} − ${z} = ${x+y-z}. Fora: ${t} − ${x+y-z} = ${t-(x+y-z)}.`, meta:{ie:v,x,y,z,t} }; }};
const SUBSET_GEN = { t:'num', gen:()=>{ const n=R(2,6);
  return { q:`Quantos subconjuntos (contando ∅ e o próprio conjunto) tem um conjunto com ${n} elementos?`, ans:2**n, hint:'Cada elemento entra ou não entra: 2 escolhas por elemento.', why:`2^${n} = ${2**n}. É o mesmo que C(${n},0) + C(${n},1) + ... + C(${n},${n}).`, meta:{subsets:n} }; }};
const CARD_GEN = { t:'num', gen:()=>{ let L; do { L=Array.from({length:R(6,9)},()=>R(1,9)); } while(new Set(L).size===L.length);
  const d=[...new Set(L)].sort((a,b)=>a-b);
  return { q:`Quantos elementos tem o conjunto {${L.join(', ')}}? (lembre: conjuntos não repetem elementos)`, ans:d.length, hint:'Conte só os valores diferentes.', why:`Sem repetições o conjunto é ${fs(d)}, com ${d.length} elementos.`, meta:{card:L} }; }};

/* Teoria dos conjuntos: propriedades, conjuntos numéricos, quantificadores e subconjuntos */
const rng = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const PROP_MK = () => { const a=R(-2,5), b=a+R(3,6), ls=Math.random()<.5, us=Math.random()<.5;
  return { a, b, ls, us, lst:(l,u)=>rng(a,b).filter(x=>(l?x>a:x>=a)&&(u?x<b:x<=b)) }; };
const propTxt = (a,b,ls,us) => `{x | x é inteiro e ${a} ${ls?'<':'≤'} x ${us?'<':'≤'} ${b}}`;
const PROP_GEN = { t:'choice', gen:()=>{ const p=PROP_MK(), right=fs(p.lst(p.ls,p.us)), wrong=[];
  [[!p.ls,p.us],[p.ls,!p.us],[!p.ls,!p.us]].forEach(([l,u])=>{ const x=fs(p.lst(l,u)); if(x!==right && !wrong.includes(x)) wrong.push(x); });
  const o=shuf([right,...wrong]);
  return { q:`Qual lista corresponde ao conjunto ${propTxt(p.a,p.b,p.ls,p.us)}?`, o, a:o.indexOf(right), why:`O sinal "<" exclui a extremidade e "≤" a inclui. O conjunto é ${right}.`, meta:{prop:[p.a,p.b,p.ls,p.us]} }; }};
const PROP_CARD_GEN = { t:'num', gen:()=>{ const p=PROP_MK(), L=p.lst(p.ls,p.us);
  return { q:`Quantos elementos tem o conjunto ${propTxt(p.a,p.b,p.ls,p.us)}? (cardinalidade)`, ans:L.length, hint:'Liste os inteiros que satisfazem as duas desigualdades.', why:`O conjunto é ${fs(L)}, então a cardinalidade é ${L.length}.`, meta:{pcard:[p.a,p.b,p.ls,p.us]} }; }};

const NUM_ITEMS = [
 ['12','N','é um natural (inteiro não negativo)'], ['0','N','neste material o zero pertence aos naturais'], ['√49','N','√49 = 7, que é natural'],
 ['−7','Z','é inteiro negativo'], ['−15','Z','é inteiro negativo'], ['−√16','Z','−√16 = −4, inteiro negativo'],
 ['3/5','Q','é uma fração'], ['−2/3','Q','é uma fração'], ['0,25','Q','0,25 = 1/4, decimal exato'], ['0,666...','Q','dízima periódica: 0,666... = 2/3'],
 ['√2','I','é raiz não exata: dízima não periódica'], ['√7','I','é raiz não exata'], ['π','I','dízima não periódica'], ['−√3','I','é raiz não exata (negativa)']
];
const NUM_OPTS = ['N (naturais)','Z (inteiros)','Q (racionais)','I (irracionais)'];
const NUMSET_GEN = { t:'choice', gen:()=>{ const [v,s,why]=pick(NUM_ITEMS), i='NZQI'.indexOf(s);
  return { q:`Qual é o MENOR destes conjuntos numéricos que contém o número ${v}? (lembre: N ⊂ Z ⊂ Q, e I fica fora de Q)`, o:NUM_OPTS, a:i, why:`${v}: ${why}. Menor conjunto: ${NUM_OPTS[i]}.`, meta:{numset:[v,s]} }; }};

const isPrime = n => n>1 && Array.from({length:Math.max(n-2,0)},(_,i)=>i+2).every(d=>n%d);
const QPROPS = [['x é par',x=>x%2===0],['x é ímpar',x=>x%2===1],['x > 5',x=>x>5],['x é primo',isPrime],['x é múltiplo de 3',x=>x%3===0],['x < 10',x=>x<10]];
const QUANT_GEN = { t:'choice', gen:()=>{ const S=rs(1,12,R(3,5)), [pt,pf]=pick(QPROPS), all=Math.random()<.5, ok=all?S.every(pf):S.some(pf);
  const wit=S.filter(pf), cex=S.filter(x=>!pf(x)); let why;
  if(all) why = ok ? `Todos os elementos de ${fs(S)} satisfazem a propriedade, então o ∀ é verdadeiro.` : `Contraexemplo: ${pt.replace(/^x/,cex[0])}? Não. Basta um contraexemplo para o ∀ ser falso.`;
  else why = ok ? `Basta um exemplo: ${wit[0]} satisfaz a propriedade, então o ∃ é verdadeiro.` : `Nenhum elemento de ${fs(S)} satisfaz a propriedade, então o ∃ é falso.`;
  return { q:`Seja A = ${fs(S)}. A afirmação "${all?'∀':'∃'} x ∈ A, ${pt}" é...`, o:['Verdadeira','Falsa'], a:ok?0:1, why, meta:{quant:{S,pt,all}} }; }};

const SUB_GEN = { t:'choice', gen:()=>{ const A=rs(1,9,R(4,6)), yes=Math.random()<.5; let B;
  if(yes){ B=A.filter(()=>Math.random()<.6); if(!B.length) B=[A[0]]; if(B.length===A.length) B=A.slice(0,-1); }
  else { B=sU(A.filter(()=>Math.random()<.5), [pick(sD(rng(1,9),A))]); }
  const ok=B.every(x=>A.includes(x));
  return { q:`Sejam A = ${fs(A)} e B = ${fs(B)}. Vale B ⊆ A?`, o:['Sim','Não'], a:ok?0:1, why: ok ? 'Todo elemento de B também está em A.' : `${sD(B,A).join(', ')} está em B, mas não em A.`, meta:{sub:[A,B]} }; }};
const SUBSET_APP_GEN = { t:'num', gen:()=>{ const n=R(3,9), ctx=pick(['permissões opcionais que o usuário pode ativar ou não','filtros que podem estar ligados ou desligados','recursos (feature flags) que podem estar ativos ou não']);
  return { q:`Um app tem ${n} ${ctx}. Cada configuração é um subconjunto dos itens ativos (inclusive nenhum e todos). Quantas configurações existem?`, ans:2**n, hint:'Cada item tem 2 estados: ativo ou não. 2^n.', why:`2^${n} = ${2**n} configurações (subconjuntos).`, meta:{subsets:n} }; }};
const SUB_K_GEN = { t:'num', gen:()=>{ const n=R(4,7), v=pick(['proper','nonempty','exact']);
  if(v==='proper') return { q:`Quantos subconjuntos PRÓPRIOS (diferentes do próprio conjunto, contando o ∅) tem um conjunto com ${n} elementos?`, ans:2**n-1, hint:'Total 2^n, menos o próprio conjunto.', why:`2^${n} = ${2**n}; retirando o próprio conjunto sobram ${2**n-1}.`, meta:{subk:[n,'proper']} };
  if(v==='nonempty') return { q:`Quantos subconjuntos NÃO VAZIOS tem um conjunto com ${n} elementos?`, ans:2**n-1, hint:'Total 2^n, menos o ∅.', why:`2^${n} = ${2**n}; retirando o ∅ sobram ${2**n-1}.`, meta:{subk:[n,'nonempty']} };
  const k=R(1,n-1);
  return { q:`Quantos subconjuntos com EXATAMENTE ${k} elementos tem um conjunto com ${n} elementos?`, ans:Cc(n,k), hint:'Escolher k elementos, sem ordem: C(n,k).', why:`C(${n},${k}) = ${Cc(n,k)}. A soma das linhas C(${n},0) + ... + C(${n},${n}) dá 2^${n}.`, meta:{subk:[n,'exact',k]} }; }};

/* Álgebra de conjuntos: operações com cardinalidade e problemas de diagrama de Venn (2 e 3 conjuntos) */
const RANGE_Q = { union:['A ∪ B','|A ∪ B|'], inter:['A ∩ B','|A ∩ B|'], diffAB:['A − B','|A − B|'], sym:['A Δ B','|A Δ B|'] };
const RANGE_HINT = { union:'|A ∪ B| = |A| + |B| − |A ∩ B|', inter:'Conte os elementos que aparecem nos dois conjuntos.', diffAB:'|A − B| = |A| − |A ∩ B|', sym:'|A Δ B| = |A| + |B| − 2·|A ∩ B|' };
const RANGE_GEN = key => ({ t:'num', gen:()=>{
  const a=R(1,10), la=R(5,8), off=R(2,la-2), lb=R(la-off+2,la-off+5), A=rng(a,a+la-1), B=rng(a+off,a+off+lb-1);
  const r = { union:sU(A,B).length, inter:sI(A,B).length, diffAB:sD(A,B).length, sym:sX(A,B).length };
  return { q:`Sejam A = ${fs(A)} e B = ${fs(B)}. Quantos elementos tem ${RANGE_Q[key][0]}? (calcule ${RANGE_Q[key][1]})`, ans:r[key], hint:RANGE_HINT[key],
    why:`|A| = ${A.length}, |B| = ${B.length} e |A ∩ B| = ${r.inter}. Então ${RANGE_Q[key][1]} = ${r[key]}.`, meta:{rop:[A,B,key]} }; }});
const SYMCARD_GEN = { t:'num', gen:()=>{ const z=R(3,9), x=z+R(3,10), y=z+R(3,10), ans=x+y-2*z;
  return { q:`|A| = ${x}, |B| = ${y} e |A ∩ B| = ${z}. Quantos elementos tem A Δ B (os que estão em exatamente um dos conjuntos)?`, ans, hint:'(A − B) ∪ (B − A): some os dois pedaços.', why:`|A − B| = ${x} − ${z} = ${x-z} e |B − A| = ${y} − ${z} = ${y-z}. Total: ${x-z} + ${y-z} = ${ans}.`, meta:{symc:[x,y,z]} }; }};

const TWO_CTX = [['inglês','espanhol','estudam','estudam os dois idiomas'],['futebol','basquete','gostam de','gostam dos dois esportes'],['Python','Java','conhecem','conhecem as duas linguagens'],['Android','iOS','desenvolvem para','desenvolvem para as duas plataformas']];
const TWO_GEN = { t:'num', gen:()=>{
  const [X,Y,vb,bo]=pick(TWO_CTX), z=R(8,35), a=z+R(20,120), b=z+R(15,110), n=R(10,60), T=a+b-z+n, v=pick(['onlyA','onlyB','one','either','neither','x']);
  const head = `Entre ${T} pessoas, ${a} ${vb} ${X}, ${b} ${vb} ${Y}`;
  const m={onlyA:{ans:a-z,hint:'|A| − |A ∩ B|'},onlyB:{ans:b-z,hint:'|B| − |A ∩ B|'},one:{ans:a+b-2*z,hint:'só A + só B'},either:{ans:a+b-z,hint:'|A ∪ B| = |A| + |B| − |A ∩ B|'},neither:{ans:T-(a+b-z),hint:'Total − |A ∪ B|'},x:{ans:z,hint:'(a − X) + X + (b − X) + nenhum = total'}}[v];
  let q, why;
  if(v==='x'){ q=`${head}, e ${n} não ${vb} nenhum dos dois. Quantas ${bo}?`; why=`Com X na interseção: (${a} − X) + X + (${b} − X) + ${n} = ${T} → ${a+b+n} − X = ${T} → X = ${a+b+n} − ${T} = ${z}.`; }
  else { const base=`${head} e ${z} ${bo}.`; const reg=`Só ${X}: ${a-z}; só ${Y}: ${b-z}; os dois: ${z}.`;
    if(v==='onlyA'){ q=`${base} Quantas ${vb} somente ${X}?`; why=`Somente ${X} = ${a} − ${z} = ${a-z}.`; }
    if(v==='onlyB'){ q=`${base} Quantas ${vb} somente ${Y}?`; why=`Somente ${Y} = ${b} − ${z} = ${b-z}.`; }
    if(v==='one'){ q=`${base} Quantas ${vb} exatamente um dos dois?`; why=`${reg} Exatamente um: ${a-z} + ${b-z} = ${a+b-2*z}.`; }
    if(v==='either'){ q=`${base} Quantas ${vb} ${X} ou ${Y} (pelo menos um)?`; why=`${reg} União: ${a-z} + ${z} + ${b-z} = ${a+b-z}.`; }
    if(v==='neither'){ q=`${base} Quantas não ${vb} nenhum dos dois?`; why=`${reg} Em algum: ${a+b-z}. Nenhum: ${T} − ${a+b-z} = ${T-(a+b-z)}.`; } }
  return { q, ans:m.ans, hint:m.hint, why, meta:{two:{a,b,z,n,T,v}} }; }};

const THREE_CTX = [['jornal A','jornal B','jornal C','leem','lê'],['serviço A','serviço B','serviço C','assinam','assina']];
const THREE_GEN = { t:'num', gen:()=>{
  const [X,Y,Z,vb,vs]=pick(THREE_CTX), t=R(6,30), oA=R(15,60), oB=R(15,60), oC=R(15,60), pAB=R(6,30), pBC=R(6,30), pAC=R(6,30), v=pick(['onlyA','one','two','union','none']);
  const A=oA+pAB+pAC+t, B=oB+pAB+pBC+t, C=oC+pAC+pBC+t, AB=pAB+t, BC=pBC+t, AC=pAC+t, uni=oA+oB+oC+pAB+pBC+pAC+t, N=uni+R(15,60);
  const head=`Uma pesquisa com ${N} pessoas mostrou que ${A} ${vb} o ${X}, ${B} o ${Y}, ${C} o ${Z}; ${AB} ${vb} ${X.slice(-1)} e ${Y.slice(-1)}, ${BC} ${vb} ${Y.slice(-1)} e ${Z.slice(-1)}, ${AC} ${vb} ${X.slice(-1)} e ${Z.slice(-1)} (contando quem ${vs} os três); e ${t} ${vb} os três.`;
  const reg=`Só A∩B = ${AB} − ${t} = ${pAB}; só B∩C = ${BC} − ${t} = ${pBC}; só A∩C = ${AC} − ${t} = ${pAC}. Só A = ${A} − ${pAB} − ${pAC} − ${t} = ${oA}; só B = ${oB}; só C = ${oC}.`;
  const R_={onlyA:[`Quantas ${vb} apenas o ${X}?`,oA,reg],one:[`Quantas ${vb} apenas um dos três?`,oA+oB+oC,`${reg} Apenas um: ${oA} + ${oB} + ${oC} = ${oA+oB+oC}.`],two:[`Quantas ${vb} exatamente dois?`,pAB+pBC+pAC,`${reg} Exatamente dois: ${pAB} + ${pBC} + ${pAC} = ${pAB+pBC+pAC}.`],union:[`Quantas ${vb} pelo menos um dos três?`,uni,`${reg} Soma de todas as regiões = ${uni}.`],none:[`Quantas NÃO ${vb} nenhum dos três?`,N-uni,`${reg} Em algum: ${uni}. Nenhum: ${N} − ${uni} = ${N-uni}.`]}[v];
  return { q:`${head} ${R_[0]}`, ans:R_[1], hint:'Comece pela interseção dos três e vá subtraindo para achar cada região.', why:R_[2], meta:{three:{o:[oA,oB,oC],p:[pAB,pBC,pAC],t,N,v}} }; }};

const DB_GEN = { t:'num', gen:()=>{
  const z=R(5,20), a=z+R(5,30), b=z+R(10,50), U=a+b-z, v=pick(['B','onlyB','onlyA','union','unionall','except']);
  const cmd=`${U} comandos distintos no total, sendo que ${a} buscam no banco A e ${z} buscam nos dois bancos (A e B)`;
  const m={
   B:[`O app tem ${cmd}. Quantos comandos buscam no banco B?`,b,'|A ∪ B| = |A| + |B| − |A ∩ B|',`${U} = ${a} + |B| − ${z} → |B| = ${U} − ${a} + ${z} = ${b}.`],
   onlyB:[`O app tem ${cmd}. Quantos buscam SOMENTE no banco B?`,U-a,'Total − |A|',`Quem não busca em A busca só em B: ${U} − ${a} = ${U-a}.`],
   onlyA:[`O app tem ${cmd}. Quantos buscam SOMENTE no banco A?`,a-z,'|A| − |A ∩ B|',`${a} − ${z} = ${a-z}.`],
   union:[`Duas consultas SQL retornam ${a} e ${b} linhas, e ${z} linhas são idênticas nas duas. Quantas linhas devolve A UNION B?`,a+b-z,'UNION elimina duplicatas: |A ∪ B|',`${a} + ${b} − ${z} = ${a+b-z}.`],
   unionall:[`Duas consultas SQL retornam ${a} e ${b} linhas, e ${z} linhas são idênticas nas duas. Quantas linhas devolve A UNION ALL B?`,a+b,'UNION ALL não remove duplicatas','UNION ALL só empilha as linhas: '+a+' + '+b+' = '+(a+b)+' (as '+z+' repetidas aparecem duas vezes).'],
   except:[`Duas consultas SQL retornam ${a} e ${b} linhas, e ${z} linhas são idênticas nas duas. Quantas linhas devolve A EXCEPT B?`,a-z,'A EXCEPT B = A − B',`${a} − ${z} = ${a-z}.`]
  }[v];
  return { q:m[0], ans:m[1], hint:m[2], why:m[3], meta:{db:{a,b,z,U,v}} }; }};

/* Aplicações de teoria dos conjuntos: Venn interativo, complemento relativo, produto cartesiano, códigos binários */
const vOpSym = { u:'∪', i:'∩', d:'−', s:'Δ' };
const vLab = (t,top) => { if(typeof t==='string') return t; const [op,x,y]=t;
  if(op==='c') return (typeof x==='string' ? x : '('+vLab(x,true)+')') + '′';
  const s=`${vLab(x)} ${vOpSym[op]} ${vLab(y)}`; return top ? s : '('+s+')'; };
const vEval = (t,env) => { if(typeof t==='string') return env[t]; const [op,x,y]=t, a=vEval(x,env); if(op==='c') return !a;
  const b=vEval(y,env); return op==='u' ? (a||b) : op==='i' ? (a&&b) : op==='d' ? (a&&!b) : (a!==b); };
const vCodes = n => Array.from({length:1<<n},(_,i)=>i.toString(2).padStart(n,'0'));
const vennCh = (n,t) => { const env=bits=>n===2?{A:bits[0],B:bits[1]}:{A:bits[0],B:bits[1],C:bits[2]};
  const f=(...bits)=>!!vEval(t,env(bits)), lab=vLab(t,true), codes=vCodes(n).filter(c=>f(...c.split('').map(b=>b==='1')));
  return { t:'venn', n, tree:t, f, q:`Sombreie no diagrama a região que representa ${lab}.`, hint:'Cada região tem um código: 1 = dentro do conjunto, 0 = fora.', why:`${lab} corresponde às regiões ${codes.join(', ')||'(nenhuma)'}.` }; };
const V2 = [ ['u','A','B'], ['i','A','B'], ['d','A','B'], ['d','B','A'], ['s','A','B'], ['c',['u','A','B']], ['c',['i','A','B']], ['i',['c','A'],'B'], ['c','A'], ['u',['c','A'],'B'] ];
const V3 = [ ['i',['i','A','B'],'C'], ['u','A',['i','B','C']], ['i',['u','A','B'],'C'], ['d','A',['u','B','C']], ['d',['i','A','B'],'C'], ['u',['i','A','B'],'C'], ['i','A',['c',['i','B','C']]], ['d',['u','A','B'],'C'], ['i',['u','B','C'],['c','A']], ['s','A','B'] ];
const VENN_GEN = n => ({ t:'venn', gen:()=>vennCh(n, pick(n===2?V2:V3)) });
const TABLE3_GEN = { t:'table', gen:()=>{ const tr=pick(V3), lab=vLab(tr,true);
  return { q:`Complete a tabela-verdade de x ∈ ${lab} (linhas na ordem binária 000, 001, ..., 111; F = 0 e V = 1).`, vars:['x∈A','x∈B','x∈C'], f:`x ∈ ${lab}`, fn:(a,b,c)=>!!vEval(tr,{A:a,B:b,C:c}), fFirst:true,
    hint:'Avalie por partes: resolva os parênteses primeiro.', why:`Em cada linha, V significa "x pertence". ${lab} é verdadeiro nas linhas em que a região correspondente está dentro da expressão.`, meta:{tab3:tr} }; }};

const COMP_REL_GEN = { t:'choice', gen:()=>{ const A=rs(1,12,R(6,9)); let B; do { B=A.filter(()=>Math.random()<.5); } while(B.length<2 || B.length>A.length-2);
  const right=fs(sD(A,B)), wrong=[]; [fs(B), fs(A), fs(sD(A,B).slice(1)), fs(sU(sD(A,B),[B[0]]))].forEach(x=>{ if(x!==right && !wrong.includes(x)) wrong.push(x); });
  while(wrong.length<3){ const x=fs(rs(1,12,R(2,5))); if(x!==right && !wrong.includes(x)) wrong.push(x); }
  const o=shuf([right,...wrong.slice(0,3)]);
  return { q:`Sejam A = ${fs(A)} e B = ${fs(B)}, com B ⊆ A. Qual é o complemento de B em relação a A (isto é, A − B)?`, o, a:o.indexOf(right), why:`O complemento de B em relação a A é A − B = ${right}: os elementos de A que NÃO estão em B.`, meta:{crel:[A,B]} }; }};
const COMP_EXIST_GEN = { t:'choice', gen:()=>{ const A=rs(1,10,R(4,6)), yes=Math.random()<.5; let B;
  if(yes){ B=A.filter(()=>Math.random()<.6); if(B.length<2) B=A.slice(0,2); if(B.length===A.length) B=A.slice(0,-1); }
  else { B=sU(A.filter(()=>Math.random()<.5), [pick(sD(rng(1,10),A))]); }
  const ok=B.every(x=>A.includes(x));
  return { q:`Sejam A = ${fs(A)} e B = ${fs(B)}. É possível determinar o complemento de B em relação a A?`, o:['Sim: B ⊆ A','Não: B não é subconjunto de A'], a:ok?0:1,
    why: ok ? 'Todo elemento de B está em A, então B ⊆ A e o complemento A − B existe.' : `${sD(B,A).join(', ')} está em B mas não em A: B não é subconjunto de A, e o complemento de B em relação a A não está definido.`, meta:{cexist:[A,B]} }; }};

const PROD_CARD_GEN = { t:'num', gen:()=>{ const k=pick([2,2,3]), sz=Array.from({length:k},()=>R(2,7)), ans=sz.reduce((a,b)=>a*b,1), [x,y,z]=sz; let q;
  if(k===3) q=`Uma senha é formada por um elemento de A (${x} opções), um de B (${y}) e um de C (${z}). Quantos elementos tem A × B × C?`;
  else q=pick([`Se |A| = ${x} e |B| = ${y}, quantos pares ordenados tem A × B?`, `Um jogo usa um eixo X com ${x} posições e um eixo Y com ${y} posições. Quantas posições (x, y) existem?`, `Um cardápio tem ${x} pratos e ${y} bebidas. Quantos combos (prato, bebida) existem?`]);
  return { q, ans, hint:'|A × B| = |A| · |B| (multiplica os tamanhos)', why:`${sz.join(' · ')} = ${ans}. Cada elemento do primeiro conjunto se combina com todos os do segundo.`, meta:{prod:sz} }; }};
const PROD_PAIR_GEN = { t:'choice', gen:()=>{ const A=rs(1,5,R(2,3)), B=shuf(['x','y','z','w','k']).slice(0,R(2,3)), a=pick(A), b=pick(B), a2=pick(sD(A,[a])), b2=pick(sD(B,[b])), p=(u,v)=>`(${u}, ${v})`;
  const right=p(a,b), wrong=[p(b,a), p(a,a2), p(b,b2)], o=shuf([right,...wrong]);
  return { q:`Sejam A = ${fs(A)} e B = {${B.join(', ')}}. Qual par ordenado pertence a A × B?`, o, a:o.indexOf(right), why:`Em A × B o 1º componente vem de A e o 2º vem de B. ${right} cumpre isso. A ordem importa: ${p(b,a)} pertence a B × A, e não a A × B.`, meta:{prodpair:[A,B,right]} }; }};

const bitsDesc = code => code.split('').map((b,i)=>'ABC'[i]+(b==='1'?'':'′')).join(' ∩ ');
const BIN_DESC_GEN = { t:'choice', gen:()=>{ const code=Array.from({length:3},()=>R(0,1)).join(''), right=bitsDesc(code),
  wrong=[0,1,2].map(i=>bitsDesc(code.split('').map((b,j)=>j===i?(b==='1'?'0':'1'):b).join(''))), o=shuf([right,...wrong]);
  return { q:`Na numeração binária do diagrama de 3 conjuntos (ordem A, B, C), qual região tem o código ${code}?`, o, a:o.indexOf(right), why:`Cada dígito indica a pertinência: 1 = dentro do conjunto e 0 = fora (complemento). ${code} → ${right}.`, meta:{bin:code} }; }};
const memberPhrase = bits => { const ins=[...bits].map((b,i)=>b==='1'?'ABC'[i]:null).filter(Boolean), outs=[...bits].map((b,i)=>b==='0'?'ABC'[i]:null).filter(Boolean);
  if(!ins.length) return 'não pertence a nenhum dos três conjuntos'; if(!outs.length) return 'pertence aos três conjuntos';
  const j=a=>a.length===1 ? a[0] : a.slice(0,-1).join(', ')+' e '+a[a.length-1]; return `pertence a ${j(ins)}, mas não a ${j(outs)}`; };
const BIN_CODE_GEN = { t:'choice', gen:()=>{ const bits=Array.from({length:3},()=>R(0,1)).join(''), others=shuf(vCodes(3).filter(c=>c!==bits)).slice(0,3), o=shuf([bits,...others]);
  return { q:`Um elemento ${memberPhrase(bits)}. Qual é o código da região onde ele está? (ordem A, B, C)`, o, a:o.indexOf(bits), why:`Para cada conjunto onde o elemento está, o dígito é 1; onde não está, 0. Resultado: ${bits}.`, meta:{bincode:bits} }; }};
const BIN_N_GEN = { t:'num', gen:()=>{ const n=R(2,6);
  return { q:`Quantas regiões (compartimentos) tem o diagrama de Venn de ${n} conjuntos, contando a região fora de todos os conjuntos?`, ans:2**n, hint:'Cada conjunto dobra o número de regiões: 2^n.', why:`Cada região é um código binário de ${n} dígitos: 2^${n} = ${2**n}.`, meta:{binn:n} }; }};

const PERC_GEN = { t:'num', gen:()=>{ const renda=pick([2000,2500,3000,3500,4000,4500,5000,6000]), p=pick([10,15,20,25,30]), v=renda*p/100, m=pick([6,12,18,24]);
  const k=pick(['mensal','anual']);
  if(k==='mensal') return { q:`Maria ganha R$ ${renda.toLocaleString('pt-BR')} por mês e quer poupar ${p}% (a fração racional ${(p/100).toString().replace('.',',')}). Quanto poupa por mês, em reais?`, ans:v, hint:`${p}% = ${p}/100`, why:`${renda} · ${p}/100 = R$ ${v}.`, meta:{perc:[renda,p,1]} };
  return { q:`Maria poupa ${p}% de R$ ${renda.toLocaleString('pt-BR')} por mês durante ${m} meses. Quanto acumula (sem juros), em reais?`, ans:v*m, hint:`Mensal: ${p}% de ${renda}. Depois multiplique por ${m}.`, why:`Por mês: R$ ${v}. Em ${m} meses: ${v} · ${m} = R$ ${v*m}.`, meta:{perc:[renda,p,m]} }; }};

/* Introdução à lógica proposicional: tipos de sentença, argumentos, princípios, silogismos em cadeia e controle de acesso */
const SENT_OPTS = ['Declarativa (afirma algo)','Imperativa (ordem)','Interrogativa (pergunta)','Exclamativa'];
const SENT_POOL = [
 ['Segure firme!',1],['Reinicie o servidor.',1],['Compile o projeto antes de testar.',1],['Salve o arquivo agora!',1],
 ['Você pode abrir a porta?',2],['O build falhou?',2],['Quem escreveu este código?',2],['Que horas são?',2],
 ['Que lindo!',3],['Parabéns!',3],['Que rápido esse programa!',3],['Uau, funcionou!',3],
 ['Três mais um é igual a quatro.',0],['O Python é uma linguagem de programação.',0],['Minas Gerais é um estado do Nordeste.',0],['O servidor está ligado.',0]
];
const SENT_WHY = ['É declarativa: afirma algo e, se não deixar dúvida, pode ser valorada V ou F (é candidata a proposição).','É imperativa (ordem): não afirma nada, então não é proposição.','É interrogativa (pergunta): não pode ser V nem F.','É exclamativa: expressa emoção, não afirma algo valorável.'];
const SENT_GEN = { t:'choice', gen:()=>{ const [s,i]=pick(SENT_POOL);
  return { q:`Que tipo de sentença é "${s}"?`, o:SENT_OPTS, a:i, why:SENT_WHY[i], meta:{sent:[s,i]} }; }};

const ARG_POOL = [
 ['Todo servidor precisa de energia. O nó-3 é um servidor. Logo, o nó-3 precisa de energia.', true, 'Há premissas (as duas primeiras frases) e uma conclusão ("Logo...").'],
 ['É lógico que o job vai rodar, pois o servidor está ligado, a fila está livre e todo job com servidor ligado e fila livre roda.', true, 'As três razões (premissas) levam a uma única conclusão: o job vai rodar.'],
 ['Se o teste passa, o deploy acontece. O teste passou. Portanto, o deploy acontece.', true, 'Duas premissas e a conclusão "Portanto...".'],
 ['Segure firme!', false, 'É uma ordem: não tem premissas nem conclusão.'],
 ['Você pode abrir a porta?', false, 'É uma pergunta: não é argumento.'],
 ['Parabéns!', false, 'É uma exclamação: não é argumento.'],
 ['O servidor está ligado e o backup foi feito.', false, 'É declarativa, mas não há conclusão sustentada por premissas: são só duas afirmações.'],
 ['O céu está azul hoje.', false, 'Uma afirmação isolada não é argumento: falta a conclusão apoiada em razões.']
];
const ARG_GEN = { t:'choice', gen:()=>{ const [s,isA,why]=pick(ARG_POOL);
  return { q:`Isto é um argumento (premissas que levam a uma conclusão)? "${s}"`, o:['Sim, é um argumento','Não, não é um argumento'], a:isA?0:1, why, meta:{arg:[s,isA]} }; }};

const CLASS_POOL = [
 ['Está chovendo agora.', false, 'Sem dizer onde, deixa dúvida: pode estar chovendo em um ponto da cidade e em outro não. Para virar proposição precisa de contexto.'],
 ['Está chovendo agora na minha rua.', true, 'Com o local definido, o locutor pode valorar a frase como V ou F.'],
 ['Aquele código é bonito.', false, 'É uma opinião (subjetiva): deixa dúvida quanto ao valor lógico.'],
 ['Todo número par é divisível por 2.', true, 'Declarativa, sem dúvida: é verdadeira.'],
 ['Que horas são?', false, 'É uma pergunta, que não pode ser V ou F.'],
 ['9 é um número primo.', true, 'É declarativa e FALSA (9 = 3 · 3). Falsa continua sendo proposição.'],
 ['Reinicie o servidor.', false, 'É uma ordem.'],
 ['x + 2 = 5', false, 'Sentença aberta: depende do valor de x.'],
 ['O Brasil é um país da América Latina.', true, 'Declarativa e verdadeira, sem dúvida.'],
 ['Que dia lindo!', false, 'É exclamativa.']
];
const CLASS_GEN = { t:'choice', gen:()=>{ const [s,isP,why]=pick(CLASS_POOL);
  return { q:`A sentença "${s}" é uma proposição?`, o:['Sim, é proposição','Não, não é proposição'], a:isP?0:1, why, meta:{cls:[s,isP]} }; }};
const ARITH_PROP_GEN = { t:'choice', gen:()=>{ const a=R(2,9), b=R(2,9), k=Math.random()<.5 ? a+b : a+b+pick([-2,-1,1,2]), v=(k===a+b), o=['Proposição verdadeira','Proposição falsa','Não é proposição'];
  return { q:`Classifique a sentença "${a} + ${b} = ${k}".`, o, a:v?0:1, why: v ? `${a} + ${b} = ${a+b}: declarativa e verdadeira.` : `${a} + ${b} = ${a+b}, não ${k}: declarativa e FALSA. Continua sendo proposição.`, meta:{arith:[a,b,k]} }; }};
const PRIME_PROP_GEN = { t:'choice', gen:()=>{ const n=R(4,30), v=isPrime(n), o=['Proposição verdadeira','Proposição falsa','Não é proposição'];
  return { q:`Classifique a sentença "${n} é um número primo".`, o, a:v?0:1, why: v ? `${n} só é divisível por 1 e por ele mesmo: verdadeira.` : `${n} tem outros divisores além de 1 e dele mesmo: falsa. É proposição mesmo assim.`, meta:{primeprop:n} }; }};

const PRINC_OPTS = ['Identidade','Não contradição','Terceiro excluído'];
const PRINC_POOL = [
 ['Toda proposição é idêntica a si mesma: P é P.',0],
 ['Uma proposição não pode ser verdadeira e falsa ao mesmo tempo: não (P e não P).',1],
 ['Toda proposição é verdadeira ou falsa, sem terceiro valor: P ou não P.',2],
 ['Uma variável booleana nunca vale True e False ao mesmo tempo.',1],
 ['Uma condição "if (x) ... else ..." cobre todos os casos possíveis, sem um "talvez".',2],
 ['O valor lógico de P é sempre o próprio valor de P.',0],
 ['Em SQL, NULL = NULL resulta em UNKNOWN (nem V nem F). Qual princípio da lógica clássica esse comportamento deixa de seguir?',2]
];
const PRINC_WHY = ['Identidade: P é P.','Não contradição: não (P e não P). Nenhuma proposição é V e F ao mesmo tempo.','Terceiro excluído: P ou não P. Só existem V ou F, sem um terceiro valor.'];
const PRINC_GEN = { t:'choice', gen:()=>{ const [s,i]=pick(PRINC_POOL);
  return { q:`Qual princípio da lógica é expresso por: ${s.endsWith('?')?s:'"'+s+'"'}`, o:PRINC_OPTS, a:i, why:PRINC_WHY[i]+(s.startsWith('Em SQL')?' O SQL usa lógica de três valores (V, F e UNKNOWN), por isso NULL exige cuidado.':''), meta:{princ:[s,i]} }; }};

const SIMPLE_POOL = [
 ['O servidor está online e o backup foi feito.',2,'e (conjunção)'],
 ['Chove ou faz sol.',2,'ou (disjunção)'],
 ['Se eu estudar, então passo na prova.',2,'se... então (condicional)'],
 ['A porta está aberta.',1,'nenhum: é uma proposição simples'],
 ['O usuário é admin, está logado e tem permissão.',3,'e (conjunção)'],
 ['O arquivo só abre se, e somente se, a senha estiver correta.',2,'se, e somente se (bicondicional)'],
 ['Python é fácil de aprender ou Java é muito usado em empresas.',2,'ou (disjunção)']
];
const SIMPLE_GEN = { t:'choice', gen:()=>{ const [s,k,cn]=pick(SIMPLE_POOL);
  return { q:`Quantas proposições SIMPLES formam a sentença "${s}"?`, o:['1','2','3','4'], a:k-1, why: k===1 ? 'Há uma única afirmação: é uma proposição simples.' : `Cada afirmação independente é uma proposição simples, ligadas pelo conectivo ${cn}. Aqui são ${k}.`, meta:{simple:[s,k]} }; }};
const CONN_OPTS = ['e (conjunção)','ou (disjunção)','se... então (condicional)','se, e somente se (bicondicional)'];
const CONN_GEN = { t:'choice', gen:()=>{ const pool=SIMPLE_POOL.filter(x=>CONN_OPTS.includes(x[2])), [s,,cn]=pick(pool);
  return { q:`Qual conectivo liga as proposições simples em "${s}"?`, o:CONN_OPTS, a:CONN_OPTS.indexOf(cn), why:`O conectivo é ${cn}.`, meta:{conn:[s,cn]} }; }};

const SYLL_POOL = [
 [['Todo quadrado é retângulo.','Todo retângulo é paralelogramo.','Q é um quadrado.'],'Q é um paralelogramo.',['Todo paralelogramo é quadrado.','Q não é um retângulo.','Todo retângulo é quadrado.']],
 [['Todo inteiro é racional.','Todo racional é real.','O número −4 é inteiro.'],'O número −4 é real.',['Todo real é inteiro.','−4 não é racional.','Todo racional é inteiro.']],
 [['Todo gerente é funcionário.','Todo funcionário é usuário cadastrado.','Marta é gerente.'],'Marta é usuária cadastrada.',['Todo usuário cadastrado é gerente.','Marta não é funcionária.','Todo funcionário é gerente.']],
 [['Toda API REST é um serviço web.','Todo serviço web usa rede.','A API de pedidos é uma API REST.'],'A API de pedidos usa rede.',['Todo serviço que usa rede é API REST.','A API de pedidos não é um serviço web.','Toda API REST é a API de pedidos.']],
 [['Todo programa Python é código-fonte.','Todo código-fonte é texto.','main.py é um programa Python.'],'main.py é texto.',['Todo texto é programa Python.','main.py não é código-fonte.','Todo código-fonte é main.py.']]
];
const SYLL_GEN = { t:'choice', gen:()=>{ const [pr,ok,wr]=pick(SYLL_POOL), o=shuf([ok,...wr]);
  return { q:`Premissas: ${pr.map((p,i)=>`${i+1}. ${p}`).join(' ')} Qual conclusão só se obtém usando TODAS as premissas?`, o, a:o.indexOf(ok), why:`Encadeando: a 3ª premissa coloca o indivíduo no 1º grupo, a 1ª leva ao 2º grupo e a 2ª leva ao 3º. Conclusão: ${ok} As outras opções invertem a regra ("todo B é A") ou negam algo que as premissas garantem.`, meta:{syll:[pr,ok,wr]} }; }};
const FALL_POOL = [
 ['Todo cão é mamífero. Rex é mamífero. Logo, Rex é cão.', false, 'Há mamíferos que não são cães (a regra só vale num sentido). É falácia.'],
 ['Todo quadrado é retângulo. Q é um quadrado. Logo, Q é um retângulo.', true, 'Regra geral + caso particular: dedução válida.'],
 ['Todo SSD é armazenamento. Este disco é SSD. Logo, este disco é armazenamento.', true, 'Dedução válida.'],
 ['Todo gato é mamífero. Todo cão é mamífero. Logo, todo gato é cão.', false, 'Dois grupos dentro do mesmo grupo maior não são iguais entre si. É falácia.'],
 ['Todo programador usa lógica. Ana usa lógica. Logo, Ana é programadora.', false, 'Outras pessoas também usam lógica. A regra não vale ao contrário.']
];
const FALL_GEN = { t:'choice', gen:()=>{ const [s,v,why]=pick(FALL_POOL);
  return { q:`Este silogismo é válido? "${s}"`, o:['Válido','Inválido (falácia)'], a:v?0:1, why, meta:{fall:[s,v]} }; }};

const PERM = { Alice:['A'], Bob:['A','B'], Carol:['B'], Dave:[], Eve:['C'] };
const ACCESS_GEN = { t:'choice', gen:()=>{ const emp=pick(Object.keys(PERM)), room=pick(['A','B','C']), ok=PERM[emp].includes(room);
  return { q:`Premissas: Alice acessa a Sala A; Bob acessa as Salas A e B; Carol acessa a Sala B; Dave não acessa nenhuma sala; Eve acessa a Sala C. Funcionário: ${emp}. Área: Sala ${room}. Qual é a conclusão do algoritmo?`, o:['Acesso Permitido','Acesso Negado'], a:ok?0:1,
    why: ok ? `${emp} tem permissão para a Sala ${room}: Acesso Permitido.` : (PERM[emp].length ? `${emp} só acessa ${PERM[emp].map(r=>'a Sala '+r).join(' e ')}, não a Sala ${room}: Acesso Negado.` : `${emp} não tem permissão para nenhuma sala (conjunto vazio): Acesso Negado.`), meta:{access:[emp,room]} }; }};

/* Conectivos e classificação textual: valoração de fórmulas, condicional, fbf, precedência e equivalências */
const imp = (p,q) => !p || q;
const PRED = [['é par',x=>x%2===0],['é ímpar',x=>x%2===1],['é primo',isPrime],['é múltiplo de 3',x=>x%3===0],['é maior que 10',x=>x>10],['é menor que 5',x=>x<5]];
const FORMS2 = [
 ['A ∧ B',(a,b)=>a&&b], ['A ∨ B',(a,b)=>a||b], ['¬A ∧ B',(a,b)=>!a&&b], ['A ∧ ¬B',(a,b)=>a&&!b], ['¬(A ∨ B)',(a,b)=>!(a||b)], ['¬A ∧ ¬B',(a,b)=>!a&&!b],
 ['¬(A ∧ B)',(a,b)=>!(a&&b)], ['¬A ∨ ¬B',(a,b)=>!a||!b], ['A → B',(a,b)=>imp(a,b)], ['B → A',(a,b)=>imp(b,a)], ['A ↔ B',(a,b)=>a===b], ['A ⊕ B',(a,b)=>a!==b], ['¬A → B',(a,b)=>imp(!a,b)]
];
const EVAL2_GEN = { t:'choice', gen:()=>{ const [tA,fa]=pick(PRED), [tB,fb]=pick(PRED), x=R(2,20), y=R(2,20), [lab,fn]=pick(FORMS2), a=fa(x), b=fb(y), v=!!fn(a,b);
  return { q:`Sejam A: "${x} ${tA}" e B: "${y} ${tB}". Qual é o valor lógico de ${lab}?`, o:['Verdadeiro','Falso'], a:v?0:1, why:`A é ${V(a)} e B é ${V(b)}. Em ${lab}, o resultado é ${V(v)}.`, meta:{eval2:[tA,x,tB,y,lab]} }; }};
const F3 = [
 ['A → B ∧ ¬C',(a,b,c)=>imp(a,b&&!c)], ['¬(A ∨ B) → C',(a,b,c)=>imp(!(a||b),c)], ['(A → B) ∧ (B → A)',(a,b,c)=>imp(a,b)&&imp(b,a)], ['A ∧ ¬B → C',(a,b,c)=>imp(a&&!b,c)],
 ['¬A ∨ B → C',(a,b,c)=>imp(!a||b,c)], ['A → B ↔ C',(a,b,c)=>imp(a,b)===c], ['(A ∨ B) ∧ ¬C',(a,b,c)=>(a||b)&&!c], ['A ↔ B ∧ C',(a,b,c)=>a===(b&&c)],
 ['A → (B → C)',(a,b,c)=>imp(a,imp(b,c))], ['(A → B) → C',(a,b,c)=>imp(imp(a,b),c)], ['¬A ∧ ¬B → ¬C',(a,b,c)=>imp(!a&&!b,!c)]
];
const EVAL3_GEN = { t:'choice', gen:()=>{ const [lab,fn]=pick(F3), a=Math.random()<.5, b=Math.random()<.5, c=Math.random()<.5, v=!!fn(a,b,c);
  return { q:`Com A = ${V(a)}, B = ${V(b)} e C = ${V(c)}, qual é o valor de ${lab}? (siga a precedência: parênteses, ¬, ∧/∨, →, ↔)`, o:['Verdadeiro','Falso'], a:v?0:1, why:`Substituindo A = ${V(a)}, B = ${V(b)} e C = ${V(c)} e resolvendo parte por parte na ordem de precedência, ${lab} resulta em ${V(v)}.`, meta:{eval3:[lab,a,b,c]} }; }};
const TABLE3F_GEN = { t:'table', gen:()=>{ const [lab,fn]=pick(F3);
  return { q:`Complete a tabela-verdade de ${lab}. (precedência: parênteses, ¬, ∧/∨, →, ↔)`, vars:['A','B','C'], f:lab, fn:(a,b,c)=>!!fn(a,b,c), hint:'Resolva por partes e use o resultado de cada etapa na próxima.', why:`Cada linha é valorada seguindo a ordem de precedência dos conectivos. ${lab} só ${(()=>{ const rows=[]; for(let r=0;r<8;r++){ const a=!((r>>2)&1), b=!((r>>1)&1), c=!(r&1); rows.push(!!fn(a,b,c)); } const nf=rows.filter(x=>!x).length; return nf===0?'nunca falha':nf===8?'nunca é verdadeira':`é falsa em ${nf} das 8 linhas`; })()}.`, meta:{tab3f:lab} }; }};

const COND_OK = ['Se A, então B','A, logo B','A só se B','A somente se B','B segue de A','A é condição suficiente para B','Basta A para B','B é condição necessária para A'];
const COND_BAD = ['A se B','B é condição suficiente para A','A é condição necessária para B','Basta B para A','B só se A','A segue de B','A se, e somente se, B'];
const COND_FORM_GEN = { t:'choice', gen:()=>{ const ok=pick(COND_OK), o=shuf([ok,...shuf(COND_BAD).slice(0,3)]);
  return { q:'Qual destas frases expressa o condicional A → B?', o, a:o.indexOf(ok), why:`"${ok}" é uma das 8 formas de escrever A → B. As outras trocam o sentido: por exemplo, "A se B" significa B → A, e "A se, e somente se, B" é o bicondicional.`, meta:{condform:[ok,o]} }; }};

const FBF_POOL = [
 ['(A → B) ∨ C',true,'Cada conectivo liga duas proposições e os parênteses estão balanceados.'], ['(A → B) ∧ (B → A)',true,'Duas fórmulas entre parênteses ligadas por ∧: bem-formulada.'],
 ['A → B ∧ ¬C',true,'A negação pode aparecer junto de outro conectivo; sem parênteses vale a ordem de precedência.'], ['¬(A ∨ B)',true,'A negação age sobre uma fórmula entre parênteses.'],
 ['¬¬A',true,'Negação dupla é permitida: a negação age sobre uma proposição (ou sobre outra negação).'], ['A ↔ (B ∧ C)',true,'Fórmula bem-formulada: o bicondicional liga A e (B ∧ C).'],
 ['A A ∧ B',false,'Duas proposições seguidas (A A) sem conectivo entre elas.'], ['A B',false,'Falta o conectivo entre A e B.'], ['A →',false,'Falta a segunda proposição depois do conectivo.'], ['∧ B',false,'Falta a primeira proposição antes do conectivo.'],
 ['A → → B',false,'Dois conectivos binários seguidos.'], ['(A ∨ B',false,'Parêntese aberto que nunca é fechado.'], ['A ∨ B)',false,'Parêntese fechado sem abertura.'], ['A ¬ B',false,'A negação é unária: não liga duas proposições. Falta um conectivo binário.']
];
const FBF_GEN = { t:'choice', gen:()=>{ const [f,v,why]=pick(FBF_POOL);
  return { q:`A expressão "${f}" é uma fórmula bem-formulada (fbf)?`, o:['Sim, é fbf','Não, não é fbf'], a:v?0:1, why, meta:{fbf:[f,v]} }; }};

const EQ_POOL = [
 ['¬(A ∨ B)','¬A ∧ ¬B',['¬A ∨ ¬B','A ∧ B','¬A ∧ B'],'Lei de De Morgan: a negação de um "ou" vira "e" das negações.'],
 ['¬(A ∧ B)','¬A ∨ ¬B',['¬A ∧ ¬B','¬A ∧ B','A ∨ B'],'Lei de De Morgan: a negação de um "e" vira "ou" das negações.'],
 ['A → B','¬A ∨ B',['A ∨ ¬B','¬A ∧ B','B → A'],'O condicional só é falso quando A é V e B é F, exatamente como ¬A ∨ B.'],
 ['A → B','¬B → ¬A',['B → A','¬A → ¬B','A ↔ B'],'Contrapositiva: equivale ao condicional original. A recíproca (B → A) e a inversa (¬A → ¬B) não.'],
 ['A ↔ B','(A → B) ∧ (B → A)',['(A → B) ∨ (B → A)','A → B','A ∧ B'],'O bicondicional é a conjunção dos dois condicionais.'],
 ['¬(A → B)','A ∧ ¬B',['¬A ∧ B','¬A ∨ B','A ∨ ¬B'],'A negação do condicional é "A verdadeira e B falsa".'],
 ['¬(A ↔ B)','(A ∧ ¬B) ∨ (¬A ∧ B)',['(A ∧ B) ∨ (¬A ∧ ¬B)','A ∧ ¬B','¬A ∨ ¬B'],'A negação do bicondicional é o "ou exclusivo": A e B com valores diferentes.'],
 ['A ∨ (A ∧ B)','A',['B','A ∧ B','A ∨ B'],'Absorção: se A é V, tudo é V; se A é F, A ∧ B é F. O resultado é sempre o valor de A.'],
 ['A → (B → C)','(A ∧ B) → C',['(A → B) → C','A ∧ (B → C)','A → B ∧ C'],'Exportação: A → (B → C) equivale a (A ∧ B) → C.'],
 ['¬¬A','A',['¬A','A ∧ ¬A','A → ¬A'],'A dupla negação devolve o valor original.']
];
const EQUIV_GEN = { t:'choice', gen:()=>{ const [l,r,w,why]=pick(EQ_POOL), o=shuf([r,...w]);
  return { q:`Qual fórmula é equivalente a ${l}?`, o, a:o.indexOf(r), why, meta:{equiv:[l,r,o]} }; }};

/* Métodos dedutivos: validade de argumentos, contraexemplos, regras de inferência e avaliação automática */
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const A3 = Array.from({length:8},(_,r)=>[!((r>>2)&1), !((r>>1)&1), !(r&1)]);   // VVV, VVF, ..., FFF
const vs3 = ([a,b,c]) => `A = ${V(a)}, B = ${V(b)}, C = ${V(c)}`;
const ARG_FORMS = [
 ['(A → B) ∧ A → B',(a,b,c)=>imp(imp(a,b)&&a,b),'modus ponens'],
 ['(A → B) ∧ ¬B → ¬A',(a,b,c)=>imp(imp(a,b)&&!b,!a),'modus tollens'],
 ['(A → B) ∧ (B → C) → (A → C)',(a,b,c)=>imp(imp(a,b)&&imp(b,c),imp(a,c)),'silogismo hipotético'],
 ['(A ∨ B) ∧ ¬A → B',(a,b,c)=>imp((a||b)&&!a,b),'silogismo disjuntivo'],
 ['A ∧ B → A',(a,b,c)=>imp(a&&b,a),'simplificação'],
 ['A → A ∨ B',(a,b,c)=>imp(a,a||b),'adição'],
 ['(A → B) ∧ (A → C) → (A → B ∧ C)',(a,b,c)=>imp(imp(a,b)&&imp(a,c),imp(a,b&&c)),'conjunção dos consequentes'],
 ['(A → B) ∧ B → A',(a,b,c)=>imp(imp(a,b)&&b,a),'afirmação do consequente (falácia)'],
 ['(A → B) ∧ ¬A → ¬B',(a,b,c)=>imp(imp(a,b)&&!a,!b),'negação do antecedente (falácia)'],
 ['A ∨ B → A',(a,b,c)=>imp(a||b,a),''],
 ['A ∧ B → C',(a,b,c)=>imp(a&&b,c),'(o argumento de D. Pedro I tem essa forma)'],
 ['(A → B) ∧ (C → B) → (A → C)',(a,b,c)=>imp(imp(a,b)&&imp(c,b),imp(a,c)),''],
 ['(A → B) → (B → A)',(a,b,c)=>imp(imp(a,b),imp(b,a)),'recíproca (falácia)']
];
const cexOf = fn => A3.filter(r=>!fn(...r));
const ARGV_GEN = { t:'choice', gen:()=>{ const [lab,fn,nm]=pick(ARG_FORMS), cx=cexOf(fn), ok=cx.length===0;
  return { q:`Um argumento tem a forma ${lab}. Ele é válido (a fórmula é uma tautologia)?`, o:['Sim: é uma tautologia, então o argumento é válido','Não: existe um contraexemplo, então o argumento é inválido'], a:ok?0:1,
    why: ok ? `A fórmula resulta em V para as 8 combinações de entrada: é uma tautologia. ${nm?'Forma conhecida: '+nm+'.':''}` : `Contraexemplo: ${vs3(cx[0])} torna a fórmula falsa. Basta um contraexemplo para o argumento ser inválido. ${nm?'Forma: '+nm+'.':''}`, meta:{argv:[lab,ok,ok?null:cx[0]]} }; }};
const CEX_GEN = { t:'choice', gen:()=>{ const bad=ARG_FORMS.filter(f=>cexOf(f[1]).length), [lab,fn]=pick(bad), cx=cexOf(fn), nx=A3.filter(r=>fn(...r)), one=pick(cx), three=shuf(nx).slice(0,3), o=shuf([one,...three]).map(vs3);
  return { q:`Qual atribuição de valores é um CONTRAEXEMPLO para ${lab}? (a que faz a fórmula ficar FALSA)`, o, a:o.indexOf(vs3(one)), why:`Com ${vs3(one)} a fórmula resulta em F. Um contraexemplo prova que o argumento não é válido.`, meta:{cex:[lab,o,o.indexOf(vs3(one))]} }; }};
const TT_ROWS_GEN = { t:'num', gen:()=>{ const n=R(2,7);
  return { q:`Para testar a validade de um argumento com ${n} proposições simples por tabela-verdade, quantas linhas a tabela precisa ter?`, ans:2**n, hint:'Cada proposição dobra o número de combinações: 2^n.', why:`2^${n} = ${2**n} linhas (todas as combinações de V e F).`, meta:{ttrows:n} }; }};

const INFER_POOL = [
 ['Todos os cães latem. Rex é um cão. Logo, Rex late.',0],['Todo inteiro é racional. 5 é inteiro. Logo, 5 é racional.',0],
 ['Os últimos 100 deploys de sexta falharam. Concluo que todo deploy de sexta falha.',1],['Testei 50 entradas e todas passaram. Concluo que a função funciona para qualquer entrada.',1],
 ['O gramado está molhado. A melhor explicação é que choveu à noite.',2],['Depois da atualização o sistema ficou lento. Provavelmente a atualização causou o problema.',2]
];
const INFER_OPTS = ['Dedução','Indução','Abdução (melhor explicação)'];
const INFER_WHY = ['Dedução: parte de regras gerais e premissas para uma conclusão necessária.','Indução: generaliza a partir de casos observados; a conclusão é apenas provável.','Abdução: infere a melhor explicação para uma observação (como no diagnóstico de bugs); a conclusão é plausível, não garantida.'];
const INFER_GEN = { t:'choice', gen:()=>{ const [s,i]=pick(INFER_POOL);
  return { q:`Que tipo de raciocínio é este? "${s}"`, o:INFER_OPTS, a:i, why:INFER_WHY[i], meta:{infer:[s,i]} }; }};
const FOL_POOL = [['Todo aluno tem matrícula.',1],['Chove ou faz sol.',0],['Existe um servidor offline.',1],['Se o teste passa, o deploy acontece.',0],['Para todo número x, x + 0 = x.',1],['O backup foi feito e o servidor está ligado.',0],['Algum usuário é administrador.',1],['Nenhum arquivo está corrompido.',1]];
const FOL_GEN = { t:'choice', gen:()=>{ const [s,i]=pick(FOL_POOL);
  return { q:`Qual lógica é necessária para expressar "${s}"?`, o:['Lógica proposicional (proposições e conectivos)','Lógica de primeira ordem (predicados e quantificadores)'], a:i, why: i ? 'Fala de "todo", "algum", "existe" ou "nenhum": precisa de quantificadores sobre elementos, ou seja, lógica de primeira ordem.' : 'São proposições simples ligadas por conectivos: a lógica proposicional basta.', meta:{fol:[s,i]} }; }};

const RULE_CTX = [['o teste passa','o deploy acontece','o cliente é avisado'],['chove','a rua molha','o trânsito piora'],['o usuário está logado','o painel abre','o acesso é registrado'],['a senha está correta','o acesso é liberado','o login é gravado']];
const RULE_OPTS = ['Modus ponens','Modus tollens','Silogismo hipotético','Silogismo disjuntivo','Nenhuma regra: é uma falácia'];
const RULE_KINDS = [
 { i:0, f:'(A → B) ∧ A → B', pr:(P,Q,R)=>[`Se ${P}, então ${Q}.`, `${cap(P)}.`], c:'Conclusão: ' , cc:(P,Q)=>`${cap(Q)}.`, why:'Modus ponens: de "se A então B" e "A" conclui-se B.' },
 { i:1, f:'(A → B) ∧ ¬B → ¬A', pr:(P,Q,R)=>[`Se ${P}, então ${Q}.`, `Não é verdade que ${Q}.`], cc:(P,Q)=>`Não é verdade que ${P}.`, why:'Modus tollens: de "se A então B" e "não B" conclui-se "não A".' },
 { i:2, f:'(A → B) ∧ (B → C) → (A → C)', pr:(P,Q,R)=>[`Se ${P}, então ${Q}.`, `Se ${Q}, então ${R}.`], cc:(P,Q,R)=>`Se ${P}, então ${R}.`, why:'Silogismo hipotético: encadeia dois condicionais (A → B e B → C dão A → C).' },
 { i:3, f:'(A ∨ B) ∧ ¬A → B', pr:(P,Q,R)=>[`${cap(P)} ou ${Q}.`, `Não é verdade que ${P}.`], cc:(P,Q)=>`${cap(Q)}.`, why:'Silogismo disjuntivo: de "A ou B" e "não A" conclui-se B.' },
 { i:4, f:'(A → B) ∧ B → A', pr:(P,Q,R)=>[`Se ${P}, então ${Q}.`, `${cap(Q)}.`], cc:(P)=>`${cap(P)}.`, why:'Concluir A a partir de "se A então B" e "B" é a falácia da afirmação do consequente: B pode ter outras causas.' },
 { i:4, f:'(A → B) ∧ ¬A → ¬B', pr:(P,Q,R)=>[`Se ${P}, então ${Q}.`, `Não é verdade que ${P}.`], cc:(P,Q)=>`Não é verdade que ${Q}.`, why:'Concluir "não B" a partir de "se A então B" e "não A" é a falácia da negação do antecedente.' }
];
const RULE_GEN = { t:'choice', gen:()=>{ const k=pick(RULE_KINDS), [P,Q,R]=pick(RULE_CTX), p=k.pr(P,Q,R), concl=k.cc(P,Q,R);
  return { q:`Premissas: ${p.join(' ')} Conclusão proposta: ${concl} Qual regra de inferência justifica essa conclusão?`, o:RULE_OPTS, a:k.i, why:k.why, meta:{rule:[k.i,k.f]} }; }};

const STUDENT_GEN = { t:'choice', gen:()=>{
  const a=R(2,10), b=R(2,10), c=R(2,10), d=R(2,10), f=R(60,100), mm=(a+b)/2, mp=(c+d)/2, v=pick(['and3','or','mix','not']);
  const fmt=x=>x.toLocaleString('pt-BR'), A=mm>=5, B=mp>=5, C=f>=75;
  const base=`Notas de Matemática: ${a} e ${b} (média ${fmt(mm)}). Notas de Português: ${c} e ${d} (média ${fmt(mp)}). Frequência: ${f}%.`;
  let rule, res;
  if(v==='and3'){ rule='Aprovado se (média de Matemática ≥ 5,0) E (média de Português ≥ 5,0) E (frequência ≥ 75%).'; res=A&&B&&C; }
  if(v==='or'){ rule='Aprovado se (média de Matemática ≥ 5,0) OU (média de Português ≥ 5,0).'; res=A||B; }
  if(v==='mix'){ rule='Aprovado se (frequência ≥ 75%) E ((média de Matemática ≥ 5,0) OU (média de Português ≥ 5,0)).'; res=C&&(A||B); }
  if(v==='not'){ rule='Reprovado se NÃO for verdade que [(média de Matemática ≥ 5,0) E (média de Português ≥ 5,0)].'; res=!(A&&B); }
  const out = v==='not' ? (res?'Reprovado':'Aprovado') : (res?'Aprovado':'Reprovado');
  return { q:`${rule} ${base} Qual é o resultado do sistema?`, o:['Aprovado','Reprovado'], a:out==='Aprovado'?0:1, why:`Valorando: média de Matemática ≥ 5,0 é ${V(A)}; média de Português ≥ 5,0 é ${V(B)}; frequência ≥ 75% é ${V(C)}. Aplicando a regra, o resultado é ${out}.`, meta:{student:{a,b,c,d,f,v}} }; }};

/* Inferência lógica: regras de equivalência, regras de inferência e sequências de demonstração */
const LET3 = [['P','Q','R'],['A','B','C'],['X','Y','Z'],['M','N','S']];
const subst = (s,[p,q,r]) => s.replace(/p/g,p).replace(/q/g,q).replace(/r/g,r);
const EQ_RULES = ['Comutatividade','Associatividade','Leis de De Morgan','Condicional','Dupla negação','Definição de equivalência'];
const EQ_RULE_WHY = ['Comutatividade: a ordem dos operandos de ∨ e de ∧ não importa.','Associatividade: o agrupamento de uma sequência só de ∨ (ou só de ∧) não importa.','Leis de De Morgan: a negação de um ∨ vira ∧ das negações, e a de um ∧ vira ∨ das negações.','Condicional: P → Q equivale a ¬P ∨ Q.','Dupla negação: P equivale a ¬¬P.','Definição de equivalência: P ↔ Q equivale a (P → Q) ∧ (Q → P).'];
const EQ_TPL = [
 [0,'p ∨ q','q ∨ p',['p ∧ q','¬q ∨ ¬p','p → q']],
 [0,'p ∧ q','q ∧ p',['p ∨ q','¬q ∧ ¬p','q → p']],
 [1,'(p ∨ q) ∨ r','p ∨ (q ∨ r)',['p ∨ (q ∧ r)','(p ∧ q) ∨ r','p ∧ (q ∨ r)']],
 [1,'(p ∧ q) ∧ r','p ∧ (q ∧ r)',['p ∧ (q ∨ r)','(p ∨ q) ∧ r','p ∨ (q ∧ r)']],
 [2,'¬(p ∨ q)','¬p ∧ ¬q',['¬p ∨ ¬q','¬p ∧ q','p ∧ q']],
 [2,'¬(p ∧ q)','¬p ∨ ¬q',['¬p ∧ ¬q','¬p ∨ q','p ∨ q']],
 [3,'p → q','¬p ∨ q',['¬p ∧ q','p ∨ ¬q','q → p']],
 [4,'p','¬¬p',['¬p','p ∧ ¬p','¬¬¬p']],
 [5,'p ↔ q','(p → q) ∧ (q → p)',['(p → q) ∨ (q → p)','p → q','(p ∧ q) → (p ∨ q)']]
];
const EQ_PICK = () => { const [idx,l,r,w]=pick(EQ_TPL), L=pick(LET3), flip=Math.random()<.35, f=s=>subst(s,L);
  return { idx, lhs:f(flip?r:l), rhs:f(flip?l:r), wrong:w.map(f) }; };
const EQNAME_GEN = { t:'choice', gen:()=>{ const e=EQ_PICK();
  return { q:`A fórmula ${e.lhs} foi substituída por ${e.rhs}. Qual regra de equivalência foi aplicada?`, o:EQ_RULES, a:e.idx, why:EQ_RULE_WHY[e.idx], meta:{eqname:[e.lhs,e.rhs,e.idx]} }; }};
const EQAPPLY_GEN = { t:'choice', gen:()=>{ const e=EQ_PICK(), o=shuf([e.rhs,...e.wrong]);
  return { q:`Aplicando a regra de ${EQ_RULES[e.idx]} em ${e.lhs}, qual fórmula equivalente se obtém?`, o, a:o.indexOf(e.rhs), why:`${EQ_RULE_WHY[e.idx]} Logo ${e.lhs} ≡ ${e.rhs}. As outras opções não são equivalentes a ${e.lhs}.`, meta:{eqapply:[e.lhs,e.rhs,o]} }; }};

const INF_TPL = [
 ['Modus ponens',['p → q','p'],'q',['¬q','¬p','p ∧ ¬q']],
 ['Modus tollens',['p → q','¬q'],'¬p',['p','q','p ∧ ¬q']],
 ['Silogismo hipotético',['p → q','q → r'],'p → r',['r → p','q → p','p ∧ r']],
 ['Conjunção',['p','q'],'p ∧ q',['¬p ∧ q','p → ¬q','q → ¬p']],
 ['Simplificação',['p ∧ q'],'p',['¬p','¬q','p → ¬q']],
 ['Adição',['p'],'p ∨ q',['p ∧ q','q','¬p ∨ q']]
];
const INF_NAMES = INF_TPL.map(x=>x[0]);
const INF_WHY = ['Modus ponens: de "P → Q" e "P" deduz-se Q.','Modus tollens: de "P → Q" e "¬Q" deduz-se ¬P.','Silogismo hipotético: de "P → Q" e "Q → R" deduz-se "P → R".','Conjunção: de P e de Q deduz-se "P ∧ Q".','Simplificação: de "P ∧ Q" deduz-se P (separa as proposições).','Adição: de P deduz-se "P ∨ Q" (acrescenta uma proposição por disjunção).'];
const INFC_GEN = { t:'choice', gen:()=>{ const i=R(0,5), [nm,pr,c,w]=INF_TPL[i], L=pick(LET3), f=s=>subst(s,L), o=shuf([f(c),...w.map(f)]);
  return { q:`Premissas: ${pr.map(f).join(' e ')}. Qual conclusão pode ser deduzida por regras de inferência?`, o, a:o.indexOf(f(c)), why:`${INF_WHY[i]} As outras opções não decorrem das premissas.`, meta:{infc:[pr.map(f),f(c),o]} }; }};
const INFN_GEN = { t:'choice', gen:()=>{ const i=R(0,5), [nm,pr,c]=INF_TPL[i], L=pick(LET3), f=s=>subst(s,L);
  return { q:`Das premissas ${pr.map(f).join(' e ')} deduz-se ${f(c)}. Qual regra de inferência foi usada?`, o:INF_NAMES, a:i, why:INF_WHY[i], meta:{infn:[nm,pr,c]} }; }};

const J_NAMES = ['Modus ponens','Modus tollens','Silogismo hipotético','Conjunção','Simplificação','Adição','Condicional (equivalência)','Leis de De Morgan','Dupla negação','Definição de equivalência (↔)'];
const PJ_POOL = [
 [['¬A ∨ B'],'A → B','Condicional (equivalência)'], [['P → Q','¬Q'],'¬P','Modus tollens'], [['A → B','B → C'],'A → C','Silogismo hipotético'],
 [['¬¬R'],'R','Dupla negação'], [['¬(A ∨ B)'],'¬A ∧ ¬B','Leis de De Morgan'], [['A ∧ B'],'B','Simplificação'], [['P','Q'],'P ∧ Q','Conjunção'],
 [['P'],'P ∨ R','Adição'], [['P → Q','P'],'Q','Modus ponens'], [['A ↔ B'],'(A → B) ∧ (B → A)','Definição de equivalência (↔)'], [['¬(A ∧ B)'],'¬A ∨ ¬B','Leis de De Morgan']
];
const PJ_GEN = { t:'choice', gen:()=>{ const [pr,d,j]=pick(PJ_POOL), o=shuf([j,...shuf(J_NAMES.filter(x=>x!==j)).slice(0,3)]);
  return { q:`Em uma sequência de demonstração, as linhas 1${pr.length>1?'-'+pr.length:''} são hipóteses: ${pr.map((p,i)=>`${i+1}. ${p}`).join('; ')}. A linha ${pr.length+1} é "${d}". Qual a justificativa?`, o, a:o.indexOf(j), why:`${j}: a fórmula ${d} decorre de ${pr.join(' e ')} por essa regra.`, meta:{pj:[pr,d,j]} }; }};

/* Fundamentos da lógica (fechamento da Unidade 3): empréstimos e controle de acesso com regras */
const brl = n => n.toLocaleString('pt-BR');
const LOAN_GEN = { t:'choice', gen:()=>{ const mn=pick([1500,2000,2500,3000,4000]), edge=Math.random()<.4, C=Math.random()<.65; let r=R(10,70)*100, a=R(16,40);
  if(edge){ if(Math.random()<.5) a=pick([17,18,19]); else r=pick([mn-100,mn,mn+100]); }
  const okR=r>=mn, okA=a>=18, e=C&&okR&&okA, lack=[!C&&'o histórico de crédito', !okR&&'a renda', !okA&&'a idade'].filter(Boolean);
  return { q:`Regra do banco: elegível se (bom histórico de crédito) E (renda mensal ≥ valor mínimo) E (idade ≥ 18). Cliente: histórico ${C?'bom':'ruim'}, renda de R$ ${brl(r)}, valor mínimo de R$ ${brl(mn)} e ${a} anos. Qual o resultado do sistema?`, o:['Elegível para o empréstimo','Solicitação rejeitada'], a:e?0:1,
    why: e ? `Os três critérios são verdadeiros (C = V, ${r} ≥ ${mn} é V, ${a} ≥ 18 é V): a conjunção é verdadeira.` : `Falha: ${lack.join(', ')}. Basta um critério falso para a conjunção C ∧ R ∧ A ser falsa.`, meta:{loan:[C,r,mn,a]} }; }};
const ACC2_GEN = { t:'choice', gen:()=>{ const A=Math.random()<.6, [B,C]=pick([[false,false],[true,false],[true,true],[false,true]]), type=pick(['d','cons']), D=A&&(B||C), cons=!(C&&!B);
  const caso=`A = ${V(A)}, B = ${V(B)}, C = ${V(C)}`;
  if(type==='d') return { q:`Regra 1 do sistema: o acesso (D) é liberado se o funcionário tem cartão válido (A) E (autorização nível 1 (B) OU nível 2 (C)). Caso: ${caso}. Aplicando a regra 1, qual o valor de D?`, o:['Verdadeiro (acesso liberado)','Falso (acesso negado)'], a:D?0:1, why:`A ∧ (B ∨ C) = ${V(A)} ∧ (${V(B)} ∨ ${V(C)}) = ${V(D)}.`, meta:{acc2:[A,B,C,'d']} };
  return { q:`Regra 3: funcionários com nível 2 têm automaticamente nível 1 (C → B). Os dados ${caso} são consistentes com a regra 3?`, o:['Sim, são consistentes','Não: violam a regra 3'], a:cons?0:1, why: cons ? `C → B = ${V(C)} → ${V(B)} = V: não há conflito.` : 'C = V e B = F: C → B é F (nível 2 sem nível 1). Esses dados são inconsistentes com a regra 3.', meta:{acc2:[A,B,C,'c']} }; }};

/* Fundamentos da tabela-verdade: tabelas estendidas (colunas intermediárias), comparação de colunas e acesso ao escritório */
const b01 = x => x ? 1 : 0;
const TABX_POOL = [
 { v:['A','B','C'], c:[['X','A ∧ B',e=>e.A&&e.B],['Y','B ∨ C',e=>e.B||e.C],['Z','X ∧ Y',e=>e.X&&e.Y]] },
 { v:['P','Q','R'], c:[['X','P ∧ Q',e=>e.P&&e.Q],['Y','¬R',e=>!e.R],['Z','X ∨ Y',e=>e.X||e.Y]] },
 { v:['A','B','C'], c:[['X','A → B',e=>imp(e.A,e.B)],['Y','¬C',e=>!e.C],['Z','X ∧ Y',e=>e.X&&e.Y]] },
 { v:['P','Q','R'], c:[['X','P ∨ Q',e=>e.P||e.Q],['Y','Q ∧ R',e=>e.Q&&e.R],['Z','X → Y',e=>imp(e.X,e.Y)]] },
 { v:['A','B','C'], c:[['X','¬A',e=>!e.A],['Y','B ∨ C',e=>e.B||e.C],['Z','X ↔ Y',e=>e.X===e.Y]] },
 { v:['P','Q','R'], c:[['X','¬(P ∧ Q)',e=>!(e.P&&e.Q)],['Y','¬P ∨ ¬Q',e=>!e.P||!e.Q],['Z','X ↔ Y',e=>e.X===e.Y]] },
 { v:['A','B','C'], c:[['X','A ∨ B',e=>e.A||e.B],['Y','¬C',e=>!e.C],['Z','X ∧ Y',e=>e.X&&e.Y]] },
 { v:['A','B','C'], c:[['X','A ∧ ¬B',e=>e.A&&!e.B],['Y','B ∧ ¬C',e=>e.B&&!e.C],['Z','X ∨ Y',e=>e.X||e.Y]] }
];
const TABX_GEN = { t:'tabx', gen:()=>{ const p=pick(TABX_POOL), last=p.c[p.c.length-1][0]; let ones=0;
  for(let r=0;r<(1<<p.v.length);r++){ const env={}; p.v.forEach((x,k)=>env[x]=!!((r>>(p.v.length-1-k))&1)); let val=false; p.c.forEach(k=>{ val=!!k[2](env); env[k[0]]=val; }); if(val) ones++; }
  return { q:`Complete a tabela-verdade estendida (0 = falso, 1 = verdadeiro). Entradas: ${p.v.join(', ')}. ${p.c.map(k=>`${k[0]} = ${k[1]}`).join('; ')}.`, vars:p.v, cols:p.c, fFirst:true,
    hint:'Calcule primeiro as colunas intermediárias e depois use o resultado delas na última.', why:`As colunas intermediárias entram no cálculo do resultado final ${last}. Em ${ones} das 8 linhas ${last} vale 1.` }; }};

const TR_POOL = [...FORMS2.filter(f=>f[0]!=='A ⊕ B').map(f=>[f[0],2,f[1]]), ...F3.map(f=>[f[0],3,f[1]])];
const TRUEROWS_GEN = { t:'num', gen:()=>{ let lab,n,fn,cnt=0; do { [lab,n,fn]=pick(TR_POOL); cnt=0; for(let r=0;r<(1<<n);r++){ const bits=Array.from({length:n},(_,k)=>!!((r>>(n-1-k))&1)); if(fn(...bits)) cnt++; } } while(cnt===0);
  return { q:`Na tabela-verdade de ${lab} (${n} variáveis, ${2**n} linhas), em quantas linhas o resultado é VERDADEIRO (1)?`, ans:cnt, hint:'Monte a tabela e conte os 1 da última coluna.', why:`Montando as ${2**n} linhas, o resultado de ${lab} é 1 em ${cnt} delas.`, meta:{truerows:[lab,n]} }; }};

const COLS_GEN = { t:'num', gen:()=>{ const n=R(2,4), k=R(1,3), v=pick(['cols','rows']);
  if(v==='cols') return { q:`Uma tabela-verdade estendida tem ${n} variáveis de entrada, ${k} proposições intermediárias e 1 coluna de resultado final. Quantas COLUNAS ela tem?`, ans:n+k+1, hint:'Entradas + intermediárias + resultado.', why:`${n} + ${k} + 1 = ${n+k+1} colunas.`, meta:{colsq:[n,k,v]} };
  return { q:`Uma tabela-verdade estendida tem ${n} variáveis de entrada e ${k} proposições intermediárias. Quantas LINHAS ela tem?`, ans:2**n, hint:'As linhas dependem só das entradas: 2^n.', why:`As proposições intermediárias não criam linhas novas: são 2^${n} = ${2**n} linhas.`, meta:{colsq:[n,k,v]} }; }};

const PAIRS2 = [
 ['¬(A ∧ B)','¬A ∨ ¬B',(a,b)=>!(a&&b),(a,b)=>!a||!b],
 ['¬(A ∨ B)','¬A ∧ ¬B',(a,b)=>!(a||b),(a,b)=>!a&&!b],
 ['A → B','¬A ∨ B',(a,b)=>imp(a,b),(a,b)=>!a||b],
 ['A → B','B → A',(a,b)=>imp(a,b),(a,b)=>imp(b,a)],
 ['¬(A ∧ B)','¬A ∧ ¬B',(a,b)=>!(a&&b),(a,b)=>!a&&!b],
 ['¬(A ∨ B)','¬A ∨ ¬B',(a,b)=>!(a||b),(a,b)=>!a||!b],
 ['A ∧ B','¬(¬A ∨ ¬B)',(a,b)=>a&&b,(a,b)=>!(!a||!b)],
 ['A ↔ B','(A → B) ∧ (B → A)',(a,b)=>a===b,(a,b)=>imp(a,b)&&imp(b,a)],
 ['A ∨ B','¬(¬A ∧ ¬B)',(a,b)=>a||b,(a,b)=>!(!a&&!b)],
 ['A → B','¬B → ¬A',(a,b)=>imp(a,b),(a,b)=>imp(!b,!a)],
 ['A → B','A ∨ ¬B',(a,b)=>imp(a,b),(a,b)=>a||!b]
];
const EQCOL_GEN = { t:'choice', gen:()=>{ const [l1,l2,f1,f2]=pick(PAIRS2), rows=[[false,false],[false,true],[true,false],[true,true]], c1=rows.map(([a,b])=>b01(f1(a,b))).join(' '), c2=rows.map(([a,b])=>b01(f2(a,b))).join(' '), eq=c1===c2;
  return { q:`Tabela-verdade nas linhas (A,B) = 00, 01, 10 e 11: ${l1} → ${c1};  ${l2} → ${c2}. As duas fórmulas são equivalentes?`, o:['Sim: as colunas são idênticas','Não: as colunas são diferentes'], a:eq?0:1,
    why: eq ? 'Colunas idênticas em todas as linhas: as fórmulas são equivalentes (é assim que a tabela-verdade demonstra as leis, como De Morgan).' : 'Existe pelo menos uma linha em que os resultados diferem: as fórmulas NÃO são equivalentes.', meta:{eqcol:[l1,l2,c1,c2,eq]} }; }};

const ACCESS3_GEN = { t:'choice', gen:()=>{ const C=Math.random()<.5, S=Math.random()<.5, M=Math.random()<.5, v=pick(['E','nE']), E=C||S||M;
  const caso=`C = ${b01(C)}, S = ${b01(S)}, M = ${b01(M)}`;
  if(v==='E') return { q:`Política do escritório: entra quem tem cartão válido (C) OU é da segurança (S) OU é gerente (M). Funcionário com ${caso}. O acesso é...`, o:['Permitido (E = 1)','Negado (E = 0)'], a:E?0:1, why:`E = C ∨ S ∨ M = ${b01(C)} ∨ ${b01(S)} ∨ ${b01(M)} = ${b01(E)}.`, meta:{acc3:[C,S,M,v]} };
  return { q:`Com E = C ∨ S ∨ M, pela lei de De Morgan ¬E = ¬C ∧ ¬S ∧ ¬M. Funcionário com ${caso}. Qual o valor de ¬E (1 = o acesso deve ser NEGADO)?`, o:['1 (acesso negado)','0 (acesso permitido)'], a:E?1:0, why:`¬E = ¬${b01(C)} ∧ ¬${b01(S)} ∧ ¬${b01(M)} = ${b01(!E)}. Só vale 1 quando as três condições são 0.`, meta:{acc3:[C,S,M,v]} }; }};

/* Construção da tabela-verdade: portas lógicas, ordem das linhas, valoração, imposto e clientes */
const GATES = [['AND',2,(a,b)=>a&b,'só liga (1) quando as duas entradas estão ligadas'],['OR',2,(a,b)=>a|b,'só fica desligada (0) quando as duas entradas estão desligadas'],['NAND',2,(a,b)=>1-(a&b),'é a negação do AND: só desliga (0) quando as duas entradas estão ligadas'],['NOR',2,(a,b)=>1-(a|b),'é a negação do OR: só liga (1) quando as duas entradas estão desligadas'],['NOT',1,a=>1-a,'inverte a entrada']];
const GATE_GEN = { t:'choice', gen:()=>{ const [nm,n,fn,rule]=pick(GATES), a=R(0,1), b=R(0,1), out=n===2?fn(a,b):fn(a), st=x=>`${x} (${x?'ligado':'desligado'})`;
  return { q:`Uma porta lógica ${nm} recebe ${n===2?`as entradas ${st(a)} e ${st(b)}`:`a entrada ${st(a)}`}. Qual é a saída?`, o:['1 (ligado)','0 (desligado)'], a:out?0:1, why:`A porta ${nm} ${rule}. Aqui a saída é ${out}.`, meta:{gate:[nm,a,b,out]} }; }};
const ROW_PAT = (n,j) => Array.from({length:1<<n},(_,r)=>((r>>(n-1-j))&1)?'F':'V').join(' ');
const ROWORDER_GEN = { t:'choice', gen:()=>{ const n=R(2,4), j=R(0,n-1), L='ABCD', right=ROW_PAT(n,j), cand=[];
  for(let k=0;k<n;k++) if(k!==j) cand.push(ROW_PAT(n,k));
  cand.push(right.split(' ').reverse().join(' ')); cand.push(right.split(' ').map((x,i)=>i%2?'V':'F').join(' '));
  const wrong=[...new Set(cand.filter(x=>x!==right))].slice(0,3); while(wrong.length<3){ const x=Array.from({length:1<<n},()=>pick(['V','F'])).join(' '); if(x!==right && !wrong.includes(x)) wrong.push(x); }
  const o=shuf([right,...wrong]);
  return { q:`Em uma tabela-verdade com ${n} proposições (${L.slice(0,n).split('').join(', ')}), na ordem padrão (começando por V), qual é a coluna da proposição ${L[j]}?`, o, a:o.indexOf(right), why:`A 1ª proposição alterna em blocos de ${2**(n-1)}, e cada coluna seguinte divide o bloco ao meio. Para ${L[j]}, os blocos têm ${2**(n-1-j)} linhas: ${right}.`, meta:{roword:[n,j,right]} }; }};
const TVAL_GEN = { t:'choice', gen:()=>{ const [lab,fn]=pick(FORMS2.filter(f=>f[0]!=='A ⊕ B')), A=Math.random()<.5, B=Math.random()<.5, v=!!fn(A,B);
  return { q:`Com A = ${V(A)} e B = ${V(B)}, qual é o valor de ${lab}?`, o:['V','F'], a:v?0:1, why:`Substituindo A = ${V(A)} e B = ${V(B)} em ${lab}, o resultado é ${V(v)}.`, meta:{tval:[A,B,lab]} }; }};
const ROWID_GEN = { t:'choice', gen:()=>{ const A=Math.random()<.5, B=Math.random()<.5, ln=A?(B?1:2):(B?3:4);
  return { q:`Na tabela-verdade de dois operandos (linhas L1 = VV, L2 = VF, L3 = FV, L4 = FF), em qual linha ficam A = ${V(A)} e B = ${V(B)}?`, o:['L1','L2','L3','L4'], a:ln-1, why:`A = ${V(A)} e B = ${V(B)} corresponde a L${ln}.`, meta:{rowid:[A,B,ln]} }; }};
const TAX_GEN = { t:'choice', gen:()=>{ const s=pick([3000,4000,4500,5000,5001,5500,6000,7000,8000]), age=pick([25,32,39,40,41,45,50]), A=s>5000, B=age<40, pays=A&&B;
  return { q:`Regra: quem ganha MAIS de R$ 5.000 E tem MENOS de 40 anos paga 10% de imposto. Pessoa com salário de R$ ${brl(s)} e ${age} anos. Ela paga os 10%?`, o:['Sim: A ∧ B é verdadeiro','Não: A ∧ B é falso'], a:pays?0:1,
    why:`A (salário > 5.000) é ${V(A)}${s===5000?' (5.000 não é maior que 5.000)':''}; B (idade < 40) é ${V(B)}${age===40?' (40 não é menor que 40)':''}. A ∧ B = ${V(pays)}.`, meta:{tax:[s,age]} }; }};
const CLIENT_GEN = { t:'choice', gen:()=>{ let age; do { age=R(18,60); } while(age===20||age===30); const g=pick(['F','M']), p=g==='F', q=age>20&&age<30, v=pick(['E','OU']), res=v==='E'?(p&&q):(p||q);
  return { q:`p: o cliente é do sexo feminino. q: o cliente tem idade entre 20 e 30 anos. Cliente: gênero ${g}, ${age} anos. Qual o valor de ${v==='E'?'p ∧ q':'p ∨ q'}?`, o:['V','F'], a:res?0:1, why:`p é ${V(p)} e q é ${V(q)}. ${v==='E'?'p ∧ q':'p ∨ q'} = ${V(res)}.`, meta:{client:[g,age,v]} }; }};
const TABX2_GEN = { t:'tabx', gen:()=>{ const pool=FORMS2.filter(f=>f[0]!=='A ⊕ B'), picks=shuf(pool).slice(0,3), cols=picks.map(([lab,fn])=>[lab,lab,e=>!!fn(e.A,e.B)]);
  return { q:`Complete a tabela-verdade (ordem padrão: VV, VF, FV, FF). Colunas: ${picks.map(p=>p[0]).join('; ')}.`, vars:['A','B'], cols, vf:true, hint:'Resolva cada coluna separadamente, linha por linha.', why:'Cada coluna é valorada a partir das entradas A e B, respeitando os parênteses e a negação.' }; }};

/* Resultados da tabela-verdade: condicional, tautologia/contradição/contingência, equivalências e cupons */
const CTX_COND = [['há uma falha na rede elétrica','a chave central desliga'],['a pedra é solta','a pedra cai'],['a nota é pelo menos 6,0','o aluno é aprovado'],['o pagamento é à vista','o desconto é concedido'],['o teste passa','o deploy acontece']];
const COND_VAL_GEN = { t:'choice', gen:()=>{ const [a,b]=pick(CTX_COND), A=Math.random()<.5, B=Math.random()<.5, v=imp(A,B), ln=A?(B?1:2):(B?3:4);
  return { q:`Regra: "Se ${a}, então ${b}" (A → B). Situação: ${a}? ${A?'sim':'não'}. ${b}? ${B?'sim':'não'}. O condicional A → B é...`, o:['Verdadeiro','Falso'], a:v?0:1,
    why: ln===2 ? 'Linha L2 (V → F): a condição aconteceu e o resultado não: a promessa foi quebrada, então o condicional é falso.' : ln===1 ? 'Linha L1 (V → V): a condição aconteceu e o resultado também: verdadeiro.' : `Linha L${ln} (F → ${B?'V':'F'}): o antecedente é falso, então não há como "quebrar" a regra. Por convenção o condicional é verdadeiro.`, meta:{condval:[A,B]} }; }};
const ANTEC_GEN = { t:'choice', gen:()=>{ const [a,b]=pick(CTX_COND), w=pick(['ANTECEDENTE','CONSEQUENTE']), right=w==='ANTECEDENTE'?a:b, o=shuf([a,b,`${a} e ${b}`,`${a} ou ${b}`]);
  return { q:`Em "Se ${a}, então ${b}", qual é o ${w}?`, o, a:o.indexOf(right), why:`No condicional A → B, o antecedente é a parte antes do conectivo ("${a}") e o consequente é a parte depois ("${b}").`, meta:{antec:[a,b,w]} }; }};

const CLS_POOL = [
 ['A ∨ ¬A',a=>a||!a],['A → A',a=>imp(a,a)],['A ↔ A',a=>a===a],['¬(A ∧ ¬A)',a=>!(a&&!a)],['(A ∧ B) → A',(a,b)=>imp(a&&b,a)],['A → (A ∨ B)',(a,b)=>imp(a,a||b)],
 ['(A → B) ∨ (B → A)',(a,b)=>imp(a,b)||imp(b,a)],['¬(A ∨ B) ↔ (¬A ∧ ¬B)',(a,b)=>(!(a||b))===(!a&&!b)],['(A → B) ∧ A → B',(a,b)=>imp(imp(a,b)&&a,b)],
 ['A ∧ ¬A',a=>a&&!a],['¬(A ∨ ¬A)',a=>!(a||!a)],['A ↔ ¬A',a=>a===!a],['(A ∨ B) ∧ (¬A ∧ ¬B)',(a,b)=>(a||b)&&(!a&&!b)],['¬(A → A)',a=>!imp(a,a)],
 ['A ∧ B',(a,b)=>a&&b],['A ∨ B',(a,b)=>a||b],['A → B',(a,b)=>imp(a,b)],['A ↔ B',(a,b)=>a===b],['¬A ∧ B',(a,b)=>!a&&b],['(A → B) ∧ A',(a,b)=>imp(a,b)&&a],['A ∧ (B ∨ C)',(a,b,c)=>a&&(b||c)],['(A ∨ B) → C',(a,b,c)=>imp(a||b,c)]
];
const CLS_NAMES = ['Tautologia','Contradição','Contingência'];
const clsOf = fn => { let t=0,f=0; for(let r=0;r<8;r++){ fn(!!(r&4),!!(r&2),!!(r&1)) ? t++ : f++; } return f===0?0:t===0?1:2; };
const CLS3_GEN = { t:'choice', gen:()=>{ const [lab,fn]=pick(CLS_POOL), i=clsOf(fn);
  return { q:`A fórmula ${lab} é uma tautologia, uma contradição ou uma contingência?`, o:CLS_NAMES, a:i, why:[`Tautologia: o resultado é V em todas as linhas da tabela.`,`Contradição: o resultado é F em todas as linhas da tabela.`,`Contingência: nem tautologia nem contradição (há linhas V e linhas F).`][i], meta:{cls3:[lab,i]} }; }};

const PAIRS3 = [
 ['(A ∨ B) ∨ C','A ∨ (B ∨ C)',(a,b,c)=>(a||b)||c,(a,b,c)=>a||(b||c)],
 ['(A ∧ B) ∧ C','A ∧ (B ∧ C)',(a,b,c)=>(a&&b)&&c,(a,b,c)=>a&&(b&&c)],
 ['A ∨ (B ∧ C)','(A ∨ B) ∧ (A ∨ C)',(a,b,c)=>a||(b&&c),(a,b,c)=>(a||b)&&(a||c)],
 ['A ∧ (B ∨ C)','(A ∧ B) ∨ (A ∧ C)',(a,b,c)=>a&&(b||c),(a,b,c)=>(a&&b)||(a&&c)],
 ['A ∧ (B ∨ C)','(A ∧ B) ∨ (B ∧ C)',(a,b,c)=>a&&(b||c),(a,b,c)=>(a&&b)||(b&&c)],
 ['A ∨ (B ∧ C)','(A ∨ B) ∧ C',(a,b,c)=>a||(b&&c),(a,b,c)=>(a||b)&&c],
 ['A ∧ (B ∨ C)','(A ∧ B) ∨ C',(a,b,c)=>a&&(b||c),(a,b,c)=>(a&&b)||c],
 ['(A → B) → C','A → (B → C)',(a,b,c)=>imp(imp(a,b),c),(a,b,c)=>imp(a,imp(b,c))],
 ['A → (B → C)','(A ∧ B) → C',(a,b,c)=>imp(a,imp(b,c)),(a,b,c)=>imp(a&&b,c)],
 ['¬(A ∨ B)','¬A ∧ ¬B',(a,b,c)=>!(a||b),(a,b,c)=>!a&&!b]
];
const EQ3_GEN = { t:'choice', gen:()=>{ const [l,r,f1,f2]=pick(PAIRS3); let cx=null;
  for(let k=0;k<8&&!cx;k++){ const a=!((k>>2)&1), b=!((k>>1)&1), c=!(k&1); if(!!f1(a,b,c)!==!!f2(a,b,c)) cx=[a,b,c,!!f1(a,b,c),!!f2(a,b,c)]; }
  const eq=!cx;
  return { q:`Para testar se ${l} e ${r} são equivalentes, monte a tabela-verdade da coluna ${l} ↔ ${r}. Elas são equivalentes?`, o:['Sim: a coluna ↔ é uma tautologia','Não: a coluna ↔ tem pelo menos um F'], a:eq?0:1,
    why: eq ? 'O resultado é V nas 8 linhas: a equivalência é uma tautologia, então as fórmulas são equivalentes.' : `Contraexemplo com A = ${V(cx[0])}, B = ${V(cx[1])}, C = ${V(cx[2])}: o lado esquerdo vale ${V(cx[3])} e o direito vale ${V(cx[4])}. A coluna ↔ tem um F: NÃO são equivalentes.`, meta:{eq3:[l,r,eq]} }; }};

const CUPOM_GEN = { t:'choice', gen:()=>{ const g=pick(['F','M']), val=Math.random()<.25 ? 50 : R(20,120)+pick([0,.5,.99]), A=g==='F', B=val>50, C=A&&B, vtxt=val.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  return { q:`Campanha: ganha cupom de 10% o cliente do sexo feminino (A) E com compra superior a R$ 50,00 (B). Cliente: gênero ${g}, compra de R$ ${vtxt}. A proposição C (ganha o cupom) é...`, o:['V','F'], a:C?0:1,
    why:`A é ${V(A)}. B (compra > 50,00) é ${V(B)}${val===50?' (R$ 50,00 exatos não são superiores a 50)':''}. C = A ∧ B = ${V(C)}.`, meta:{cupom:[g,val]} }; }};

/* Aplicações da tabela-verdade: precedência, buscas de imóveis, combustíveis, clientes potenciais e cupons */
const PREC_POOL = [
 ['¬A ∧ B',(a,b)=>!a&&b], ['¬A ∨ B → C',(a,b,c)=>imp(!a||b,c)], ['A ∧ B → C',(a,b,c)=>imp(a&&b,c)], ['A ∨ B → C',(a,b,c)=>imp(a||b,c)],
 ['A → B ∧ C',(a,b,c)=>imp(a,b&&c)], ['A → B ∨ C',(a,b,c)=>imp(a,b||c)], ['A ↔ B ∧ C',(a,b,c)=>a===(b&&c)], ['A ∧ ¬B → C',(a,b,c)=>imp(a&&!b,c)],
 ['¬A → B ∨ C',(a,b,c)=>imp(!a,b||c)], ['A ∨ B ↔ C',(a,b,c)=>(a||b)===c], ['A → B ↔ C',(a,b,c)=>imp(a,b)===c]
];
const PRECVAL_GEN = { t:'choice', gen:()=>{ const [lab,fn]=pick(PREC_POOL), a=Math.random()<.5, b=Math.random()<.5, c=Math.random()<.5, v=!!fn(a,b,c),
  used=['A','B','C'].filter(L=>lab.includes(L)), val={A:a,B:b,C:c}, attr=used.map(L=>`${L} = ${V(val[L])}`).join(', ');
  return { q:`Sem parênteses, aplicando a ordem de precedência (¬, depois ∧/∨, depois →, depois ↔): com ${attr}, qual é o valor de ${lab}?`, o:['V','F'], a:v?0:1,
    hint:'Resolva primeiro a negação, depois ∧/∨, depois a implicação, depois a bicondicional.', why:`Seguindo a precedência (¬ → ∧/∨ → → → ↔) com ${attr}, a fórmula ${lab} resulta em ${V(v)}.`, meta:{precval:[lab,a,b,c]} }; }};

const PRECFIRST_POOL = [
 ['A ∨ ¬B → C','¬B',['¬B','A ∨ ¬B','¬B → C','A ∨ ¬B → C']],
 ['A ∧ B → C','A ∧ B',['A ∧ B','B → C','¬C','A ∧ B → C']],
 ['A ∨ (B → C)','B → C',['B → C','A ∨ B','A → C','A ∨ (B → C)']],
 ['¬(A ∧ B) ∨ C','A ∧ B',['A ∧ B','¬(A ∧ B)','¬A','B ∨ C']],
 ['A ↔ B → C','B → C',['B → C','A ↔ B','A → C','¬B']],
 ['((A ∧ B) ∨ C) → ¬A','A ∧ B',['A ∧ B','(A ∧ B) ∨ C','¬A','C → ¬A']],
 ['A → B ∧ ¬C','¬C',['¬C','B ∧ ¬C','A → B','A ↔ B']],
 ['(A ∨ B) ∧ ¬C','A ∨ B',['A ∨ B','¬C','(A ∨ B) ∧ ¬C','B ∧ ¬C']]
];
const PRECFIRST_GEN = { t:'choice', gen:()=>{ const [f,first,opts]=pick(PRECFIRST_POOL), o=shuf(opts);
  return { q:`Na fórmula ${f}, qual operação deve ser feita PRIMEIRO?`, o, a:o.indexOf(first), hint:'Parênteses mais internos primeiro; depois ¬; depois ∧/∨; depois →; por último ↔.',
    why:`A primeira operação é ${first}: parênteses mais internos primeiro e, sem parênteses, vale a ordem ¬, ∧/∨, →, ↔.`, meta:{precfirst:[f,first,opts]} }; }};

const PARENS_POOL = [
 ['A ∧ B → A','A ∧ (B → A)',(a,b)=>imp(a&&b,a),(a,b)=>a&&imp(b,a)],
 ['A ∧ B → C','A ∧ (B → C)',(a,b,c)=>imp(a&&b,c),(a,b,c)=>a&&imp(b,c)],
 ['A ∨ B → C','A ∨ (B → C)',(a,b,c)=>imp(a||b,c),(a,b,c)=>a||imp(b,c)],
 ['A → B ∧ C','(A → B) ∧ C',(a,b,c)=>imp(a,b&&c),(a,b,c)=>imp(a,b)&&c],
 ['¬A ∧ B','¬(A ∧ B)',(a,b)=>!a&&b,(a,b)=>!(a&&b)],
 ['A ↔ B ∧ C','(A ↔ B) ∧ C',(a,b,c)=>a===(b&&c),(a,b,c)=>(a===b)&&c],
 ['A ↔ B → C','(A ↔ B) → C',(a,b,c)=>(a===imp(b,c)),(a,b,c)=>imp(a===b,c)],
 ['A ∨ ¬B','A ∨ (¬B)',(a,b)=>a||!b,(a,b)=>a||(!b)],
 ['¬A ∧ B','(¬A) ∧ B',(a,b)=>!a&&b,(a,b)=>(!a)&&b],
 ['A → B ∧ C','A → (B ∧ C)',(a,b,c)=>imp(a,b&&c),(a,b,c)=>imp(a,b&&c)],
 ['A ∧ B → C','(A ∧ B) → C',(a,b,c)=>imp(a&&b,c),(a,b,c)=>imp(a&&b,c)],
 ['A ∨ B → C','(A ∨ B) → C',(a,b,c)=>imp(a||b,c),(a,b,c)=>imp(a||b,c)],
 ['A ↔ B → C','A ↔ (B → C)',(a,b,c)=>(a===imp(b,c)),(a,b,c)=>(a===imp(b,c))]
];
const PARENS_GEN = { t:'choice', gen:()=>{ const [f1,f2,g1,g2]=pick(PARENS_POOL); let cx=null;
  for(let k=0;k<8&&!cx;k++){ const a=!((k>>2)&1), b=!((k>>1)&1), c=!(k&1); if(!!g1(a,b,c)!==!!g2(a,b,c)) cx=[a,b,c,!!g1(a,b,c),!!g2(a,b,c)]; }
  const same=!cx;
  return { q:`As fórmulas ${f1} e ${f2} têm o mesmo valor para todas as combinações de A, B e C?`, o:['Sim: os parênteses só reforçam a precedência','Não: os parênteses mudam a ordem e o resultado'], a:same?0:1,
    why: same ? 'Os parênteses escritos coincidem com a ordem de precedência, então não mudam nada (são redundantes).' : `Com A = ${V(cx[0])}, B = ${V(cx[1])}, C = ${V(cx[2])}: ${f1} vale ${V(cx[3])} e ${f2} vale ${V(cx[4])}. Os parênteses forçam outra ordem de resolução.`, meta:{parens:[f1,f2,same]} }; }};

const RESOLVE_POOL = [
 ['((A ∨ B) → C) ∧ A',['A ∨ B','(A ∨ B) → C','((A ∨ B) → C) ∧ A']],
 ['¬(A ∧ (B ∨ C))',['B ∨ C','A ∧ (B ∨ C)','¬(A ∧ (B ∨ C))']],
 ['((A → B) ∧ C) ∨ D',['A → B','(A → B) ∧ C','((A → B) ∧ C) ∨ D']],
 ['(¬(A ∨ B) → C) ↔ D',['A ∨ B','¬(A ∨ B)','¬(A ∨ B) → C','(¬(A ∨ B) → C) ↔ D']],
 ['(A ∨ (B ∧ C)) → D',['B ∧ C','A ∨ (B ∧ C)','(A ∨ (B ∧ C)) → D']],
 ['P ∧ (Q ∨ (R → S))',['R → S','Q ∨ (R → S)','P ∧ (Q ∨ (R → S))']],
 ['((P ∨ Q) ∧ R) → S',['P ∨ Q','(P ∨ Q) ∧ R','((P ∨ Q) ∧ R) → S']]
];
const RESOLVE_GEN = { t:'order', gen:()=>{ const [f,steps]=pick(RESOLVE_POOL);
  return { q:`Ordene os passos para resolver ${f}, começando pelos parênteses mais internos.`, l:steps, why:'Resolve-se de dentro para fora: cada resultado vira entrada da operação seguinte, até chegar à operação fora dos parênteses.', meta:{resolve:[f,steps]} }; }};

const PYPREC_GEN = { t:'choice', gen:()=>{ const a=Math.random()<.5, b=Math.random()<.5, c=Math.random()<.5, v=a||(b&&c), py=x=>x?'True':'False';
  return { q:'Em Python (e em Java, com || e &&), o and tem precedência sobre o or. Qual é a saída?', code:`print(${py(a)} or ${py(b)} and ${py(c)})`, o:['True','False'], a:v?0:1,
    why:`Primeiro o and: ${py(b)} and ${py(c)} = ${py(b&&c)}. Depois o or: ${py(a)} or ${py(b&&c)} = ${py(v)}. Na prática: use parênteses sempre que misturar and e or.`, meta:{pyprec:[a,b,c]} }; }};

/* busca de imóveis (Figura 1): OU dentro de cada grupo, E entre os grupos */
const IM_T = ['Kitnet','Apartamento','Casa'];
const imPl = (x,w) => `${x} ${w}${x>1?'s':''}`;
const imV = x => x===0 ? 'sem vaga' : imPl(x,'vaga');
const imG = (arr,f) => { const s=arr.map(f).join(' OU '); return arr.length>1 ? `(${s})` : s; };
const imExpr = s => [imG(s.t,x=>x), imG(s.d,x=>imPl(x,'quarto')), imG(s.b,x=>imPl(x,'banheiro')), imG(s.v,imV)].join(' E ');
const imSel = () => ({ t:shuf(IM_T).slice(0,R(1,2)).sort((x,y)=>IM_T.indexOf(x)-IM_T.indexOf(y)), d:rs(1,4,R(1,2)), b:rs(1,4,R(1,2)), v:rs(0,3,R(1,2)) });
const IMOVEL_GEN = { t:'choice', gen:()=>{ const s=imSel(), p={t:pick(s.t),d:pick(s.d),b:pick(s.b),v:pick(s.v)};
  if(Math.random()<.55){ const w=pick(['t','d','b','v']); if(w==='t') p.t=pick(IM_T.filter(x=>!s.t.includes(x))); else { const all=w==='v'?[0,1,2,3]:[1,2,3,4]; p[w]=pick(all.filter(x=>!s[w].includes(x))); } }
  const ok=[s.t.includes(p.t), s.d.includes(p.d), s.b.includes(p.b), s.v.includes(p.v)], res=ok.every(Boolean);
  return { q:`No site de busca você marcou: ${imExpr(s)}. O imóvel "${p.t}, ${imPl(p.d,'quarto')}, ${imPl(p.b,'banheiro')}, ${imV(p.v)}" aparece nos resultados?`, o:['Sim: satisfaz todos os grupos','Não: falha em pelo menos um grupo'], a:res?0:1,
    why:`Dentro de cada grupo vale o OU; entre os grupos vale o E. Tipo: ${V(ok[0])}; quartos: ${V(ok[1])}; banheiros: ${V(ok[2])}; vagas: ${V(ok[3])}. ${ok.map(V).join(' ∧ ')} = ${V(res)}.`, meta:{imovel:[s,p]} }; }};
const IMOVELCNT_GEN = { t:'num', gen:()=>{ const s=imSel(), n=s.t.length*s.d.length*s.b.length*s.v.length;
  return { q:`Com a busca ${imExpr(s)}, quantas combinações diferentes (tipo, quartos, banheiros, vagas) satisfazem a expressão?`, ans:n, hint:'Cada grupo de OU oferece algumas opções; os grupos se combinam pelo E (princípio multiplicativo).',
    why:`${s.t.length} × ${s.d.length} × ${s.b.length} × ${s.v.length} = ${n} combinações.`, meta:{imcount:s} }; }};

/* combustíveis (Tabela 2, Quadros 4 a 6): (¬A ∧ B) → C */
const COMB_MUN = ['Brasília','Rio de Janeiro','Blumenau','Curitiba','Recife'], COMB_PROD = ['Gasolina','Etanol','Diesel S10'], COMB_BAND = ['Petrobras','Ipiranga','Shell','Bandeira branca'];
const COMB_GEN = { t:'choice', gen:()=>{ const bias=Math.random()<.4, m=bias?pick(COMB_MUN.slice(1)):pick(COMB_MUN), p=bias?'Gasolina':pick(COMB_PROD), band=pick(COMB_BAND), k=pick(['AB','R','I','I','py']),
  A=m==='Brasília', B=p==='Gasolina', C=band==='Petrobras', Rr=!A&&B, rule=imp(Rr,C);
  if(k==='AB') return { q:`A: "o município é Brasília". B: "o combustível é gasolina". Registro: município ${m}, combustível ${p}. Quais os valores de A e B?`, o:['A = V e B = V','A = V e B = F','A = F e B = V','A = F e B = F'], a:(A?0:2)+(B?0:1), why:`Município ${m}: A = ${V(A)}. Combustível ${p}: B = ${V(B)}.`, meta:{comb:[k,m,p,band]} };
  if(k==='R') return { q:`Registro: município ${m}, combustível ${p}. Qual é o valor de ¬A ∧ B (a cidade NÃO é Brasília E o combustível é gasolina)?`, o:['V','F'], a:Rr?0:1, why:`A = ${V(A)}, então ¬A = ${V(!A)}. B = ${V(B)}. ¬A ∧ B = ${V(!A)} ∧ ${V(B)} = ${V(Rr)}.`, meta:{comb:[k,m,p,band]} };
  if(k==='I') return { q:`Regra: "Se a cidade não for Brasília e o combustível for gasolina, então a bandeira é Petrobras", ou seja, (¬A ∧ B) → C. Registro: ${m}, ${p}, bandeira ${band}. A regra é verdadeira para esse registro?`, o:['Sim: a regra é verdadeira (V)','Não: a regra é violada (F)'], a:rule?0:1,
    why: Rr ? `¬A ∧ B = V. Então o valor da regra é o de C (bandeira Petrobras): ${V(C)}.` : `¬A ∧ B = F (antecedente falso), então a implicação é V, qualquer que seja a bandeira.`, meta:{comb:[k,m,p,band]} };
  const code=`municipio = "${m}"\ncombustivel = "${p}"\nif municipio != "Brasília" and combustivel == "Gasolina":\n    print("Petrobras")\nelse:\n    print("outra regra")`;
  return { q:'Qual é a saída deste código (a condição é ¬A ∧ B)?', code, o:['Petrobras','outra regra'], a:Rr?0:1, why:`A condição é verdadeira só se o município não é Brasília E o combustível é Gasolina. Aqui ¬A ∧ B = ${V(Rr)}.`, meta:{comb:[k,m,p,band]} }; }};

/* clientes potenciais: (F ∨ M) ∧ (30 ≤ idade ≤ 45) ∧ (compras ≥ 10) ∧ (ticket médio ≥ 50) */
const POTEN_GEN = { t:'choice', gen:()=>{ const g=pick(['F','M']), mode=pick(['ok','ok','idade','compras','ticket','varias']);
  let kind=pick(['pot','falha']); let bad={idade:false,compras:false,ticket:false};
  if(mode==='varias'){ if(kind==='falha') kind='pot'; const ks=shuf(['idade','compras','ticket']).slice(0,2); ks.forEach(x=>bad[x]=true); } else if(mode!=='ok') bad[mode]=true;
  const i = bad.idade ? pick([R(20,29),R(46,60)]) : (Math.random()<.2 ? pick([30,45]) : R(30,45)), c = bad.compras ? R(1,9) : R(11,40), t = bad.ticket ? R(15,49) : R(51,200);
  const ok=[true,i>=30&&i<=45,c>=10,t>=50], pot=ok.every(Boolean), fails=[!ok[1]&&'a idade',!ok[2]&&'o total de compras',!ok[3]&&'o ticket médio'].filter(Boolean);
  const head=`Regra: potencial = (feminino OU masculino) E (idade de 30 a 45, inclusive) E (compras ≥ 10) E (ticket médio ≥ 50). Cliente: ${g}, ${i} anos, ${c} compras, ticket médio de R$ ${t},00.`;
  if(kind==='pot') return { q:`${head} Qual o valor de cliente_potencial?`, o:['V','F'], a:pot?0:1, why:`Gênero: V (só existem F e M). Idade: ${V(ok[1])}. Compras: ${V(ok[2])}. Ticket: ${V(ok[3])}. Conjunção de tudo: ${V(pot)}.${pot?'':` Reprovam: ${fails.join(' e ')}.`}`, meta:{poten:[kind,g,i,c,t]} };
  return { q:`${head} Qual critério reprova esse cliente?`, o:['A idade','O total de compras','O ticket médio','Nenhum: ele é potencial'], a:pot?3:(!ok[1]?0:!ok[2]?1:2), why: pot ? 'Todos os critérios são verdadeiros: a conjunção é V, então ele é potencial.' : `Só ${fails.join(' e ')} ${fails.length>1?'falham':'falha'}. Basta uma condição falsa para a conjunção toda ser F.`, meta:{poten:[kind,g,i,c,t]} }; }};

/* cupons: P → R (10%) e ¬P → S (5%) */
const CUPPS_GEN = { t:'choice', gen:()=>{ const P=Math.random()<.5, S=Math.random()<.5, k=pick(['cupom','imp']);
  if(k==='cupom') return { q:`Regras: P → R (potencial ganha cupom de 10%) e ¬P → S (quem NÃO é potencial ganha cupom de 5%). Um cliente ${P?'tem':'não tem'} potencial de compra (P = ${V(P)}). Que cupom ele recebe?`, o:['10% (R)','5% (S)','Os dois','Nenhum'], a:P?0:1,
    why: P ? 'P = V ativa a regra P → R: ganha 10%. Em ¬P → S o antecedente é falso, então S não é acionado.' : 'P = F: ¬P é V, então ¬P → S aciona o cupom de 5%.', meta:{cuppt:[P,S,k]} };
  return { q:`Para um cliente com P = ${V(P)}, o cupom de 5% (S) ${S?'é concedido (S = V)':'não é concedido (S = F)'}. Qual o valor lógico da fórmula ¬P → S?`, o:['V','F'], a:imp(!P,S)?0:1,
    why: P ? 'P = V, então ¬P = F: o antecedente é falso e a implicação é V.' : `P = F, então ¬P = V: o valor da implicação é o de S, que é ${V(S)}.`, meta:{cuppt:[P,S,k]} }; }};

/* Fechamento da Unidade 4: candidatos qualificados e sistema de segurança */
const QUAL_GEN = { t:'choice', gen:()=>{ const A=Math.random()<.5, B=Math.random()<.5, Q=(A&&B)||(!A&&B);
  return { q:`Q = (A ∧ B) ∨ (¬A ∧ B), com A: "sabe programar" e B: "sabe se comunicar". Candidato: ${A?'sabe':'não sabe'} programar e ${B?'sabe':'não sabe'} se comunicar. Ele é qualificado (Q)?`, o:['Sim: Q = V','Não: Q = F'], a:Q?0:1,
    why:`(A ∧ B) = ${V(A&&B)} e (¬A ∧ B) = ${V(!A&&B)}. Q = ${V(A&&B)} ∨ ${V(!A&&B)} = ${V(Q)}. Note que Q sempre tem o mesmo valor de B.`, meta:{qual:[A,B]} }; }};
const SECACC_GEN = { t:'choice', gen:()=>{ const S=Math.random()<.5, C=Math.random()<.5, H=Math.random()<.5, A=(S&&C)||(H&&C);
  return { q:`Regra: o acesso é liberado se e somente se (S ∧ C) ∨ (H ∧ C), com S: sensor detecta movimento, C: código correto, H: horário comercial. Situação: S = ${V(S)}, C = ${V(C)}, H = ${V(H)}. O acesso (A) é liberado?`, o:['Sim: A = V','Não: A = F'], a:A?0:1,
    why:`S ∧ C = ${V(S&&C)} e H ∧ C = ${V(H&&C)}. A disjunção dá ${V(A)}. ${C?'':'Sem o código correto o acesso nunca é liberado. '}Observe que a regra equivale a C ∧ (S ∨ H).`, meta:{secacc:[S,C,H]} }; }};

/* Algoritmos e Programação em C: fluxogramas, atribuição, tipos, printf/scanf e média */
const FLUX = [['Terminal','Representa o início ou o fim de um fluxograma'],['Entrada manual','Determina a entrada manual de dados, geralmente por teclado'],['Processamento','Representa a execução de ações de processamento, como uma soma'],['Exibição','Mostra o resultado de uma ação ou uma informação, geralmente na tela'],['Decisão','Representa desvios condicionais (tomada de decisão) e laços condicionais']];
const FLUX_GEN = { t:'choice', gen:()=>{ const k=R(0,4), sym=Math.random()<.5;
  if(sym){ const o=shuf(FLUX.map(x=>x[1])); return { q:`Em um fluxograma, o que representa o símbolo "${FLUX[k][0]}"?`, o, a:o.indexOf(FLUX[k][1]), why:`${FLUX[k][0]}: ${FLUX[k][1].toLowerCase()}.`, meta:{flux:[k,'sym']} }; }
  const o=shuf(FLUX.map(x=>x[0])); return { q:`Qual símbolo de fluxograma "${FLUX[k][1].toLowerCase()}"?`, o, a:o.indexOf(FLUX[k][0]), why:`É o símbolo ${FLUX[k][0]}: ${FLUX[k][1].toLowerCase()}.`, meta:{flux:[k,'desc']} }; }};
const FLUXSIT = [['Marcar o começo do algoritmo','Terminal'],['Marcar o fim do algoritmo','Terminal'],['Ler a nota digitada pelo usuário no teclado','Entrada manual'],['Calcular soma = nota1 + nota2','Processamento'],['Calcular media = soma / 2','Processamento'],['Mostrar na tela o texto "Digite o valor de nota1"','Exibição'],['Mostrar o resultado da média na tela','Exibição'],['Verificar se media >= 6 (Sim ou Não)','Decisão'],['Verificar se num >= 0 (Sim ou Não)','Decisão'],['Declarar as variáveis nota1, nota2, soma e media','Processamento']];
const FLUXSIT_GEN = { t:'choice', gen:()=>{ const [s,n]=pick(FLUXSIT), o=shuf(FLUX.map(x=>x[0]));
  return { q:`Qual símbolo do fluxograma usar para: ${s}?`, o, a:o.indexOf(n), why:`Esse passo é ${n.toLowerCase()}.`, meta:{fluxsit:[s,n]} }; }};

const ATRIB_GEN = { t:'num', gen:()=>{ const a=R(2,9), b=R(2,9), c=R(2,4), v=pick(['soma','total']), w=pick(['x','y']);
  const prog=[`valor1 = ${a}`,`valor2 = valor1 + ${b}`,`valor1 = valor2 * ${c}`], ask=pick(['valor1','valor2']), env={valor1:a}; env.valor2=a+b; env.valor1=env.valor2*c;
  const show=prog.map(l=>l.replace('=','←').replace('*','×')).join('; ');
  return { q:`Atribuições em sequência: ${show}. Qual o valor final de ${ask}?`, ans:env[ask], hint:'Execute de cima para baixo; cada ← troca o valor da variável.', why:`valor1 = ${a}; valor2 = ${a} + ${b} = ${a+b}; valor1 = ${a+b} × ${c} = ${(a+b)*c}.`, meta:{prog,ask} }; }};

const POSNEG_GEN = { t:'choice', gen:()=>{ const n=Math.random()<.2?0:R(-9,9);
  return { q:`Algoritmo do material: "se num >= 0, o número é positivo; se for falso, é negativo". Para num = ${n}, qual é a saída do algoritmo?`, o:['positivo','negativo'], a:n>=0?0:1,
    why:`${n} >= 0 é ${n>=0?'verdadeiro':'falso'}, então a saída é "${n>=0?'positivo':'negativo'}".${n===0?' Na matemática o zero não é positivo nem negativo; o algoritmo do material o classifica como positivo.':''}`, meta:{posneg:[n]} }; }};

const APROV_GEN = { t:'choice', gen:()=>{ let n1=R(0,20)/2, n2=R(0,20)/2; if(Math.random()<.3){ n1=R(2,10)/2+2; n2=12-n1; if(n2<0||n2>10){ n1=6; n2=6; } }
  const m=(n1+n2)/2, ok=m>=6, f=x=>x.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:2});
  return { q:`Algoritmo da média: media = (nota1 + nota2) / 2; "se média maior ou igual a 6, aprovado; senão, reprovado". Notas: ${f(n1)} e ${f(n2)}. Qual o resultado?`, o:['Aprovado','Reprovado'], a:ok?0:1,
    why:`media = (${f(n1)} + ${f(n2)}) / 2 = ${f(m)}. ${f(m)} >= 6 é ${ok?'verdadeiro':'falso'}${m===6?' (6 exatos já aprova, pois a condição é "maior ou igual")':''}: ${ok?'aprovado':'reprovado'}.`, meta:{aprov:[n1,n2]} }; }};

const TIPOS_C = [['a idade de uma pessoa (35)','int'],['o preço de um produto (19,90)','float'],['a inicial de um nome (J)','char'],['a quantidade de alunos de uma turma (42)','int'],['a nota de uma prova (7,5)','float'],['a letra do sexo, M ou F','char'],['a temperatura corporal (36,6)','float'],['o número de filhos (2)','int']];
const TIPO_GEN = { t:'choice', gen:()=>{ const k=R(0,TIPOS_C.length-1), o=shuf(['int','float','char','void']);
  return { q:`Em C, qual tipo de variável é o mais adequado para guardar ${TIPOS_C[k][0]}?`, o, a:o.indexOf(TIPOS_C[k][1]), why:`${TIPOS_C[k][1]==='int'?'int guarda números inteiros':TIPOS_C[k][1]==='float'?'float guarda valores decimais (ponto flutuante)':'char guarda um caractere, escrito entre aspas simples'}. void não guarda valores.`, meta:{tipo:[k]} }; }};

const CTRLS = [['um número inteiro','%d'],['um número decimal (ponto flutuante)','%f'],['um caractere','%c'],['uma sequência de caracteres (string)','%s'],['um número em notação científica','%e']];
const CTRL_GEN = { t:'choice', gen:()=>{ const k=R(0,4), o=shuf(CTRLS.map(x=>x[1]));
  return { q:`Qual código de controle exibe ou lê ${CTRLS[k][0]} com printf e scanf?`, o, a:o.indexOf(CTRLS[k][1]), why:`${CTRLS[k][1]} é o código para ${CTRLS[k][0]}.`, meta:{ctrl:[k]} }; }};

const PRINTF_GEN = { t:'choice', gen:()=>{ const kind=pick(['d','f2','f1','c','sum']); let code,out,bad;
  if(kind==='d'){ const x=R(1,99); code=`int x = ${x};\nprintf("Valor: %d", x);`; out=`Valor: ${x}`; bad=['Valor: %d',`Valor: ${x+1}`,`${x}`]; }
  else if(kind==='f2'){ const y=R(1,9)+pick([.25,.5,.75]); code=`float y = ${y};\nprintf("%.2f", y);`; out=y.toFixed(2); bad=[y.toFixed(1),String(Math.round(y)),y.toFixed(3)]; }
  else if(kind==='f1'){ const y=R(1,9)+.5; code=`float y = ${y};\nprintf("%.1f", y);`; out=y.toFixed(1); bad=[y.toFixed(2),String(Math.floor(y)),String(Math.round(y))]; }
  else if(kind==='c'){ const ch=pick(['a','b','k','M','Z']); code=`char ch = '${ch}';\nprintf("%c", ch);`; out=ch; bad=[String(ch.charCodeAt(0)),`'${ch}'`,'%c']; }
  else { const a=R(2,9), b=R(2,9); code=`int a = ${a}, b = ${b};\nprintf("%d + %d = %d", a, b, a + b);`; out=`${a} + ${b} = ${a+b}`; bad=[`${a} + ${b} = %d`,`${a+b}`,`${a} + ${b} = ${a*b}`,`${a} + ${b} = ${a+b+1}`]; }
  const opts=[...new Set([out,...bad.filter(x=>x!==out)])].slice(0,4), o=shuf(opts);
  return { q:'O que este trecho de código em C mostra na tela?', code, o, a:o.indexOf(out), why:`O código de controle é substituído pelo valor da variável (${kind==='f2'?'%.2f usa duas casas decimais':kind==='f1'?'%.1f usa uma casa decimal':kind==='c'?'%c mostra um caractere':'%d mostra um inteiro'}). Saída: ${out}.`, meta:{printf:[kind,code,out]} }; }};

const MEDIAC_GEN = { t:'choice', gen:()=>{ const n1=R(0,20)/2, n2=R(0,20)/2, avg=(n1+n2)/2, out=`Media = ${avg.toFixed(2)}`;
  const bad=[`Media = ${avg.toFixed(1)}`,`Media = ${(n1+n2).toFixed(2)}`,`Media = ${Math.floor(avg)}`,`Media = ${(n1+n2/2).toFixed(2)}`], o=shuf([...new Set([out,...bad.filter(x=>x!==out)])].slice(0,4));
  const code='#include <stdio.h>\nint main(){\n  float num1, num2, media;\n  printf("Digite o primeiro numero: ");\n  scanf("%f", &num1);\n  printf("Digite o segundo numero: ");\n  scanf("%f", &num2);\n  media = (num1 + num2)/2;\n  printf("Media = %.2f", media);\n  return 0;\n}';
  return { q:`O usuário digita ${n1} e ${n2} neste programa. Qual a última linha exibida?`, code, o, a:o.indexOf(out), why:`media = (${n1} + ${n2})/2 = ${avg}. Com %.2f aparecem duas casas decimais: ${out}. (O printf escreve o ponto decimal, não a vírgula.)`, meta:{mediac:[n1,n2]} }; }};

/* Variáveis e constantes em C: nomes, bytes, leitura/escrita, const/#define e preço final */
const NOMES_OK = ['idade','num2','salario','qtd_atomos','preco_venda','valor1','nota_final','taxaImposto','total','genero'];
const NOMES_BAD = [['2num','começa com número'],['preço','tem letra com acento'],['preco venda','tem espaço'],['valor-final','usa o símbolo -'],['nome@','usa o símbolo @'],['1lugar','começa com número'],['saldo total','tem espaço'],['média','tem letra com acento'],['qtd#','usa o símbolo #'],['preço_final','tem letra com acento']];
const NOME_GEN = { t:'choice', gen:()=>{ const ok=pick(NOMES_OK), bad=shuf(NOMES_BAD).slice(0,3), o=shuf([ok,...bad.map(x=>x[0])]);
  return { q:'Qual destes é um nome de variável válido em C (pelas regras da aula)?', o, a:o.indexOf(ok), why:`${ok} só tem letras, números e underline, e começa com letra. ${bad.map(x=>x[0]+' '+x[1]).join('; ')}.`, meta:{nome:[ok,bad.map(x=>x[0])]} }; }};

const TIPOS2 = [['se o usuário confirmou a compra (verdadeiro ou falso)','bool'],['o gênero da pessoa (F ou M)','char'],['o salário (7500.50)','float'],['a idade de uma pessoa (35)','int'],['se a porta está aberta (sim ou não)','bool'],['o peso de uma pessoa (72.5)','float'],['o código de um produto (1050)','int'],['a inicial do estado (M)','char']];
const TIPO2_GEN = { t:'choice', gen:()=>{ const k=R(0,TIPOS2.length-1), o=shuf(['int','float','char','bool']);
  return { q:`Qual tipo é o mais adequado para guardar ${TIPOS2[k][0]}?`, o, a:o.indexOf(TIPOS2[k][1]), why:`${TIPOS2[k][1]==='bool'?'bool guarda só verdadeiro ou falso (exige #include <stdbool.h>)':TIPOS2[k][1]==='char'?'char guarda um caractere, entre aspas simples':TIPOS2[k][1]==='float'?'float guarda valores reais, com casas decimais':'int guarda números inteiros'}.`, meta:{tipo2:[k]} }; }};

const BYTES_T = [['int',4],['float',4],['double',8],['char',1],['short int',2],['long double',16]];
const BYTES_GEN = { t:'num', gen:()=>{ const [n,b]=pick(BYTES_T);
  return { q:`Segundo a Tabela 1 do material, quantos bytes ocupa uma variável do tipo ${n}?`, ans:b, hint:'int e float: 4; double: 8; char: 1; short int: 2; long double: 16.', why:`${n} ocupa ${b} byte${b>1?'s':''} (${b*8} bits).`, meta:{bytes:[n]} }; }};
const VALORES_GEN = { t:'num', gen:()=>{ const n=pick([1,2]), v=2**(8*n);
  return { q:`Quantos valores diferentes cabem em uma variável de ${n} byte${n>1?'s':''} (${8*n} bits)? Cada bit guarda 0 ou 1.`, ans:v, hint:`2 elevado ao número de bits: 2^${8*n}.`, why:`${8*n} bits dão 2^${8*n} = ${v.toLocaleString('pt-BR')} combinações.`, meta:{valores:[n]} }; }};

const Q2_GEN = { t:'choice', gen:()=>{ const ch=pick(['k','a','Z','m','T']), v1=R(1,9)+pick([.25,.5,.75]), v2=R(1,9), w=pick([1,2,3]);
  const out=[`Variável 1 = ${ch}`,`Variavel 2 = ${v1.toFixed(2)}`,`Variavel 3 = ${v2.toFixed(2)}`][w-1];
  const bad=[`Variável 1 = ${ch.charCodeAt(0)}`,`Variavel 2 = ${v1}`,`Variavel 2 = ${v2.toFixed(2)}`,`Variavel 3 = ${v1.toFixed(2)}`,`Variavel 3 = ${v2}`,`Variável 1 = ${v1.toFixed(2)}`];
  const o=shuf([...new Set([out,...shuf(bad).filter(x=>x!==out).slice(0,3)])]);
  const code='char caractere;\nfloat valor1, valor2;\nscanf("%c", &caractere);\nscanf("%f", &valor1);\nscanf("%f", &valor2);\nprintf("Variável 1 = %c\\n", caractere);\nprintf("Variavel 2 = %.2f\\n", valor1);\nprintf("Variavel 3 = %.2f\\n", valor2);';
  return { q:`Com este trecho do Quadro 2, o usuário digita o caractere ${ch}, depois ${v1} e depois ${v2}. O que aparece na linha ${w} de saída?`, code, o, a:o.indexOf(out), why:`A linha ${w} imprime ${w===1?'o caractere com %c':'o valor com %.2f (duas casas decimais)'}: ${out}.`, meta:{q2:[ch,v1,v2,w]} }; }};

const CONST_GEN = { t:'choice', gen:()=>{ const kind=pick(['const','var','define']), x=R(1,9), y=R(10,99), ERR='Erro de compilação: não se pode alterar uma constante';
  let code,out,why;
  if(kind==='const'){ code='const int x = '+x+';\nx = '+y+';\nprintf("%d", x);'; out=ERR; why='x foi criada com const: tentar alterá-la faz o compilador emitir erro e não gerar o executável.'; }
  else if(kind==='var'){ code='int x = '+x+';\nx = '+y+';\nprintf("%d", x);'; out='Mostra '+y; why='x é uma variável comum: o valor pode ser alterado, e o printf mostra o último valor atribuído.'; }
  else { code='#define LIMITE '+x+'\nprintf("%d", LIMITE + '+y+');'; out='Mostra '+(x+y); why='#define cria um rótulo: LIMITE é trocado por '+x+', então a conta é '+x+' + '+y+'.'; }
  const pool=[...new Set([ERR,'Mostra '+x,'Mostra '+y,'Mostra '+(x+y)])].filter(v=>v!==out), opts=shuf([out,...shuf(pool).slice(0,3)]);
  return { q:'O que acontece com este trecho em C?', code, o:opts, a:opts.indexOf(out), why, meta:{const:[kind,x,y]} }; }};

const PRECO_GEN = { t:'num', gen:()=>{ const p=pick([800,1000,1200,1500,2000,2500]), imp=pick([5,10,15]), desc=pick([5,10,20]), fin=p+p*imp/100-p*desc/100;
  return { q:`Como no programa da loja: precoFinal = precoVenda + valorImposto - valorDesconto, com imposto e desconto calculados sobre o preço de venda. Preço de venda R$ ${p.toLocaleString('pt-BR')}, imposto de ${imp}% e desconto de ${desc}%. Qual o preço final (em reais)?`, ans:fin, hint:'valorImposto = preço × taxa; valorDesconto = preço × desconto.', why:`Imposto = ${p*imp/100}; desconto = ${p*desc/100}. ${p} + ${p*imp/100} − ${p*desc/100} = ${fin}.`, meta:{preco:[p,imp,desc]} }; }};

/* Operadores e expressões em C: aritméticos, ++/--, relacionais, lógicos, precedência e médias */
const MOD_GEN = { t:'num', gen:()=>{ const a=R(10,99), b=R(2,9), kind=pick(['mod','div']);
  if(kind==='mod') return { q:`Em C, com inteiros, qual é o valor de ${a} % ${b}?`, ans:a%b, hint:'% é o resto da divisão inteira.', why:`${a} / ${b} dá ${Math.floor(a/b)} (parte inteira) e sobra ${a%b}. Logo ${a} % ${b} = ${a%b}.`, meta:{mod:[a,b,kind]} };
  return { q:`Em C, com variáveis int, qual é o valor de ${a} / ${b}?`, ans:Math.floor(a/b), hint:'Divisão entre inteiros descarta a parte decimal.', why:`Entre dois int a divisão é inteira: ${a} / ${b} = ${Math.floor(a/b)} (o resto ${a%b} é descartado).`, meta:{mod:[a,b,kind]} }; }};

const INCDEC_GEN = { t:'num', gen:()=>{ const x=R(5,20), expr=pick(['x++','++x','x--','--x']), ask=pick(['y','x']), r=new Function(`let x=${x}, y; y = ${expr}; return {x,y};`)();
  const pre=expr.startsWith('++')||expr.startsWith('--');
  return { q:`Em C: x = ${x}; y = ${expr}; Qual é o valor final de ${ask}?`, ans:r[ask], hint:'Pós (x++): usa o valor e depois altera. Pré (++x): altera e depois usa.', why:`${pre?`Com ${expr.slice(0,2)}x (pré), x é alterado primeiro: x = ${r.x} e y recebe ${r.y}.`:`Com x${expr.slice(1)} (pós), y recebe o valor atual (${r.y}) e depois x vira ${r.x}.`} Valores finais: y = ${r.y}, x = ${r.x}.`, meta:{incdec:[x,expr,ask]} }; }};

const PRECARIT_GEN = { t:'num', gen:()=>{ let a,b,c,e,txt,v; do { a=R(2,9); b=R(2,9); c=R(2,9); e=pick(['a + b * c','(a + b) * c','a * b - c','a + b % c','a * b % c','a - b + c','a * (b + c)']); txt=e.replace(/a/g,a).replace(/b/g,b).replace(/c/g,c); v=new Function('return '+txt)(); } while(v<0);
  return { q:`Em C, com inteiros, qual é o valor da expressão ${txt}?`, ans:v, hint:'Parênteses primeiro; depois *, / e %; depois + e −.', why:`Respeitando a precedência (parênteses; * / %; + −), ${txt} = ${v}.`, meta:{arit:[txt]} }; }};

const REL_GEN = { t:'choice', gen:()=>{ const a=R(1,9), b=Math.random()<.35?a:R(1,9), op=pick(['==','!=','>','<','>=','<=']), v=new Function(`return +(${a} ${op} ${b});`)();
  return { q:`Em C, com x = ${a} e y = ${b}, qual é o resultado (0 ou 1) de x ${op} y?`, o:['0','1'], a:v, why:`${a} ${op} ${b} é ${v?'verdadeiro, então o C resulta em 1':'falso, então o C resulta em 0'}.`, meta:{rel:[a,b,op]} }; }};

const LOGC_EXPRS = ['(a == b) && (a == c)','(a == b) || (a == c)','!((a == b) || (a == c))','(a > b) && (b > c)','!(a > b)','(a != b) || (b == c)','!(a == b) && (c > a)'];
const LOGC_GEN = { t:'choice', gen:()=>{ const a=R(1,5), b=R(1,5), c=R(1,5), e=pick(LOGC_EXPRS), v=new Function('a','b','c','return +('+e+');')(a,b,c);
  return { q:`Qual é o valor (0 ou 1) mostrado por este código?`, code:`int a = ${a}, b = ${b}, c = ${c};\nprintf("%d", ${e});`, o:['0','1'], a:v, why:`Com a = ${a}, b = ${b} e c = ${c}, a expressão ${e} é ${v?'verdadeira (1)':'falsa (0)'}. && exige as duas condições, || basta uma e ! inverte.`, meta:{logc:[a,b,c,e]} }; }};

const MIX_EXPRS = ['a + b > c','a * 2 == b','a + b > c && a < b','a < b || b + c == 0','!(a + b == c)','a % 2 == 0 && b % 2 == 0','a + 1 >= b || c < a','(a + b) * c > 20'];
const MIX_GEN = { t:'choice', gen:()=>{ const a=R(1,9), b=R(1,9), c=R(1,9), e=pick(MIX_EXPRS), v=new Function('a','b','c','return +('+e+');')(a,b,c);
  return { q:`Com a = ${a}, b = ${b} e c = ${c}, qual é o resultado (0 ou 1) de ${e}? (aritméticos primeiro, depois relacionais, depois lógicos)`, o:['0','1'], a:v, why:`Resolve-se primeiro a aritmética, depois as comparações e por último os lógicos. Resultado: ${v}.`, meta:{mix:[a,b,c,e]} }; }};

const MEDIAINT_GEN = { t:'choice', gen:()=>{ let a,b,c,s; do { a=R(1,20); b=R(1,20); c=R(1,20); s=a+b+c; } while(s%3===0);
  const mode=pick(['int','float']), expr=mode==='int'?'(a + b + c) / 3':'(a + b + c) / 3.0', good=(mode==='int'?Math.trunc(s/3):s/3).toFixed(2), alt=(mode==='int'?s/3:Math.trunc(s/3)).toFixed(2);
  const pool=[...new Set([alt,(s/2).toFixed(2),String(Math.round(s/3)),(s/3).toFixed(1)])].filter(x=>x!==good), o=shuf([good,...shuf(pool).slice(0,3)]);
  return { q:'Qual é a saída de printf("%.2f", media)?', code:'int a = '+a+', b = '+b+', c = '+c+';\nfloat media = '+expr+';\nprintf("%.2f", media);', o, a:o.indexOf(good),
    why: mode==='int' ? 'a + b + c = '+s+' e "int / int" é divisão inteira: '+s+' / 3 = '+Math.trunc(s/3)+'. A parte decimal se perde ANTES de guardar no float. Saída: '+good+'.' : 'Dividir por 3.0 força a divisão decimal: '+s+' / 3.0 = '+(s/3).toFixed(4)+'... Saída: '+good+'.', meta:{mediaint:[a,b,c,mode]} }; }};

const MAIOR_GEN = { t:'choice', gen:()=>{ const m=[R(10,50),R(10,50),R(10,50)], k=R(0,2), y=[2020,2021,2022][k], others=[0,1,2].filter(i=>i!==k), v=+(m[k]>m[others[0]] && m[k]>m[others[1]]);
  return { q:`Com media_2020 = ${m[0]}, media_2021 = ${m[1]} e media_2022 = ${m[2]}, o programa mostra o resultado de ((media_${y} > media_${[2020,2021,2022][others[0]]}) && (media_${y} > media_${[2020,2021,2022][others[1]]})). Qual valor aparece (1 = ${y} obteve a maior média)?`, o:['0','1'], a:v, why:`${y} só tem a maior média se for maior que as duas outras ao mesmo tempo (&&). Resultado: ${v}.`, meta:{maior:[m,k]} }; }};

/* Fechamento da Unidade 1: caixa da pizzaria */
const pizzaCase = () => { let b,d,n,liq; do { b=R(5,25)*20; d=pick([5,10,15,20,25]); n=pick([2,4,5]); liq=b-b*d/100; } while(!Number.isInteger(liq/n)); return {b,d,n,liq}; };
const PIZZA_GEN = { t:'num', gen:()=>{ const {b,d,n,liq}=pizzaCase(), ask=pick(['liq','pessoa']);
  return { q:`Caixa da pizzaria: conta de R$ ${b}, desconto de ${d}% e ${n} pessoas. ${ask==='liq'?'Qual o valor da conta com o desconto (em reais)?':'Quanto cada pessoa paga (em reais)?'}`, ans:ask==='liq'?liq:liq/n, hint:'valor_liquido = valor_bruto - (valor_bruto * desconto/100); depois divida pelas pessoas.',
    why:`valor_liquido = ${b} - (${b} × ${d}/100) = ${b} - ${b*d/100} = ${liq}.${ask==='pessoa'?` Por pessoa: ${liq} / ${n} = ${liq/n}.`:''}`, meta:{pizza:[b,d,n,ask]} }; }};
const PIZZAOUT_GEN = { t:'choice', gen:()=>{ const {b,d,n,liq}=pizzaCase(), v=liq/n, f=pick(['%f','%.2f']), good=f==='%f'?v.toFixed(6):v.toFixed(2);
  const pool=[...new Set([v.toFixed(6),v.toFixed(2),String(v),(b/n).toFixed(f==='%f'?6:2),liq.toFixed(f==='%f'?6:2)])].filter(x=>x!==good), o=shuf([good,...shuf(pool).slice(0,3)]);
  return { q:`O que o printf mostra?`, code:`float valor_liquido = ${liq};\nint qtd_pessoas = ${n};\nprintf("${f}", valor_liquido/qtd_pessoas);`, o, a:o.indexOf(good),
    why:`${liq} / ${n} = ${v}. ${f==='%f'?'%f sem indicar casas mostra 6 casas decimais':'%.2f mostra 2 casas decimais'}: ${good}.`, meta:{pizzaout:[liq,n,f]} }; }};

/* Estruturas de decisão em C: if, if-else, if-else-if, switch-case e salário líquido (Unidade 2 / Aula 1) */
const IF_GEN = { t:'choice', gen:()=>{ const i=Math.random()<.4?pick([17,18,19]):R(14,40), ok=i>=18, o=['Mostra: Pode tirar a habilitacao','Não mostra nada','Mostra: Nao pode','Erro de compilação'];
  return { q:'O que acontece ao executar este trecho?', code:'int idade = '+i+';\nif (idade >= 18) {\n  printf("Pode tirar a habilitacao");\n}', o, a:ok?0:1,
    why: ok ? i+' >= 18 é verdadeiro, então o bloco do if é executado.' : i+' >= 18 é falso. Como não há else, nada é mostrado.', meta:{dec:'if'} }; }};

const IFELSE_GEN = { t:'choice', gen:()=>{ if(Math.random()<.5){ const n=Math.random()<.25?0:R(-20,20), o=['O numero e positivo','O numero e negativo','Não mostra nada','Mostra as duas mensagens'];
      return { q:'Pelo código do Quadro 2, o que aparece na tela?', code:'int num = '+n+';\nif (num > 0) {\n  printf("O numero e positivo");\n} else {\n  printf("O numero e negativo");\n}', o, a:n>0?0:1,
        why: n+' > 0 é '+(n>0?'verdadeiro: executa o bloco do if.':'falso: executa o else.')+(n===0?' Atenção: esse código chama o zero de negativo, o que está errado na matemática.':''), meta:{dec:'ifelse'} }; }
    const n=R(0,99), par=n%2===0, o=['par','impar','Não mostra nada','Mostra "par" e "impar"'];
    return { q:'O que este código mostra?', code:'int num = '+n+';\nif (num % 2 == 0)\n  printf("par");\nelse\n  printf("impar");', o, a:par?0:1, why:n+' % 2 é '+(n%2)+', então a condição é '+(par?'verdadeira (par).':'falsa (impar).'), meta:{dec:'ifelse'} }; }};

const CHAIN_GEN = { t:'choice', gen:()=>{ const n=Math.random()<.55?pick([99,100,101,999,1000,1001,9999,10000]):pick([R(1,98),R(102,998),R(1002,9998),R(10001,20000)]);
  const o=['Menor que 100','Menor que 1000','Menor que 10000','Maior ou igual a 10000'], a=n<100?0:n<1000?1:n<10000?2:3;
  return { q:'Pelo código do Quadro 3, o que aparece na tela?', code:'int num = '+n+';\nif (num < 100)\n  printf("Menor que 100");\nelse if (num < 1000)\n  printf("Menor que 1000");\nelse if (num < 10000)\n  printf("Menor que 10000");\nelse\n  printf("Maior ou igual a 10000");', o, a,
    why:'As condições são testadas de cima para baixo e só o primeiro caso verdadeiro é executado. Para num = '+n+': "'+o[a]+'".', meta:{dec:'chain'} }; }};

const NOTA_GEN = { t:'choice', gen:()=>{ const n=R(0,10), wrong=Math.random()<.35, L=['A','B','C','D'];
  const conds=wrong?[['nota >= 5','C'],['nota >= 7','B'],['nota >= 9','A']]:[['nota >= 9','A'],['nota >= 7','B'],['nota >= 5','C']];
  const code='int nota = '+n+';\n'+conds.map((c,i)=>(i?'else if':'if')+' ('+c[0]+')\n  printf("'+c[1]+'");').join('\n')+'\nelse\n  printf("D");';
  const r=wrong?(n>=5?'C':'D'):(n>=9?'A':n>=7?'B':n>=5?'C':'D');
  return { q:'Qual letra este código mostra? (observe a ORDEM das condições)', code, o:L, a:L.indexOf(r),
    why: wrong ? 'A condição nota >= 5 vem primeiro e "engole" as notas maiores: as condições mais restritivas deveriam vir antes. Para '+n+': '+r+'.' : 'A primeira condição verdadeira, de cima para baixo, decide. Para '+n+': '+r+'.', meta:{dec:'nota'} }; }};

const SWITCH_GEN = { t:'choice', gen:()=>{ const op=R(1,4), br=[Math.random()<.55,Math.random()<.55,Math.random()<.55], L=['A','B','C','D'];
  let out=''; for(let k=op-1;k<4;k++){ out+=L[k]; if(k<3&&br[k]) break; }
  const code='int op = '+op+';\nswitch (op) {\n'+[1,2,3].map(k=>'  case '+k+':\n    printf("'+L[k-1]+'");'+(br[k-1]?'\n    break;':'')).join('\n')+'\n  default:\n    printf("D");\n}';
  const pool=[...new Set(['A','B','C','D','AB','BC','CD','ABC','BCD','ABCD',L[op-1]])].filter(x=>x!==out), base=L[op-1]!==out?[L[op-1]]:[];
  const o=shuf([out,...base,...shuf(pool.filter(x=>!base.includes(x))).slice(0,3-base.length)]);
  return { q:'O que este switch mostra na tela?', code, o, a:o.indexOf(out),
    why: op===4 ? 'Nenhum case é igual a 4, então só o default é executado: D.' : 'A execução começa no case '+op+' e segue até encontrar um break (sem break, o programa "cai" para o próximo case). Saída: '+out+'.', meta:{dec:'switch'} }; }};

const DESC_GEN = { t:'choice', gen:()=>{ const v=R(5,20)*20, op=pick(['a','a','b','b','c','A']), f=x=>'R$ '+x.toFixed(2);
  const out=op==='a'?f(v*0.9):op==='b'?f(v*0.85):'opcao invalida', pool=[...new Set([f(v*0.9),f(v*0.85),f(v*0.8),f(v),'opcao invalida'])].filter(x=>x!==out), o=shuf([out,...shuf(pool).slice(0,3)]);
  const code='float valor = '+v+', total;\nchar opcao = \''+op+'\';\nswitch (opcao) {\n  case \'a\':\n    total = valor - (valor * 0.10);\n    printf("R$ %.2f", total);\n    break;\n  case \'b\':\n    total = valor - (valor * 0.15);\n    printf("R$ %.2f", total);\n    break;\n  default:\n    printf("opcao invalida");\n}';
  return { q:'No programa de desconto (com a correção de 15% na opção b), qual é a saída?', code, o, a:o.indexOf(out),
    why: op==='a' ? 'Opção a: 10% de desconto: '+v+' − '+(v*0.1)+' = '+out+'.' : op==='b' ? 'Opção b: 15% de desconto: '+v+' − '+(v*0.15)+' = '+out+'.' : op==='A' ? '\'A\' maiúsculo é diferente de \'a\': nenhum case combina e o default é executado.' : 'Não existe case \''+op+'\': o default é executado.', meta:{dec:'desc'} }; }};

const inssC = s => s<=1320 ? s*0.075 : s<=2571.29 ? s*0.09 : s<=3856.94 ? s*0.12 : s<=7507.49 ? s*0.14 : 1051.04;
const irC = s => s<=1903.98 ? 0 : s<=2826.65 ? s*0.075 : s<=3751.05 ? s*0.15 : s<=4664.68 ? s*0.225 : s*0.275;
const INSS_GEN = { t:'choice', gen:()=>{ const s=Math.random()<.6?pick([1320,1320.01,2571.29,2571.30,3856.94,3856.95,7507.49,7507.50]):R(9,90)*100, o=['7,5%','9%','12%','14%','Teto fixo de R$ 1.051,04'];
  const a=s<=1320?0:s<=2571.29?1:s<=3856.94?2:s<=7507.49?3:4;
  return { q:'Cálculo simplificado (direto) do INSS: salário de R$ '+s.toLocaleString('pt-BR',{minimumFractionDigits:2})+'. Qual desconto se aplica?', o, a,
    why:'Faixas: até 1.320,00: 7,5%; até 2.571,29: 9%; até 3.856,94: 12%; até 7.507,49: 14%; acima disso: teto de 1.051,04. Resposta: '+o[a]+'.', meta:{dec:'inss',s} }; }};
const SAL_GEN = { t:'choice', gen:()=>{ const s=R(6,40)*200, i=inssC(s), r=irC(s), liq=s-i-r, f=x=>'R$ '+x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const out=f(liq), pool=[...new Set([f(s-i),f(s-r),f(s),f(s-i-r*0.5),f(s*0.8)])].filter(x=>x!==out), o=shuf([out,...shuf(pool).slice(0,3)]);
  return { q:'Cálculo direto: salário bruto de '+f(s)+'. INSS: até 1.320 → 7,5%; até 2.571,29 → 9%; até 3.856,94 → 12%; até 7.507,49 → 14%; acima → 1.051,04. IR: até 1.903,98 → 0; até 2.826,65 → 7,5%; até 3.751,05 → 15%; até 4.664,68 → 22,5%; acima → 27,5%. Qual o salário líquido?', o, a:o.indexOf(out),
    why:'INSS = '+f(i)+'; IR = '+f(r)+'. Líquido = '+f(s)+' − '+f(i)+' − '+f(r)+' = '+out+'.', meta:{dec:'sal',s} }; }};

/* Estruturas de repetição em C: while, do...while, acumulador, menu, Collatz e médias (Unidade 2 / Aula 2) */
const opts4 = (good, pool) => { const o=shuf([good, ...shuf([...new Set(pool)].filter(x=>x!==good)).slice(0,3)]); return { o, a:o.indexOf(good) }; };
const WHILE_GEN = { t:'choice', gen:()=>{ const a=R(0,5), s=pick([1,2,3]), k=R(3,5), b=a+s*(k-1)+R(0,s-1), seq=Array.from({length:k},(_,i)=>a+i*s), j=x=>x.join(' ');
  return Object.assign({ q:'O que este while mostra na tela?', code:'int i = '+a+';\nwhile (i <= '+b+') {\n  printf("%d ", i);\n  i = i + '+s+';\n}', why:'i começa em '+a+' e aumenta de '+s+' em '+s+' enquanto i <= '+b+': '+j(seq)+'.', meta:{loop:'out'} },
    opts4(j(seq), [j(seq.slice(0,-1)), j([...seq, a+k*s]), j(seq.map(x=>x+s)), j(seq.slice(1)), String(k)])); }};

const CONTA_GEN = { t:'num', gen:()=>{ const a=R(0,5), b=a+R(-3,12), s=R(1,3), op=pick(['<','<=']); let n=0; for(let i=a; op==='<'?i<b:i<=b; i+=s) n++;
  return { q:'Quantas vezes o corpo deste while é executado (valor final de n)?', code:'int i = '+a+';\nint n = 0;\nwhile (i '+op+' '+b+') {\n  n++;\n  i += '+s+';\n}', ans:n, hint:'Teste a condição antes de cada volta; ela pode ser falsa logo no começo.',
    why: n===0 ? 'A condição '+a+' '+op+' '+b+' já é falsa no primeiro teste: o corpo nunca executa.' : 'O contador n aumenta a cada volta em que i '+op+' '+b+' é verdadeiro: '+n+' vez(es).', meta:{loop:'num',print:'n'} }; }};

const ACUM_GEN = { t:'num', gen:()=>{ const k=R(3,10), s=pick([1,1,2]); let soma=0; const t=[]; for(let i=1;i<=k;i+=s){ soma+=i; t.push(i); }
  return { q:'Qual é o valor final do acumulador soma?', code:'int i = 1, soma = 0;\nwhile (i <= '+k+') {\n  soma = soma + i;\n  i = i + '+s+';\n}', ans:soma, hint:'O acumulador soma o valor de i em cada volta.', why:'soma = '+t.join(' + ')+' = '+soma+'.', meta:{loop:'num',print:'soma'} }; }};

const DOWHILE_GEN = { t:'num', gen:()=>{ const a=R(1,10), b=R(1,10), isDo=Math.random()<.65, n=isDo?Math.max(1,b-a):Math.max(0,b-a);
  const code=isDo?'int i = '+a+';\ndo {\n  printf("X");\n  i++;\n} while (i < '+b+');':'int i = '+a+';\nwhile (i < '+b+') {\n  printf("X");\n  i++;\n}';
  return { q:'Quantas letras X este código mostra?', code, ans:n, hint:isDo?'do...while executa antes de testar.':'while testa antes de executar.',
    why: isDo ? 'No do...while o bloco roda pelo menos uma vez e só depois testa i < '+b+'. Resultado: '+n+'.' : 'No while o teste vem antes: '+(n?'o bloco roda '+n+' vez(es).':'a condição já começa falsa e nada é mostrado.'), meta:{loop:'xcount'} }; }};

const INF_GEN = { t:'choice', gen:()=>{ const a=R(1,4), n=R(5,9), v=pick(['ok','semInc','pulo','acerta','desce','pontovirgula']), o=['O laço termina','Loop infinito: a condição de parada não é atingida'];
  const T={ ok:['int i = '+a+';\nwhile (i <= '+n+') {\n  printf("%d ", i);\n  i++;\n}',0,'i aumenta a cada volta até passar de '+n+': o laço termina.'],
    semInc:['int i = '+a+';\nwhile (i <= '+n+') {\n  printf("%d ", i);\n}',1,'i nunca muda, então i <= '+n+' é sempre verdadeiro.'],
    pulo:['int i = '+a+';\nwhile (i != '+(a+3*R(2,4)+pick([1,2]))+') {\n  i += 3;\n}',1,'i aumenta de 3 em 3 e "pula" o valor testado com !=, que nunca é igual. Prefira < ou <=.'],
    acerta:['int i = '+a+';\nwhile (i != '+(a+3*R(2,4))+') {\n  i += 3;\n}',0,'Somando 3, i chega exatamente ao valor testado e o laço termina.'],
    desce:['int i = '+(n+5)+';\nwhile (i > 0) {\n  i = i - 2;\n}',0,'i diminui até deixar de ser maior que 0.'],
    pontovirgula:['int i = 0;\nwhile (i < '+n+');\n{\n  i++;\n}',1,'O ; depois do while(...) cria um laço vazio: i nunca é incrementado.'] }[v];
  return { q:'Este laço termina ou fica em loop infinito?', code:T[0], o, a:T[1], why:T[2], meta:{loop:'inf'} }; }};

const TAB_GEN = { t:'choice', gen:()=>{ const num=R(2,9), lim=R(3,5), seq=(x,y)=>Array.from({length:y-x+1},(_,i)=>num*(x+i));
  const good=seq(0,lim).join('');
  return Object.assign({ q:'Seguindo a lógica do Quadro 1 (até '+lim+'), o que aparece na tela?', code:'int num = '+num+', m = 0;\nwhile (m <= '+lim+') {\n  printf("%d", num * m);\n  m = m + 1;\n}', why:'m vai de 0 a '+lim+' e o printf("%d") não coloca espaço nem quebra de linha: os números saem grudados: '+good+'.', meta:{loop:'out'} },
    opts4(good, [seq(0,lim).join(' '), seq(1,lim).join(''), seq(0,lim-1).join(''), seq(1,lim+1).join(''), seq(1,lim).join(' ')])); }};

const collatz = n => { const s=[]; while(n>1){ n = n%2===0 ? n/2 : 3*n+1; s.push(n); } return s; };
const COLLATZ_GEN = { t:'choice', gen:()=>{ const n=pick([3,5,6,7,10,12,13,16,20,22]), s=collatz(n), j=x=>x.join(' ');
  const code='int num = '+n+';\nwhile (num > 1) {\n  if (num % 2 == 0)\n    num /= 2;\n  else\n    num = 3 * num + 1;\n  printf("%d ", num);\n}';
  return Object.assign({ q:'Qual sequência este programa de Collatz mostra?', code, why:'Par: divide por 2. Ímpar: 3n + 1. Começando em '+n+': '+j(s)+'.', meta:{loop:'out'} },
    opts4(j(s), [j([n,...s]), j(s.slice(0,-1)), j([...s,4]), j([3*n+1,...s]), j(s.slice(1))])); }};
const PASSOS_GEN = { t:'num', gen:()=>{ const n=pick([3,5,6,7,9,10,11,12,13,17]), s=collatz(n);
  return { q:'Quantas voltas o while dá até num chegar a 1 (valor final de i)?', code:'int num = '+n+', i = 0;\nwhile (num > 1) {\n  if (num % 2 == 0)\n    num /= 2;\n  else\n    num = 3 * num + 1;\n  i++;\n}', ans:s.length, hint:'Escreva a sequência e conte os termos gerados.', why:n+' → '+s.join(' → ')+': '+s.length+' voltas.', meta:{loop:'num',print:'i'} }; }};

const COMP_GEN = { t:'num', gen:()=>{ const op=pick(['+=','-=','*=','/=','%=']), y=R(10,30), x=R(1,4), k=x+1, v={'+=':y+k,'-=':y-k,'*=':y*k,'/=':Math.trunc(y/k),'%=':y%k}[op];
  return { q:'Qual o valor final de y?', code:'int y = '+y+', x = '+x+';\ny '+op+' x + 1;', ans:v, hint:'y op= expressão equivale a y = y op (expressão).', why:'y '+op+' x + 1 equivale a y = y '+op[0]+' (x + 1) = '+y+' '+op[0]+' '+k+' = '+v+(op==='/='?' (divisão inteira)':'')+'.', meta:{loop:'num',print:'y'} }; }};

const BANCO_GEN = { t:'choice', gen:()=>{ const k=R(2,3), ops=[['dep',R(5,30)*10]]; for(let i=1;i<k;i++) ops.push([pick(['dep','saq','saq']), R(1,20)*10]);
  const saldo=ops.reduce((t,[o,v])=>o==='dep'?t+v:t-v,0), f=x=>'R$ '+x.toFixed(2), tudo=ops.reduce((t,[,v])=>t+v,0);
  const input=ops.map(([o,v])=>(o==='dep'?1:2)+' '+v).join(' ')+' 3 4';
  return Object.assign({ q:'No menu do banco (1 depósito, 2 saque, 3 saldo, 4 sair), o usuário faz: '+ops.map(([o,v])=>(o==='dep'?'depósito de ':'saque de ')+v).join(', ')+' e depois pede o saldo. Qual saldo aparece?',
    why:'soma começa em 0; cada depósito soma e cada saque subtrai: '+f(saldo)+'.'+(saldo<0?' O programa não impede saldo negativo.':''), meta:{loop:'prog',exe:'banco',input} },
    opts4(f(saldo), [f(tudo), f(-saldo), f(ops[ops.length-1][1]), f(saldo+10), f(ops[0][1]), f(0)])); }};

const MEDIAREP_GEN = { t:'choice', gen:()=>{ const k=R(2,4); let ns,soma; do { ns=Array.from({length:k},()=>R(0,10)); soma=ns.reduce((a,b)=>a+b,0); } while(soma%k===0);
  const f=x=>x.toFixed(2), input=ns.map((n,i)=>n+' '+(i<k-1?'c':'s')).join(' ');
  return Object.assign({ q:'No programa corrigido das avaliações, o professor digita as notas '+ns.join(', ')+' (e "s" depois da última). Qual média aparece?', why:'soma = '+soma+' e cont = '+k+'; média = '+soma+' / '+k+' = '+f(soma/k)+' (com float, sem perder as casas).', meta:{loop:'prog',exe:'media',input} },
    opts4(f(soma/k), [f(Math.trunc(soma/k)), f(soma), f((soma+ns[k-1])/(k+1)), f(soma/(k+1)), f(soma/(k-1))])); }};
const PESO_GEN = { t:'choice', gen:()=>{ let k,ns,ps,sp,s; do { k=R(2,3); ns=Array.from({length:k},()=>R(0,10)); ps=Array.from({length:k},()=>R(1,4)); sp=ps.reduce((a,b)=>a+b,0); s=ns.reduce((t,n,i)=>t+n*ps[i],0); } while((s*1000)%sp===0 && ((s*1000)/sp)%10===5); const f=x=>x.toFixed(2);
  const input=ns.map((n,i)=>n+' '+ps[i]+' '+(i<k-1?'c':'s')).join(' ');
  return Object.assign({ q:'Média ponderada: '+ns.map((n,i)=>'nota '+n+' com peso '+ps[i]).join('; ')+'. Qual o resultado?', why:'Soma de nota × peso = '+s+'; soma dos pesos = '+sp+'. '+s+' / '+sp+' = '+f(s/sp)+'.', meta:{loop:'prog',exe:'peso',input} },
    opts4(f(s/sp), [f(s/k), f(ns.reduce((a,b)=>a+b,0)/k), f(s/10), f(s), f(sp/k), f(s/sp+1)])); }};

/* Laço for em C: contagem, aninhado, vírgula, fatorial e triângulo (Unidade 2 / Aula 3) */
const FOR_GEN = { t:'choice', gen:()=>{ const down=Math.random()<.4, s=pick([1,1,2,3]), k=R(3,5), a=down?R(10,20):R(0,5), strict=Math.random()<.5;
  const seq=Array.from({length:k},(_,i)=>down?a-i*s:a+i*s), last=seq[k-1], lim=strict?(down?last-1:last+1):last, op=down?(strict?'>':'>='):(strict?'<':'<='), j=x=>x.join(' '), step=down?(s===1?'i--':'i -= '+s):(s===1?'i++':'i += '+s);
  const cond=Array.from({length:60},(_,i)=>down?a-i*s:a+i*s).filter(x=>op==='<'?x<lim:op==='<='?x<=lim:op==='>'?x>lim:x>=lim);
  return Object.assign({ q:'O que este for mostra na tela?', code:'for (int i = '+a+'; i '+op+' '+lim+'; '+step+') {\n  printf("%d ", i);\n}', why:'Começa em '+a+', continua enquanto i '+op+' '+lim+' e a cada volta executa '+step+': '+j(cond)+'.', meta:{fr:'out'} },
    opts4(j(cond), [j(cond.slice(0,-1)), j(cond.slice(1)), j([...cond, down?cond[cond.length-1]-s:cond[cond.length-1]+s]), j(cond.map(x=>down?x-s:x+s)), String(cond.length)])); }};

const FORN_GEN = { t:'num', gen:()=>{ const a=R(0,6), b=a+R(-3,14), s=R(1,3), op=pick(['<','<=']); let n=0; for(let i=a; op==='<'?i<b:i<=b; i+=s) n++;
  return { q:'Quantas vezes o corpo deste for é executado (valor final de n)?', code:'int n = 0;\nfor (int i = '+a+'; i '+op+' '+b+'; i += '+s+') {\n  n++;\n}', ans:n, hint:'A condição é testada antes de cada volta, inclusive a primeira.',
    why: n===0 ? 'A condição '+a+' '+op+' '+b+' já é falsa no primeiro teste: o corpo nunca executa.' : 'i assume os valores a partir de '+a+', de '+s+' em '+s+', enquanto i '+op+' '+b+': '+n+' volta(s).', meta:{fr:'num',print:'n'} }; }};

const FORACC_GEN = { t:'num', gen:()=>{ const mul=Math.random()<.35, k=mul?R(3,6):R(4,12), a=mul?1:pick([1,1,2]), s=mul?1:pick([1,2]); let r=mul?1:0; const t=[]; for(let i=a;i<=k;i+=s){ r=mul?r*i:r+i; t.push(i); }
  const v=mul?'p':'soma';
  return { q:'Qual é o valor final de '+v+'?', code:'int '+v+' = '+(mul?1:0)+';\nfor (int i = '+a+'; i <= '+k+'; i += '+s+') {\n  '+v+(mul?' *= i;':' += i;')+'\n}', ans:r, hint:mul?'Multiplique os valores de i.':'Some os valores de i.', why:v+' = '+t.join(mul?' × ':' + ')+' = '+r+'.', meta:{fr:'num',print:v} }; }};

const NEST_GEN = { t:'num', gen:()=>{ const a=R(2,5), b=R(2,6), tri=Math.random()<.4; const n=tri?a*(a+1)/2:a*b;
  return { q:'Quantas vezes a linha n++ é executada nestes laços aninhados?', code:'int n = 0;\nfor (int i = 1; i <= '+a+'; i++) {\n  for (int j = 1; j <= '+(tri?'i':b)+'; j++) {\n    n++;\n  }\n}', ans:n, hint:'Para cada volta do laço de fora, o laço de dentro roda inteiro.',
    why: tri ? 'O laço interno roda 1, 2, ..., '+a+' vezes: total '+n+'.' : 'O laço interno roda '+b+' vezes para cada uma das '+a+' voltas externas: '+a+' × '+b+' = '+n+'.', meta:{fr:'num',print:'n'} }; }};

const NESTOUT_GEN = { t:'choice', gen:()=>{ const A=R(2,3), B=R(2,4), row=(n,m)=>Array.from({length:m},(_,i)=>n*(i+1)).join(' ')+' ', tab=(x,y,f)=>Array.from({length:x},(_,i)=>f(i+1,y)+'|').join('').trim();
  const good=tab(A,B,row);
  return Object.assign({ q:'O que aparece na tela? (a barra | marca o fim de cada linha, no lugar do \\n)', code:'for (int num = 1; num <= '+A+'; num++) {\n  for (int multi = 1; multi <= '+B+'; multi++) {\n    printf("%d ", num * multi);\n  }\n  printf("|");\n}', why:'Para cada num (de 1 a '+A+'), o laço interno mostra num × 1 até num × '+B+' e depois vem a barra: '+good, meta:{fr:'out'} },
    opts4(good, [tab(B,A,row), tab(A,B,(n,m)=>row(n,m-1)), tab(A-1,B,row), tab(A,B,(n,m)=>Array.from({length:m},(_,i)=>n+(i+1)).join(' ')+' '), Array.from({length:A},(_,i)=>row(i+1,B)).join('')+'|'])); }};

const VIRG_GEN = { t:'num', gen:()=>{ const hi=R(4,9), lo=R(3,6), a=10, comma=Math.random()<.65; const n=comma?hi+1:Math.min(hi+1,a-lo+1);
  return { q:'Quantas vezes o corpo é executado (valor final de n)?', code:'int n = 0;\nfor (int x = '+a+', y = 0; x >= '+lo+(comma?', ':' && ')+'y <= '+hi+'; x--, y++) {\n  n++;\n}', ans:n, hint:comma?'Atenção: na condição há uma VÍRGULA, não &&.':'Com && as duas condições precisam ser verdadeiras.',
    why: comma ? 'Com vírgula, o C calcula as duas expressões mas usa só o resultado da ÚLTIMA (y <= '+hi+'): '+n+' voltas, mesmo quando x >= '+lo+' já é falso.' : 'Com &&, o laço para quando qualquer condição fica falsa: '+n+' voltas.', meta:{fr:'num',print:'n'} }; }};

const FAT_GEN = { t:'num', gen:()=>{ const n=R(0,10); let f=1; const t=[]; for(let i=1;i<=n;i++){ f*=i; t.push(i); }
  return { q:'Qual é o fatorial calculado por este código?', code:'int n = '+n+';\nunsigned long long fatorial = 1;\nfor (int i = 1; i <= n; i++) {\n  fatorial *= i;\n}', ans:f, hint:'n! = 1 × 2 × ... × n. E 0! = 1.', why: n===0 ? 'O for não executa e fatorial continua 1 (0! = 1).' : n+'! = '+t.join(' × ')+' = '+f.toLocaleString('pt-BR')+'.', meta:{fr:'num',print:'fatorial'} }; }};

const tri = L => Array.from({length:L},(_,k)=>{ const i=k+1; return '.'.repeat(L-i)+'*'.repeat(2*i-1); });
const TRIOUT_GEN = { t:'choice', gen:()=>{ const L=R(3,7), i=R(1,L), good=tri(L)[i-1], v=(e,s)=>'.'.repeat(Math.max(0,e))+'*'.repeat(Math.max(1,s));
  const code='int linhas = '+L+', i = '+i+';\nfor (int e = 1; e <= linhas - i; e++) {\n  printf(".");\n}\nfor (int a = 1; a <= 2 * i - 1; a++) {\n  printf("*");\n}';
  return Object.assign({ q:'Neste trecho do triângulo, os espaços foram trocados por pontos para você enxergar. O que aparece na linha i?', code, why:'Pontos (espaços): linhas − i = '+(L-i)+'. Asteriscos: 2 × i − 1 = '+(2*i-1)+'.', meta:{fr:'out'} },
    opts4(good, [v(L-i,2*i), v(L-i,i), v(i,2*i-1), v(L-i+1,2*i-1), v(L-i,2*i+1), v(L-i-1,2*i-1)])); }};
const TRIN_GEN = { t:'num', gen:()=>{ const L=R(3,12), v=pick(['ast','esp','total']), i=R(2,L);
  if(v==='total') return { q:'No programa do triângulo com '+L+' linhas, quantos asteriscos são impressos no total?', ans:L*L, hint:'Some 1 + 3 + 5 + ... (uma parcela por linha).', why:'A soma dos '+L+' primeiros ímpares é '+L+'² = '+(L*L)+'.', meta:{tri:[L,i,v]} };
  const r=v==='ast'?2*i-1:L-i;
  return { q:'No programa do triângulo com '+L+' linhas, quantos '+(v==='ast'?'asteriscos':'espaços')+' são impressos na linha '+i+'?', ans:r, hint:v==='ast'?'asteriscos = 2 × i − 1.':'espaços = linhas − i.', why:v==='ast'?'2 × '+i+' − 1 = '+r+'.':L+' − '+i+' = '+r+'.', meta:{tri:[L,i,v]} }; }};

/* Controle de repetição em C: break, continue, goto e matrículas (Unidade 2 / Aula 4) */
const upTo = n => Array.from({length:n},(_,i)=>i+1), sj = x => x.length ? x.join(' ') : 'Nada';
const BRK_GEN = { t:'choice', gen:()=>{ const n=R(6,10), k=R(3,n-1), depois=Math.random()<.4, seq=depois?upTo(k):upTo(k-1), brk='  if (i == '+k+')\n    break;', pr='  printf("%d ", i);';
  return Object.assign({ q:'O que este código mostra? (observe onde está o break)', code:'for (int i = 1; i <= '+n+'; i++) {\n'+(depois?pr+'\n'+brk:brk+'\n'+pr)+'\n}', why: depois ? 'O printf vem antes do teste: '+k+' ainda é mostrado e então o break encerra o laço.' : 'Quando i vale '+k+', o break encerra o laço antes do printf: '+sj(seq)+'.', meta:{ct:'out'} },
    opts4(sj(seq), [sj(upTo(k)), sj(upTo(k-1)), sj(upTo(n).filter(x=>x!==k)), sj(upTo(n)), sj(upTo(k+1))])); }};
const CONT_GEN = { t:'choice', gen:()=>{ const n=R(8,12), m=pick([2,3,4]), inv=Math.random()<.4, seq=upTo(n).filter(i=>inv?i%m===0:i%m!==0);
  return Object.assign({ q:'O que este código mostra?', code:'for (int i = 1; i <= '+n+'; i++) {\n  if (i % '+m+' '+(inv?'!=':'==')+' 0)\n    continue;\n  printf("%d ", i);\n}', why:'continue pula o printf e vai para o próximo i quando i % '+m+' '+(inv?'!=':'==')+' 0. Sobram: '+sj(seq)+'.', meta:{ct:'out'} },
    opts4(sj(seq), [sj(upTo(n).filter(i=>inv?i%m!==0:i%m===0)), sj(upTo(m-1)), sj(upTo(n)), sj(seq.slice(0,-1)), sj(upTo(n).filter(i=>i!==m))])); }};
const BC_GEN = { t:'choice', gen:()=>{ const n=12, m=pick([2,3]), k=R(6,10), seq=upTo(k).filter(i=>i%m!==0);
  return Object.assign({ q:'O que este código mostra?', code:'for (int i = 1; i <= '+n+'; i++) {\n  if (i % '+m+' == 0)\n    continue;\n  if (i > '+k+')\n    break;\n  printf("%d ", i);\n}', why:'continue ignora os múltiplos de '+m+' e o break encerra quando i passa de '+k+': '+sj(seq)+'.', meta:{ct:'out'} },
    opts4(sj(seq), [sj(upTo(n).filter(i=>i%m!==0)), sj(upTo(k)), sj(upTo(k).filter(i=>i%m===0)), sj([...seq, k+2]), sj(seq.slice(0,-1))])); }};
const BCSOMA_GEN = { t:'num', gen:()=>{ const n=R(8,15), m=pick([2,3,4]), lim=R(12,30); let s=0; const t=[]; for(let i=1;i<=n;i++){ if(i%m===0) continue; s+=i; t.push(i); if(s>lim) break; }
  return { q:'Qual é o valor final de soma?', code:'int soma = 0;\nfor (int i = 1; i <= '+n+'; i++) {\n  if (i % '+m+' == 0)\n    continue;\n  soma += i;\n  if (soma > '+lim+')\n    break;\n}', ans:s, hint:'Pule os múltiplos de '+m+' e pare quando soma passar de '+lim+'.', why:'Somam-se '+t.join(' + ')+' = '+s+(s>lim?' (passou de '+lim+', break).':'.'), meta:{ct:'num',print:'soma'} }; }};
const NESTB_GEN = { t:'num', gen:()=>{ const a=R(2,5), b=R(4,7), k=R(2,b-1);
  return { q:'Há um break no laço interno. Quantas vezes n++ é executado?', code:'int n = 0;\nfor (int i = 1; i <= '+a+'; i++) {\n  for (int j = 1; j <= '+b+'; j++) {\n    if (j == '+k+')\n      break;\n    n++;\n  }\n}', ans:a*(k-1), hint:'O break sai só do laço em que está (o interno).', why:'Para cada uma das '+a+' voltas externas, o interno conta '+(k-1)+' vez(es) antes do break: '+a+' × '+(k-1)+' = '+a*(k-1)+'.', meta:{ct:'num',print:'n'} }; }};
const CWHILE_GEN = { t:'choice', gen:()=>{ const n=R(5,9), k=R(2,4), bad=Math.random()<.5, o=['O laço termina','Loop infinito: o contador para de mudar'];
  const code=bad?'int i = 0;\nwhile (i < '+n+') {\n  if (i == '+k+')\n    continue;\n  printf("%d ", i);\n  i++;\n}':'int i = 0;\nwhile (i < '+n+') {\n  i++;\n  if (i == '+k+')\n    continue;\n  printf("%d ", i);\n}';
  return { q:'Este laço com continue termina?', code, o, a:bad?1:0, why: bad ? 'Quando i vale '+k+', o continue volta para o teste SEM passar pelo i++: i fica preso em '+k+' para sempre.' : 'O i++ vem antes do continue, então i sempre avança e o laço termina.', meta:{ct:'inf'} }; }};

const ADIV_GEN = { t:'num', gen:()=>{ const erros=R(0,4), nums=[]; while(nums.length<erros){ const x=R(1,20); if(x!==7) nums.push(x); } const seq=[...nums,7];
  return { q:'No jogo do número secreto (7), o usuário digita, nesta ordem: '+seq.join(', ')+'. Quantas vezes aparece "Tente novamente!"?', ans:erros, hint:'Só aparece quando a tentativa é diferente de 7.', why: erros ? 'As tentativas '+nums.join(', ')+' são diferentes de 7. Na tentativa 7, aparece a mensagem de parabéns e o break encerra.' : 'Acertou de primeira: o break encerra o laço e a mensagem não aparece.', meta:{ct:'prog',exe:'adiv',input:seq.join(' ')} }; }};

const GOTO_GEN = { t:'choice', gen:()=>{ const x=Math.random()<.3?0:R(-9,9), o=['Número válido','Erro: Número inválido','As duas mensagens','Nada é mostrado'], ok=x>0;
  return { q:'Pelo código do Quadro 3, com este número, o que aparece?', code:'int numero = '+x+';\nif (numero <= 0) {\n  goto erro;\n}\nprintf("Número válido");\nreturn 0;\nerro:\nprintf("Erro: Número inválido");', o, a:ok?0:1, why: ok ? x+' <= 0 é falso: mostra a mensagem de válido e encerra no return, sem chegar ao rótulo.' : x+' <= 0 é verdadeiro: o goto salta para o rótulo erro.'+(x===0?' O zero não é positivo.':''), meta:{ct:'goto'} }; }};
const GOLOOP_GEN = { t:'choice', gen:()=>{ const a=R(1,4), n=a+R(1,4), s=pick([1,1,2]); const seq=[]; let i=a; do{ seq.push(i); i+=s; } while(i<=n);
  return Object.assign({ q:'Este goto forma um laço. O que é mostrado?', code:'int i = '+a+';\ninicio:\nprintf("%d ", i);\ni += '+s+';\nif (i <= '+n+')\n  goto inicio;', why:'Mostra i, soma '+s+' e volta ao rótulo enquanto i <= '+n+': '+sj(seq)+'. Um for faria o mesmo de forma mais legível.', meta:{ct:'out'} },
    opts4(sj(seq), [sj([...seq, seq[seq.length-1]+s]), sj(seq.slice(0,-1)), sj(seq.map(x=>x+s)), sj([a]), sj(upTo(n))])); }};

const MATR_GEN = { t:'num', gen:()=>{ const total=R(3,5), alunos=[]; for(let i=0;i<total;i++) alunos.push(R(2,12)*5);
  const input=[total]; let soma=0, cont=0, neg=Math.random()<.5, negPos=R(0,total-1), digitados=[];
  for(let i=0;i<total;i++){ if(neg&&i===negPos){ const v=-R(1,9); input.push(v); digitados.push(v); } input.push(alunos[i]); digitados.push(alunos[i]); soma+=alunos[i]; cont++; if(soma>=100) break; }
  const ask=pick(['cont','soma']);
  return { q:'Programa corrigido das matrículas (limite 100). São '+total+' disciplinas e o administrador digita, em ordem: '+digitados.join(', ')+'. '+(ask==='cont'?'Quantas disciplinas são contadas?':'Qual o total de alunos matriculados?'), ans:ask==='cont'?cont:soma,
    hint:'Valores negativos são descartados pelo continue; ao atingir 100 o break encerra.', why:'Valores válidos somados: '+digitados.filter(v=>v>=0).join(' + ')+' = '+soma+'; disciplinas contadas: '+cont+'.'+(neg&&digitados.some(v=>v<0)?' O negativo foi ignorado pelo continue.':'')+(soma>=100?' O limite foi atingido: break.':''), meta:{ct:'prog',exe:'matr',input:input.join(' '),ask} }; }};

/* Fechamento da Unidade 2: sequência de Fibonacci */
const fibSeq = n => { const s=[]; for(let i=0;i<n;i++) s.push(i<=1?i:s[i-1]+s[i-2]); return s; };
const fibCode = (n, extra) => 'int n = '+n+', primeiro = 0, segundo = 1, proximo;\nfor (int i = 0; i < n; i++) {\n  if (i <= 1) {\n    proximo = i;\n  } else {\n    proximo = primeiro + segundo;\n    primeiro = segundo;\n    segundo = proximo;\n  }'+(extra||'')+'\n}';
const FIB_GEN = { t:'choice', gen:()=>{ const n=R(4,10), s=fibSeq(n), j=x=>x.join(' ');
  return Object.assign({ q:'O que o programa de Fibonacci mostra?', code:fibCode(n,'\n  printf("%d ", proximo);'), why:'Começa com 0 e 1; cada termo seguinte é a soma dos dois anteriores. Com n = '+n+': '+j(s)+'.', meta:{fib:'out'} },
    opts4(j(s), [j(fibSeq(n-1)), j(fibSeq(n+1)), j(fibSeq(n+1).slice(1)), j(s.map((x,i)=>i<2?x:i)), j(fibSeq(n+2).slice(2))])); }};
const FIBT_GEN = { t:'num', gen:()=>{ const k=R(5,13), s=fibSeq(k);
  return { q:'Qual é o '+k+'º termo da sequência de Fibonacci que começa em 0, 1, 1, 2, 3...?', ans:s[k-1], hint:'Cada termo é a soma dos dois anteriores; o 1º é 0.', why:s.join(', ')+': o '+k+'º é '+s[k-1]+'.', meta:{fibk:k} }; }};
const FIBV_GEN = { t:'num', gen:()=>{ const n=R(4,11), s=fibSeq(n), v=pick(['primeiro','segundo']), r=v==='segundo'?s[n-1]:s[n-2];
  return { q:'Depois do laço, qual é o valor de '+v+'?', code:fibCode(n), ans:r, hint:'Faça o teste de mesa: primeiro e segundo guardam os dois últimos termos.', why:'Ao final, segundo guarda o último termo ('+s[n-1]+') e primeiro o penúltimo ('+s[n-2]+').', meta:{fib:'num',print:v} }; }};
const FIBS_GEN = { t:'num', gen:()=>{ const n=R(4,10), s=fibSeq(n), t=s.reduce((a,b)=>a+b,0);
  return { q:'Qual é o valor final de soma?', code:'int soma = 0;\n'+fibCode(n,'\n  soma += proximo;'), ans:t, hint:'Some todos os termos gerados.', why:s.join(' + ')+' = '+t+'.', meta:{fib:'num',print:'soma'} }; }};

/* Vetores e strings em C (Unidade 3 / Aula 1) */
const vlist = (a, n) => a.slice(0,n).join(', ');
const IDX_GEN = { t:'num', gen:()=>{ const N=R(4,6), a=Array.from({length:N},()=>R(1,20)), kind=pick(['read','write','sum2']);
  if(kind==='read'){ const k=R(0,N-1); return { q:'Qual é o valor de v['+k+']?', code:'int v['+N+'] = {'+a.join(', ')+'};', ans:a[k], hint:'O primeiro elemento tem índice 0.', why:'Os índices vão de 0 a '+(N-1)+'. v['+k+'] é o '+(k+1)+'º valor da lista: '+a[k]+'.', meta:{vt:'num',print:'v['+k+']'} }; }
  const i=R(0,N-1), j=R(0,N-1), k=R(0,N-1);
  if(kind==='write'){ const r=a[j]+a[k]; return { q:'Depois da atribuição, qual é o valor de v['+i+']?', code:'int v['+N+'] = {'+a.join(', ')+'};\nv['+i+'] = v['+j+'] + v['+k+'];', ans:r, hint:'Troque cada v[i] pelo valor guardado.', why:'v['+j+'] = '+a[j]+' e v['+k+'] = '+a[k]+'; a soma, '+r+', é gravada em v['+i+'].', meta:{vt:'num',print:'v['+i+']'} }; }
  const r=a[j]*2+a[k]; return { q:'Qual é o valor de x?', code:'int v['+N+'] = {'+a.join(', ')+'};\nint x = v['+j+'] * 2 + v['+k+'];', ans:r, hint:'Substitua v[índice] pelos valores.', why:a[j]+' × 2 + '+a[k]+' = '+r+'.', meta:{vt:'num',print:'x'} }; }};

const IDXTAM_GEN = { t:'num', gen:()=>{ const N=R(3,15), bytes=Math.random()<.4;
  return bytes ? { q:'Um int ocupa 4 bytes. Quantos bytes o vetor abaixo ocupa na memória?', code:'int v['+N+'];', ans:4*N, hint:'Número de posições × 4 bytes.', why:N+' × 4 = '+4*N+' bytes.', meta:{vt:'num',print:'(int) sizeof(v)'} }
    : { q:'Qual é o último índice válido do vetor abaixo?', code:'int v['+N+'];', ans:N-1, hint:'Índices vão de 0 até N − 1.', why:'Com '+N+' posições, os índices vão de 0 a '+(N-1)+'.', meta:{vt:'num',print:'(int) (sizeof(v) / sizeof(v[0])) - 1'} }; }};

const INIT_GEN = { t:'num', gen:()=>{ const N=R(5,8), m=R(1,3), a=Array.from({length:m},()=>R(1,20)), k=R(0,N-1), v=k<m?a[k]:0;
  return { q:'Inicialização parcial: qual é o valor de v['+k+']?', code:'int v['+N+'] = {'+a.join(', ')+'};', ans:v, hint:'Em uma inicialização parcial, as posições sem valor viram 0.', why:k<m?'v['+k+'] recebeu '+a[k]+' na lista.':'Só as primeiras '+m+' posições receberam valor; as demais ficam com 0.', meta:{vt:'num',print:'v['+k+']'} }; }};

const SOMAV_GEN = { t:'num', gen:()=>{ const N=R(5,8), a=Array.from({length:N},()=>R(1,30)), kind=pick(['soma','maior','conta']), lim=R(8,18); let r, body, nome, tx;
  if(kind==='soma'){ r=a.reduce((x,y)=>x+y,0); nome='soma'; body='int soma = 0;\nfor (int i = 0; i < '+N+'; i++) {\n  soma += v[i];\n}'; tx='Qual é o valor final de soma?'; }
  else if(kind==='maior'){ r=Math.max(...a); nome='maior'; body='int maior = v[0];\nfor (int i = 1; i < '+N+'; i++) {\n  if (v[i] > maior)\n    maior = v[i];\n}'; tx='Qual é o valor final de maior?'; }
  else { r=a.filter(x=>x>lim).length; nome='cont'; body='int cont = 0;\nfor (int i = 0; i < '+N+'; i++) {\n  if (v[i] > '+lim+')\n    cont++;\n}'; tx='Qual é o valor final de cont?'; }
  return { q:tx, code:'int v['+N+'] = {'+a.join(', ')+'};\n'+body, ans:r, hint:kind==='soma'?'Acumulador: soma todos os elementos.':kind==='maior'?'Guarda o maior valor encontrado.':'Conta os elementos que passam no teste.', why:kind==='soma'?'Soma dos elementos: '+a.join(' + ')+' = '+r+'.':kind==='maior'?'O maior valor da lista é '+r+'.':'Elementos maiores que '+lim+': '+a.filter(x=>x>lim).join(', ')+' ('+r+' valores).', meta:{vt:'num',print:nome} }; }};

const STR_GEN = { t:'num', gen:()=>{ const ws=['palavra','algoritmo','vetor','Ana Maria','computador','C','teclado','Dourados'], w=pick(ws), kind=pick(['idx','tam','cap']), N=w.length+R(1,6);
  if(kind==='idx') return { q:'Em qual índice do vetor fica o caractere de fim de string \'\\0\'?', code:'char s['+N+'] = "'+w+'";', ans:w.length, hint:'Os caracteres ocupam 0, 1, 2... e logo depois vem o \'\\0\'.', why:'"'+w+'" tem '+w.length+' caracteres (índices 0 a '+(w.length-1)+'): o \'\\0\' fica no índice '+w.length+'.', meta:{vt:'num',print:'(int) strlen(s)'} };
  if(kind==='tam') return { q:'Quantos caracteres de texto cabem, no máximo, nesta string?', code:'char nome['+N+'];', ans:N-1, hint:'Uma posição é reservada para o \'\\0\'.', why:'A última posição guarda o \'\\0\': sobram '+N+' − 1 = '+(N-1)+' caracteres.', meta:{vt:'num',print:'(int) sizeof(nome) - 1'} };
  return { q:'Qual é o tamanho mínimo do vetor para guardar a palavra "'+w+'" como string?', code:'// palavra: "'+w+'"\nchar s[?];', ans:w.length+1, hint:'Letras + 1 para o \'\\0\'.', why:'"'+w+'" tem '+w.length+' caracteres; com o \'\\0\' são '+(w.length+1)+' posições.', meta:{vt:'num',print:'(int) sizeof("'+w+'")'} }; }};

const NAMES2 = [['Ana','Maria'],['João','Pedro'],['Rita','Lima'],['Bruno','Costa'],['Clara','Souza']];
const STRIN_GEN = { t:'choice', gen:()=>{ const [a,b]=pick(NAMES2), full=a+' '+b, useF=Math.random()<.5;
  const good=useF?'['+full+'↵]':'['+a+']', pool=['['+a+']','['+full+']','['+full+'↵]','['+b+']','['+a+'↵]'];
  const o=shuf([good,...shuf([...new Set(pool)].filter(x=>x!==good)).slice(0,3)]);
  return { q:'O usuário digita "'+full+'" e aperta Enter. O que o programa mostra? (↵ representa a quebra de linha)', code:useF?'char texto[50];\nfgets(texto, 50, stdin);\nprintf("[%s]", texto);':'char texto[50];\nscanf("%s", texto);\nprintf("[%s]", texto);', o, a:o.indexOf(good),
    why:useF?'O fgets lê a linha inteira, com o espaço e também o Enter (\\n) no final da string.':'O scanf com %s para no primeiro espaço: só "'+a+'" é guardado.', meta:{vt:'in',input:full+'\n'} }; }};

const FMTS = [ ['ddd.ddd.ddd-dd',['.','-']], ['(dd) ddddd-dddd',['(',')',' ','-']], ['dd/dd/dddd',['/']], ['ddddd-ddd',['-']] ];
const REMOVE_GEN = { t:'choice', gen:()=>{ const [f,seps]=pick(FMTS), s=f.replace(/d/g,()=>String(R(0,9))), clean=[...s].filter(c=>!seps.includes(c)).join(''), L=s.length, cond=seps.map(c=>'s[i] == \''+c+'\'').join(' || ');
  const pool=[s, clean.slice(0,-1), [...s].filter(c=>c!==seps[0]).join(''), [...clean].reverse().join(''), [...s].filter(c=>c===seps[0]||seps.includes(c)).join('')||'-'];
  const o=shuf([clean,...shuf([...new Set(pool)].filter(x=>x!==clean)).slice(0,3)]);
  return { q:'O que este programa mostra?', code:'char s['+(L+1)+'] = "'+s+'";\nchar out['+(L+1)+'] = "";\nint n = 0;\nfor (int i = 0; s[i] != \'\\0\'; i++) {\n  if ('+cond+')\n    continue;\n  out[n] = s[i];\n  n++;\n}\nout[n] = \'\\0\';\nprintf("%s", out);', o, a:o.indexOf(clean),
    why:'O laço percorre até o \'\\0\' e o continue pula os separadores ('+seps.map(c=>"'"+c+"'").join(', ')+'). Sobram só os dígitos: '+clean+'.', meta:{vt:'out'} }; }};

/* Matrizes em C (Unidade 3 / Aula 2) */
const mrand = (L,C,lo=1,hi=9) => Array.from({length:L},()=>Array.from({length:C},()=>R(lo,hi)));
const minit = (nome,a) => 'int '+nome+'['+a.length+']['+a[0].length+'] = {'+a.map(r=>'{'+r.join(', ')+'}').join(', ')+'};';
const MIDX_GEN = { t:'num', gen:()=>{ const L=R(2,3), C=R(2,4), a=mrand(L,C,1,20), kind=pick(['read','write']);
  if(kind==='read'){ const i=R(0,L-1), j=R(0,C-1); return { q:'Qual é o valor de m['+i+']['+j+']?', code:minit('m',a), ans:a[i][j], hint:'O primeiro índice é a linha; o segundo, a coluna. Ambos começam em 0.', why:'m['+i+']['+j+'] está na linha '+i+' ('+(i+1)+'ª) e coluna '+j+' ('+(j+1)+'ª): '+a[i][j]+'.', meta:{mt:'num',print:'m['+i+']['+j+']'} }; }
  const i=R(0,L-1), j=R(0,C-1), p=R(0,L-1), q=R(0,C-1), r=a[p][q]+a[i][(j+1)%C];
  return { q:'Depois da atribuição, qual é o valor de m['+i+']['+j+']?', code:minit('m',a)+'\nm['+i+']['+j+'] = m['+p+']['+q+'] + m['+i+']['+((j+1)%C)+'];', ans:r, hint:'Troque cada m[i][j] pelo valor da posição (antes da atribuição).', why:'m['+p+']['+q+'] = '+a[p][q]+' e m['+i+']['+((j+1)%C)+'] = '+a[i][(j+1)%C]+': soma '+r+'.', meta:{mt:'num',print:'m['+i+']['+j+']'} }; }};

const MSIZE_GEN = { t:'num', gen:()=>{ const L=R(2,6), C=R(2,6), kind=pick(['total','bytes','total']);
  return kind==='total' ? { q:'Quantos elementos a matriz abaixo armazena?', code:'float temp['+L+']['+C+'];', ans:L*C, hint:'Linhas × colunas.', why:L+' × '+C+' = '+L*C+' elementos.', meta:{mt:'num',print:'(int) (sizeof(temp) / sizeof(temp[0][0]))'} }
    : { q:'Um int ocupa 4 bytes. Quantos bytes ocupa a matriz abaixo?', code:'int m['+L+']['+C+'];', ans:4*L*C, hint:'Elementos × 4 bytes.', why:L+' × '+C+' = '+L*C+' elementos; × 4 = '+4*L*C+' bytes.', meta:{mt:'num',print:'(int) sizeof(m)'} }; }};

const MSUM_GEN = { t:'num', gen:()=>{ const kind=pick(['linha','coluna','total','dp','ds']), sq=kind==='dp'||kind==='ds', L=sq?3:R(2,3), C=sq?3:R(2,4), a=mrand(L,C), i=R(0,L-1), j=R(0,C-1); let body, nome, r, tx, why;
  if(kind==='linha'){ r=a[i].reduce((x,y)=>x+y,0); nome='s'; body='int s = 0;\nfor (int j = 0; j < '+C+'; j++) {\n  s += m['+i+'][j];\n}'; tx='Qual é o valor final de s (soma da linha '+i+')?'; why='Linha '+i+': '+a[i].join(' + ')+' = '+r+'.'; }
  else if(kind==='coluna'){ const col=a.map(x=>x[j]); r=col.reduce((x,y)=>x+y,0); nome='s'; body='int s = 0;\nfor (int i = 0; i < '+L+'; i++) {\n  s += m[i]['+j+'];\n}'; tx='Qual é o valor final de s (soma da coluna '+j+')?'; why='Coluna '+j+': '+col.join(' + ')+' = '+r+'.'; }
  else if(kind==='total'){ r=a.flat().reduce((x,y)=>x+y,0); nome='s'; body='int s = 0;\nfor (int i = 0; i < '+L+'; i++) {\n  for (int j = 0; j < '+C+'; j++) {\n    s += m[i][j];\n  }\n}'; tx='Qual é o valor final de s (soma de todos os elementos)?'; why='Soma de todos os elementos: '+r+'.'; }
  else if(kind==='dp'){ r=a[0][0]+a[1][1]+a[2][2]; nome='s'; body='int s = 0;\nfor (int i = 0; i < 3; i++) {\n  s += m[i][i];\n}'; tx='Qual é o valor final de s (diagonal principal)?'; why='Diagonal principal: m[0][0] + m[1][1] + m[2][2] = '+a[0][0]+' + '+a[1][1]+' + '+a[2][2]+' = '+r+'.'; }
  else { r=a[0][2]+a[1][1]+a[2][0]; nome='s'; body='int s = 0;\nfor (int i = 0, j = 2; i < 3 && j >= 0; i++, j--) {\n  s += m[i][j];\n}'; tx='Qual é o valor final de s (diagonal secundária)?'; why='Diagonal secundária: m[0][2] + m[1][1] + m[2][0] = '+a[0][2]+' + '+a[1][1]+' + '+a[2][0]+' = '+r+'.'; }
  return { q:tx, code:minit('m',a)+'\n'+body, ans:r, hint:'Escreva quais posições o laço visita.', why, meta:{mt:'num',print:nome} }; }};

const MOUT_GEN = { t:'choice', gen:()=>{ const N=R(2,3), a=mrand(N,N), row=(x)=>x.join(' ')+' ', fmt=m=>m.map(r=>row(r)+'|').join(''), good=fmt(a), tr=a[0].map((_,j)=>a.map(r=>r[j])), flat=a.flat().join(' ')+' |';
  const pool=[fmt(tr), flat, fmt(a.map(r=>[...r].reverse())), fmt(a.slice().reverse()), fmt(a.map(r=>r.slice(0,-1)))];
  const o=shuf([good,...shuf([...new Set(pool)].filter(x=>x!==good)).slice(0,3)]);
  return { q:'O que aparece na tela? (a barra | marca o fim de cada linha, no lugar do \\n)', code:minit('m',a)+'\nfor (int i = 0; i < '+N+'; i++) {\n  for (int j = 0; j < '+N+'; j++) {\n    printf("%d ", m[i][j]);\n  }\n  printf("|");\n}', o, a:o.indexOf(good), why:'O laço de fora escolhe a linha i; o de dentro mostra m[i][0], m[i][1]... e depois vem a barra. A matriz sai linha por linha.', meta:{mt:'out'} }; }};

const MULT_GEN = { t:'num', gen:()=>{ const A=mrand(2,2,1,5), B=mrand(2,2,1,5), x=R(0,1), y=R(0,1), r=A[x][0]*B[0][y]+A[x][1]*B[1][y];
  return { q:'Qual é o valor de c['+x+']['+y+'] no produto c = a × b?', code:minit('a',A)+'\n'+minit('b',B)+'\nint c[2][2];\nfor (int i = 0; i < 2; i++) {\n  for (int j = 0; j < 2; j++) {\n    c[i][j] = 0;\n    for (int k = 0; k < 2; k++) {\n      c[i][j] += a[i][k] * b[k][j];\n    }\n  }\n}', ans:r, hint:'c[i][j] = soma de a[i][k] × b[k][j]: linha i de a com coluna j de b.', why:'c['+x+']['+y+'] = a['+x+'][0]×b[0]['+y+'] + a['+x+'][1]×b[1]['+y+'] = '+A[x][0]+'×'+B[0][y]+' + '+A[x][1]+'×'+B[1][y]+' = '+r+'.', meta:{mt:'num',print:'c['+x+']['+y+']'} }; }};

const DIM_GEN = { t:'choice', gen:()=>{ const m=R(1,4), n=R(1,4), q=R(1,4), p=Math.random()<.5?n:R(1,4), ok=n===p, good=ok?'Possível: o resultado tem '+m+' linhas e '+q+' colunas':'Impossível: colunas da 1ª ('+n+') diferente de linhas da 2ª ('+p+')';
  const pool=[ok?'Impossível: colunas da 1ª ('+n+') diferente de linhas da 2ª ('+p+')':'Possível: o resultado tem '+m+' linhas e '+q+' colunas','Possível: o resultado tem '+n+' linhas e '+p+' colunas','Possível: o resultado tem '+q+' linhas e '+m+' colunas','Possível: o resultado tem '+m+' linhas e '+p+' colunas'];
  const o=shuf([good,...shuf([...new Set(pool)].filter(x=>x!==good)).slice(0,3)]);
  return { q:'A matriz A é '+m+'×'+n+' e a matriz B é '+p+'×'+q+'. É possível calcular A × B?', o, a:o.indexOf(good), why: ok ? 'O número de colunas de A ('+n+') é igual ao de linhas de B ('+p+'): o produto existe e tem '+m+' linhas e '+q+' colunas.' : 'Para multiplicar, colunas de A devem ser iguais às linhas de B. Aqui '+n+' ≠ '+p+'.', meta:{mt:'dim',dims:[m,n,p,q]} }; }};

const MEDIA2_GEN = { t:'choice', gen:()=>{ const L=R(2,3), C=R(2,3), a=Array.from({length:L},()=>Array.from({length:C},()=>R(10,20)/2)), kind=pick(['aluno','disc']), i=R(0,L-1), j=R(0,C-1), f=x=>x.toFixed(2);
  const v=kind==='aluno'?a[i].reduce((x,y)=>x+y,0)/C:a.map(r=>r[j]).reduce((x,y)=>x+y,0)/L, body=kind==='aluno'?'float soma = 0;\nfor (int j = 0; j < '+C+'; j++) {\n  soma += notas['+i+'][j];\n}\nprintf("%.2f", soma / '+C+');':'float soma = 0;\nfor (int i = 0; i < '+L+'; i++) {\n  soma += notas[i]['+j+'];\n}\nprintf("%.2f", soma / '+L+');';
  const all=a.flat().reduce((x,y)=>x+y,0)/(L*C), pool=[f(all), f(kind==='aluno'?a.map(r=>r[i%C]).reduce((x,y)=>x+y,0)/L:a[j%L].reduce((x,y)=>x+y,0)/C), f(a[i][j]), f(v+0.5), f(v-0.5)], good=f(v);
  const o=shuf([good,...shuf([...new Set(pool)].filter(x=>x!==good)).slice(0,3)]);
  return { q:'Cada linha é um aluno e cada coluna, uma disciplina. O que este trecho mostra?', code:'float notas['+L+']['+C+'] = {'+a.map(r=>'{'+r.join(', ')+'}').join(', ')+'};\n'+body, o, a:o.indexOf(good), why: kind==='aluno' ? 'Soma as notas da linha '+i+' (um aluno) e divide por '+C+' disciplinas: '+good+'.' : 'Soma as notas da coluna '+j+' (uma disciplina) de todos os alunos e divide por '+L+': '+good+'.', meta:{mt:'out'} }; }};

const DEF_GEN = { t:'num', gen:()=>{ const L=R(2,6), C=R(2,6), kind=pick(['total','ult']);
  return kind==='total' ? { q:'Quantos elementos tem a matriz m?', code:'#define LINHAS '+L+'\n#define COLUNAS '+C+'\nint m[LINHAS][COLUNAS];', ans:L*C, hint:'O pré-processador troca os nomes pelos valores antes de compilar.', why:'int m['+L+']['+C+']: '+L+' × '+C+' = '+L*C+'.', meta:{mt:'num',print:'(int) (sizeof(m) / sizeof(m[0][0]))'} }
    : { q:'Qual é o último índice de linha válido de m?', code:'#define LINHAS '+L+'\n#define COLUNAS '+C+'\nint m[LINHAS][COLUNAS];', ans:L-1, hint:'Índices vão de 0 a LINHAS − 1.', why:'LINHAS vale '+L+': os índices de linha vão de 0 a '+(L-1)+'.', meta:{mt:'num',print:'(int) (sizeof(m) / sizeof(m[0])) - 1'} }; }};

/* Structs em C (Unidade 3 / Aula 3) */
const SNOMES = ['Ana','Bruno','Carla','Diego','Elisa','Felipe','Gabi','Heitor'];
const sdecl = (nome,campos) => 'typedef struct {\n'+campos.map(c=>'    int '+c+';').join('\n')+'\n} '+nome+';';
const SDOM = [ {T:'Carro',v:'c',f:['ano','portas','km']}, {T:'Produto',v:'p',f:['codigo','preco','estoque']}, {T:'Jogador',v:'j',f:['vidas','pontos','nivel']}, {T:'Filme',v:'f',f:['ano','duracao','nota']} ];

const SGET_GEN = { t:'num', gen:()=>{ const d=pick(SDOM), [x,y,z]=shuf(d.f), a=R(2,20), b=R(2,20), k=R(2,5), v=d.v, kind=pick(['soma','copia','mais']);
  let extra, r, why;
  if(kind==='soma'){ extra=v+'.'+z+' = '+v+'.'+x+' + '+v+'.'+y+';'; r=a+b; why=z+' recebe '+a+' + '+b+' = '+r+'.'; }
  else if(kind==='copia'){ extra=v+'.'+z+' = '+v+'.'+x+' * '+k+';\n'+v+'.'+x+' = 0;'; r=a*k; why=z+' recebeu '+a+' × '+k+' = '+r+' antes de '+x+' ser zerado. Mudar '+x+' depois não altera '+z+'.'; }
  else { extra=v+'.'+x+' += '+k+';\n'+v+'.'+z+' = '+v+'.'+x+' + '+v+'.'+y+';'; r=a+k+b; why=x+' passa a valer '+(a+k)+'; somado a '+y+' ('+b+') dá '+r+'.'; }
  return { q:'Qual é o valor final de '+v+'.'+z+'?', code:sdecl(d.T,d.f)+'\n\n'+d.T+' '+v+';\n'+v+'.'+x+' = '+a+';\n'+v+'.'+y+' = '+b+';\n'+extra, ans:r, hint:'Siga linha por linha. O ponto escolhe o campo: variavel.campo.', why, meta:{st:'num',print:v+'.'+z} }; }};

const SINIT_GEN = { t:'num', gen:()=>{ const d=pick(SDOM), n=R(1,3), vals=Array.from({length:n},()=>R(1,50)), idx=R(0,2), campo=d.f[idx], r=idx<n?vals[idx]:0;
  return { q:'Qual é o valor de '+d.v+'.'+campo+'?', code:sdecl(d.T,d.f)+'\n\n'+d.T+' '+d.v+' = {'+vals.join(', ')+'};', ans:r, hint:'Os valores entram na ordem dos campos. O que não for informado vale 0.', why: idx<n ? campo+' é o '+(idx+1)+'º campo e recebe o '+(idx+1)+'º valor: '+r+'.' : campo+' é o '+(idx+1)+'º campo, mas só há '+n+' valor(es) na lista: fica 0.', meta:{st:'num',print:d.v+'.'+campo} }; }};

const SVET_GEN = { t:'num', gen:()=>{ const n=R(3,4), idades=Array.from({length:n},()=>R(15,30)), notas=Array.from({length:n},()=>R(2,10)), lim=R(18,24), kind=pick(['soma','conta','maior','direto']);
  const base='typedef struct {\n    int idade;\n    int nota;\n} Aluno;\n\nAluno t['+n+'] = {'+idades.map((x,i)=>'{'+x+', '+notas[i]+'}').join(', ')+'};';
  let body, nome, r, q, why;
  if(kind==='soma'){ r=notas.reduce((x,y)=>x+y,0); nome='s'; q='Qual é o valor final de s?'; body='int s = 0;\nfor (int i = 0; i < '+n+'; i++) {\n    s += t[i].nota;\n}'; why='Soma o campo nota de cada aluno: '+notas.join(' + ')+' = '+r+'.'; }
  else if(kind==='conta'){ r=idades.filter(x=>x>=lim).length; nome='q'; q='Qual é o valor final de q?'; body='int q = 0;\nfor (int i = 0; i < '+n+'; i++) {\n    if (t[i].idade >= '+lim+') {\n        q++;\n    }\n}'; why='Conta quem tem idade >= '+lim+' entre '+idades.join(', ')+': '+r+'.'; }
  else if(kind==='maior'){ r=Math.max(...notas); nome='m'; q='Qual é o valor final de m?'; body='int m = t[0].nota;\nfor (int i = 1; i < '+n+'; i++) {\n    if (t[i].nota > m) {\n        m = t[i].nota;\n    }\n}'; why='Guarda a maior nota entre '+notas.join(', ')+': '+r+'.'; }
  else { const i=R(0,n-1), j=(i+R(1,n-1))%n; r=idades[i]+notas[j]; nome='x'; q='Qual é o valor de x?'; body='int x = t['+i+'].idade + t['+j+'].nota;'; why='t['+i+'].idade = '+idades[i]+' e t['+j+'].nota = '+notas[j]+': soma '+r+'.'; }
  return { q, code:base+'\n'+body, ans:r, hint:'t[i] é um aluno inteiro; t[i].campo é uma informação dele. O índice começa em 0.', why, meta:{st:'num',print:nome} }; }};

const SACC_GEN = { t:'choice', gen:()=>{ const d=pick([{T:'Aluno',v:'alunos',f:'idade'},{T:'Livro',v:'livros',f:'estoque'},{T:'Carro',v:'carros',f:'ano'},{T:'Produto',v:'produtos',f:'preco'}]), n=R(4,9), k=R(2,n-1);
  const good=d.v+'['+(k-1)+'].'+d.f, pool=[d.v+'['+k+'].'+d.f, d.v+'.'+d.f+'['+(k-1)+']', d.T+'['+(k-1)+'].'+d.f, d.v+'.['+(k-1)+']'+d.f];
  const x=opts4(good,pool);
  return { q:'Com '+d.T+' '+d.v+'['+n+'];, como acessar o campo '+d.f+' do '+k+'º elemento?', o:x.o, a:x.a, why:'O '+k+'º elemento está no índice '+(k-1)+'. Primeiro o índice do vetor, depois o ponto e o campo: '+good+'.', meta:{st:'acc',T:d.T,v:d.v,fld:d.f,n,k} }; }};

const SOUT_GEN = { t:'choice', gen:()=>{ const nome=pick(SNOMES), idade=R(17,40), mat=R(100,999), ord=shuf(['nome','idade','mat']).slice(0,2), val={nome,idade,mat}, esp={nome:'%s',idade:'%d',mat:'%d'};
  const good=val[ord[0]]+' - '+val[ord[1]], third=['nome','idade','mat'].find(k=>!ord.includes(k));
  const pool=[val[ord[1]]+' - '+val[ord[0]], val[ord[0]]+' - '+val[third], val[third]+' - '+val[ord[1]], ord[0]+' - '+ord[1]];
  const x=opts4(good,pool);
  return { q:'O que aparece na tela?', code:'struct Aluno {\n    int mat;\n    char nome[20];\n    int idade;\n};\n\nstruct Aluno a = {'+mat+', "'+nome+'", '+idade+'};\nprintf("'+esp[ord[0]]+' - '+esp[ord[1]]+'", a.'+ord[0]+', a.'+ord[1]+');', o:x.o, a:x.a, why:'A inicialização segue a ordem dos campos (mat, nome, idade), mas o printf mostra na ordem pedida: a.'+ord[0]+' e depois a.'+ord[1]+'.', meta:{st:'out'} }; }};

const SSTR_GEN = { t:'num', gen:()=>{ const d=pick([['um CPF sem pontos nem traço',11],['um ISBN',13],['uma placa de carro',7],['um CEP sem traço',8],['um RA de aluno',10],['uma sigla de estado',2]]), n=d[1];
  return { q:'Você vai guardar '+d[0]+', com '+n+' caracteres, em um campo char. Qual é o menor tamanho que o vetor precisa ter?', ans:n+1, hint:'Toda string em C termina com um caractere especial, o \\0.', why:n+' caracteres + 1 para o \\0 que marca o fim da string = '+(n+1)+'.', meta:{st:'size',n} }; }};

const SFG_GEN = { t:'num', gen:()=>{ const N=R(5,12), M=R(3,14), txt=Array.from({length:M},()=>String(R(1,9))).join(''), r=Math.min(M,N-1);
  return { q:'O usuário digita '+txt+' e aperta Enter. Quantos dígitos ficam guardados em s?', code:'char s['+N+'];\nfgets(s, '+N+', stdin);\ns[strcspn(s, "\\n")] = 0;', ans:r, hint:'fgets(s, N, stdin) lê no máximo N − 1 caracteres, para sobrar lugar para o \\0.', why: r<M ? 'fgets lê no máximo '+(N-1)+' caracteres. Dos '+M+' digitados, só '+r+' entram: o resto fica de fora.' : 'Cabem até '+(N-1)+' caracteres e foram digitados '+M+': todos entram.', meta:{st:'fg',N,txt} }; }};

const SEST_GEN = { t:'num', gen:()=>{ const n=3, e=Array.from({length:n},()=>R(5,15)), i=R(0,2), j=(i+R(1,2))%3, a=R(1,5), b=R(1,6), ask=pick([i,j]);
  const fim=e.slice(); fim[i]-=a; fim[j]+=b;
  return { q:'Qual é o estoque final de livros['+ask+']?', code:'typedef struct {\n    int estoque;\n} Livro;\n\nLivro livros[3] = {{'+e[0]+'}, {'+e[1]+'}, {'+e[2]+'}};\nlivros['+i+'].estoque -= '+a+';   // emprestimo\nlivros['+j+'].estoque += '+b+';   // compra', ans:fim[ask], hint:'-= tira do estoque; += acrescenta. Só o livro do índice indicado muda.', why: ask===i ? 'Começa com '+e[i]+' e saem '+a+': '+fim[i]+'.' : 'Começa com '+e[j]+' e entram '+b+': '+fim[j]+'.', meta:{st:'num',print:'livros['+ask+'].estoque'} }; }};

/* Ponteiros em C (Unidade 3 / Aula 4) e fechamento da Unidade 3 */
const pvet = (n) => { const s=new Set(); while(s.size<n) s.add(R(2,40)); return [...s]; };

const PREF_GEN = { t:'num', gen:()=>{ const a=R(2,20), b=R(21,40), c=R(41,60), kind=pick(['via','direto','troca']), ask=pick(['a','b']);
  const ops = kind==='via' ? '*p = '+c+';' : kind==='direto' ? 'a = '+c+';\nb = *p + 1;' : '*p = *p + 1;\np = &b;\n*p = *p + '+c+';';
  const fim = kind==='via' ? {a:c,b} : kind==='direto' ? {a:c,b:c+1} : {a:a+1,b:b+c};
  const why = kind==='via' ? 'p aponta para a: escrever em *p muda a. b não é tocado.' : kind==='direto' ? 'a passa a valer '+c+'; *p lê o mesmo lugar, então b = '+(c+1)+'.' : 'Primeiro *p é a (a vira '+(a+1)+'). Depois p passa a apontar para b, e *p muda b ('+b+' + '+c+').';
  return { q:'Qual é o valor final de '+ask+'?', code:'int a = '+a+', b = '+b+';\nint *p = &a;\n'+ops, ans:fim[ask], hint:'*p é "a variável para onde p aponta agora".', why, meta:{pt:'num',pr:ask} }; }};

const POPS_GEN = { t:'num', gen:()=>{ const x=R(3,15), k=R(2,4), ops=shuf([['(*p)++;',v=>v+1],['*p = (*p) * '+k+';',v=>v*k],['*p += '+k+';',v=>v+k],['(*p)--;',v=>v-1]]).slice(0,R(2,3)); let v=x; ops.forEach(o=>v=o[1](v));
  return { q:'Qual é o valor final de x?', code:'int x = '+x+';\nint *p = &x;\n'+ops.map(o=>o[0]).join('\n'), ans:v, hint:'Cada operação com *p altera o próprio x, na ordem das linhas.', why:'Partindo de '+x+', aplicando as operações em ordem, x termina em '+v+'.', meta:{pt:'num',pr:'x'} }; }};

const PARIT_GEN = { t:'num', gen:()=>{ const v=pvet(7), s=R(0,2), k=R(1,3), kind=pick(['mais','anda','prec','volta']);
  const ini='int v[7] = {'+v.join(', ')+'};\nint *p = &v['+s+'];\n'; let body, r, why;
  if(kind==='mais'){ body='int x = *(p + '+k+');'; r=v[s+k]; why='p está em v['+s+']; p + '+k+' aponta para v['+(s+k)+'] = '+r+'.'; }
  else if(kind==='anda'){ body='p++;\np += '+k+';\nint x = *p;'; r=v[s+1+k]; why='p anda 1 e depois '+k+' posições: v['+(s+1+k)+'] = '+r+'.'; }
  else if(kind==='prec'){ body='int x = *p + '+k+';'; r=v[s]+k; why='Sem parênteses, *p é lido primeiro ('+v[s]+') e só depois soma '+k+': '+r+'.'; }
  else { body='p += '+(k+1)+';\np--;\nint x = *p;'; r=v[s+k]; why='Avança '+(k+1)+' e volta 1: v['+(s+k)+'] = '+r+'.'; }
  return { q:'Qual é o valor de x?', code:ini+body, ans:r, hint:'Anote em qual índice o ponteiro está a cada linha.', why, meta:{pt:'num',pr:'x'} }; }};

const PEXP_GEN = { t:'choice', gen:()=>{ const n=R(5,8), k=R(1,n-2), nome=pick(['v','notas','precos','temp']);
  const good='*(p + '+k+')', pool=['*p + '+k, 'p + '+k, '*(p + '+(k+1)+')', '&p['+k+']'];
  const x=opts4(good,pool);
  return { q:'Com int *p = '+nome+'; qual expressão vale o mesmo que '+nome+'['+k+']?', o:x.o, a:x.a, why:'p + '+k+' é o endereço do elemento '+k+'; o * busca o conteúdo. *p + '+k+' somaria '+k+' ao primeiro elemento.', meta:{pt:'exp',pnome:nome,len:n,idx:k} }; }};

const PLOOP_GEN = { t:'num', gen:()=>{ const v=pvet(5), d=R(2,10), ini=R(0,1), fim=R(3,5), j=R(0,4), r=(j>=ini&&j<fim)?v[j]+d:v[j];
  return { q:'Qual é o valor final de v['+j+']?', code:'int v[5] = {'+v.join(', ')+'};\nint *p = v;\nfor (int i = '+ini+'; i < '+fim+'; i++) {\n    *(p + i) += '+d+';\n}', ans:r, hint:'Veja quais índices o laço visita antes de somar.', why: r===v[j] ? 'O laço visita os índices de '+ini+' a '+(fim-1)+'; o '+j+' fica de fora e continua '+r+'.' : 'O índice '+j+' é visitado: '+v[j]+' + '+d+' = '+r+'.', meta:{pt:'num',pr:'v['+j+']'} }; }};

const PEND_GEN = { t:'num', gen:()=>{ const d=pick([['int',4],['char',1],['double',8]]), base=pick([1000,2000,5000]), k=R(2,6);
  return { q:'Um ponteiro '+d[0]+' *p guarda o endereço '+base+'. Neste computador um '+d[0]+' ocupa '+d[1]+' byte(s). Que endereço p guarda depois de p += '+k+';?', ans:base+k*d[1], hint:'O ponteiro anda de elemento em elemento, não de byte em byte.', why:'Cada passo pula um '+d[0]+' inteiro ('+d[1]+' byte(s)): '+base+' + '+k+' × '+d[1]+' = '+(base+k*d[1])+'.', meta:{pt:'end',ctipo:d[0],base,passos:k} }; }};

const PCMP_GEN = { t:'choice', gen:()=>{ const i=R(0,4), j=Math.random()<.25?i:R(0,4), good=i<j?'menor':i>j?'maior':'igual';
  const x=opts4(good,['menor','maior','igual','erro']);
  return { q:'O que aparece na tela?', code:'int v[5] = {10, 20, 30, 40, 50};\nint *a = &v['+i+'];\nint *b = &v['+j+'];\nif (a == b) {\n    printf("igual");\n} else if (a < b) {\n    printf("menor");\n} else {\n    printf("maior");\n}', o:x.o, a:x.a, why:'Compara endereços, não conteúdos: no mesmo vetor, índice menor tem endereço menor.', meta:{pt:'out'} }; }};

const PSTR_GEN = { t:'num', gen:()=>{ const mat=R(100,900), nota=R(2,7), d=R(1,3), k=R(2,5), ask=pick(['mat','nota']);
  return { q:'Qual é o valor final de aluno.'+ask+'?', code:'struct Aluno {\n    int mat;\n    int nota;\n};\n\nstruct Aluno aluno = {'+mat+', '+nota+'};\nstruct Aluno *p = &aluno;\np->nota += '+d+';\np->mat = p->mat + p->nota * '+k+';', ans: ask==='nota' ? nota+d : mat+(nota+d)*k, hint:'p->campo é o mesmo que (*p).campo: altera a própria struct.', why:'nota vira '+(nota+d)+'; mat vira '+mat+' + '+(nota+d)+' × '+k+' = '+(mat+(nota+d)*k)+'.', meta:{pt:'num',pr:'aluno.'+ask} }; }};

const PMPOS_GEN = { t:'num', gen:()=>{ const L=R(3,5), C=R(3,5), i=R(1,L-1), j=R(0,C-1);
  return { q:'Uma matriz int m['+L+']['+C+'] fica em fila na memória, linha após linha. Em que posição da fila (começando em 0) está m['+i+']['+j+']?', ans:i*C+j, hint:'Pule as linhas inteiras anteriores e depois ande na linha.', why:i+' linha(s) completa(s) de '+C+' elementos, mais '+j+': '+i+' × '+C+' + '+j+' = '+(i*C+j)+'.', meta:{pt:'mpos',lin:L,col:C,li:i,co:j} }; }};

const PCOPIA_GEN = { t:'num', gen:()=>{ const n1=R(3,6), n2=R(7,10), kind=pick(['copia','ponteiro']);
  const decl = kind==='copia' ? 'Aluno naTurma = original;      // copia' : 'Aluno *naTurma = &original;    // ponteiro';
  const leitura = kind==='copia' ? 'naTurma.nota' : 'naTurma->nota';
  return { q:'Qual é o valor de x?', code:'typedef struct {\n    int nota;\n} Aluno;\n\nAluno original = {'+n1+'};\n'+decl+'\noriginal.nota = '+n2+';\nint x = '+leitura+';', ans: kind==='copia' ? n1 : n2, hint:'Uma cópia é uma foto; um ponteiro olha para o original.', why: kind==='copia' ? 'naTurma é uma cópia feita antes da mudança: continua com '+n1+'.' : 'naTurma aponta para original: enxerga a nota nova, '+n2+'.', meta:{pt:'num',pr:'x'} }; }};

const PMED_GEN = { t:'num', gen:()=>{ const n=R(2,3), a=Array.from({length:n},()=>{ const x=R(3,9); return [x, x+pick([-2,0,2].filter(d=>x+d<=10))]; }), tot=a.flat().reduce((s,y)=>s+y,0);
  return { q:'Qual é o valor final de soma (todas as notas da turma)?', code:'typedef struct {\n    int notas[2];\n} Aluno;\n\nAluno turma['+n+'] = {'+a.map(x=>'{{'+x[0]+', '+x[1]+'}}').join(', ')+'};\nint soma = 0;\nfor (int i = 0; i < '+n+'; i++) {\n    for (int j = 0; j < 2; j++) {\n        soma += turma[i].notas[j];\n    }\n}', ans:tot, hint:'São 2 notas por aluno: o laço de dentro vai de 0 a 1.', why:'Soma das notas: '+a.flat().join(' + ')+' = '+tot+'.', meta:{pt:'num',pr:'soma'} }; }};

/* Funções em C (Unidade 4 / Aula 1) */
const fcode = (defs, body) => defs + '\n\n// dentro do main:\n' + body;

const FRET_GEN = { t:'num', gen:()=>{ const a=R(2,12), b=R(2,12), k=R(2,5), d=pick([
    {n:'somar',e:'x + y',v:a+b,why:a+' + '+b},{n:'calcular',e:'x * y + '+k,v:a*b+k,why:a+' × '+b+' + '+k},{n:'juntar',e:'(x + y) * '+k,v:(a+b)*k,why:'('+a+' + '+b+') × '+k},{n:'combinar',e:'x * '+k+' + y',v:a*k+b,why:a+' × '+k+' + '+b}]);
  const defs='int '+d.n+'(int x, int y) {\n    return '+d.e+';\n}', body='int r = '+d.n+'('+a+', '+b+');';
  return { q:'Qual é o valor de r?', code:fcode(defs,body), ans:d.v, hint:'Troque x pelo 1º valor da chamada e y pelo 2º.', why:'x recebe '+a+' e y recebe '+b+': '+d.why+' = '+d.v+'.', meta:{fn:'num',defs,body,pr:'r',nomes:[d.n]} }; }};

const FORD_GEN = { t:'num', gen:()=>{ const x=R(2,5), y=R(6,9), troca=Math.random()<.6, p=troca?y:x, s=troca?x:y, r=p*10-s;
  const defs='int montar(int a, int b) {\n    return a * 10 - b;\n}', body='int x = '+x+', y = '+y+';\nint r = montar('+(troca?'y, x':'x, y')+');';
  return { q:'Qual é o valor de r?', code:fcode(defs,body), ans:r, hint:'O que vale é a ORDEM na chamada, não o nome das variáveis.', why:'a recebe '+p+' e b recebe '+s+': '+p+' × 10 − '+s+' = '+r+'.', meta:{fn:'num',defs,body,pr:'r',nomes:['montar']} }; }};

const FCHAIN_GEN = { t:'num', gen:()=>{ const a=R(2,9), b=R(2,9), c=R(2,9), kind=pick([0,1,2]);
  const defs='int dobro(int n) {\n    return n * 2;\n}\n\nint somar(int x, int y) {\n    return x + y;\n}';
  const [expr,v,why]=[['somar(dobro('+a+'), '+b+')',2*a+b,'dobro('+a+') = '+2*a+'; somar('+2*a+', '+b+') = '+(2*a+b)],['dobro(somar('+a+', '+b+'))',2*(a+b),'somar = '+(a+b)+'; dobro dá '+2*(a+b)],['somar(dobro('+a+'), dobro('+c+')) + '+b,2*a+2*c+b,2*a+' + '+2*c+' + '+b+' = '+(2*a+2*c+b)]][kind];
  const body='int r = '+expr+';';
  return { q:'Qual é o valor de r?', code:fcode(defs,body), ans:v, hint:'Resolva primeiro a chamada de dentro.', why:why+'.', meta:{fn:'num',defs,body,pr:'r',nomes:['dobro','somar']} }; }};

const FEARLY_GEN = { t:'num', gen:()=>{ const lim=R(10,30), x=R(2,45), y=R(2,45), kind=pick(['limite','maior','bonus']);
  let defs, body, v, nome, why;
  if(kind==='limite'){ nome='limitar'; defs='int limitar(int n) {\n    if (n > '+lim+') {\n        return '+lim+';\n    }\n    return n;\n}'; body='int r = limitar('+x+');'; v=Math.min(x,lim); why=x>lim?x+' > '+lim+': o primeiro return encerra a função e devolve '+lim+'.':x+' não passa de '+lim+': chega ao último return e devolve '+x+'.'; }
  else if(kind==='maior'){ nome='maior'; defs='int maior(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}'; body='int r = maior('+x+', '+y+');'; v=Math.max(x,y); why='Entre '+x+' e '+y+', a função devolve '+v+'.'; }
  else { nome='bonus'; defs='int bonus(int n) {\n    if (n >= '+lim+') {\n        return n + 5;\n    }\n    n = n * 2;\n    return n;\n}'; body='int r = bonus('+x+');'; v=x>=lim?x+5:x*2; why=x>=lim?x+' >= '+lim+': devolve '+x+' + 5 e sai.':x+' < '+lim+': dobra e devolve '+(x*2)+'.'; }
  return { q:'Qual é o valor de r?', code:fcode(defs,body), ans:v, hint:'Quando um return é executado, a função termina ali.', why, meta:{fn:'num',defs,body,pr:'r',nomes:[nome]} }; }};

const FOUT_GEN = { t:'choice', gen:()=>{ const [L1,L2,L3]=shuf(['A','B','C','D','E']).slice(0,3), ordem=Array.from({length:3},()=>pick(['um','dois']));
  if(!ordem.includes('um')) ordem[0]='um'; if(!ordem.includes('dois')) ordem[2]='dois';
  const defs='void um(void) {\n    printf("'+L1+'");\n}\n\nvoid dois(void) {\n    printf("'+L2+'");\n    um();\n    printf("'+L3+'");\n}', body=ordem.map(n=>n+'();').join('\n');
  const tx={um:L1, dois:L2+L1+L3}, good=ordem.map(n=>tx[n]).join('');
  const x=opts4(good,[ordem.map(n=>n==='um'?L1:L2+L3).join(''), ordem.map(n=>n==='um'?L1:L2+L3+L1).join(''), ordem.slice().reverse().map(n=>tx[n]).join(''), ordem.map(n=>n==='um'?L1:L1+L2+L3).join(''), L1+L2+L3, good+L1]);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why:'Cada chamada executa a função inteira e volta para a linha seguinte. dois() mostra '+L2+', chama um() (que mostra '+L1+') e termina com '+L3+'.', meta:{fn:'out',defs,body,nomes:['um','dois']} }; }};

const FCNT_GEN = { t:'num', gen:()=>{ const k=R(2,4), n=R(2,5), extra=R(0,2), tot=k*n+extra;
  const defs='void barra(void) {\n    for (int i = 0; i < '+k+'; i++) {\n        printf("*");\n    }\n}', body='for (int j = 0; j < '+n+'; j++) {\n    barra();\n}'+(extra?'\n'+Array(extra).fill('printf("*");').join('\n'):'');
  return { q:'Quantos asteriscos aparecem na tela?', code:fcode(defs,body), ans:tot, hint:'Quantos por chamada, e quantas chamadas?', why:n+' chamadas × '+k+' asteriscos'+(extra?' + '+extra+' fora da função':'')+' = '+tot+'.', meta:{fn:'conta',defs,body,nomes:['barra']} }; }};

const FSTAT_GEN = { t:'num', gen:()=>{ const ini=R(0,10), passo=R(1,5), n=R(2,4), est=Math.random()<.65;
  const defs='int proximo(void) {\n    '+(est?'static ':'')+'int c = '+ini+';\n    c += '+passo+';\n    return c;\n}', body='int r = 0;\nfor (int i = 0; i < '+n+'; i++) {\n    r = proximo();\n}', v=est?ini+passo*n:ini+passo;
  return { q:'Qual é o valor final de r?', code:fcode(defs,body), ans:v, hint:est?'Uma variável static é criada uma vez só e guarda o valor entre as chamadas.':'Sem static, a variável nasce de novo a cada chamada.', why:est?'c é static: acumula '+passo+' em cada uma das '+n+' chamadas: '+ini+' + '+n+' × '+passo+' = '+v+'.':'c recomeça em '+ini+' a cada chamada; todas devolvem '+v+'.', meta:{fn:'num',defs,body,pr:'r',nomes:['proximo']} }; }};

const FVEC_GEN = { t:'num', gen:()=>{ const k1=R(2,4), k2=R(5,9), i=R(1,3), kind=pick(['segunda','soma']);
  const defs='int *tabuada(int k) {\n    static int r[4];\n    for (int i = 0; i < 4; i++) {\n        r[i] = i * k;\n    }\n    return r;\n}';
  const body = kind==='segunda' ? 'int *a = tabuada('+k1+');\nint *b = tabuada('+k2+');\nint x = a['+i+'];' : 'int *a = tabuada('+k1+');\nint x = a['+i+'] + *(a + 3);';
  const v = kind==='segunda' ? i*k2 : i*k1+3*k1;
  return { q:'Qual é o valor de x?', code:fcode(defs,body), ans:v, hint:'Existe um único vetor r: a função devolve sempre o mesmo endereço.', why: kind==='segunda' ? 'a e b apontam para o MESMO vetor static. A 2ª chamada sobrescreveu: a['+i+'] = '+i+' × '+k2+' = '+v+'.' : 'a['+i+'] = '+i*k1+' e *(a + 3) = '+3*k1+': soma '+v+'.', meta:{fn:'num',defs,body,pr:'x',nomes:['tabuada']} }; }};

const FASS_GEN = { t:'choice', gen:()=>{ const d=pick([
    ['recebe dois float e devolve um float, chamada media','float media(float a, float b)',['void media(float a, float b)','float media(a, b)','media float(float a, float b)']],
    ['não recebe nada nem devolve valor, chamada menu','void menu(void)',['int menu(void)','menu void()','void menu(int)']],
    ['recebe um int e devolve um int, chamada dobro','int dobro(int n)',['void dobro(int n)','int dobro(n)','dobro(int n) int']],
    ['recebe um char e não devolve valor, chamada mostrar','void mostrar(char c)',['char mostrar(void)','void mostrar(c)','mostrar void(char c)']],
    ['não recebe nada e devolve um int, chamada sortear','int sortear(void)',['void sortear(int)','int sortear[]','sortear int(void)']],
    ['recebe um vetor de int e seu tamanho e devolve a soma, chamada somar','int somar(int v[], int n)',['int[] somar(v, n)','void somar(int v[], int n)','int somar(int v, n)']]]);
  const x=opts4(d[1],d[2]);
  return { q:'Qual cabeçalho declara uma função que '+d[0]+'?', o:x.o, a:x.a, why:'Ordem: tipo de retorno, nome e, entre parênteses, cada parâmetro com o seu tipo: '+d[1]+'.', meta:{fn:'ass',nomes:[]} }; }};

const FPESO_GEN = { t:'num', gen:()=>{ const b=R(1,3), h=R(1,4), c=R(2,9), v=b*h*c*25;
  const defs='float calcularPeso(float b, float h, float c) {\n    return b * h * c * 25;\n}', body='float p = calcularPeso('+b+', '+h+', '+c+');';
  return { q:'Qual é o valor de p?', code:fcode(defs,body), ans:v, hint:'Volume (base × altura × comprimento) vezes 25.', why:b+' × '+h+' × '+c+' = '+b*h*c+' de volume; × 25 = '+v+'.', meta:{fn:'num',defs,body,pr:'(int) p',nomes:['calcularPeso']} }; }};

const FGUIN_GEN = { t:'choice', gen:()=>{ const peso=pick([R(100,499),500,R(501,1499),1500,R(1501,3000),500,1500])+pick([0,0,.5]), g=peso<=500?'G1':peso<=1500?'G2':'G3';
  const defs='char *guindaste(float peso) {\n    if (peso <= 500) {\n        return "G1";\n    } else if (peso <= 1500) {\n        return "G2";\n    }\n    return "G3";\n}', body='printf("%s", guindaste('+peso+'));';
  const x=opts4(g,['G1','G2','G3','Nenhum']);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why:'Peso '+peso+': até 500 é G1; acima de 500 até 1500 é G2; acima de 1500 é G3. Resultado: '+g+'.', meta:{fn:'out',defs,body,nomes:['guindaste']} }; }};

/* Escopo de variáveis e passagem por valor (Unidade 4 / Aula 2) */
const eq = (defs, body, pr, nomes, o) => Object.assign({ q:'Qual é o valor de '+pr+' no final?', code:fcode(defs,body), meta:{es:'num',defs,body,pr,nomes} }, o);

const ELOC_GEN = { t:'num', gen:()=>{ const a=R(2,30), b=R(31,60), k=R(2,5), ask=pick(['x','y']);
  const defs='int testar(void) {\n    int x = '+a+';\n    x = x + '+k+';\n    return x;\n}', body='int x = '+b+';\nint y = testar();';
  return eq(defs,body,ask,['testar'],{ ans: ask==='x'?b:a+k, hint:'Cada função tem o seu próprio x.', why: ask==='x' ? 'O x do main é outro: testar() mexe só no x dela. Continua '+b+'.' : 'Dentro de testar, x vale '+a+' + '+k+' = '+(a+k)+', e esse valor é devolvido.' }); }};

const EGLO_GEN = { t:'num', gen:()=>{ const ini=R(10,30), a=R(2,9), k=R(2,3), ordem=shuf(['somar','multiplicar','somar']).slice(0,R(2,3)); let v=ini; ordem.forEach(n=>v= n==='somar'?v+a:v*k);
  const defs='int saldo = '+ini+';           // global\n\nvoid somar(void) {\n    saldo = saldo + '+a+';\n}\n\nvoid multiplicar(void) {\n    saldo = saldo * '+k+';\n}', body=ordem.map(n=>n+'();').join('\n');
  return eq(defs,body,'saldo',['saldo','somar','multiplicar'],{ ans:v, hint:'Todas as funções mexem na mesma variável global.', why:'Começa em '+ini+' e cada chamada altera a mesma variável, na ordem: resultado '+v+'.' }); }};

const ESHA_GEN = { t:'num', gen:()=>{ const g=R(10,40), l=R(2,9), k=R(2,5), loc=Math.random()<.6, ask=pick(['n','r']);
  const defs='int n = '+g+';               // global\n\nint calcular(void) {\n    '+(loc?'int n = '+l+';':'// sem n local')+'\n    n = n + '+k+';\n    return n;\n}', body='int r = calcular();';
  const r=(loc?l:g)+k, nFinal=loc?g:g+k;
  return eq(defs,body,ask,['n','calcular'],{ ans: ask==='r'?r:nFinal, hint:'Se existe uma variável local com o mesmo nome, ela esconde a global.', why: loc ? 'calcular usa o n LOCAL ('+l+' + '+k+' = '+r+'). A global continua '+g+'.' : 'Não há n local: calcular altera a global, que passa de '+g+' para '+(g+k)+'.' }); }};

const EEXT_GEN = { t:'num', gen:()=>{ const g=R(2,9), l=R(1,9), pos=pick(['a','b']);
  const defs='int v = '+g+';', body='int v = '+l+';\nint b;\n{\n    extern int v;\n    b = v;\n}\nint a = v;\nint r = a * 10 + b;';
  return eq(defs,body,'r',['v'],{ ans:l*10+g, hint:'Dentro do bloco com extern, v é a global; fora dele, é a local.', why:'b recebe a global ('+g+'); a recebe a local ('+l+'): '+l+' × 10 + '+g+' = '+(l*10+g)+'.' }); }};

const EVAL_GEN = { t:'num', gen:()=>{ const x=R(5,40), k=R(2,6), usa=pick(['ignora','guarda','outra']);
  const defs='int aumentar(int n) {\n    n = n + '+k+';\n    return n;\n}';
  const body = usa==='ignora' ? 'int x = '+x+';\naumentar(x);' : usa==='guarda' ? 'int x = '+x+';\nx = aumentar(x);' : 'int x = '+x+';\nint y = aumentar(x);\nx = x + y;';
  const v = usa==='ignora'?x : usa==='guarda'?x+k : 2*x+k;
  return eq(defs,body,'x',['aumentar'],{ ans:v, hint:'A função recebe uma CÓPIA. O original só muda se receber o retorno.', why: usa==='ignora' ? 'O retorno foi ignorado e a função só mudou a cópia: x continua '+x+'.' : usa==='guarda' ? 'x recebe o valor devolvido: '+x+' + '+k+' = '+v+'.' : 'y vale '+(x+k)+' e x ainda é '+x+' nesse momento: '+x+' + '+(x+k)+' = '+v+'.' }); }};

const ESWAP_GEN = { t:'num', gen:()=>{ const a=R(1,9); let b=R(1,9); if(b===a) b=a%9+1;
  const defs='void trocar(int x, int y) {\n    int t = x;\n    x = y;\n    y = t;\n}', body='int a = '+a+', b = '+b+';\ntrocar(a, b);\nint r = a * 10 + b;';
  return eq(defs,body,'r',['trocar'],{ ans:a*10+b, hint:'x e y são cópias de a e b.', why:'A troca acontece só nas cópias: a continua '+a+' e b continua '+b+'.' }); }};

const EMIX_GEN = { t:'num', gen:()=>{ const a=R(2,9), b=R(2,9), g=R(1,5);
  const defs='int bonus = '+g+';             // global\n\nint total(int a, int b) {\n    a = a * 2;\n    bonus = bonus + 1;\n    return a + b + bonus;\n}', body='int a = '+a+', b = '+b+';\nint t = total(b, a);\nint r = t + a;';
  const t=2*b+a+g+1;
  return eq(defs,body,'r',['bonus','total'],{ ans:t+a, hint:'Atenção à ordem da chamada: total(b, a).', why:'Na função, o 1º parâmetro recebe '+b+' (dobra: '+2*b+') e o 2º recebe '+a+'; bonus vira '+(g+1)+': t = '+t+'. O a do main segue '+a+': r = '+(t+a)+'.' }); }};

const EOUT_GEN = { t:'choice', gen:()=>{ const n=R(10,50), k=R(2,9), m=n+k;
  const defs='void testar(int n) {\n    n = n + '+k+';\n    printf("%d ", n);\n}', body='int n = '+n+';\nprintf("%d ", n);\ntestar(n);\nprintf("%d", n);';
  const x=opts4(n+' '+m+' '+n,[n+' '+m+' '+m, n+' '+n+' '+n, m+' '+m+' '+n, n+' '+m+' '+(m+k)]);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why:'Antes: '+n+'. Dentro, a cópia vira '+m+'. Depois, o original continua '+n+'.', meta:{es:'out',defs,body,nomes:['testar']} }; }};

const EMASS_GEN = { t:'choice', gen:()=>{ let qa,qb,mil; do{ qa=R(10,20); qb=R(10,20); mil=qa*32143+qb*15072; }while(qa===qb || mil%10===5);
  const f=v=>v.toFixed(2), calc=(a,b)=>(a*32143+b*15072)/1000, defs='double calcularMassa(double a, double b) {\n    return a * 321.43 + b * 150.72;\n}', body='printf("%.2f", calcularMassa('+(qa/10).toFixed(1)+', '+(qb/10).toFixed(1)+'));';
  const good=f(calc(qa,qb)), x=opts4(good,[f(calc(qb,qa)), f((qa+qb)*(32143+15072)/1000/2), f(calc(qa,10)), f(calc(10,qb)), f(calc(qa,qb)+10)]);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why:(qa/10).toFixed(1)+' × 321,43 + '+(qb/10).toFixed(1)+' × 150,72 = '+good+'. A ordem dos argumentos importa.', meta:{es:'out',defs,body,nomes:['calcularMassa']} }; }};

/* Passagem de parâmetros por referência (Unidade 4 / Aula 3) */
const rq = (defs, body, pr, nomes, o) => Object.assign({ q:'Qual é o valor de '+pr+' no final?', code:fcode(defs,body), meta:{rf:'num',defs,body,pr,nomes} }, o);
const rlista = n => Array.from({length:n},()=>R(2,20));

const RSIM_GEN = { t:'num', gen:()=>{ const x=R(3,30), k=R(2,6), vezes=R(1,3), kind=pick(['soma','mult']), v=kind==='soma'?x+k*vezes:x*Math.pow(k,vezes);
  const defs='void mudar(int *n) {\n    *n = *n '+(kind==='soma'?'+':'*')+' '+k+';\n}', body='int x = '+x+';\n'+Array(vezes).fill('mudar(&x);').join('\n');
  return rq(defs,body,'x',['mudar'],{ ans:v, hint:'A função recebe o endereço: mexe no próprio x.', why:'Cada chamada '+(kind==='soma'?'soma ':'multiplica por ')+k+' no x original; '+vezes+' chamada(s): '+v+'.' }); }};

const RMIX_GEN = { t:'num', gen:()=>{ const x=R(2,12), y=R(13,30), k=R(2,6), ask=pick(['x','y']), inv=Math.random()<.4;
  const defs='void mexer(int a, int *b) {\n    a = a + '+k+';\n    *b = *b + a;\n}', body='int x = '+x+', y = '+y+';\n'+(inv?'mexer(y, &x);':'mexer(x, &y);');
  const fx=inv?x+y+k:x, fy=inv?y:y+x+k, v=ask==='x'?fx:fy, muda=inv?'x':'y';
  return rq(defs,body,ask,['mexer'],{ ans:v, hint:'Só o argumento passado com & pode mudar.', why: ask===muda ? ask+' foi passado com &: soma o valor de a ('+((inv?y:x)+k)+') e vira '+v+'.' : ask+' foi passado por valor: continua '+v+'.' }); }};

const RSWAP_GEN = { t:'num', gen:()=>{ const a=R(1,9); let b=R(1,9); if(b===a) b=a%9+1; const ok=Math.random()<.7;
  const defs = ok ? 'void trocar(int *x, int *y) {\n    int t = *x;\n    *x = *y;\n    *y = t;\n}' : 'void trocar(int *x, int y) {\n    int t = *x;\n    *x = y;\n    y = t;\n}';
  const body='int a = '+a+', b = '+b+';\ntrocar(&a, '+(ok?'&b':'b')+');\nint r = a * 10 + b;', v=ok?b*10+a:b*10+b;
  return rq(defs,body,'r',['trocar'],{ ans:v, hint:'Veja quais parâmetros são ponteiros.', why: ok ? 'Os dois vieram por referência: a troca acontece de verdade (a = '+b+', b = '+a+').' : 'Só a veio por referência: a recebe '+b+', mas b (cópia) não muda.' }); }};

const RDOIS_GEN = { t:'num', gen:()=>{ const d=R(3,9), q=R(2,9), s=R(0,d-1), n=d*q+s, ask=pick(['q','resto','soma']);
  const defs='void dividir(int n, int d, int *q, int *resto) {\n    *q = n / d;\n    *resto = n % d;\n}', body='int q, resto;\ndividir('+n+', '+d+', &q, &resto);\nint soma = q + resto;';
  const v={q,resto:s,soma:q+s}[ask];
  return rq(defs,body,ask,['dividir'],{ ans:v, hint:'Com ponteiros, uma função entrega dois resultados.', why:n+' ÷ '+d+' = '+q+' com resto '+s+'.' }); }};

const RVET_GEN = { t:'num', gen:()=>{ const v=rlista(5), n=R(2,5), k=R(2,3), j=R(0,4), r=j<n?v[j]*k:v[j];
  const defs='void ampliar(int v[], int n) {\n    for (int i = 0; i < n; i++) {\n        v[i] = v[i] * '+k+';\n    }\n}', body='int dados[5] = {'+v.join(', ')+'};\nampliar(dados, '+n+');';
  return rq(defs,body,'dados['+j+']',['ampliar'],{ ans:r, hint:'O vetor é o original; a função só percorre os n primeiros.', why: j<n ? 'O índice '+j+' está entre os '+n+' primeiros: '+v[j]+' × '+k+' = '+r+'.' : 'A função só percorre '+n+' elementos; o índice '+j+' continua '+r+'.' }); }};

const RSOMA_GEN = { t:'num', gen:()=>{ const v=rlista(6), ini=R(0,2), n=R(2,4), r=v.slice(ini,ini+n).reduce((a,b)=>a+b,0);
  const defs='int somar(int *v, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) {\n        s += v[i];\n    }\n    return s;\n}', body='int dados[6] = {'+v.join(', ')+'};\nint r = somar('+(ini?'dados + '+ini:'dados')+', '+n+');';
  return rq(defs,body,'r',['somar'],{ ans:r, hint:'A função começa a contar a partir do endereço recebido.', why:'Soma '+n+' elementos a partir do índice '+ini+': '+v.slice(ini,ini+n).join(' + ')+' = '+r+'.' }); }};

const RMAT_GEN = { t:'num', gen:()=>{ const m=Array.from({length:3},()=>[R(1,9),R(1,9),R(1,9)]), lin=R(0,2), col=R(0,2), kind=pick(['linha','coluna','muda']);
  const ini='int m[3][3] = {'+m.map(r=>'{'+r.join(', ')+'}').join(', ')+'};'; let defs, body, pr, v, why, nome;
  if(kind==='linha'){ nome='somaLinha'; defs='int somaLinha(int mat[][3], int i) {\n    return mat[i][0] + mat[i][1] + mat[i][2];\n}'; body=ini+'\nint r = somaLinha(m, '+lin+');'; pr='r'; v=m[lin].reduce((a,b)=>a+b,0); why='Linha '+lin+': '+m[lin].join(' + ')+' = '+v+'.'; }
  else if(kind==='coluna'){ nome='somaColuna'; defs='int somaColuna(int mat[][3], int j) {\n    return mat[0][j] + mat[1][j] + mat[2][j];\n}'; body=ini+'\nint r = somaColuna(m, '+col+');'; pr='r'; v=m[0][col]+m[1][col]+m[2][col]; why='Coluna '+col+': '+m.map(r=>r[col]).join(' + ')+' = '+v+'.'; }
  else { nome='marcar'; defs='void marcar(int mat[3][3]) {\n    for (int i = 0; i < 3; i++) {\n        mat[i][i] = mat[i][i] * 10;\n    }\n}'; body=ini+'\nmarcar(m);'; pr='m['+lin+']['+col+']'; v=lin===col?m[lin][col]*10:m[lin][col]; why=lin===col?'Está na diagonal principal: a função multiplica o original por 10.':'Fora da diagonal principal: não muda.'; }
  return rq(defs,body,pr,[nome],{ ans:v, hint:'Matrizes também chegam à função como o original.', why }); }};

const RSTR_GEN = { t:'num', gen:()=>{ const idade=R(18,50), k=R(1,9), porRef=Math.random()<.55;
  const defs='typedef struct {\n    int idade;\n} Pessoa;\n\nvoid envelhecer(Pessoa '+(porRef?'*p':'p')+') {\n    p'+(porRef?'->':'.')+'idade += '+k+';\n}', body='Pessoa ana = {'+idade+'};\nenvelhecer('+(porRef?'&ana':'ana')+');', v=porRef?idade+k:idade;
  return rq(defs,body,'ana.idade',['Pessoa','envelhecer'],{ ans:v, hint:'Há um * no parâmetro? Então é a struct original.', why: porRef ? 'Recebeu o endereço: altera ana ('+idade+' + '+k+' = '+v+').' : 'Recebeu uma cópia da struct inteira: ana continua com '+idade+'.' }); }};

const RTOT_GEN = { t:'num', gen:()=>{ const n=R(2,4), p=Array.from({length:n},()=>R(2,20)), q=Array.from({length:n},()=>R(1,5)), r=p.reduce((s,x,i)=>s+x*q[i],0);
  const defs='void calcularTotal(int preco[], int qtd[], int n, int *total) {\n    *total = 0;\n    for (int i = 0; i < n; i++) {\n        *total += preco[i] * qtd[i];\n    }\n}', body='int preco[] = {'+p.join(', ')+'};\nint qtd[] = {'+q.join(', ')+'};\nint total;\ncalcularTotal(preco, qtd, '+n+', &total);';
  return rq(defs,body,'total',['calcularTotal'],{ ans:r, hint:'Preço × quantidade de cada item, tudo somado.', why:p.map((x,i)=>x+' × '+q[i]).join(' + ')+' = '+r+'.' }); }};

const ROUT_GEN = { t:'choice', gen:()=>{ const n=R(10,50), k=R(2,9), m=n+k, porRef=Math.random()<.7;
  const defs=porRef?'void testar(int *n) {\n    *n = *n + '+k+';\n    printf("%d ", *n);\n}':'void testar(int n) {\n    n = n + '+k+';\n    printf("%d ", n);\n}', body='int n = '+n+';\nprintf("%d ", n);\ntestar('+(porRef?'&n':'n')+');\nprintf("%d", n);';
  const good=n+' '+m+' '+(porRef?m:n), x=opts4(good,[n+' '+m+' '+(porRef?n:m), n+' '+n+' '+n, m+' '+m+' '+m, n+' '+m+' '+(m+k)]);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why: porRef ? 'A função recebeu o endereço: o original também passa a valer '+m+'.' : 'A função recebeu uma cópia: o original continua '+n+'.', meta:{rf:'out',defs,body,nomes:['testar']} }; }};

const RCALL_GEN = { t:'choice', gen:()=>{ const d=pick([
    {h:'void f(int *total, int v[])', dec:'int x; int v[3];', good:'f(&x, v);', bad:['f(x, v);','f(&x, &v);','f(*x, v);','f(&x, v[3]);']},
    {h:'void f(int a, int *b)', dec:'int a = 1, b = 2;', good:'f(a, &b);', bad:['f(&a, b);','f(a, b);','f(&a, &b);','f(a, *b);']},
    {h:'void f(int *a, int *b)', dec:'int a = 1, b = 2;', good:'f(&a, &b);', bad:['f(a, b);','f(&a, b);','f(*a, *b);','f(a, &b);']},
    {h:'void f(int v[], int n)', dec:'int v[4]; int n = 4;', good:'f(v, n);', bad:['f(v[], n);','f(&v, n);','f(v[4], n);','f(*v, n);']},
    {h:'void f(int m[][3], int linhas)', dec:'int m[2][3];', good:'f(m, 2);', bad:['f(m[][3], 2);','f(m[2][3], 2);','f(&m, 2);','f(*m, 2);']}]);
  const x=opts4(d.good,d.bad);
  return { q:'Dado o cabeçalho '+d.h+', qual chamada está correta?', code:d.dec, o:x.o, a:x.a, why:'Parâmetro com * pede um endereço (&variável); vetor e matriz vão só pelo nome; os demais vão por valor. Correta: '+d.good, meta:{rf:'call',h:d.h,dec:d.dec,nomes:[]} }; }};

/* Recursividade (Unidade 4 / Aula 4) */
const cq = (defs, call, nomes, o) => { const body='int r = '+call+';'; return Object.assign({ q:'Qual é o valor de r?', code:fcode(defs,body), meta:{rc:'num',defs,body,pr:'r',nomes} }, o); };
const cfat = n => n<2 ? 1 : n*cfat(n-1);

const CSOMA_GEN = { t:'num', gen:()=>{ const n=R(3,9), passo=pick([1,1,2]), termos=[]; for(let k=n;k>0;k-=passo) termos.push(k); const v=termos.reduce((a,b)=>a+b,0);
  const defs='int somar(int n) {\n    if (n <= 0) {\n        return 0;\n    }\n    return n + somar(n - '+passo+');\n}';
  return cq(defs,'somar('+n+')',['somar'],{ ans:v, hint:'Abra as chamadas até chegar no caso base, depois some de volta.', why:termos.join(' + ')+' + 0 = '+v+'.' }); }};

const CFAT_GEN = { t:'num', gen:()=>{ const n=R(3,7), kind=pick(['fat','quo','soma']), m=R(2,n-1), k=R(2,4);
  const defs='int fatorial(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fatorial(n - 1);\n}';
  const [call,v,why]= kind==='fat' ? ['fatorial('+n+')',cfat(n),Array.from({length:n},(_,i)=>n-i).join(' × ')+' = '+cfat(n)] : kind==='quo' ? ['fatorial('+n+') / fatorial('+m+')',cfat(n)/cfat(m),cfat(n)+' ÷ '+cfat(m)+' = '+cfat(n)/cfat(m)] : ['fatorial('+k+') + fatorial('+n+')',cfat(k)+cfat(n),cfat(k)+' + '+cfat(n)+' = '+(cfat(k)+cfat(n))];
  return cq(defs,call,['fatorial'],{ ans:v, hint:'n! = n × (n − 1) × ... × 1.', why:why+'.' }); }};

const CPOT_GEN = { t:'num', gen:()=>{ const b=R(2,5), e=R(0,4), v=Math.pow(b,e);
  const defs='int potencia(int b, int e) {\n    if (e == 0) {\n        return 1;\n    }\n    return b * potencia(b, e - 1);\n}';
  return cq(defs,'potencia('+b+', '+e+')',['potencia'],{ ans:v, hint:'O caso base é expoente zero.', why: e===0 ? 'e já é 0: cai direto no caso base e devolve 1.' : Array(e).fill(b).join(' × ')+' = '+v+'.' }); }};

const CDIG_GEN = { t:'num', gen:()=>{ const n=R(100,9999), d=String(n).split('').map(Number), kind=pick(['soma','conta']), v=kind==='soma'?d.reduce((a,b)=>a+b,0):d.length;
  const defs='int digitos(int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return '+(kind==='soma'?'n % 10':'1')+' + digitos(n / 10);\n}';
  return cq(defs,'digitos('+n+')',['digitos'],{ ans:v, hint:'n % 10 é o último dígito; n / 10 corta o último dígito.', why: kind==='soma' ? 'Soma os dígitos: '+d.join(' + ')+' = '+v+'.' : 'Conta uma vez por dígito de '+n+': '+v+'.' }); }};

const CFIB_GEN = { t:'num', gen:()=>{ const n=R(4,8), f=k=>k<2?k:f(k-1)+f(k-2), v=f(n);
  const defs='int fib(int n) {\n    if (n < 2) {\n        return n;\n    }\n    return fib(n - 1) + fib(n - 2);\n}';
  return cq(defs,'fib('+n+')',['fib'],{ ans:v, hint:'Monte a lista a partir de fib(0) = 0 e fib(1) = 1: cada um é a soma dos dois anteriores.', why:'Sequência: '+Array.from({length:n+1},(_,k)=>f(k)).join(', ')+'. fib('+n+') = '+v+'.' }); }};

const CVET_GEN = { t:'num', gen:()=>{ const v=Array.from({length:5},()=>R(2,20)), n=R(2,5), kind=pick(['soma','maior']), parte=v.slice(0,n), r=kind==='soma'?parte.reduce((a,b)=>a+b,0):Math.max(...parte);
  const defs = kind==='soma' ? 'int somar(int v[], int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return v[n - 1] + somar(v, n - 1);\n}' : 'int maior(int v[], int n) {\n    if (n == 1) {\n        return v[0];\n    }\n    int m = maior(v, n - 1);\n    return v[n - 1] > m ? v[n - 1] : m;\n}';
  const nome=kind==='soma'?'somar':'maior', body='int v[5] = {'+v.join(', ')+'};\nint r = '+nome+'(v, '+n+');';
  return { q:'Qual é o valor de r?', code:fcode(defs,body), ans:r, hint:'Só os n primeiros elementos entram.', why:(kind==='soma'?'Soma':'Maior')+' dos '+n+' primeiros ('+parte.join(', ')+'): '+r+'.', meta:{rc:'num',defs,body,pr:'r',nomes:[nome]} }; }};

const CCALL_GEN = { t:'num', gen:()=>{ const n=R(3,12), passo=pick([1,2,3]); let c=1, k=n; while(k>0){ k-=passo; c++; }
  const defs='void contar(int n) {\n    if (n <= 0) {\n        return;\n    }\n    contar(n - '+passo+');\n}', body='contar('+n+');';
  const seq=[]; for(let x=n;;x-=passo){ seq.push(x); if(x<=0) break; }
  return { q:'Quantas vezes a função contar é chamada, incluindo a primeira?', code:fcode(defs,body), ans:c, hint:'A chamada do caso base também conta.', why:'Chamadas com n = '+seq.join(', ')+': são '+c+'.', meta:{rc:'calls',defs,body,nomes:['contar']} }; }};

const CORD_GEN = { t:'choice', gen:()=>{ const n=R(3,5), kind=pick(['antes','depois','ambos']), desc=Array.from({length:n},(_,i)=>n-i), asc=desc.slice().reverse();
  const meio = kind==='antes' ? '    printf("%d", n);\n    mostrar(n - 1);' : kind==='depois' ? '    mostrar(n - 1);\n    printf("%d", n);' : '    printf("%d", n);\n    mostrar(n - 1);\n    printf("%d", n);';
  const defs='void mostrar(int n) {\n    if (n == 0) {\n        return;\n    }\n'+meio+'\n}', body='mostrar('+n+');';
  const all={antes:desc.join(''),depois:asc.join(''),ambos:desc.join('')+asc.join('')}, good=all[kind];
  const x=opts4(good,[all.antes,all.depois,all.ambos,asc.join('')+desc.join(''),desc.join('')+'0']);
  return { q:'O que aparece na tela?', code:fcode(defs,body), o:x.o, a:x.a, why:'O que vem ANTES da chamada recursiva acontece na ida (de '+n+' até 1); o que vem DEPOIS acontece na volta (de 1 até '+n+').', meta:{rc:'out',defs,body,nomes:['mostrar']} }; }};

const CINF_GEN = { t:'choice', gen:()=>{ const passo=pick([2,3,5]), ok=shuf([1,2,3,4]).slice(0,3).map(k=>k*passo), ruim=R(1,3)*passo+R(1,passo-1);
  const defs='void descer(int n) {\n    if (n != 0) {\n        descer(n - '+passo+');\n    }\n}';
  const x=opts4(String(ruim),ok.map(String));
  return { q:'Com qual valor inicial a função descer NUNCA para (estoura a memória)?', code:defs, o:x.o, a:x.a, why:'Subtraindo '+passo+' de '+ruim+', o valor pula o zero e fica negativo, então n != 0 continua verdadeiro para sempre. Um critério como n <= 0 evitaria isso.', meta:{rc:'inf',defs,passo,nomes:['descer']} }; }};

const CNEW_GEN = { t:'num', gen:()=>{ let a,b; do{ a=R(2,12); b=R(2,12); }while((a+b)%2 || a===b); const n=a*b, v=(a+b)/2;
  return { q:'No método de Newton, com n = '+n+' e raiz anterior '+a+', qual é a próxima aproximação?  x = (anterior² + n) / (2 × anterior)', ans:v, hint:'Calcule o numerador e o denominador separados.', why:'('+a+'² + '+n+') / (2 × '+a+') = '+(a*a+n)+' / '+2*a+' = '+v+'.', meta:{rc:'newton',n,ant:a} }; }};

/* Fechamento da Unidade 4: sistema bancário */
const bkbase = 'typedef struct {\n    int saldo;\n} Conta;\n\n';
const bkseguro = bkbase + 'int depositar(Conta *c, int v) {\n    if (v <= 0) return 0;\n    c->saldo += v;\n    return 1;\n}\n\nint sacar(Conta *c, int v) {\n    if (v <= 0 || v > c->saldo) return 0;\n    c->saldo -= v;\n    return 1;\n}\n\nint transferir(Conta *o, Conta *d, int v) {\n    if (!sacar(o, v)) return 0;\n    return depositar(d, v);\n}';
const bkmaterial = bkbase + 'void depositar(Conta *c, int v) {\n    c->saldo += v;\n}\n\nint sacar(Conta *c, int v) {\n    if (c->saldo >= v) {\n        c->saldo -= v;\n        return 1;\n    }\n    return 0;\n}\n\nvoid transferir(Conta *o, Conta *d, int v) {\n    if (sacar(o, v)) depositar(d, v);\n}';
const bkops = () => { const s=[R(2,9)*100, R(1,6)*100], ini=s.slice(), ops=[], log=[], oks=[]; const nomes=['a','b'];
  for(let k=0;k<3;k++){ const tipo=pick(['depositar','sacar','transferir']), i=R(0,1), j=1-i, v=pick([R(1,8)*50, R(1,8)*50, R(10,14)*100, -R(1,4)*50]);
    let ok;
    if(tipo==='depositar'){ ok=v>0; if(ok) s[i]+=v; ops.push('depositar(&'+nomes[i]+', '+v+')'); }
    else { ok=v>0&&v<=s[i]; if(ok){ s[i]-=v; if(tipo==='transferir') s[j]+=v; } ops.push(tipo==='sacar'?'sacar(&'+nomes[i]+', '+v+')':'transferir(&'+nomes[i]+', &'+nomes[j]+', '+v+')'); }
    oks.push(ok); log.push(ops[k]+(ok?' deu certo':' foi recusada')); }
  return { ini, s, ops, oks, log }; };

const BSEG_GEN = { t:'num', gen:()=>{ const x=bkops(), q=R(0,1), nome=['a','b'][q];
  const body='Conta a = {'+x.ini[0]+'}, b = {'+x.ini[1]+'};\n'+x.ops.map(o=>o+';').join('\n');
  return { q:'Qual é o saldo da conta '+nome+' no final?', code:fcode(bkseguro,body), ans:x.s[q], hint:'Valores negativos ou maiores que o saldo são recusados.', why:x.log.join('; ')+'. Saldo de '+nome+': '+x.s[q]+'.', meta:{bk:'num',defs:bkseguro,body,pr:nome+'.saldo',nomes:['Conta','depositar','sacar','transferir']} }; }};

const BOK_GEN = { t:'num', gen:()=>{ const x=bkops(), n=x.oks.filter(Boolean).length;
  const body='Conta a = {'+x.ini[0]+'}, b = {'+x.ini[1]+'};\nint certas = 0;\n'+x.ops.map(o=>'certas += '+o+';').join('\n');
  return { q:'Quantas operações deram certo (valor de certas)?', code:fcode(bkseguro,body), ans:n, hint:'Cada função devolve 1 se deu certo e 0 se recusou.', why:x.log.join('; ')+'. Total: '+n+'.', meta:{bk:'num',defs:bkseguro,body,pr:'certas',nomes:['Conta','depositar','sacar','transferir']} }; }};

const BMAT_GEN = { t:'choice', gen:()=>{ const a=R(5,10)*100, b=R(1,4)*100, v=R(b/100+1,12)*100;
  const body='Conta a = {'+a+'}, b = {'+b+'};\ntransferir(&a, &b, -'+v+');\nprintf("%d e %d", a.saldo, b.saldo);';
  const good=(a+v)+' e '+(b-v), x=opts4(good,[a+' e '+b, (a-v)+' e '+(b+v), (a+v)+' e '+b, a+' e '+(b-v)]);
  return { q:'Esta é a lógica do material, SEM conferir valor negativo. O que aparece?', code:fcode(bkmaterial,body), o:x.o, a:x.a, why:'-'+v+' passa no teste de saldo; subtrair um negativo SOMA na origem e o depósito negativo TIRA do destino: '+good+'.', meta:{bk:'out',defs:bkmaterial,body,nomes:['Conta','depositar','sacar','transferir']} }; }};

/* Lógica: situações novas (nada repete os exemplos das aulas) */
const FORMS = [
 ['P ∧ Q',(p,q)=>p&&q], ['P ∨ Q',(p,q)=>p||q], ['P → Q',(p,q)=>!p||q], ['P ↔ Q',(p,q)=>p===q],
 ['~P ∨ Q',(p,q)=>!p||q], ['~(P ∧ Q)',(p,q)=>!(p&&q)], ['P ∧ ~Q',(p,q)=>p&&!q]
];
const TRUTH_GEN = { t:'choice', gen:()=>{ const [f,fn]=pick(FORMS), p=Math.random()<.5, q=Math.random()<.5, v=!!fn(p,q);
  return { q:`Se P é ${V(p)} e Q é ${V(q)}, qual é o valor lógico de ${f}?`, o:['Verdadeiro','Falso'], a:v?0:1,
    why:`Substituindo P = ${V(p)} e Q = ${V(q)} em ${f}, o resultado é ${V(v)}.`, meta:{f,p,q} }; } };
const LOGIC_POOL = [
 {t:'choice', q:'Seja P: "o servidor está online" e Q: "o backup foi feito". Como escrever "O servidor está online e o backup NÃO foi feito"?', o:['P ∧ ~Q','~P ∧ Q','P → ~Q','~(P ∧ Q)'], a:0, why:'"e" é conjunção (∧) e "não foi feito" é ~Q: P ∧ ~Q.'},
 {t:'choice', q:'Com as mesmas P e Q, como escrever "Se o servidor está online, então o backup foi feito"?', o:['P → Q','Q → P','P ↔ Q','P ∨ Q'], a:0, why:'"Se..., então..." é o condicional: P → Q (o antecedente vem primeiro).'},
 {t:'choice', q:'"O usuário só acessa se, e somente se, a senha estiver correta" usa qual conectivo?', o:['Bicondicional (↔)','Condicional (→)','Disjunção (∨)','Negação (~)'], a:0, why:'"se, e somente se" é o bicondicional: acessa ⇔ senha correta.'},
 TRUTH_GEN, TRUTH_GEN, TRUTH_GEN,
 {t:'choice', q:'Qual é a negação de "Todos os servidores estão online"?', o:['Nenhum servidor está online','Pelo menos um servidor não está online','Todos os servidores estão offline','Alguns servidores estão online'], a:1, why:'Para desmentir "todos", basta UM contraexemplo: pelo menos um não está online. "Nenhum" é forte demais.'},
 {t:'choice', q:'Qual é a negação de "Existe um teste que falhou"?', o:['Todos os testes passaram','Existe um teste que passou','Nenhum teste passou','Um teste falhou duas vezes'], a:0, why:'Negar "existe um que falhou" é afirmar que nenhum falhou, ou seja, todos passaram.'},
 {t:'choice', q:'Qual frase é equivalente a "Se chove, a reunião é cancelada" (a contrapositiva)?', o:['Se a reunião não foi cancelada, então não choveu','Se a reunião foi cancelada, então choveu','Se não chove, a reunião não é cancelada','Chove e a reunião é cancelada'], a:0, why:'P → Q equivale a ~Q → ~P. As outras opções (a recíproca e a inversa) não são equivalentes.'},
 {t:'choice', q:'"Se o site cai, os usuários reclamam. Os usuários estão reclamando. Logo, o site caiu." Esse argumento é...', o:['Válido (modus ponens)','Falácia: afirmação do consequente','Válido (modus tollens)','Indutivo'], a:1, why:'Os usuários podem reclamar por outro motivo (lentidão, bug). Q verdadeiro não garante P.'},
 {t:'choice', q:'"Se o teste passa, o deploy acontece. O teste passou. Logo, o deploy acontece." Esse argumento é...', o:['Válido (modus ponens)','Falácia','Indutivo','Não é argumento'], a:0, why:'Afirma o antecedente e conclui o consequente: forma válida de dedução.'},
 {t:'choice', q:'"Se há energia, o servidor liga. O servidor não ligou. Logo, não há energia." Esse argumento é...', o:['Válido (modus tollens)','Falácia','Indutivo','Uma contradição'], a:0, why:'Negar o consequente nega o antecedente (contrapositiva). É dedução válida.'},
 {t:'choice', q:'"Se estudo, passo na prova. Não estudei. Logo, não passei." Esse argumento é...', o:['Falácia: negação do antecedente','Válido (modus ponens)','Válido (modus tollens)','Indutivo'], a:0, why:'Dá para passar sem estudar (sorte, conhecimento prévio). A premissa não diz que estudar é a ÚNICA forma.'},
 {t:'choice', q:'"Todo programador usa teclado. Ana usa teclado. Logo, Ana é programadora." Esse argumento é...', o:['Falácia (inválido)','Silogismo válido','Dedução válida','Tautologia'], a:0, why:'Muita gente além de programadores usa teclado. A conclusão não decorre das premissas.'},
 {t:'choice', q:'"Os últimos 30 deploys de sexta-feira deram erro; então todo deploy de sexta dá erro." Que tipo de raciocínio é esse?', o:['Indutivo (e pode cair com um contraexemplo)','Dedutivo, e portanto infalível','Uma tautologia','Um silogismo'], a:0, why:'Generaliza a partir de casos observados. Um único deploy de sexta sem erro já o refuta.'},
 {t:'choice', q:'"Todo dado pessoal deve ser protegido. O CPF é dado pessoal. Logo, o CPF deve ser protegido." Que tipo de raciocínio é esse?', o:['Dedutivo','Indutivo','Uma falácia','Não é um argumento'], a:0, why:'Regra geral + caso particular = conclusão necessária (se as premissas forem verdadeiras).'},
 {t:'choice', q:'Qual destas frases é uma proposição?', o:['Reinicie o servidor.','O que é um bit?','Todo número primo maior que 2 é ímpar.','x > 10'], a:2, why:'É declarativa e verdadeira. "Reinicie..." é ordem, "O que é...?" é pergunta e "x > 10" é sentença aberta.'},
 {t:'choice', q:'Qual destas proposições é FALSA?', o:['5 é um número ímpar','0 é menor que 1','Todo número par é divisível por 4','A soma de dois pares é par'], a:2, why:'6 é par e não é divisível por 4. Basta um contraexemplo para tornar o "todo" falso.'},
 {t:'table', q:'Complete a tabela-verdade (3 variáveis, 8 linhas).', vars:['P','Q','R'], f:'(P ∧ Q) → R', fn:(p,q,r)=>!(p&&q)||r, hint:'O condicional só é F quando o antecedente (P ∧ Q) é V e R é F.', why:'(P ∧ Q) → R só falha quando P e Q são V e R é F.'},
 {t:'table', q:'Complete a tabela-verdade (3 variáveis, 8 linhas).', vars:['P','Q','R'], f:'~P ∨ (Q ∧ R)', fn:(p,q,r)=>!p||(q&&r), hint:'Resolva primeiro Q ∧ R e ~P, depois o ou.', why:'Basta P ser F, ou Q e R serem ambos V, para a proposição ser V.'},
 {t:'choice', q:'Qual o resultado?', code:'x = 7\nprint(x > 3 and x < 10)', o:['True','False','7','Erro'], a:0, why:'x > 3 é True e x < 10 é True. True and True = True.'},
 {t:'choice', q:'Qual o resultado? (lembre: and é resolvido antes de or)', code:'a = True\nb = False\nprint(a or b and not a)', o:['True','False','Erro','None'], a:0, why:'Primeiro b and not a = False and False = False. Depois a or False = True.'},
 {t:'choice', q:'Qual o resultado?', code:'idade = 17\nprint(not (idade >= 18))', o:['True','False','17','Erro'], a:0, why:'idade >= 18 é False, e not False é True.'},
 {t:'choice', q:'Qual expressão é equivalente a ~(P ∧ Q)? (lei de De Morgan)', o:['~P ∨ ~Q','~P ∧ ~Q','P ∨ Q','P → Q'], a:0, why:'Negar um "e" vira um "ou" de negações: ~(P ∧ Q) = ~P ∨ ~Q.'},
 {t:'choice', q:'Qual proposição é uma tautologia (sempre verdadeira)?', o:['P ∨ ~P','P ∧ ~P','P → ~P','P ↔ ~P'], a:0, why:'Ou P é V ou ~P é V, sempre. P ∧ ~P é o oposto: uma contradição (sempre falsa).'}
];

const vennQ = (c,q) => Object.assign(c,{q});
const SETS_POOL = [
 PROP_GEN, NUMSET_GEN, QUANT_GEN, SUB_GEN, SUBSET_APP_GEN, SUB_K_GEN, CARD_GEN, SET_COMP_GEN, COMP_REL_GEN, COMP_EXIST_GEN, PROD_CARD_GEN, PROD_PAIR_GEN,
 SET_OP_GEN('union'), SET_OP_GEN('inter'), SET_OP_GEN('diffAB'), SET_OP_GEN('sym'), IE_GEN, TWO_GEN, THREE_GEN, DB_GEN, VENN_GEN(2), VENN_GEN(3), BIN_DESC_GEN, BIN_CODE_GEN, BIN_N_GEN
];

const WORLDS = [
{ id:'start', icon:'🚀', name:'Primeiros Passos', easy:true, desc:'Zero conhecimento? Comece aqui. Sem pressa, com 5 vidas e dicas grátis.', missions:[
  { title:'O que é programar?',
    lesson:`<p>Programar é <b>dar instruções ao computador, passo a passo</b>, como numa receita de bolo.</p>
    <p>O computador é muito rápido, mas <b>muito literal</b>: ele não adivinha nada. Se você pular um passo ou trocar a ordem, o resultado sai errado.</p>
    <div class="note">Um <b>programa</b> é só uma lista de instruções. Uma <b>linguagem de programação</b> (Python, JavaScript...) é o idioma em que escrevemos essa lista.</div>
    <p>Neste jogo você vai aprender fazendo. Errar aqui não tem problema: é assim que se aprende.</p>`,
    ch:[
    {t:'choice', q:'O que é um programa de computador?', o:['Uma lista de instruções que o computador segue em ordem','Um tipo de vírus','Uma peça do computador','Um site da internet'], a:0, why:'Exato! Um programa é uma sequência de instruções, como uma receita.'},
    {t:'order', q:'Ordene a receita de café para o "computador". Ordem importa!', l:['Ferver a água','Colocar o pó no filtro','Despejar a água no filtro','Servir na xícara'], why:'Se você servir antes de despejar a água, não tem café. Computadores também dependem da ordem exata dos passos.'},
    {t:'choice', q:'Você escreve "faz um café gostoso" para o computador. O que acontece?', o:['Ele entende e faz','Ele não entende: precisa de passos exatos e claros','Ele pergunta qual café você quer','Ele liga a cafeteira sozinho'], a:1, why:'O computador não interpreta "gostoso". Programar é transformar uma ideia em passos que não deixam dúvida.'},
    {t:'choice', q:'Python e JavaScript são...', o:['Linguagens de programação','Marcas de computador','Sites de busca','Sistemas operacionais'], a:0, why:'São idiomas para escrever instruções. Cada um tem seu uso, mas as ideias são parecidas.'}
  ]},
  { title:'Seu primeiro código',
    lesson:`<p>Vamos usar Python. Este é o menor programa possível:</p>
    <pre>print("Olá, mundo!")</pre>
    <p>Como ler:</p>
    <p><code>print</code> = comando que <b>mostra</b> algo na tela<br>
    <code>( )</code> = parênteses: o que vai dentro é o que será mostrado<br>
    <code>" "</code> = aspas: indicam que aquilo é um <b>texto</b></p>
    <div class="note">Nos desafios de montar código, clique nos blocos para formar a linha. Tem blocos a mais de propósito: escolha os certos!</div>`,
    ch:[
    {t:'choice', q:'O que este código faz?', code:'print("Oi")', o:['Mostra a palavra Oi na tela','Apaga a palavra Oi','Imprime numa impressora o número 1','Nada'], a:0, why:'print mostra na tela. O que está entre aspas é o texto exibido.'},
    {t:'type', q:'Monte o código que mostra a palavra Oi na tela.', pre:'py> ', tk:['print','(','"Oi"',')'], nosp:true, rx:['^print\\(\\s*[\'"]Oi[\'"]\\s*\\)$'], ex:'print("Oi")', hint:'Ordem: print, abre parênteses, "Oi" com aspas, fecha parênteses.', why:'Todo código tem regras de escrita (a sintaxe). Se esquecer um parêntese, o computador reclama.'},
    {t:'choice', q:'Qual linha mostra o texto Olá?', o:['print("Olá")','print(Olá)','mostrar Olá','"Olá" print'], a:0, why:'Texto sempre fica entre aspas. Sem aspas, o Python acha que Olá é o nome de outra coisa.'},
    {t:'bug', q:'Um destes comandos tem um erro. Qual?', code:['print("Olá")','print("Tudo bem?)','print("Tchau")'], a:1, why:'Faltou fechar as aspas depois de "Tudo bem?". Aspas abertas e nunca fechadas é um dos erros mais comuns de iniciantes.'}
  ]},
  { title:'Variáveis: caixinhas com nome',
    lesson:`<p>Uma <b>variável</b> é uma <b>caixinha com etiqueta</b> onde guardamos um valor.</p>
    <pre>nome = "Ana"
idade = 10
print(nome)</pre>
    <p><code>nome = "Ana"</code> significa: "guarde Ana na caixa chamada nome". O <code>=</code> aqui <b>guarda</b>, não compara.</p>
    <p>Você pode trocar o conteúdo da caixa quando quiser. Sempre vale o último valor guardado.</p>
    <div class="note">Dica: sempre crie a variável <b>antes</b> de usá-la. O computador lê de cima para baixo.</div>`,
    ch:[
    {t:'choice', q:'Qual o valor de idade no final?', code:'idade = 10\nidade = 11\nprint(idade)', o:['10','11','21','Erro'], a:1, why:'A segunda linha substitui o valor da caixa. Vale sempre o último.'},
    {t:'type', q:'Crie uma variável chamada nome e guarde nela o texto Ana.', pre:'py> ', tk:['nome','=','"Ana"'], rx:['^nome\\s*=\\s*[\'"]Ana[\'"]$'], ex:'nome = "Ana"', hint:'nome = "Ana" (nome da caixa, sinal de igual, valor)', why:'Pronto: a caixa nome agora guarda Ana. O texto fica entre aspas.'},
    {t:'choice', q:'O que aparece na tela?', code:'x = 2 + 3\nprint(x)', o:['2 + 3','5','x','Erro'], a:1, why:'O computador calcula 2 + 3 = 5, guarda em x e print mostra o conteúdo de x.'},
    {t:'type', q:'Agora mostre na tela o conteúdo da variável nome.', pre:'py> ', tk:['print','(','nome',')'], nosp:true, rx:['^print\\(\\s*nome\\s*\\)$'], ex:'print(nome)', hint:'Sem aspas! Aspas mostrariam a palavra nome, não o conteúdo da caixa.', why:'print("nome") mostraria a palavra nome. print(nome) mostra o que está guardado, no caso Ana.'},
    {t:'order', q:'Ordene para que o programa mostre 11. Lembre: cria antes, usa depois.', l:['idade = 10','idade = idade + 1','print(idade)'], why:'Guarda 10, soma 1 (vira 11) e mostra. Se invertesse, o computador reclamaria de usar uma caixa que não existe.'}
  ]}
]},
{ id:'lmc', icon:'🧮', name:'Lógica e Matemática Computacional', desc:'Proposições, argumentos, tabelas-verdade, inferência e análise combinatória. A base de todo algoritmo.', missions:[
  { title:'Proposições', grp:'Fundamentos da lógica',
    lesson:`<p>A <b>proposição</b> é a unidade fundamental da lógica: uma frase declarativa que pode ser classificada como <b>verdadeira (V)</b> ou <b>falsa (F)</b>, nunca as duas ao mesmo tempo.</p>
    <p><b>Simples</b>: uma única afirmação. Ex.: "O Sol é uma estrela."<br><b>Composta</b>: várias proposições simples combinadas. Ex.: "Se chover, então o solo ficará úmido."</p>
    <div class="note"><b>Não são proposições:</b> perguntas ("Que horas são?"), ordens ("Feche a porta"), exclamações ("Que dia lindo!") e frases abertas como "x + 1 = 5" (sem saber quem é x, não dá para dizer V ou F).</div>
    <p><small>Base: Bispo Filho, Castanheira e Souza Filho (2017); Mundim (2002).</small></p>`,
    ch:[
    {t:'choice', q:'Qual destas frases é uma proposição?', o:['Compile o projeto.','Quantos bugs restam?','Python é uma linguagem de programação.','Que código elegante!'], a:2, why:'Só a frase declarativa pode ser julgada V ou F. "Compile..." é ordem, "Quantos...?" é pergunta e "Que código elegante!" é exclamação.'},
    {t:'choice', q:'"O arquivo foi salvo e o backup foi concluído." é uma proposição...', o:['Composta (duas proposições simples ligadas por "e")','Simples','Que não é proposição','Que é sempre falsa'], a:0, why:'Há duas afirmações simples ("o arquivo foi salvo" e "o backup foi concluído") unidas pelo conectivo "e": uma conjunção.'},
    {t:'choice', q:'Quantas proposições SIMPLES formam: "Se o login falhar, o sistema bloqueia a conta ou envia um alerta"?', o:['1','2','3','4'], a:2, why:'São três: "o login falha", "o sistema bloqueia a conta" e "o sistema envia um alerta", combinadas por "se...então" e "ou".'},
    {t:'bug', q:'Clique na frase que NÃO é uma proposição.', code:['Todo triângulo tem três lados.','10 é menor que 3.','Quem desligou o servidor?','Um byte tem 8 bits.'], a:2, why:'"Quem desligou o servidor?" é uma pergunta: não afirma nada. "10 é menor que 3" é falsa, mas continua sendo proposição.'},
    {t:'choice', q:'"n é um número primo" (sem dizer quem é n) é...', o:['Uma sentença aberta: só vira proposição quando n recebe um valor','Uma proposição verdadeira','Uma proposição falsa','Uma pergunta'], a:0, why:'Para n = 7 é V; para n = 8 é F. Sem fixar n não há valor lógico.'},
    {t:'choice', q:'Qual afirmação sobre proposições está correta?', o:['Ela é verdadeira ou falsa, mas nunca as duas ao mesmo tempo','Ela pode ser verdadeira e falsa ao mesmo tempo','Toda pergunta é uma proposição','Só frases verdadeiras são proposições'], a:0, why:'Essa é a definição clássica. Proposições falsas continuam sendo proposições.'}
  ]},
  { title:'Premissas, argumentos e silogismos',
    lesson:`<p><b>Premissas</b> são proposições assumidas como verdadeiras, a base do raciocínio. <b>Argumento</b> é um conjunto de proposições com premissas e uma <b>conclusão</b>. O objetivo é sustentar a conclusão a partir das premissas.</p>
    <pre>Todas as pessoas são mortais.   ← premissa maior
Sócrates é uma pessoa.          ← premissa menor
Portanto, Sócrates é mortal.    ← conclusão</pre>
    <p>Isso é um <b>silogismo</b>: duas premissas e uma conclusão. Um argumento matemático segue 3 etapas: <b>premissas</b> (axiomas, definições, dados), <b>raciocínio</b> (regras lógicas e teoremas) e <b>conclusão</b>.</p>
    <div class="note">Ponto-chave: no silogismo olhamos a <b>forma</b> do argumento, não se as frases são verdadeiras. Um argumento é válido quando a conclusão decorre das premissas.</div>
    <p><small>Base: Fajardo (2017); Mundim (2002).</small></p>`,
    ch:[
    {t:'order', q:'Monte o silogismo na ordem correta.', l:['Todo mamífero respira ar.','Um golfinho é um mamífero.','Portanto, o golfinho respira ar.'], why:'Premissa maior (regra geral), premissa menor (caso particular) e, por fim, a conclusão.'},
    {t:'choice', q:'Identifique a conclusão: "Todo servidor precisa de energia. O nó-7 é um servidor. Logo, o nó-7 precisa de energia."', o:['O nó-7 precisa de energia','Todo servidor precisa de energia','O nó-7 é um servidor','Não há conclusão'], a:0, why:'A conclusão é introduzida por "Logo" e decorre das duas premissas anteriores.'},
    {t:'choice', q:'Qual é a premissa MAIOR em: "Toda API REST usa HTTP. Este serviço é uma API REST. Logo, usa HTTP."?', o:['Toda API REST usa HTTP','Este serviço é uma API REST','Logo, usa HTTP','Nenhuma delas'], a:0, why:'A premissa maior é a regra mais geral ("toda API REST..."). A menor trata do caso particular ("este serviço...").'},
    {t:'choice', q:'"Todo pássaro tem quatro patas. Pingu é um pássaro. Logo, Pingu tem quatro patas." Quanto à forma, o argumento é...', o:['Válido, mesmo com a primeira premissa falsa','Inválido, porque pássaros têm duas patas','Uma falácia','Indutivo'], a:0, why:'Validade é sobre a forma: se as premissas fossem verdadeiras, a conclusão seria. Argumento válido não garante premissas verdadeiras.'},
    {t:'choice', q:'Qual par de premissas permite concluir "Lia é mortal" com um silogismo válido?', o:['Todo ser humano é mortal; Lia é humana','Lia é mortal; todo ser humano é mortal','Algumas pessoas são mortais; Lia é uma pessoa','Lia existe; Lia respira'], a:0, why:'Precisamos de uma regra geral que cubra Lia e a informação de que Lia pertence ao grupo. "Algumas" não cobre todos.'},
    {t:'choice', q:'Um argumento tem premissas verdadeiras, mas a forma é inválida. O que se pode dizer da conclusão?', o:['Ela não é garantida pelas premissas','Ela é necessariamente verdadeira','Ela é necessariamente falsa','Ela se torna uma premissa'], a:0, why:'Forma inválida (falácia) significa que a conclusão não decorre das premissas, mesmo que elas sejam verdadeiras.'}
  ]},
  { title:'Conectivos lógicos',
    lesson:`<p>Conectivos combinam proposições em proposições compostas (Alencar Filho, 2002):</p>
    <pre>~P    negação        "não P"          (em código: not, !)
P ∧ Q  conjunção      "P e Q"          (and, &&)
P ∨ Q  disjunção      "P ou Q"         (or, ||) — ou inclusivo
P → Q  condicional    "se P, então Q"
P ↔ Q  bicondicional  "P se, e somente se, Q"</pre>
    <p><b>Quando é verdadeiro?</b><br>
    <code>~P</code>: inverte o valor de P.<br>
    <code>P ∧ Q</code>: só V se <b>as duas</b> forem V.<br>
    <code>P ∨ Q</code>: só F se <b>as duas</b> forem F.<br>
    <code>P → Q</code>: só F quando P é V e Q é F (promessa quebrada).<br>
    <code>P ↔ Q</code>: V quando P e Q têm o <b>mesmo</b> valor.</p>
    <div class="note">Nas tabelas, as linhas seguem a ordem: VV, VF, FV, FF. Clique no <b>?</b> para alternar entre V e F.</div>`,
    ch:[
    {t:'choice', q:'Qual símbolo representa a disjunção ("ou")?', o:['∨','∧','~','↔'], a:0, why:'∨ é a disjunção (ou); ∧ é a conjunção (e); ~ é a negação; ↔ é o bicondicional.'},
    {t:'table', q:'Complete a tabela-verdade de P ∧ ~Q.', vars:['P','Q'], f:'P ∧ ~Q', fn:(p,q)=>p&&!q, hint:'Primeiro inverta Q; depois aplique o "e".', why:'P ∧ ~Q só é V quando P é V e Q é F.'},
    {t:'table', q:'Complete a tabela-verdade de ~P ∧ ~Q.', vars:['P','Q'], f:'~P ∧ ~Q', fn:(p,q)=>!p&&!q, hint:'Só é verdadeira quando as duas são falsas.', why:'~P ∧ ~Q só é V na linha em que P e Q são ambas F. Equivale a ~(P ∨ Q).'},
    {t:'table', q:'Complete a tabela-verdade de Q → P (a recíproca de P → Q).', vars:['P','Q'], f:'Q → P', fn:(p,q)=>!q||p, hint:'Aqui o antecedente é Q e o consequente é P: só falha com Q verdadeira e P falsa.', why:'Q → P só é F quando Q é V e P é F. Note que difere da tabela de P → Q.'},
    {t:'choice', q:'O condicional P → Q é FALSO somente quando...', o:['P é verdadeira e Q é falsa','P é falsa e Q é verdadeira','As duas são falsas','As duas são verdadeiras'], a:0, why:'Uma promessa só é quebrada quando a condição acontece (P verdadeira) e o resultado não (Q falsa).'},
    {t:'choice', q:'Seja P: "a nota é maior ou igual a 7" (falsa) e Q: "o aluno foi aprovado" (falsa). Qual o valor de P ↔ Q?', o:['Verdadeiro','Falso'], a:0, why:'O bicondicional é V quando P e Q têm o mesmo valor, e aqui as duas são F.'},
    TRUTH_GEN,
    TRUTH_GEN,
    {t:'choice', q:'Em JavaScript, qual operador corresponde à conjunção (∧)?', o:['&&','||','!','=='], a:0, why:'&& é o E lógico. || é o OU e ! é a negação.'}
  ]},
  { title:'Inferência, dedução e falácias',
    lesson:`<p><b>Inferência</b> é o processo de chegar a conclusões a partir de premissas. Há dois tipos:</p>
    <p><b>Dedutiva</b>: parte do geral para o particular. Se as premissas são verdadeiras, a conclusão é <b>necessariamente</b> verdadeira.<br>
    <i>Todos os homens são mortais. Elias é homem. Logo, Elias é mortal.</i></p>
    <p><b>Indutiva</b>: parte de casos particulares para uma generalização. A conclusão é <b>provável</b> e vale até aparecer um <b>contraexemplo</b>.<br>
    <i>Maçã, caneta e livro soltos caem. Logo, todos os objetos soltos caem.</i></p>
    <p>Uma inferência inválida é uma <b>falácia</b>.</p>
    <div class="note"><b>Caso da startup:</b> o cliente testou o software dezenas de vezes e sempre funcionou (indução: "resolve o problema"). Somando a regra "o cliente sempre compra o que resolve seus problemas" (dedução), a conclusão é: "o software será adquirido". Mas atenção: a indução só vale até surgir um contraexemplo, então confirme a compra formalmente.</div>`,
    ch:[
    {t:'choice', q:'"Todo método estático pertence à classe. main é um método estático. Logo, main pertence à classe." É um raciocínio...', o:['Dedutivo','Indutivo','Falacioso','Sem conclusão'], a:0, why:'Regra geral aplicada a um caso particular: dedução.'},
    {t:'choice', q:'Você testou uma função 50 vezes só com números positivos e ela funcionou. Concluiu: "funciona para qualquer número". Esse raciocínio é...', o:['Indutivo, e pode cair com um contraexemplo (zero ou negativo)','Dedutivo e infalível','Uma tautologia','Um silogismo válido'], a:0, why:'Generalizou a partir de casos observados. Um único caso contrário (como um número negativo) derruba a conclusão.'},
    {t:'choice', q:'Qual contraexemplo derruba a conclusão indutiva "todo número primo é ímpar"?', o:['O número 2','O número 9','O número 7','O número 15'], a:0, why:'2 é primo e par. Basta um contraexemplo para refutar uma generalização.'},
    {t:'choice', q:'"Se há fumaça, há fogo. Há fogo. Logo, há fumaça." Esse argumento é...', o:['Falácia (afirmação do consequente)','Válido (modus ponens)','Válido (modus tollens)','Indutivo'], a:0, why:'Pode haver fogo sem fumaça. Q verdadeiro não garante P em P → Q.'},
    {t:'choice', q:'"Se o disco está cheio, o sistema fica lento. O sistema não está lento. Logo, o disco não está cheio." Esse argumento é...', o:['Válido (modus tollens)','Falácia','Indutivo','Uma contradição'], a:0, why:'Negar o consequente nega o antecedente (contrapositiva): dedução válida.'},
    {t:'choice', q:'Qual a diferença central entre dedução e indução quanto à certeza da conclusão?', o:['Na dedução a conclusão é necessária (se as premissas forem verdadeiras); na indução é apenas provável','Na indução a conclusão é sempre certa','Nas duas a conclusão é sempre falsa','Não há diferença'], a:0, why:'Por isso a dedução sustenta provas e verificação de programas, e a indução sustenta aprendizado de máquina (que erra às vezes).'}
  ]},
  { title:'Lógica dentro do código',
    lesson:`<p>Os conectivos viram operadores nas linguagens de programação. É assim que um <code>if</code> decide:</p>
    <pre>Lógica     Python    JavaScript
~P         not P     !P
P ∧ Q      P and Q   P && Q
P ∨ Q      P or Q    P || Q</pre>
    <p>Exemplo: <code>idade >= 18 and tem_cnh</code> só é verdadeiro se <b>as duas</b> condições forem. A comparação (<code>>=</code>) gera um valor lógico (<b>True/False</b>) que os conectivos combinam.</p>
    <div class="note">A tabela de <b>~P ∨ Q</b> é igual à de <b>P → Q</b>. Em programação, o "se...então" costuma ser escrito assim: <code>not P or Q</code>.</div>`,
    ch:[
    {t:'choice', q:'Qual o resultado?', code:'n = 12\nprint(n % 2 == 0 and n > 10)', o:['True','False','12','Erro'], a:0, why:'12 % 2 == 0 é True e 12 > 10 é True. True and True = True.'},
    {t:'choice', q:'Qual o resultado?', code:'ativo = False\nprint(not ativo or 5 < 3)', o:['True','False','Erro','None'], a:0, why:'not False = True; e True or qualquer coisa = True.'},
    {t:'type', q:'Escreva a condição: nota maior ou igual a 7 OU frequencia maior que 75.', pre:'py> ', rx:['^nota\\s*>=\\s*7\\s+or\\s+frequencia\\s*>\\s*75$'], ex:'nota >= 7 or frequencia > 75', hint:'Duas comparações ligadas por or.', why:'Em código, o conectivo ∨ vira or (ou || em JavaScript).'},
    {t:'choice', q:'Qual condição em Python expressa "x NÃO está entre 1 e 5 (inclusive)"?', o:['not (1 <= x <= 5)','1 <= x <= 5','not 1 <= x and x <= 5','x != 1 and x != 5'], a:0, why:'Negamos a condição inteira com not. A 3ª opção nega só a primeira comparação, por causa da precedência.'},
    {t:'bug', q:'Regra: o painel admin só abre se o usuário estiver logado E tiver permissão. Qual linha está errada?', code:['if usuario_logado or tem_permissao:','    abrir_painel_admin()'], a:0, why:'Com or, basta uma das condições: um usuário logado sem permissão entraria. A regra pede and. Esse tipo de erro é uma falha de segurança.'},
    {t:'choice', q:'Qual o resultado? (curto-circuito)', code:'print(False and (1 / 0))', o:['False','ZeroDivisionError','0','None'], a:0, why:'Com and, se o lado esquerdo é False o resultado já é False e o lado direito nem é avaliado. Por isso não ocorre a divisão por zero.'},
    {t:'table', q:'Complete a tabela-verdade de P ∨ ~Q.', vars:['P','Q'], f:'P ∨ ~Q', fn:(p,q)=>p||!q, hint:'Só é falsa quando P é F e Q é V.', why:'P ∨ ~Q só falha quando P é F e ~Q é F (ou seja, Q é V).'}
  ]},
  { title:'Arranjos simples', grp:'Análise combinatória: Arranjos (Unidade 1 / Aula 2)',
    lesson:`<p><b>Arranjo simples</b>: dado um conjunto com <b>n</b> elementos distintos, é qualquer <b>sequência ordenada</b> de <b>p</b> elementos distintos escolhidos entre eles (Iezzi et al., 2004). Duas regras:</p>
    <p>1) A <b>ordem importa</b>: (2,3) é diferente de (3,2).<br>2) <b>Não há repetição</b>: cada elemento só pode aparecer uma vez.</p>
    <pre>A(n,p) = n! / (n − p)!</pre>
    <p>Lembrete: <b>n!</b> (fatorial) = n · (n−1) · ... · 1. Por definição, <b>0! = 1</b>.</p>
    <div class="note"><b>Exemplo:</b> conjunto {1,2,3,4}, dois a dois: A(4,2) = 4!/2! = 24/2 = <b>12</b> pares ordenados.<br>
    <b>Caso especial:</b> quando n = p, o arranjo é uma <b>permutação</b>: A(6,6) = 6!/0! = <b>720</b> filas com 6 pessoas.<br>
    <b>Senha de 4 dígitos todos distintos:</b> A(10,4) = 10·9·8·7 = <b>5040</b>.</div>`,
    ch:[
    {t:'choice', q:'Em qual situação a ordem importa, ou seja, devemos usar arranjo?', o:['Definir 1º, 2º e 3º lugares de uma competição','Sortear 3 pessoas para ganhar o mesmo brinde','Escolher 3 frutas para uma salada','Escolher 3 cores para misturar na tinta'], a:0, why:'Posições diferentes (1º, 2º, 3º) fazem a ordem mudar o resultado. Nas outras, o grupo é o mesmo em qualquer ordem.'},
    FACT_GEN,
    FACT_GEN,
    {t:'num', q:'Quanto vale 0! + 1! + 2! ?', ans:4, hint:'0! = 1, 1! = 1, 2! = 2', why:'1 + 1 + 2 = 4. Lembre que 0! = 1 por definição.'},
    COUNT_GENS[0],
    COUNT_GENS[0],
    {t:'order', q:'Ordene os passos do cálculo de A(7,3).', l:['A(7,3) = 7! / (7 − 3)!','A(7,3) = 7! / 4!','A(7,3) = (7 · 6 · 5 · 4!) / 4!','A(7,3) = 7 · 6 · 5','A(7,3) = 210'], why:'Expande-se 7! até aparecer 4!, que cancela com o denominador.'},
    {t:'type', q:'Em Python, calcule A(9,2) com math.perm.', pre:'py> ', tk:['math.perm','(','9',',','2',')'], nosp:true, rx:['^math\\.perm\\(\\s*9\\s*,\\s*2\\s*\\)$'], ex:'math.perm(9,2)', hint:'math.perm(n, p)', why:'math.perm(9,2) devolve 72 (9 · 8).'}
  ]},
  { title:'Arranjos com repetição',
    lesson:`<p>No <b>arranjo com repetição</b> a ordem ainda importa, mas o mesmo elemento <b>pode aparecer várias vezes</b>.</p>
    <pre>AR(n,p) = n^p</pre>
    <p><b>n</b> = quantidade de elementos do conjunto; <b>p</b> = quantidade de posições. Em cada posição temos <b>n</b> escolhas, e como são p posições, multiplicamos n por ele mesmo p vezes.</p>
    <div class="note"><b>Senha de cartão com 4 algarismos (podem repetir):</b> AR(10,4) = 10⁴ = <b>10.000</b>.<br>
    <b>Comparando:</b> sem repetição eram 5.040; com repetição são 10.000.</div>
    <p>Em Python: <code>10 ** 4</code>.</p>`,
    ch:[
    COUNT_GENS[3],
    COUNT_GENS[3],
    COUNT_GENS[3],
    {t:'choice', q:'Um PIN de 6 dígitos (0 a 9) pode repetir dígitos. Qual expressão dá o total de PINs?', o:['10^6','10!/4!','C(10,6)','6!'], a:0, why:'Cada uma das 6 posições tem 10 opções: 10 · 10 · 10 · 10 · 10 · 10 = 10^6.'},
    {t:'choice', q:'Com 10 símbolos possíveis, a senha passa de 4 para 8 posições. O total de senhas...', o:['Dobra','Multiplica por 10.000','Multiplica por 4','Soma 4'], a:1, why:'10^8 / 10^4 = 10^4 = 10.000. Cada posição extra multiplica por 10.'},
    {t:'type', q:'Em Python, calcule quantas senhas de 3 letras existem (26 letras, repetição permitida).', pre:'py> ', rx:['^26\\s*\\*\\*\\s*3$'], ex:'26 ** 3', hint:'n elevado a p: 26 ** 3', why:'26 ** 3 = 17.576.'},
    {t:'num', q:'Uma placa tem 3 letras (26 possíveis, podem repetir) seguidas de 4 dígitos (0 a 9, podem repetir). Quantas placas existem?', ans:175760000, hint:'26^3 · 10^4', why:'26³ = 17.576 e 10⁴ = 10.000, então 17.576 · 10.000 = 175.760.000. Etapas em sequência: multiplicamos.'}
  ]},
  { title:'Arranjos na startup: alocando equipes',
    lesson:`<p><b>Cenário:</b> a startup tem 6 funcionários (A, B, C, D, E, F) e 3 projetos (X, Y, Z). Cada projeto recebe 2 pessoas. De quantas maneiras podemos fazer essa alocação?</p>
    <p>Resolvemos projeto a projeto, usando arranjos sem repetição, pois ninguém pode ficar em dois projetos:</p>
    <pre>Projeto X: A(6,2) = 6!/4! = 30
Projeto Y: A(4,2) = 4!/2! = 12   (restam 4 pessoas)
Projeto Z: A(2,2) = 2!/0! = 2    (restam 2 pessoas)
Total: 30 × 12 × 2 = 720</pre>
    <p><b>Princípio multiplicativo:</b> quando uma escolha é seguida de outra (etapas em sequência), multiplicamos as possibilidades de cada etapa.</p>
    <div class="note"><b>Atenção à ordem!</b> Usar arranjo significa contar (A,B) e (B,A) como alocações diferentes. Isso faz sentido se a ordem dentro do projeto distingue papéis (ex.: líder e assistente). Se a ordem <b>não</b> importasse, a ferramenta certa seria a <b>combinação</b> (veja a aula de Combinações, adiante):C(6,2)·C(4,2)·C(2,2) = 15·6·1 = 90.</div>`,
    ch:[
    ALLOC_GEN,
    ALLOC_GEN,
    {t:'num', q:'Duas opções ALTERNATIVAS: ir ao evento A (12 formas de chegar) OU ao evento B (9 formas). Quantas formas existem de ir a um deles?', ans:21, hint:'Alternativas: somamos.', why:'Quando as opções são alternativas (uma OU outra), somamos: 12 + 9 = 21. Quando são etapas em sequência (uma E depois outra), multiplicamos.'},
    {t:'choice', q:'Para escolher uma camisa (5 opções) E DEPOIS uma calça (4 opções), usamos...', o:['Multiplicação: 5 · 4 = 20','Soma: 5 + 4 = 9','Fatorial de 9','Divisão: 5 / 4'], a:0, why:'Etapas em sequência: cada camisa combina com todas as calças. É o princípio multiplicativo.'},
    ALLOC_C_GEN,
    ALLOC_C_GEN,
    {t:'choice', q:'Na alocação de pessoas em projetos, quando a ordem dentro de cada projeto NÃO importa, o resultado...', o:['É menor, pois grupos com as mesmas pessoas passam a contar uma vez só','É maior','É sempre igual ao dos arranjos','Não pode ser calculado'], a:0, why:'Arranjo conta (A,B) e (B,A) como diferentes; combinação conta uma vez só. Por isso o total cai.'}
  ]},
  { title:'Permutações simples', grp:'Análise combinatória: Permutações (Unidade 1 / Aula 3)',
    lesson:`<p><b>Permutação</b> é cada maneira de <b>organizar todos os elementos</b> de um conjunto em uma ordem específica. A ordem é fundamental.</p>
    <pre>P(n) = n!</pre>
    <p><b>Exemplo:</b> com {A, B, C} temos P(3) = 3! = 3 · 2 · 1 = <b>6</b>:<br><code>ABC ACB BAC BCA CAB CBA</code></p>
    <p><b>Raciocínio por posições</b> (princípio multiplicativo): para a palavra MATE, a 1ª posição tem 4 opções, a 2ª tem 3, a 3ª tem 2 e a 4ª tem 1. Total: 4·3·2·1 = <b>24</b>.</p>
    <div class="note"><b>Anagrama</b> = permutação das letras de uma palavra. Em BRASIL (6 letras distintas): P(6) = 6! = <b>720</b> anagramas.<br>
    Atenção: <b>n!</b> vale quando todos os elementos são <b>distintos</b>. Com letras repetidas (como ARARA) a conta muda, assunto de aulas seguintes.</div>
    <p><small>Indicações de estudo: Lustosa (2023); Araujo et al. (2018).</small></p>`,
    ch:[
    COUNT_GENS[1],
    COUNT_GENS[1],
    COUNT_GENS[4],
    {t:'choice', q:'Ao passar de 5 para 6 elementos distintos, o número de permutações...', o:['Fica multiplicado por 6','Aumenta em 1','Dobra','Fica igual'], a:0, why:'6! = 6 · 5!. Cada elemento novo multiplica o total pelo novo n.'},
    {t:'num', q:'Uma fila tem 7 pessoas. Ana deve ficar em 1º e Bia em 2º, nessa ordem. De quantas formas as outras 5 pessoas podem ocupar as demais posições?', ans:120, hint:'As 5 restantes se permutam: 5!', why:'Com Ana e Bia fixas, sobram 5 pessoas em 5 posições: 5! = 120.'},
    {t:'choice', q:'Por que a fórmula n! não serve diretamente para os anagramas de ARARA?', o:['Porque há letras repetidas: trocar dois As gera a mesma palavra','Porque ARARA tem 5 letras','Porque n! só vale para números pares','Porque a palavra é curta'], a:0, why:'n! conta como diferentes as trocas entre letras iguais. Com repetição é preciso dividir (assunto de permutação com repetição).'},
    {t:'choice', q:'A permutação P(n) = n! é um caso especial de arranjo. Qual?', o:['A(n,n)','A(n,1)','A(n,0)','C(n,n)'], a:0, why:'A(n,n) = n!/0! = n!. Já C(n,n) vale 1.'}
  ]},
  { title:'Permutações em ação',
    lesson:`<p><b>Cenário dos ciclistas:</b> a equipe tem 4 ciclistas (A, B, C, D) e 4 caminhos numerados. Cada ciclista escolhe um caminho <b>diferente</b>. De quantas maneiras?</p>
    <pre>A: 4 opções · B: 3 · C: 2 · D: 1  →  4 · 3 · 2 · 1 = 24</pre>
    <p><b>Permutação x arranjo:</b> a permutação é um arranjo em que usamos <b>todos</b> os elementos (n = p): <code>A(n,n) = n!/0! = n!</code>. No arranjo escolhemos p entre n; na permutação escolhemos todos.</p>
    <div class="note"><b>Em código:</b> <code>math.factorial(n)</code> calcula n!; <code>itertools.permutations(lista)</code> gera todas as permutações.<br>
    <b>Cuidado:</b> n! cresce <b>absurdamente</b> rápido: 10! = 3.628.800 e 20! passa de 2 quintilhões. Algoritmos de força bruta que testam todas as ordens (ex.: roteiro de entregas) ficam inviáveis para n grande.</div>`,
    ch:[
    COUNT_GENS[1],
    FACT_GEN,
    {t:'num', q:'Uma apresentação tem 7 músicas e a música X deve tocar primeiro. De quantas ordens podem tocar as outras 6?', ans:720, hint:'6!', why:'Com X fixa em 1º, as outras 6 se permutam: 6! = 720.'},
    {t:'num', q:'Escolher 4 dos 9 slides e ordená-los em uma apresentação. Quantas sequências? A(9,4)', ans:3024, hint:'9 · 8 · 7 · 6', why:'Escolhemos só alguns e a ordem importa: arranjo. A(9,4) = 9·8·7·6 = 3.024.'},
    {t:'num', q:'Quantas ordens de visita existem para 9 cidades diferentes (visitando todas)?', ans:362880, hint:'9!', why:'P(9) = 9! = 362.880.'},
    {t:'num', q:'Quantas vezes MAIS ordens existem com 12 itens do que com 10? Calcule 12!/10!', ans:132, hint:'12 · 11', why:'12!/10! = 12 · 11 = 132. O fatorial cresce muito rápido.'},
    {t:'type', q:'Em Python, calcule 7!.', pre:'py> ', tk:['math.factorial','(','7',')'], nosp:true, rx:['^math\\.factorial\\(\\s*7\\s*\\)$'], ex:'math.factorial(7)', hint:'math.factorial(n)', why:'math.factorial(7) devolve 5040.'}
  ]},
  { title:'Combinações simples', grp:'Análise combinatória: Combinações (Unidade 1 / Aula 4)',
    lesson:`<p><b>Combinação</b> é escolher um grupo de <b>k</b> elementos entre <b>n</b>, <b>sem considerar a ordem</b>. Dois grupos com os mesmos elementos são o mesmo grupo: ABC e CBA são a <b>mesma</b> combinação.</p>
    <pre>C(n,k) = n! / ( k! · (n − k)! )</pre>
    <p><b>Passo a passo (Exemplo 1): C(10,4)</b></p>
    <pre>1) n = 10, k = 4 → 10! / (4! · 6!)
2) expande 10! até 6! e cancela: (10·9·8·7·6!) / (4! · 6!) = (10·9·8·7) / 4!
3) 5040 / 24 = 210</pre>
    <div class="note"><b>Por que dividir por k!?</b> O arranjo A(n,k) conta cada grupo várias vezes, uma por ordem possível (k! ordens). Dividindo, sobra cada grupo uma vez só: <code>C(n,k) = A(n,k) / k!</code>.<br>
    <b>Simetria:</b> C(n,k) = C(n, n−k). Escolher 4 para entrar é o mesmo que escolher 6 para ficar de fora.</div>
    <p><b>Onde usar:</b> equipes e comitês, probabilidade (cartas, dados), estatística, grafos (subconjuntos de vértices).</p>
    <p><small>Indicações de estudo: Gersting (2016), cap. 4; Quilelli (2015), cap. 4.</small></p>`,
    ch:[
    COUNT_GENS[2],
    COUNT_GENS[2],
    COUNT_GENS[6],
    {t:'choice', q:'Em qual situação usamos combinação?', o:['Escolher 4 contatos entre 12 para um grupo de chat','Definir a ordem de 4 apresentações','Premiar 1º, 2º e 3º lugares','Montar um PIN de 4 dígitos'], a:0, why:'Num grupo, só importa QUEM entra, não a ordem. Nas outras, a ordem ou a repetição importam.'},
    {t:'choice', q:'Quanto vale C(n,0), isto é, escolher zero elementos?', o:['1','0','n','n!'], a:0, why:'Há exatamente uma maneira de não escolher nada: o grupo vazio.'},
    {t:'num', q:'Sabendo que C(15,4) = 1365, quanto vale C(15,11)?', ans:1365, hint:'C(n,k) = C(n, n−k)', why:'Simetria: escolher 4 para entrar equivale a escolher 11 para ficar de fora. C(15,11) = C(15,4) = 1365.'},
    {t:'order', q:'Ordene os passos do cálculo de C(9,3).', l:['C(9,3) = 9! / (3! · 6!)','C(9,3) = (9 · 8 · 7 · 6!) / (3! · 6!)','C(9,3) = (9 · 8 · 7) / 6','C(9,3) = 504 / 6 = 84'], why:'Expandimos 9! até 6!, cancelamos e dividimos por 3! = 6.'},
    {t:'type', q:'Em Python, calcule C(12,5).', pre:'py> ', tk:['math.comb','(','12',',','5',')'], nosp:true, rx:['^math\\.comb\\(\\s*12\\s*,\\s*5\\s*\\)$'], ex:'math.comb(12,5)', hint:'math.comb(n, k)', why:'math.comb(12,5) devolve 792.'}
  ]},
  { title:'Combinação, arranjo ou permutação?',
    lesson:`<p>O que define a técnica é o <b>enunciado</b>. Faça duas perguntas:</p>
    <pre>1) A ordem importa?
   NÃO → COMBINAÇÃO          C(n,k) = n! / (k!(n−k)!)
   SIM → 2) Usamos todos os elementos?
         SIM (n = posições) → PERMUTAÇÃO   P(n) = n!
         NÃO (n &gt; posições) → ARRANJO     A(n,k) = n! / (n−k)!</pre>
    <p><b>Exemplos da aula:</b><br>
    • 5 pessoas em 5 assentos diferentes: permutação, P(5) = 120.<br>
    • 10 pessoas em 3 assentos: arranjo, A(10,3) = 10·9·8 = 720.<br>
    • Trio com <b>gerente, supervisor e operador</b> entre 10 pessoas: cargos diferentes, a ordem importa → arranjo = 720.<br>
    • Equipe de 4 entre 10, sem funções distintas: combinação, C(10,4) = 210.</p>
    <div class="note"><b>Cuidado com as fórmulas:</b> arranjo é <code>n!/(n−k)!</code> (sem k! embaixo). A fórmula com <code>k!</code> no denominador é a da combinação.<br>
    <b>Relação:</b> A(n,k) = C(n,k) · k!. Ex.: C(10,3) = 120 e 120 · 3! = 720 = A(10,3).</div>`,
    ch:[
    ...TECH2_CH,
    COUNT_GENS[7],
    COUNT_GENS[8],
    {t:'bug', q:'Cálculo de C(7,2): qual linha tem o erro de conta?', code:['C(7,2) = 7! / (2! · 5!)','C(7,2) = (7 · 6 · 5!) / (2 · 5!)','C(7,2) = (7 · 6) / 2','C(7,2) = 42 / 2 = 20'], a:3, why:'42 / 2 = 21, não 20. O correto é C(7,2) = 21.'}
  ]},
  { title:'Chefão da Unidade 1: revisão geral', grp:'Fechamento: Explorando a Lógica Matemática (Unidade 1 / Aula 5)',
    lesson:`<p>Hora de juntar tudo! Esta missão revisa a unidade inteira: <b>lógica</b> (proposições, premissas, argumentos, conectivos, falácia, silogismo, inferência) e <b>contagem</b> (arranjos, permutações, combinações).</p>
    <pre>Proposição  → V ou F, nunca os dois
Argumento   → premissas + conclusão (silogismo: 2 premissas + 1 conclusão)
Dedutiva    → geral → particular   | usada em algoritmos, provas, verificação de programas
Indutiva    → casos → generalização | usada em aprendizado de máquina e mineração de dados

Ordem importa?  NÃO → combinação  C(n,k) = n!/(k!(n−k)!)
                SIM, todos os elementos → permutação P(n) = n!
                SIM, só alguns          → arranjo   A(n,k) = n!/(n−k)!</pre>
    <div class="note">Na computação as duas lógicas se complementam: a dedutiva garante que operações e programas estão corretos; a indutiva permite aprender padrões a partir de dados.</div>
    <p><small>Referências da unidade: Araujo et al. (2018); Lustosa (2023); Quilelli (2015); Rosen (2010).</small></p>`,
    ch:[
    {t:'choice', q:'Uma proposição pode ser...', o:['Verdadeira ou falsa, mas não ambas','Verdadeira e falsa ao mesmo tempo','Só verdadeira','Uma pergunta ou uma ordem'], a:0, why:'Proposição é uma afirmação com um único valor lógico: V ou F.'},
    {t:'choice', q:'As premissas de um argumento são...', o:['As afirmações iniciais das quais se parte para chegar à conclusão','A conclusão final','Sempre falsas','Os conectivos lógicos'], a:0, why:'Premissas são a base do argumento; delas se deriva a conclusão.'},
    {t:'choice', q:'Um silogismo é um argumento com...', o:['Duas premissas e uma conclusão','Cinco premissas','Só uma conclusão','Duas conclusões'], a:0, why:'Forma clássica formalizada por Aristóteles: duas premissas e uma conclusão.'},
    {t:'table', q:'Complete a tabela de ~(P ∧ Q) (a negação de "P e Q").', vars:['P','Q'], f:'~(P ∧ Q)', fn:(p,q)=>!(p&&q), hint:'Faça primeiro P ∧ Q e depois inverta cada resultado.', why:'P ∧ Q só é V em VV; invertendo, ~(P ∧ Q) só é F em VV. Em código: not (P and Q).'},
    {t:'choice', q:'Um argumento que parece válido, mas na verdade não é, chama-se...', o:['Falácia','Silogismo','Premissa','Tautologia'], a:0, why:'Falácia é um erro de raciocínio que parece válido, deliberado ou não.'},
    {t:'choice', q:'Treinar um modelo de aprendizado de máquina com milhares de exemplos para prever resultados é, sobretudo, um raciocínio...', o:['Indutivo','Dedutivo','Falacioso','Silogístico'], a:0, why:'Parte de casos particulares (dados) para padrões gerais. Vale até aparecer um contraexemplo, por isso os modelos erram às vezes.'},
    {t:'choice', q:'Verificar que um programa está correto a partir de definições e regras lógicas é, sobretudo, um raciocínio...', o:['Dedutivo','Indutivo','Aleatório','Apenas estatístico'], a:0, why:'A dedução garante a conclusão se as premissas forem verdadeiras: base de provas de teoremas e verificação de programas.'},
    {t:'choice', q:'Qual técnica de contagem NÃO considera a ordem dos elementos?', o:['Combinação','Arranjo','Permutação','Arranjo com repetição'], a:0, why:'Combinação trata grupos com os mesmos elementos como iguais.'},
    {t:'num', q:'Quantos anagramas tem a palavra CAMINHO (7 letras distintas)?', ans:5040, hint:'7!', why:'P(7) = 7! = 5040.'},
    {t:'num', q:'Quantos grupos de 3 pessoas podem ser formados com 7 pessoas? C(7,3)', ans:35, hint:'7·6·5 / 3!  =  210 / 6', why:'C(7,3) = 7!/(3!·4!) = 35.'},
    {t:'num', q:'Quantos pódios (1º e 2º lugar) são possíveis com 5 corredores? A(5,2)', ans:20, hint:'5 · 4', why:'A ordem importa (1º ≠ 2º), escolhendo 2 entre 5: A(5,2) = 5·4 = 20.'},
    {t:'choice', q:'Sortear 3 pessoas entre 20 para ganharem o MESMO prêmio. Qual técnica?', o:['Combinação, C(20,3)','Arranjo, A(20,3)','Permutação de 20','Arranjo com repetição'], a:0, why:'Prêmios iguais: a ordem não importa. Se fossem 1º, 2º e 3º lugares (prêmios diferentes), seria arranjo.'}
  ]},
  { title:'Estudo de caso: torneio de xadrez',
    lesson:`<p><b>Cenário:</b> você organiza um torneio de xadrez com 8 jogadores: Alice, Bob, Carol, Lucas, Eva, Frank, Grace e Helena. É <b>eliminação simples</b>: quem perde sai. Pergunta: quantas partidas no total? E de quantas maneiras podemos formar os 4 jogos da primeira rodada, considerando a ordem dos pares?</p>
    <p><b>1) Total de partidas:</b> 4 (1ª rodada) + 2 (semifinais) + 1 (final) = <b>7</b>. Atalho: cada partida elimina exatamente 1 jogador e precisamos eliminar 7, então são <b>n − 1</b> partidas.</p>
    <p><b>2) Primeira rodada:</b> escolhemos os pares um a um. A ordem dentro do par não importa (Alice × Bob = Bob × Alice), então usamos <b>combinação</b> e multiplicamos (princípio multiplicativo):</p>
    <pre>Jogo 1: C(8,2) = 28
Jogo 2: C(6,2) = 15
Jogo 3: C(4,2) = 6
Jogo 4: C(2,2) = 1
Total: 28 · 15 · 6 · 1 = 2.520</pre>
    <div class="note"><b>Interpretação:</b> 2.520 é o número de <b>maneiras de organizar a primeira rodada</b> (e não o número de partidas). Aqui os 4 jogos são contados em sequência (jogo 1, 2, 3, 4). Se só importasse <b>quem enfrenta quem</b>, sem ordem entre os jogos, dividiríamos por 4! = 24, e o resultado seria <b>105</b>.</div>`,
    ch:[
    {t:'num', q:'Um hackathon de eliminação simples começa com 6 equipes (sobras avançam direto). Quantos duelos até sair a campeã?', ans:5, hint:'Cada duelo elimina uma equipe.', why:'Precisamos eliminar 5 equipes, então são 5 duelos (n − 1).'},
    PAIR_SEQ_GEN,
    PAIR_SEQ_GEN,
    PAIR_UNO_GEN,
    PAIR_UNO_GEN,
    {t:'choice', q:'Ao formar duelos, por que o par (Equipe A, Equipe B) é o mesmo que (B, A)?', o:['Quem enfrenta quem não depende da ordem em que os nomes são ditos','Porque A vem antes de B no alfabeto','Porque são sempre 2 equipes','Porque combinação dá um número maior'], a:0, why:'Dentro do duelo não há ordem, por isso usamos combinação C(n,2).'},
    {t:'choice', q:'Em um torneio de eliminação simples com n participantes, o número total de partidas é...', o:['n − 1','n','n / 2','n²'], a:0, why:'Cada partida elimina exatamente um participante, e é preciso eliminar n − 1.'},
    {t:'type', q:'Em Python, calcule quantos jogos há em uma liga de 10 times em que cada par joga uma vez: C(10,2).', pre:'py> ', tk:['math.comb','(','10',',','2',')'], nosp:true, rx:['^math\\.comb\\(\\s*10\\s*,\\s*2\\s*\\)$'], ex:'math.comb(10,2)', hint:'math.comb(n, 2)', why:'C(10,2) = 45 jogos.'}
  ]},
  { title:'Conjuntos e notação', grp:'Conjuntos matemáticos: notação e operações (Unidade 2 / Aula 1)', open:true,
    lesson:`<p><b>Conjunto</b> é uma coleção de elementos <b>distintos</b>, tratada como uma única entidade. Os elementos podem ser números, letras, objetos ou até outros conjuntos. <b>A ordem não importa e não há repetição.</b></p>
    <pre>Listagem        {0, 1, 2, 3, 4}
Vazio           ∅  ou  {}                (ex.: primos menores que 2)
Por propriedade {x | x é inteiro e x é par}
Pertinência     3 ∈ A   (3 pertence a A)     7 ∉ A  (não pertence)
Subconjunto     A ⊆ B   (todo elemento de A está em B)
Cardinalidade   |A|     (quantos elementos A tem)</pre>
    <div class="note"><b>Igualdade:</b> {1, 2, 2, 3} = {3, 2, 1} = {1, 2, 3}. Repetir ou trocar a ordem não muda o conjunto.<br>
    <b>Operações:</b> união A ∪ B, interseção A ∩ B, complemento A′ (veja as próximas missões).<br>
    <b>Em Python:</b> <code>A = {1, 2, 3}</code> cria um conjunto (<code>set</code>), e ele remove duplicatas sozinho.</div>
    <p><small>Indicações de estudo: Araujo et al. (2018), cap. 2; Rosen (2010), cap. 2.</small></p>`,
    ch:[
    {t:'choice', q:'Qual conjunto é IGUAL a {4, 7, 9}?', o:['{9, 4, 7, 7}','{4, 7}','{4, 7, 9, 10}','{4, 7, 8}'], a:0, why:'Ordem e repetição não importam: {9, 4, 7, 7} tem os mesmos elementos 4, 7 e 9.'},
    {t:'choice', q:'Qual é o conjunto dos números inteiros positivos menores que 1?', o:['∅','{0}','{1}','{−1}'], a:0, why:'Não existe inteiro positivo menor que 1, então o conjunto é vazio. Atenção: {0} não é vazio, tem um elemento (o zero).'},
    {t:'choice', q:'Qual notação por propriedade descreve os múltiplos de 5?', o:['{x | x é inteiro e x é múltiplo de 5}','{5}','{x | x < 5}','{5, 10}'], a:0, why:'A notação por propriedade descreve todos os elementos por uma regra, sem listá-los um a um.'},
    {t:'choice', q:'Seja A = {1, 3, 5}. Qual afirmação é verdadeira?', o:['3 ∈ A','2 ∈ A','5 ∉ A','{1} ∈ A'], a:0, why:'3 é elemento de A. Já {1} é um conjunto: vale {1} ⊆ A (subconjunto), mas não {1} ∈ A.'},
    {t:'choice', q:'Se A = {a, b} e B = {a, b, c, d}, qual afirmação é verdadeira?', o:['A ⊆ B','B ⊆ A','A = B','A ∩ B = ∅'], a:0, why:'Todo elemento de A (a e b) também está em B, então A é subconjunto de B.'},
    {t:'choice', q:'O conjunto vazio é subconjunto de...', o:['Todo conjunto','Apenas de conjuntos vazios','Nenhum conjunto','Só de conjuntos numéricos'], a:0, why:'Não há elemento do vazio fora de qualquer conjunto, então ∅ ⊆ A para todo A.'},
    CARD_GEN,
    CARD_GEN,
    SUBSET_GEN,
    {t:'choice', q:'Qual o resultado?', code:'A = {1, 2, 2, 3}\nprint(len(A))', o:['3','4','2','Erro'], a:0, why:'O set remove a duplicata: A = {1, 2, 3}, e len devolve a cardinalidade |A| = 3.'},
    {t:'type', q:'Em Python, crie o conjunto A com os elementos 1, 2 e 3.', pre:'py> ', tk:['A','=','{','1',',','2',',','3','}'], rx:['^A\\s*=\\s*\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\}$'], ex:'A = {1, 2, 3}', hint:'Chaves { } com elementos separados por vírgula.', why:'Em Python chaves com elementos criam um set. Cuidado: {} vazio cria um dicionário; para o conjunto vazio use set().'}
    ]},
  { title:'União, interseção, diferença e Δ', draw:12,
    lesson:`<p>Operações entre dois conjuntos (exemplo: A = {1, 2, 3} e B = {3, 4, 5}):</p>
    <pre>União             A ∪ B  = {1, 2, 3, 4, 5}   em A OU em B (ou nos dois)
Interseção        A ∩ B  = {3}               em A E em B
Diferença         A − B  = {1, 2}            em A, mas NÃO em B
Dif. simétrica    A Δ B  = {1, 2, 4, 5}      em exatamente UM dos dois</pre>
    <p><b>Tudo isso é a lógica que você já viu:</b></p>
    <pre>x ∈ A ∪ B   ⇔   x ∈ A  ∨  x ∈ B        (ou)
x ∈ A ∩ B   ⇔   x ∈ A  ∧  x ∈ B        (e)
x ∈ A − B   ⇔   x ∈ A  ∧  x ∉ B
x ∈ A Δ B   ⇔   ou exclusivo (xor)</pre>
    <div class="note"><b>Em Python:</b> <code>A | B</code> união, <code>A & B</code> interseção, <code>A - B</code> diferença, <code>A ^ B</code> diferença simétrica.<br>
    <b>Em SQL:</b> <code>UNION</code> (união), <code>INTERSECT</code> (interseção), <code>EXCEPT</code> (diferença; <code>MINUS</code> no Oracle).<br>
    <b>Contagem:</b> |A ∪ B| = |A| + |B| − |A ∩ B| (somar os dois conta duas vezes quem está nos dois).</div>`,
    ch:[
    SET_OP_GEN('union'), SET_OP_GEN('union'),
    SET_OP_GEN('inter'), SET_OP_GEN('inter'),
    SET_OP_GEN('diffAB'), SET_OP_GEN('diffBA'),
    SET_OP_GEN('sym'), SET_OP_GEN('sym'),
    IE_GEN, IE_GEN, IE_GEN,
    {t:'choice', q:'Qual operação entre conjuntos corresponde ao conectivo lógico ∧ (e)?', o:['Interseção (∩)','União (∪)','Diferença (−)','Complemento (′)'], a:0, why:'x ∈ A ∩ B significa x ∈ A e x ∈ B. A união corresponde ao ∨ e o complemento ao ~.'},
    {t:'choice', q:'A − B é sempre igual a B − A?', o:['Não: em geral são diferentes (só coincidem quando A = B, ambos ∅)','Sim, sempre','Só se A ⊆ B','Só se A ∩ B = ∅'], a:0, why:'Com A = {1, 2, 3} e B = {3, 4}: A − B = {1, 2}, mas B − A = {4}. A diferença NÃO é comutativa (diferente da união e da interseção).'},
    {t:'choice', q:'Qual o resultado?', code:'A = {1, 2, 3}\nB = {3, 4}\nprint(A & B)', o:['{3}','{1, 2, 3, 4}','{1, 2}','{1, 2, 4}'], a:0, why:'O operador & é a interseção: só o 3 está nos dois.'},
    {t:'choice', q:'Qual o resultado?', code:'A = {1, 2, 3}\nB = {3, 4}\nprint(A ^ B)', o:['{1, 2, 4}','{3}','{1, 2, 3, 4}','{1, 2}'], a:0, why:'O operador ^ é a diferença simétrica: elementos que estão em exatamente um dos conjuntos (o 3 está nos dois, então sai).'},
    {t:'choice', q:'Em SQL, qual operador devolve as linhas que aparecem nas DUAS consultas?', o:['INTERSECT','UNION','EXCEPT','ORDER BY'], a:0, why:'INTERSECT = interseção; UNION = união (sem duplicatas; UNION ALL mantém); EXCEPT = linhas da 1ª consulta que não estão na 2ª.'},
    {t:'choice', q:'Em SQL, qual operador devolve as linhas da 1ª consulta que NÃO aparecem na 2ª?', o:['EXCEPT','INTERSECT','UNION','GROUP BY'], a:0, why:'EXCEPT corresponde à diferença A − B (em Oracle, MINUS).'},
    {t:'type', q:'Em Python, escreva a interseção dos conjuntos A e B.', pre:'py> ', tk:['A','&','B'], rx:['^A\\s*&\\s*B$'], ex:'A & B', hint:'Operador & entre os dois conjuntos.', why:'A & B equivale a A.intersection(B).'},
    {t:'type', q:'Em Python, escreva a união dos conjuntos A e B.', pre:'py> ', tk:['A','|','B'], rx:['^A\\s*\\|\\s*B$'], ex:'A | B', hint:'Operador | entre os dois conjuntos.', why:'A | B equivale a A.union(B).'}
    ]},
  { title:'Complemento, universo e leis',
    lesson:`<p>O <b>complemento</b> de A em relação a um <b>universo</b> U é o conjunto dos elementos de U que não estão em A:</p>
    <pre>A′ = U − A</pre>
    <p>Exemplo: com U = {1, 2, 3, 4, 5, 6} e A = {2, 4, 6}, temos A′ = {1, 3, 5}. <b>Sem dizer quem é o universo U não existe complemento.</b></p>
    <p><b>Leis importantes:</b></p>
    <pre>A ∪ A′ = U          A ∩ A′ = ∅
A ∪ ∅ = A           A ∩ U = A
(A ∪ B)′ = A′ ∩ B′   (A ∩ B)′ = A′ ∪ B′     ← De Morgan, igual à da lógica
|A′| = |U| − |A|</pre>
    <div class="note"><b>Atenção a um detalhe do material:</b> ele diz que, com U = inteiros e A = {2, 4, 6}, o complemento é {1, 3, 5, 7, ...}. Isso está incompleto: o complemento de A nos inteiros inclui <b>todos</b> os inteiros menos 2, 4 e 6, ou seja, também 0, os negativos e números pares como 8 e 10.</div>`,
    ch:[
    SET_COMP_GEN, SET_COMP_GEN, SET_COMP_GEN,
    COMPN_GEN, COMPN_GEN,
    {t:'choice', q:'(A ∪ B)′ é igual a...', o:['A′ ∩ B′','A′ ∪ B′','A ∩ B','A − B'], a:0, why:'Lei de De Morgan para conjuntos: o complemento da união é a interseção dos complementos. É o mesmo padrão de ~(P ∨ Q) = ~P ∧ ~Q.'},
    {t:'choice', q:'Quanto vale A ∪ A′ (união de um conjunto com seu complemento)?', o:['U (o universo)','∅','A','A′'], a:0, why:'Todo elemento do universo está em A ou em A′. Já A ∩ A′ = ∅.'},
    {t:'choice', q:'Se A ⊆ B, então A ∪ B é igual a...', o:['B','A','∅','A ∩ B'], a:0, why:'Todo elemento de A já está em B, então juntar A com B não acrescenta nada: A ∪ B = B (e A ∩ B = A).'},
    {t:'choice', q:'Seja U = inteiros e A = {2, 4, 6}. Qual afirmação sobre A′ é correta?', o:['A′ tem todos os inteiros, exceto 2, 4 e 6 (inclui 0, negativos, 1, 3, 5, 7, 8, 9, 10, ...)','A′ = {1, 3, 5, 7, ...} (só os ímpares)','A′ = {2, 4, 6}','A′ = ∅'], a:0, why:'Complemento = tudo do universo que não está em A. O 8, por exemplo, não está em A, logo está em A′.'},
    {t:'type', q:'Em Python, calcule o complemento de A em relação ao universo U (conjuntos U e A).', pre:'py> ', tk:['U','-','A'], rx:['^U\\s*-\\s*A$'], ex:'U - A', hint:'Complemento = universo menos A.', why:'Em Python o complemento é a diferença U - A.'}
    ]},
  { title:'Conjuntos na prática: equipe de desenvolvedores',
    lesson:`<p><b>Cenário:</b> você gerencia um projeto e tem três conjuntos de desenvolvedores:</p>
    <pre>A (Java)   = {Alice, Bob, Carol, David, Emily}
B (Web)    = {Bob, Carol, David, Frank, Grace}
C (Python) = {Carol, David, Eve, Frank, Grace}</pre>
    <p><b>União:</b> A ∪ B ∪ C = {Alice, Bob, Carol, David, Emily, Frank, Grace, Eve}: 8 pessoas com pelo menos uma das habilidades.<br>
    <b>Interseção:</b> A ∩ B = {Bob, Carol, David}: quem conhece Java e Web.</p>
    <div class="note">Dica: monte uma tabela de <b>quantas áreas</b> cada pessoa domina. Isso responde "exatamente uma", "pelo menos duas" e "as três" sem confusão.</div>`,
    ch:[
    {t:'num', q:'Quantos desenvolvedores dominam as TRÊS áreas? (A ∩ B ∩ C)', ans:2, hint:'Quem aparece em A, em B e em C ao mesmo tempo?', why:'Carol e David estão nos três conjuntos: A ∩ B ∩ C = {Carol, David}.'},
    {t:'choice', q:'Quem conhece Java E Python? (A ∩ C)', o:['{Carol, David}','{Bob, Carol, David}','{Carol, David, Frank, Grace}','{Alice, Emily}'], a:0, why:'Em A e em C ao mesmo tempo: Carol e David.'},
    {t:'choice', q:'Quem conhece desenvolvimento web, mas NÃO Python? (B − C)', o:['{Bob}','{Eve}','{Frank, Grace}','{Bob, Eve}'], a:0, why:'B = {Bob, Carol, David, Frank, Grace}. Carol, David, Frank e Grace também estão em C, então sobra só o Bob.'},
    {t:'num', q:'Quantos desenvolvedores dominam EXATAMENTE uma área?', ans:3, hint:'Alice, Emily e Eve aparecem em um único conjunto.', why:'Alice e Emily só em A; Eve só em C. São 3.'},
    {t:'choice', q:'Quem conhece Java ou Python, mas NÃO web? ((A ∪ C) − B)', o:['{Alice, Emily, Eve}','{Alice, Emily}','{Eve}','{Alice, Bob, Emily, Eve}'], a:0, why:'A ∪ C = {Alice, Bob, Carol, David, Emily, Eve, Frank, Grace}. Tirando B (Bob, Carol, David, Frank, Grace) sobram Alice, Emily e Eve.'},
    {t:'choice', q:'Quem conhece exatamente UMA entre Java e web? (A Δ B)', o:['{Alice, Emily, Frank, Grace}','{Bob, Carol, David}','{Alice, Bob, Carol, David, Emily, Frank, Grace}','{Frank, Grace}'], a:0, why:'A − B = {Alice, Emily} e B − A = {Frank, Grace}. A diferença simétrica é a união dos dois.'},
    {t:'num', q:'Use |A ∪ B| = |A| + |B| − |A ∩ B| para contar quantos conhecem Java ou web.', ans:7, hint:'|A| = 5, |B| = 5, |A ∩ B| = 3', why:'5 + 5 − 3 = 7: Alice, Bob, Carol, David, Emily, Frank e Grace.'},
    {t:'num', q:'Quantos desenvolvedores dominam PELO MENOS duas áreas?', ans:5, hint:'Bob, Carol, David, Frank, Grace', why:'Bob (A,B), Carol (A,B,C), David (A,B,C), Frank (B,C) e Grace (B,C): 5 pessoas.'},
    {t:'num', q:'Combinatória + conjuntos: de quantas formas formar uma DUPLA (sem ordem) só com fluentes em Python? (|C| = 5)', ans:10, hint:'C(5,2)', why:'C(5,2) = 5·4/2 = 10. A cardinalidade do conjunto vira o n da combinação.'},
    {t:'type', q:'Em Python, escreva a interseção dos três conjuntos A, B e C.', pre:'py> ', tk:['A','&','B','&','C'], rx:['^A\\s*&\\s*B\\s*&\\s*C$'], ex:'A & B & C', hint:'Use & entre os três.', why:'A & B & C devolve {"Carol", "David"} se os conjuntos tiverem os nomes.'}
    ]},
  { title:'Exercícios do material: operações básicas', open:true,
    lesson:`<p>Aqui estão os <b>exercícios do material da aula</b>, adaptados para o jogo:</p>
    <pre>Exercício 01: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}  →  A ∪ B
Exercício 02: os mesmos A e B                      →  A ∩ B
Exercício 03: A = {1, 2, 3, 4, 5}, B = {3, 4, 5, 6, 7}  →  A − B
Exercício 04: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}  →  A Δ B</pre>
    <div class="note">Para a diferença simétrica: calcule A − B, depois B − A, e una os dois resultados.</div>`,
    ch:[
    {t:'choice', q:'Exercício 01: A = {1, 2, 3, 4} e B = {3, 4, 5, 6}. Qual é A ∪ B?', o:['{1, 2, 3, 4, 5, 6}','{3, 4}','{1, 2, 5, 6}','{1, 2, 3, 4, 3, 4, 5, 6}'], a:0, why:'Combinamos os elementos de A e B, sem repetir: {1, 2, 3, 4, 5, 6}.'},
    {t:'choice', q:'Exercício 02: com os mesmos A e B, qual é A ∩ B?', o:['{3, 4}','{1, 2, 3, 4, 5, 6}','{1, 2}','{5, 6}'], a:0, why:'Os elementos comuns são 3 e 4.'},
    {t:'choice', q:'Exercício 03: A = {1, 2, 3, 4, 5} e B = {3, 4, 5, 6, 7}. Qual é A − B?', o:['{1, 2}','{6, 7}','{3, 4, 5}','{1, 2, 6, 7}'], a:0, why:'Elementos de A que não estão em B: 1 e 2.'},
    {t:'choice', q:'Exercício 04: com A = {1, 2, 3, 4} e B = {3, 4, 5, 6}, qual é A Δ B?', o:['{1, 2, 5, 6}','{3, 4}','{1, 2, 3, 4, 5, 6}','{1, 2}'], a:0, why:'A − B = {1, 2} e B − A = {5, 6}. A união dos dois é {1, 2, 5, 6}.'},
    {t:'num', q:'Estudo de caso: quantos desenvolvedores existem em A ∪ B ∪ C (Java, web ou Python)?', ans:8, hint:'Alice, Bob, Carol, David, Emily, Frank, Grace, Eve', why:'A ∪ B ∪ C = {Alice, Bob, Carol, David, Emily, Frank, Grace, Eve}: 8 pessoas.'},
    {t:'choice', q:'Estudo de caso: quem conhece Java E desenvolvimento web? (A ∩ B)', o:['{Bob, Carol, David}','{Alice, Emily}','{Carol, David}','{Frank, Grace}'], a:0, why:'Bob, Carol e David estão em A e em B.'}
    ]},
  { title:'Descrevendo conjuntos e pertinência', grp:'Teoria dos conjuntos (Unidade 2 / Aula 2)', open:true, draw:12,
    lesson:`<p>Conjunto é uma coleção <b>não ordenada</b> de objetos relacionados por alguma propriedade. Usamos letras maiúsculas (A, B, C...). Há <b>três modos</b> de descrever um conjunto:</p>
    <pre>1) Listando os elementos       A = {verde, amarelo, azul, branco}   (finitos e pequenos)
2) Indicando um padrão          B = {2, 4, 6, ...}                    (infinito: pares positivos)
3) Pela propriedade             C = {x | x é inteiro e 4 < x ≤ 9} = {5, 6, 7, 8, 9}</pre>
    <p>A propriedade característica é o modo <b>mais usual</b>, porque listar tudo é inviável para conjuntos enormes ou infinitos.</p>
    <p><b>Diagrama de Venn:</b> cada conjunto é um círculo, com os elementos listados dentro dele (os círculos podem se cruzar).</p>
    <pre>Pertinência        verde ∈ A    (pertence)      vermelho ∉ A   (não pertence)
Cardinalidade      |A| = 4      |C| = 5         (nº de elementos)
Finito / infinito  finito: |A| é um número inteiro; infinito: caso contrário
Vazio              ∅  ou  {}    |∅| = 0</pre>
    <div class="note"><b>Cuidado:</b> no "<b>4 &lt; x ≤ 9</b>", o "&lt;" <b>exclui</b> o 4 e o "≤" <b>inclui</b> o 9. E {∅} <b>não</b> é vazio: tem um elemento (o conjunto vazio).<br>
    <b>Em Python:</b> <code>{x for x in range(1, 20) if x % 5 == 0}</code> é a propriedade escrita em código.</div>
    <p><small>Base: Ferreira (2001); Novaes (2014) sobre os diagramas de Venn.</small></p>`,
    ch:[
    PROP_GEN, PROP_GEN, PROP_GEN, PROP_CARD_GEN, PROP_CARD_GEN, PROP_CARD_GEN,
    {t:'choice', q:'Qual é a maneira mais usual (e prática para conjuntos muito grandes ou infinitos) de descrever um conjunto?', o:['Escrever a propriedade que caracteriza os elementos','Listar todos os elementos','Desenhar todos os elementos à mão','Contar os elementos'], a:0, why:'Listar tudo é inviável para conjuntos enormes ou infinitos; a propriedade característica descreve todos de uma vez.'},
    {t:'choice', q:'O conjunto B = {3, 6, 9, ...} é descrito por...', o:['Um padrão nos primeiros elementos, e é infinito','Uma lista completa, e é finito','A propriedade x < 3','Nenhum dos três modos'], a:0, why:'As reticências indicam que o padrão (múltiplos positivos de 3) continua para sempre: conjunto infinito.'},
    {t:'choice', q:'Sendo L = {Python, Java, C, Go}, qual afirmação é verdadeira?', o:['Rust ∉ L','Java ∉ L','Python ⊆ L','{Go} ∈ L'], a:0, why:'Rust não está em L. Java ∈ L. Python é um elemento (não conjunto), então não se usa ⊆. {Go} é um conjunto, e não elemento de L.'},
    {t:'choice', q:'Qual destes é o conjunto VAZIO?', o:['{x | x é inteiro e 5 < x < 6}','{0}','{∅}','{x | x é inteiro e 5 ≤ x < 6}'], a:0, why:'Não há inteiro estritamente entre 5 e 6. {0} tem o elemento 0, {∅} tem um elemento (o vazio), e a última opção contém o 5.'},
    {t:'choice', q:'Qual destes conjuntos é INFINITO?', o:['Os números naturais','Os dias da semana','Os dígitos de 0 a 9','As letras do alfabeto'], a:0, why:'Os naturais não têm último elemento. Os outros são finitos.'},
    {t:'choice', q:'Em um diagrama de Venn, cada conjunto é representado por...', o:['Um círculo (ou elipse) com seus elementos dentro','Uma tabela de duas colunas','Uma seta entre elementos','Um número só'], a:0, why:'Os círculos podem se cruzar: a região comum representa a interseção.'},
    {t:'choice', q:'Qual o resultado?', code:'print({x for x in range(1, 20) if x % 5 == 0})', o:['{5, 10, 15}','{5, 10, 15, 20}','{1, 5, 10, 15}','{0, 5, 10, 15}'], a:0, why:'range(1, 20) vai de 1 a 19 (o 20 fica de fora). Os múltiplos de 5 nesse intervalo são 5, 10 e 15.'}
    ]},
  { title:'Conjuntos numéricos', draw:10,
    lesson:`<p>Conjuntos numéricos padrão:</p>
    <pre>N  naturais      0, 1, 2, 3, ...
Z  inteiros      ..., −2, −1, 0, 1, 2, ...     (naturais + negativos)
Q  racionais     frações e dízimas periódicas   (½, −⅔, 0,25, 0,666...)
I  irracionais   π, √2, √3, −√5, ...            (dízimas NÃO periódicas)
R  reais         Q ∪ I</pre>
    <pre>N ⊂ Z ⊂ Q ⊂ R        I ⊂ R        Q ∩ I = ∅</pre>
    <div class="note"><b>Notas:</b> neste material o <b>0 pertence a N</b>. Os racionais incluem todos os inteiros (inclusive negativos) e as frações. Raízes <b>exatas</b> são racionais (√49 = 7); raízes <b>não exatas</b> (√2) são irracionais.<br>
    <b>Computação:</b> o computador só guarda números em ponto flutuante binário, uma aproximação. Por isso, em Python, <code>0.1 + 0.2 == 0.3</code> é <code>False</code> (o resultado é 0.30000000000000004). Para comparar, use <code>math.isclose</code>.</div>`,
    ch:[
    NUMSET_GEN, NUMSET_GEN, NUMSET_GEN, NUMSET_GEN, NUMSET_GEN, NUMSET_GEN,
    {t:'choice', q:'Qual afirmação é verdadeira?', o:['N ⊂ Z ⊂ Q ⊂ R','I ⊂ Q','Z ⊂ N','Q ∩ I ≠ ∅'], a:0, why:'Cada conjunto está contido no próximo. Os irracionais não estão em Q (Q ∩ I = ∅), e Z não cabe em N porque tem negativos.'},
    {t:'choice', q:'Qual destes números é IRRACIONAL?', o:['√2','√9','0,25','1/3'], a:0, why:'√9 = 3, 0,25 = 1/4 e 1/3 são racionais. √2 é raiz não exata: dízima não periódica.'},
    {t:'choice', q:'A dízima periódica 0,333... é um número...', o:['Racional (1/3)','Irracional','Natural','Inteiro'], a:0, why:'Dízimas periódicas sempre podem ser escritas como fração: são racionais. Irracionais são as dízimas NÃO periódicas.'},
    {t:'choice', q:'Neste material, o número 0 pertence ao conjunto N dos naturais?', o:['Sim: os naturais começam em 0','Não: começam em 1','Só se for positivo','Depende do número'], a:0, why:'Aqui N = {0, 1, 2, 3, ...}. (Alguns livros começam em 1: confira a convenção do seu material.)'},
    {t:'choice', q:'O número −5 pertence a N? E a Z?', o:['Não pertence a N, mas pertence a Z','Pertence a N e a Z','Pertence só a Q','Pertence só a I'], a:0, why:'Os naturais não têm negativos. −5 é inteiro (Z) e, como N ⊂ Z ⊂ Q, também é racional.'},
    {t:'choice', q:'O conjunto dos reais R é a união de quais conjuntos?', o:['Q ∪ I (racionais e irracionais)','N ∪ Z','Q ∩ I','Z ∪ N'], a:0, why:'Todo real é racional ou irracional, e nenhum é os dois ao mesmo tempo.'},
    {t:'choice', q:'Qual o resultado?', code:'print(0.1 + 0.2 == 0.3)', o:['False','True','Erro','None'], a:0, why:'Ponto flutuante binário não representa 0,1 e 0,2 exatamente: a soma dá 0.30000000000000004. Para comparar use math.isclose(0.1 + 0.2, 0.3).'}
    ]},
  { title:'Quantificadores: ∀ e ∃', draw:12,
    lesson:`<p>Algumas afirmações envolvem <b>quantos</b> objetos têm uma propriedade. Para elas usamos <b>quantificadores</b>:</p>
    <pre>∀  universal    "para todo", "qualquer que seja"     ∀ x ∈ A, afirmação sobre x
∃  existencial  "existe", "há"                       ∃ x ∈ A, afirmação sobre x</pre>
    <p>Exemplos: "Todo inteiro é par ou ímpar" → <code>∀ x ∈ Z, x é par ou x é ímpar</code>. "Existe um natural primo e par" → <code>∃ x ∈ N, x é primo e par</code> (o número 2).</p>
    <div class="note"><b>Como provar ou refutar:</b><br>
    • Para <b>refutar um ∀</b>, basta um <b>contraexemplo</b>.<br>
    • Para <b>provar um ∃</b>, basta um <b>exemplo</b> (uma testemunha).<br>
    • <b>Negação:</b> ~(∀ x, P) = ∃ x, ~P &nbsp;e&nbsp; ~(∃ x, P) = ∀ x, ~P.<br>
    • <b>Em Python:</b> <code>all(...)</code> é o ∀ e <code>any(...)</code> é o ∃.</div>`,
    ch:[
    QUANT_GEN, QUANT_GEN, QUANT_GEN, QUANT_GEN, QUANT_GEN, QUANT_GEN,
    {t:'choice', q:'Qual é a tradução simbólica de "Existe um servidor offline" (S é o conjunto dos servidores)?', o:['∃ x ∈ S, x está offline','∀ x ∈ S, x está offline','∃ x ∈ S, x está online','∀ x ∈ S, x está online'], a:0, why:'"Existe" é o quantificador existencial ∃, com a propriedade "estar offline".'},
    {t:'choice', q:'Qual é a tradução simbólica de "Todo aluno da turma T tem matrícula"?', o:['∀ x ∈ T, x tem matrícula','∃ x ∈ T, x tem matrícula','∀ x ∈ T, x não tem matrícula','∃ x ∈ T, x não tem matrícula'], a:0, why:'"Todo" é o quantificador universal ∀.'},
    {t:'choice', q:'Qual é a negação de "Todo x em A é par"?', o:['Existe x em A que não é par','Todo x em A é ímpar','Nenhum x em A é par','Existe x em A que é par'], a:0, why:'Negar "todos" é achar um contraexemplo: ~(∀ x, P) = ∃ x, ~P. "Todos ímpares" é forte demais.'},
    {t:'choice', q:'Qual é a negação de "Existe x em A com x > 10"?', o:['Todo x em A satisfaz x ≤ 10','Existe x em A com x ≤ 10','Todo x em A satisfaz x > 10','Nenhum x existe'], a:0, why:'~(∃ x, P) = ∀ x, ~P: se não existe nenhum maior que 10, todos são ≤ 10.'},
    {t:'choice', q:'Para mostrar que "∀ x ∈ N, x² > x" é FALSA, basta...', o:['Um contraexemplo, como x = 0 (0² = 0, que não é maior que 0)','Verificar x = 5','Provar para todos os naturais','Mostrar um exemplo verdadeiro'], a:0, why:'Um único caso que falha derruba um ∀. Exemplos verdadeiros nunca provam um ∀.'},
    {t:'choice', q:'Qual o resultado?', code:'A = [2, 4, 7]\nprint(all(x % 2 == 0 for x in A))', o:['False','True','[2, 4]','Erro'], a:0, why:'all() é o ∀: o 7 é um contraexemplo (não é par), então o resultado é False.'},
    {t:'choice', q:'Qual o resultado?', code:'A = [2, 4, 7]\nprint(any(x > 6 for x in A))', o:['True','False','7','Erro'], a:0, why:'any() é o ∃: o 7 é maior que 6, então existe pelo menos um. Resultado True.'},
    {t:'type', q:'Em Python, expresse "∀ x ∈ A, x é par" (A é uma lista).', pre:'py> ', tk:['all','(','x % 2 == 0','for','x','in','A',')'], rx:['^all\\s*\\(\\s*x\\s*%\\s*2\\s*==\\s*0\\s+for\\s+x\\s+in\\s+A\\s*\\)$'], ex:'all(x % 2 == 0 for x in A)', hint:'all( condição for x in A )', why:'all() devolve True só se TODOS os elementos satisfazem a condição.'},
    {t:'type', q:'Em Python, expresse "∃ x ∈ A, x > 10".', pre:'py> ', tk:['any','(','x > 10','for','x','in','A',')'], rx:['^any\\s*\\(\\s*x\\s*>\\s*10\\s+for\\s+x\\s+in\\s+A\\s*\\)$'], ex:'any(x > 10 for x in A)', hint:'any( condição for x in A )', why:'any() devolve True se pelo menos um elemento satisfaz a condição.'}
    ]},
  { title:'Subconjuntos e o número 2ⁿ', draw:12,
    lesson:`<p><b>A é subconjunto de B</b> (A ⊆ B) se, e somente se, todo elemento de A também está em B. Se, além disso, A ≠ B, é <b>subconjunto próprio</b> (A ⊂ B).</p>
    <div class="note"><b>∈ não é ⊆!</b> ∈ liga um <b>elemento</b> a um conjunto (7 ∈ A). ⊆ liga <b>dois conjuntos</b> ({5, 11} ⊆ A). Não podem ser trocados.</div>
    <p><b>Quantos subconjuntos?</b> Para A = {a, b, c}: por tamanho 0, 1, 2, 3 são 1 + 3 + 3 + 1 = 8. Para 4 elementos: 1 + 4 + 6 + 4 + 1 = 16. Em geral:</p>
    <pre>Teorema:  nº de subconjuntos de A  =  2^|A|

Por tamanho k:  C(n,k)      e      C(n,0) + C(n,1) + ... + C(n,n) = 2^n
|A| = 10  →  1.024            |A| = 20  →  1.048.576</pre>
    <p><b>Por que 2ⁿ?</b> Cada elemento tem 2 escolhas (entra ou não entra no subconjunto): 2 · 2 · ... · 2.</p>
    <div class="note"><b>Como listar todos (n = 20)?</b> Com <b>máscara de bits</b>: percorra os números de 0 a 2ⁿ − 1; em cada um, o bit i ligado significa "o elemento i está no subconjunto". Em Python: <code>for m in range(2 ** n)</code>. Isso é como gerar todas as configurações de ligar e desligar opções num app.</div>
    <p><small>Observação: o conjunto vazio e o próprio A também são subconjuntos de A. {a, b} e {b, a} são o mesmo subconjunto.</small></p>`,
    ch:[
    SUB_GEN, SUB_GEN, SUB_GEN,
    SUBSET_APP_GEN, SUBSET_APP_GEN,
    SUB_K_GEN, SUB_K_GEN, SUB_K_GEN,
    {t:'choice', q:'Seja A = {5, 7, 9, 11, 13}. Qual afirmação é verdadeira?', o:['{7, 9} ⊆ A','{7, 9} ∈ A','7 ⊆ A','A ∈ A'], a:0, why:'{7, 9} é um conjunto cujos elementos estão em A: subconjunto (⊆). Já 7 é elemento (7 ∈ A), e não subconjunto.'},
    {t:'bug', q:'Seja A = {1, 2, 3}. Clique na afirmação FALSA.', code:['∅ ⊆ A','{1, 2} ⊆ A','2 ⊆ A','A ⊆ A'], a:2, why:'2 é um elemento: o correto é 2 ∈ A. Já ∅ ⊆ A e A ⊆ A são sempre verdadeiras.'},
    {t:'num', q:'Um conjunto tem 20 elementos. Quantos subconjuntos ele possui?', ans:1048576, hint:'2^20', why:'2^20 = 1.048.576. Listar um a um à mão é inviável, mas para o computador (um laço de 0 a 2^20 − 1) é rápido.'},
    {t:'choice', q:'Que estratégia usar para listar, um a um, todos os subconjuntos de um conjunto com 20 elementos?', o:['Percorrer os números de 0 a 2^20 − 1 e, em cada um, incluir os elementos cujos bits estão ligados','Escrever todos à mão','Usar só C(20,10)','Não é possível listá-los'], a:0, why:'Máscara de bits: cada número binário de 20 dígitos é exatamente um subconjunto. São pouco mais de 1 milhão de iterações.'},
    {t:'choice', q:'Quantas linhas imprime este código?', code:'for m in range(2 ** 4):\n    print(m)', o:['16','8','4','15'], a:0, why:'range(2 ** 4) vai de 0 a 15: 16 valores, um para cada subconjunto de um conjunto com 4 elementos.'},
    {t:'num', q:'Some C(4,0) + C(4,1) + C(4,2) + C(4,3) + C(4,4). Esse total é o número de subconjuntos de um conjunto com 4 elementos.', ans:16, hint:'1 + 4 + 6 + 4 + 1', why:'1 + 4 + 6 + 4 + 1 = 16 = 2^4. Cada C(4,k) conta os subconjuntos com k elementos.'},
    {t:'type', q:'Em Python, escreva o número de subconjuntos de um conjunto A (use len).', pre:'py> ', tk:['2','**','len','(','A',')'], rx:['^2\\s*\\*\\*\\s*len\\s*\\(\\s*A\\s*\\)$'], ex:'2 ** len(A)', hint:'2 elevado à cardinalidade de A.', why:'len(A) é |A|. Então 2 ** len(A) = 2^|A|.'}
    ]},
  { title:'Operações e cardinalidade', grp:'Álgebra de conjuntos (Unidade 2 / Aula 3)', open:true, draw:10,
    lesson:`<p>As operações mais fundamentais são a <b>união</b> e a <b>interseção</b>:</p>
    <pre>A ∪ B = { x | x ∈ A ou x ∈ B }      (elementos de A, de B, ou dos dois)
A ∩ B = { x | x ∈ A e x ∈ B }       (elementos comuns; pode ser ∅)
A − B = { x | x ∈ A e x ∉ B }       (diferença)
A Δ B = (A − B) ∪ (B − A)           (diferença simétrica)</pre>
    <p><b>Exemplo:</b> A = {10, 11, 12, 13, 14, 15} e B = {13, 14, 15, 16, 17, 18, 19}.<br>
    A ∪ B = {10, ..., 19} e A ∩ B = {13, 14, 15}. Elementos nos dois conjuntos são contados <b>uma única vez</b> na união.<br>
    |A| = 6, |B| = 7, |A ∩ B| = 3 e |A ∪ B| = 10.</p>
    <pre>|A ∪ B| = |A| + |B| − |A ∩ B|          (inclusão-exclusão)
|A − B| = |A| − |A ∩ B|
|A Δ B| = |A| + |B| − 2·|A ∩ B|</pre>
    <div class="note"><b>Diagrama de Venn:</b> A ∪ B é toda a região dos dois círculos; A ∩ B é só a região onde eles se cruzam; A Δ B é a união sem a região do cruzamento.<br>
    <b>Outro exemplo:</b> A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7} → A − B = {1, 2, 3}, B − A = {6, 7}, A Δ B = {1, 2, 3, 6, 7}.</div>
    <p><small>Base: Lipschutz e Lipson (2013), cap. 1; Araujo et al. (2018), cap. 1.</small></p>`,
    ch:[
    RANGE_GEN('union'), RANGE_GEN('union'), RANGE_GEN('inter'), RANGE_GEN('inter'),
    RANGE_GEN('diffAB'), RANGE_GEN('diffAB'), RANGE_GEN('sym'), RANGE_GEN('sym'),
    SYMCARD_GEN, SYMCARD_GEN,
    {t:'choice', q:'Quando A e B são disjuntos (A ∩ B = ∅), quanto vale |A ∪ B|?', o:['|A| + |B|','|A| − |B|','|A| · |B|','|A ∩ B|'], a:0, why:'Sem elementos em comum, nada é contado duas vezes: |A ∪ B| = |A| + |B| − 0.'},
    {t:'choice', q:'Se A ⊆ B, quanto valem A ∪ B e A ∩ B?', o:['A ∪ B = B e A ∩ B = A','A ∪ B = A e A ∩ B = B','Os dois são ∅','Os dois são A'], a:0, why:'Todo elemento de A já está em B: juntar dá B, e o que é comum aos dois é A.'},
    {t:'choice', q:'No diagrama de Venn de dois círculos, qual região representa A Δ B?', o:['Os dois círculos, exceto a região onde se cruzam','Somente a região do cruzamento','Só o círculo A','Todo o retângulo'], a:0, why:'A Δ B reúne o que está em exatamente um dos conjuntos: (A − B) e (B − A), sem o cruzamento.'},
    {t:'choice', q:'Qual das fórmulas está CORRETA?', o:['|A ∪ B| = |A| + |B| − |A ∩ B|','|A ∪ B| = |A| + |B| + |A ∩ B|','|A ∪ B| = |A| · |B|','|A ∪ B| = |A| − |B|'], a:0, why:'Somar |A| e |B| conta o cruzamento duas vezes, então subtraímos |A ∩ B| uma vez.'}
    ]},
  { title:'Problemas com dois conjuntos (Venn)', draw:10,
    lesson:`<p>Problemas de pesquisa ("quantos fazem X, quantos fazem Y e quantos fazem os dois") se resolvem com um <b>diagrama de Venn</b> e um roteiro:</p>
    <pre>1) Comece SEMPRE pela interseção (quem está nos dois).
2) Só A = |A| − interseção.     Só B = |B| − interseção.
3) Em pelo menos um = só A + interseção + só B.
4) Em nenhum = total − (em pelo menos um).</pre>
    <p><b>Exemplo (idiomas):</b> 150 estudam inglês, 95 espanhol e 30 os dois. Só inglês = 150 − 30 = <b>120</b>; só espanhol = 95 − 30 = <b>65</b>; apenas um idioma = 120 + 65 = <b>185</b>; inglês ou espanhol = 120 + 30 + 65 = <b>215</b>.</p>
    <p><b>Quando a interseção é a incógnita (X):</b> 500 pessoas, 300 gostam de futebol, 280 de basquete e 50 de nenhum. Equação: (300 − X) + X + (280 − X) + 50 = 500 → 630 − X = 500 → X = <b>130</b>.</p>
    <div class="note">Cada termo da equação é uma <b>região</b> do diagrama: (300 − X) é "só futebol", (280 − X) é "só basquete", X é "os dois" e 50 é "nenhum". A soma de todas as regiões dá o total.</div>`,
    ch:[
    TWO_GEN, TWO_GEN, TWO_GEN, TWO_GEN, TWO_GEN, TWO_GEN, TWO_GEN, TWO_GEN,
    {t:'choice', q:'Qual deve ser o PRIMEIRO passo ao resolver um problema de Venn com dois conjuntos?', o:['Descobrir a interseção (quem está nos dois)','Somar todos os números do enunciado','Calcular só o conjunto B','Dividir o total por 2'], a:0, why:'A interseção entra nas contas de todas as outras regiões: só A = |A| − interseção, só B = |B| − interseção.'},
    {t:'choice', q:'Na equação (a − X) + X + (b − X) + n = T, o que representa o termo (a − X)?', o:['Quem pertence somente ao conjunto A','Quem pertence aos dois conjuntos','Quem não pertence a nenhum','O total de pessoas'], a:0, why:'Dos a elementos de A, tiramos os X que também estão em B: sobram os que são só de A.'},
    {t:'choice', q:'Como calcular quantos elementos NÃO estão em nenhum dos dois conjuntos?', o:['Total − |A ∪ B|','|A| + |B|','|A ∩ B| − Total','|A| − |B|'], a:0, why:'Tudo o que está fora da união (a região fora dos círculos, dentro do retângulo).'}
    ]},
  { title:'Problemas com três conjuntos (Venn)', draw:8,
    lesson:`<p>Com <b>três conjuntos</b> o diagrama tem 7 regiões. O roteiro é o mesmo, de dentro para fora:</p>
    <pre>1) Comece pelo centro: A ∩ B ∩ C.
2) Só A∩B = |A∩B| − centro     (idem para B∩C e A∩C).
3) Só A = |A| − (só A∩B) − (só A∩C) − centro   (idem para B e C).
4) Some as regiões conforme a pergunta.</pre>
    <p><b>Exemplo (jornais):</b> 600 leitores; A = 300, B = 220, C = 150; A∩B = 100, B∩C = 80, A∩C = 50; os três = 20.<br>
    Só A∩B = 80, só B∩C = 60, só A∩C = 30. Só A = 300 − 80 − 30 − 20 = <b>170</b>, só B = 220 − 80 − 60 − 20 = <b>60</b>, só C = 150 − 30 − 60 − 20 = <b>40</b>.<br>
    Apenas 1 jornal: 170 + 60 + 40 = <b>270</b>. Apenas 2: 80 + 30 + 60 = <b>170</b>. Pelo menos um (A, B ou C): 270 + 170 + 20 = <b>460</b>. Nenhum: 600 − 460 = <b>140</b>.</p>
    <div class="note"><b>Fórmula equivalente (inclusão-exclusão):</b><br>
    |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|<br>
    Conferindo: 300 + 220 + 150 − 100 − 50 − 80 + 20 = 460.</div>`,
    ch:[
    THREE_GEN, THREE_GEN, THREE_GEN, THREE_GEN, THREE_GEN, THREE_GEN, THREE_GEN, THREE_GEN,
    {t:'choice', q:'Qual é a fórmula da inclusão-exclusão para três conjuntos?', o:['|A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|','|A| + |B| + |C| − |A∩B∩C|','|A| + |B| + |C| + |A∩B| + |A∩C| + |B∩C|','|A| · |B| · |C|'], a:0, why:'Soma os conjuntos, subtrai as interseções duas a duas (contadas em excesso) e soma de volta a interseção tripla.'},
    {t:'choice', q:'Na soma |A| + |B| + |C|, quantas vezes é contada uma pessoa que está nos TRÊS conjuntos?', o:['3 vezes','1 vez','2 vezes','Nenhuma'], a:0, why:'Ela aparece em A, em B e em C. Subtraindo os três pares (−3) ela fica com 0, e somando a interseção tripla (+1) fica com 1: contada exatamente uma vez.'}
    ]},
  { title:'Caso: comandos de busca em dois bancos', draw:8,
    lesson:`<p><b>Cenário:</b> um app de celular tem comandos de busca que consultam o <b>Banco A</b>, o <b>Banco B</b> ou os <b>dois</b>. Há 60 comandos distintos no total, 20 buscam no Banco A e 12 buscam nos dois. Quantos buscam no Banco B?</p>
    <pre>|A ∪ B| = |A| + |B| − |A ∩ B|
60 = 20 + |B| − 12   →   |B| = 60 − 20 + 12 = 52

Só A = 20 − 12 = 8        Só B = 60 − (12 + 8) = 40        Os dois = 12</pre>
    <div class="note"><b>Em SQL:</b> <code>A UNION B</code> remove duplicatas (|A ∪ B|); <code>A UNION ALL B</code> mantém tudo (|A| + |B|); <code>A INTERSECT B</code> é |A ∩ B|; <code>A EXCEPT B</code> é |A − B|. Os diagramas ajudam a apresentar e discutir o problema com a equipe pelo poder de síntese.</div>`,
    ch:[
    DB_GEN, DB_GEN, DB_GEN, DB_GEN, DB_GEN, DB_GEN, DB_GEN, DB_GEN,
    {t:'choice', q:'Qual a diferença de linhas entre UNION e UNION ALL quando as duas consultas têm linhas idênticas?', o:['UNION remove as duplicatas; UNION ALL as mantém','UNION ALL remove as duplicatas; UNION as mantém','Nenhuma diferença','UNION só funciona sem interseção'], a:0, why:'UNION = união de conjuntos (cada linha uma vez). UNION ALL empilha tudo e é mais rápido por não precisar eliminar duplicatas.'},
    {t:'choice', q:'Por que os diagramas de Venn são recomendados para apresentar um problema de conjuntos a uma equipe?', o:['Porque sintetizam as regiões e os números em uma imagem simples','Porque substituem qualquer cálculo','Porque funcionam só com números pares','Porque evitam usar a interseção'], a:0, why:'O diagrama mostra de uma vez quem está só em A, só em B e nos dois, facilitando a conversa sobre a decisão.'}
    ]},
  { title:'Exercícios do material: diagramas de Venn', open:true,
    lesson:`<p>Os exemplos resolvidos do material, em formato de desafio:</p>
    <pre>Exemplo 1 (idiomas): 150 inglês, 95 espanhol, 30 os dois
Exemplo 2 (esportes): 500 pessoas; 300 futebol, 280 basquete, 50 nenhum
Exemplo 3 (jornais): 600 leitores; A 300, B 220, C 150; A∩B 100, B∩C 80, A∩C 50; os três 20
Caso (bancos): 60 comandos; 20 no banco A; 12 nos dois</pre>
    <div class="note">Dica: sempre comece pela interseção e use os diagramas.</div>`,
    ch:[
    {t:'num', q:'Exemplo 1 (idiomas): 150 estudam inglês, 95 espanhol e 30 os dois. Quantos estudam SOMENTE inglês?', ans:120, hint:'150 − 30', why:'Só inglês = 150 − 30 = 120.'},
    {t:'num', q:'Exemplo 1 (idiomas): quantos estudam apenas UM idioma?', ans:185, hint:'Só inglês + só espanhol = 120 + 65', why:'Só espanhol = 95 − 30 = 65. Apenas um idioma: 120 + 65 = 185.'},
    {t:'num', q:'Exemplo 1 (idiomas): quantos estudam inglês OU espanhol?', ans:215, hint:'120 + 30 + 65', why:'120 (só inglês) + 30 (os dois) + 65 (só espanhol) = 215. Também: 150 + 95 − 30 = 215.'},
    {t:'num', q:'Exemplo 2 (esportes): 500 pessoas; 300 gostam de futebol, 280 de basquete e 50 de nenhum dos dois. Quantas gostam dos dois?', ans:130, hint:'(300 − X) + X + (280 − X) + 50 = 500', why:'630 − X = 500, logo X = 130. (Só futebol: 170; só basquete: 150; os dois: 130; nenhum: 50 = 500.)'},
    {t:'num', q:'Exemplo 3 (jornais): quantos leitores leem APENAS UM jornal? (A 300, B 220, C 150; A∩B 100, B∩C 80, A∩C 50; os três 20)', ans:270, hint:'Só A = 170, só B = 60, só C = 40', why:'170 + 60 + 40 = 270.'},
    {t:'num', q:'Exemplo 3 (jornais): quantos leem EXATAMENTE DOIS jornais?', ans:170, hint:'80 + 30 + 60', why:'Só A∩B = 100 − 20 = 80; só A∩C = 50 − 20 = 30; só B∩C = 80 − 20 = 60. Soma: 170.'},
    {t:'num', q:'Exemplo 3 (jornais): quantos leem o jornal A, B ou C (pelo menos um)?', ans:460, hint:'300 + 220 + 150 − 100 − 50 − 80 + 20', why:'Pela inclusão-exclusão ou somando as 7 regiões: 460.'},
    {t:'num', q:'Exemplo 3 (jornais): e quantos dos 600 leitores NÃO leem nenhum dos três?', ans:140, hint:'600 − 460', why:'600 − 460 = 140.'},
    {t:'num', q:'Caso dos bancos: 60 comandos distintos, 20 buscam no banco A e 12 nos dois. Quantos buscam no banco B?', ans:52, hint:'60 = 20 + |B| − 12', why:'|B| = 60 − 20 + 12 = 52.'},
    {t:'num', q:'Caso dos bancos: quantos comandos buscam APENAS no banco B?', ans:40, hint:'60 − 20', why:'Quem não busca em A busca só em B: 60 − 20 = 40.'}
    ]},
  { title:'Atividade 1: identificando proposições', grp:'Aula-atividade da faculdade (Teleaula 1 · Unidade 1)', open:true,
    lesson:`<p>Estas missões trazem as <b>questões da aula-atividade</b> da disciplina (Teleaula 1, Unidade 1: Explorando a Lógica Matemática), adaptadas para o jogo. Aqui as perguntas seguem o enunciado da faculdade.</p>
    <p><b>Exercício 1:</b> classifique cada sentença como <b>proposição verdadeira</b>, <b>proposição falsa</b> ou <b>não proposição</b>.</p>
    <div class="note"><b>Lembrete:</b> proposição é uma frase declarativa com valor lógico V ou F. Perguntas, ordens, desejos e exclamações não são proposições. Frases autorreferentes que se contradizem (paradoxos) também não.</div>
    <p><small>Leitura complementar indicada: Noções de Lógica (Portal eduCAPES), Cap. 1: Proposições e Conectivos.</small></p>`,
    ch:[
    {t:'choice', q:'Exercício 1a: "Hoje é sexta-feira."', o:['Proposição, com valor lógico que depende do dia em que é dita','Não é proposição','Proposição sempre verdadeira','Proposição sempre falsa'], a:0, why:'É uma frase declarativa: em cada dia ela é V ou F. Por isso é proposição (o valor muda com o dia, mas em cada momento é um só).'},
    {t:'choice', q:'Exercício 1b: "Que horas são?"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'É uma pergunta: não afirma nada, então não tem valor lógico.'},
    {t:'choice', q:'Exercício 1c: "2 + 3 = 5"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:0, why:'Declarativa e verdadeira.'},
    {t:'choice', q:'Exercício 1d: "Feche a porta!"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'É uma ordem (frase imperativa), sem valor lógico.'},
    {t:'choice', q:'Exercício 1e: "Se x > 0, então x² > 0"', o:['Proposição verdadeira (vale para todo x real)','Proposição falsa','Não é proposição'], a:0, why:'Para qualquer x real a frase é verdadeira: se x > 0 então x² > 0; e se x ≤ 0 o antecedente é falso, logo o condicional é V. (Rigorosamente, sem quantificador ela tem variável livre, mas como vale para todo x é tratada como verdadeira.)'},
    {t:'choice', q:'Exercício 1f: "Esta frase é falsa."', o:['Proposição verdadeira','Proposição falsa','Não é proposição: é um paradoxo (não dá para atribuir V ou F sem contradição)'], a:2, why:'Se fosse V, estaria dizendo que é F; se fosse F, estaria dizendo a verdade. É o paradoxo do mentiroso: não admite valor lógico consistente.'},
    {t:'choice', q:'Exercício 1g: "Todo número par é divisível por 2."', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:0, why:'Declarativa e verdadeira: é justamente a definição de número par.'},
    {t:'choice', q:'Exercício 1h: "Oxalá chova amanhã."', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'Expressa um desejo (frase optativa), não uma afirmação que possa ser julgada V ou F.'}
    ]},
  { title:'Atividade 2: argumentos e silogismos', open:true,
    lesson:`<p><b>Exercício 2:</b> identificar premissas e conclusão, completar silogismos e analisar o raciocínio da situação-problema da startup.</p>
    <div class="note"><b>Atenção:</b> um argumento pode <b>parecer</b> certo e ser uma falácia. Confira sempre a forma: "P → Q, Q, logo P" (afirmação do consequente) é <b>inválida</b>.</div>`,
    ch:[
    {t:'choice', q:'Exercício 2.1a: "Todos os programadores conhecem lógica. João é programador. Portanto, João conhece lógica." Qual é a CONCLUSÃO?', o:['João conhece lógica','Todos os programadores conhecem lógica','João é programador','Não há conclusão'], a:0, why:'A conclusão vem depois de "Portanto".'},
    {t:'choice', q:'Exercício 2.1a: no mesmo argumento, quais são as PREMISSAS?', o:['"Todos os programadores conhecem lógica" e "João é programador"','Apenas "João é programador"','"João conhece lógica"','"Portanto, João conhece lógica" e "João é programador"'], a:0, why:'As duas primeiras frases sustentam a conclusão. É um silogismo válido.'},
    {t:'choice', q:'Exercício 2.1b: "Se um algoritmo é eficiente, então ele resolve o problema rapidamente. Este algoritmo resolve o problema rapidamente. Logo, ele é eficiente." Qual é a conclusão?', o:['Ele é eficiente','Ele resolve o problema rapidamente','Todo algoritmo é eficiente','Não há conclusão'], a:0, why:'A conclusão é "ele é eficiente" (depois de "Logo"). As duas primeiras frases são as premissas.'},
    {t:'choice', q:'Exercício 2.1b: esse argumento é válido?', o:['Não: é a falácia da afirmação do consequente','Sim: é modus ponens','Sim: é modus tollens','Sim: é indutivo'], a:0, why:'A forma é P → Q, Q, logo P. Um algoritmo pode resolver rápido por outros motivos (entrada pequena, hardware potente) sem ser eficiente.'},
    {t:'choice', q:'Exercício 2.2a: "Todos os computadores processam dados. ______ é um computador. Portanto, ______ processa dados." O que completa as DUAS lacunas?', o:['Um computador específico, como "o notebook de Ana"','Um programador qualquer','A palavra "dados"','Nenhum termo funciona'], a:0, why:'A premissa menor precisa colocar um caso particular dentro do grupo dos computadores. O mesmo termo preenche as duas lacunas.'},
    {t:'choice', q:'Exercício 2.2b: "Se um software tem bugs, então ele apresenta falhas. O software X apresenta falhas. Logo, ______." O que se pode concluir com validade?', o:['O software X tem bugs','Nada se pode concluir com certeza: afirmar o consequente é falácia','O software X não tem bugs','Todo software tem bugs'], a:1, why:'Falhas podem ter outras causas (hardware, configuração). Concluir "tem bugs" seria a falácia da afirmação do consequente. Para concluir algo válido, a premissa seria "X NÃO apresenta falhas", donde "X não tem bugs" (modus tollens).'},
    {t:'choice', q:'Exercício 2.3: "Realizamos dezenas de testes e em todos o software chegou à melhor solução." O passo que conclui "o software resolve o problema da indústria" é...', o:['Indutivo','Dedutivo','Uma tautologia','Uma falácia obrigatória'], a:0, why:'Parte de vários casos particulares (os testes) para uma conclusão geral: indução.'},
    {t:'choice', q:'Exercício 2.3: depois, com a premissa "o cliente sempre adquire softwares que resolvem seus problemas", concluímos "o cliente comprará o software". Esse passo é...', o:['Dedutivo','Indutivo','Aleatório','Uma negação'], a:0, why:'Regra geral + caso particular = conclusão necessária (se as premissas forem verdadeiras).'},
    {t:'choice', q:'Exercício 2.3: qual a ressalva sobre concluir que "o cliente comprará"?', o:['A dedução depende de uma premissa obtida por indução, que vale até surgir um contraexemplo; convém aguardar a confirmação formal','Nenhuma: a conclusão é certa','A conclusão é sempre falsa','Só vale se o cliente for grande'], a:0, why:'Raciocínio combinado: indução (provável) + dedução (necessária). A certeza final é tão forte quanto a premissa indutiva.'}
    ]},
  { title:'Atividades 3 e 4: arranjos e permutações', open:true,
    lesson:`<p><b>Exercício 3 (Arranjos):</b> A(n,p) = n!/(n−p)!, com ordem importando. <b>Exercício 4 (Permutações):</b> P(n) = n!.</p>
    <p>Pergunte sempre: <b>há funções/posições distintas?</b> Usamos todos os elementos?</p>
    <div class="note">No exercício 3.3 (startup) a ordem dentro de cada projeto é contada (arranjos): resultado 30 × 12 × 2 = 720. Se a ordem não importasse, seria combinação (15 × 6 × 1 = 90).</div>`,
    ch:[
    {t:'num', q:'Exercício 3.1: uma empresa escolhe 3 funcionários entre 8 candidatos para as funções de líder, desenvolvedor sênior e desenvolvedor júnior. De quantas maneiras?', ans:336, hint:'Funções distintas → arranjo A(8,3) = 8 · 7 · 6', why:'A(8,3) = 8!/5! = 8·7·6 = 336.'},
    {t:'num', q:'Exercício 3.2: uma senha tem 4 dígitos DIFERENTES, escolhidos entre 0 e 9. Quantas senhas são possíveis?', ans:5040, hint:'A(10,4) = 10 · 9 · 8 · 7', why:'A(10,4) = 10!/6! = 5040.'},
    {t:'num', q:'Exercício 3.3: 6 funcionários (A–F), 2 para cada um dos projetos X, Y e Z. Qual o total de maneiras de alocar? A(6,2) · A(4,2) · A(2,2)', ans:720, hint:'30 · 12 · 2', why:'30 × 12 × 2 = 720 (princípio multiplicativo).'},
    {t:'num', q:'Exercício 4.1: de quantas maneiras 5 livros diferentes de programação podem ser organizados em uma estante?', ans:120, hint:'5!', why:'P(5) = 5! = 120.'},
    {t:'num', q:'Exercício 4.2: uma equipe de 6 desenvolvedores se organiza em fila para uma apresentação. De quantas formas?', ans:720, hint:'6!', why:'P(6) = 6! = 720.'},
    {t:'num', q:'Exercício 4.3: um banco de dados deve processar 4 consultas diferentes (A, B, C, D) em sequência. Quantas ordens de processamento são possíveis?', ans:24, hint:'4!', why:'P(4) = 4! = 24.'}
    ]},
  { title:'Atividades 5 e 6: combinações e técnica certa', open:true,
    lesson:`<p><b>Exercício 5 (Combinações):</b> C(n,k) = n!/(k!(n−k)!), quando a ordem NÃO importa. <b>Exercício 6:</b> decidir entre arranjo, permutação e combinação.</p>
    <pre>Ordem não importa                      → COMBINAÇÃO
Ordem importa, todos os elementos       → PERMUTAÇÃO
Ordem importa, só alguns elementos      → ARRANJO</pre>`,
    ch:[
    {t:'num', q:'Exercício 5.1: um comitê de 4 pessoas é formado a partir de 10 funcionários. De quantas maneiras?', ans:210, hint:'C(10,4) = (10·9·8·7)/4!', why:'C(10,4) = 5040/24 = 210.'},
    {t:'num', q:'Exercício 5.2: em uma pizzaria digital, o cliente escolhe 3 ingredientes entre 8 disponíveis. Quantas combinações são possíveis?', ans:56, hint:'C(8,3) = (8·7·6)/3!', why:'C(8,3) = 336/6 = 56.'},
    {t:'num', q:'Exercício 5.3: uma equipe de 4 membros é formada a partir de 10 funcionários, e a ordem não importa. Quantas equipes diferentes?', ans:210, hint:'C(10,4)', why:'C(10,4) = 210.'},
    {t:'choice', q:'Exercício 6a: escolher 5 estudantes entre 20 para formar um grupo de estudo.', o:['Arranjo','Permutação','Combinação'], a:2, why:'Num grupo só importa quem participa, não a ordem: combinação.'},
    {t:'choice', q:'Exercício 6b: organizar 7 tarefas em ordem de prioridade.', o:['Arranjo','Permutação','Combinação'], a:1, why:'Usamos todas as 7 tarefas e a ordem importa: permutação, P(7) = 7!.'},
    {t:'choice', q:'Exercício 6c: selecionar 3 funcionários entre 12 para os cargos de gerente, supervisor e analista.', o:['Arranjo','Permutação','Combinação'], a:0, why:'Cargos diferentes (a ordem importa) e escolhemos só alguns dos 12: arranjo A(12,3).'},
    {t:'choice', q:'Exercício 6d: formar uma equipe de 6 jogadores a partir de 15 candidatos.', o:['Arranjo','Permutação','Combinação'], a:2, why:'Sem posições distintas, a ordem não importa: combinação C(15,6).'},
    {t:'choice', q:'Exercício 6e: organizar 4 apresentações em uma conferência.', o:['Arranjo','Permutação','Combinação'], a:1, why:'Todas as 4 apresentações entram e a ordem importa: permutação, P(4) = 24.'}
    ]},
  { title:'Complemento e diferença simétrica', grp:'Aplicações de teoria dos conjuntos (Unidade 2 / Aula 4)', open:true, draw:10,
    lesson:`<p>O <b>complemento</b> está ligado à diferença: significa "preencher o que falta". Precisa de um conjunto mais abrangente, o <b>universo U</b>.</p>
    <pre>Se A ⊆ U:   C(U,A) = U − A = { x | x ∈ U e x ∉ A }</pre>
    <p><b>Complemento relativo (B em relação a A):</b> A = {1, ..., 10} e B = {1, 2, 3, 5, 8, 9}. Então <b>C(A,B) = A − B = {4, 6, 7, 10}</b>.</p>
    <div class="note"><b>Duas condições para ficar atento:</b><br>
    1) Para existir o complemento de B em relação a A, é preciso <b>B ⊆ A</b>. Com A = {2, 7, 9, 13} e B = {3, 5, 10, 12} (disjuntos), <b>não existe</b> o complemento de um em relação ao outro.<br>
    2) <b>C(A,B) ≠ C(B,A)</b>: o primeiro é A − B, o outro é B − A.</div>
    <pre>Notação (sem consenso na literatura): A^C, A′ ou Ā quando o universo é claro
Exemplo: U = {12, ..., 18} e A = {12, 13, 14, 15}  →  A^C = {16, 17, 18}
Diferença simétrica: A Δ B = (A − B) ∪ (B − A)
Exemplo: A = {1, ..., 7} e B = {5, ..., 9}  →  A Δ B = {1, 2, 3, 4, 8, 9}</pre>
    <p><small>Base: Houaiss (2009) para a definição de complemento.</small></p>`,
    ch:[
    COMP_REL_GEN, COMP_REL_GEN, COMP_REL_GEN, COMP_EXIST_GEN, COMP_EXIST_GEN, COMP_EXIST_GEN,
    SET_OP_GEN('sym'), SET_OP_GEN('sym'), COMPN_GEN, SET_COMP_GEN,
    {t:'choice', q:'Para determinar o complemento de B em relação a A (C(A,B)), qual operação fazemos?', o:['A − B','B − A','A ∪ B','A ∩ B'], a:0, why:'C(A,B) = A − B, desde que B ⊆ A. Já C(B,A) seria B − A.'},
    {t:'choice', q:'Os conjuntos A e B são disjuntos. É possível determinar o complemento de B em relação a A?', o:['Não: B não é subconjunto de A','Sim: é sempre A − B','Sim: é sempre ∅','Sim: é A ∪ B'], a:0, why:'O complemento relativo só existe quando B ⊆ A. Se são disjuntos e não vazios, B não está contido em A.'},
    {t:'choice', q:'Quando o universo U é conhecido, qual é a notação comum para o complementar de A?', o:['A^C (ou A′)','A^U','U^A','A ∩ U'], a:0, why:'Quando não há dúvida sobre U, escrevemos simplesmente A^C, A′ ou Ā.'}
    ]},
  { title:'Pares ordenados e produto cartesiano', draw:10,
    lesson:`<p>Um <b>par ordenado</b> (x, y) tem ordem: o conjunto {3, 8} é igual a {8, 3}, mas os pares (3, 8) e (8, 3) são <b>diferentes</b> (no plano cartesiano são pontos distintos). Por isso a subtração é uma operação binária em Z: 8 − 3 ≠ 3 − 8.</p>
    <p><b>Produto cartesiano:</b> A × B é o conjunto de todos os pares ordenados com o 1º elemento em A e o 2º em B, de todas as maneiras possíveis.</p>
    <pre>A × B = { (a, b) | a ∈ A, b ∈ B }
A = {2, 3}, B = {4, 5}  →  A × B = {(2,4), (2,5), (3,4), (3,5)}
|A × B| = |A| · |B|           (conjuntos finitos)</pre>
    <div class="note">Em geral <b>A × B ≠ B × A</b> (a ordem dos componentes muda os pares).<br>
    <b>Em Python:</b> <code>list(product(A, B))</code> (módulo <code>itertools</code>).<br>
    <b>Em SQL:</b> <code>A CROSS JOIN B</code> é o produto cartesiano. Uma tabela de relacionamento (ex.: PEDIDOS) é um <b>subconjunto</b> do produto CLIENTES × PRODUTOS.</div>`,
    ch:[
    PROD_CARD_GEN, PROD_CARD_GEN, PROD_CARD_GEN, PROD_CARD_GEN, PROD_PAIR_GEN, PROD_PAIR_GEN, PROD_PAIR_GEN,
    {t:'choice', q:'{3, 8} e {8, 3} são iguais? E os pares ordenados (3, 8) e (8, 3)?', o:['Os conjuntos são iguais; os pares ordenados são diferentes','Os dois pares de objetos são iguais','Os dois são diferentes','Os conjuntos são diferentes; os pares são iguais'], a:0, why:'Conjuntos não têm ordem. Pares ordenados têm: (3, 8) e (8, 3) são pontos distintos no plano.'},
    {t:'choice', q:'A × B é sempre igual a B × A?', o:['Não: em geral os pares ficam com os componentes trocados','Sim, sempre','Só se |A| = |B|','Só se A ∩ B = ∅'], a:0, why:'Com A = {1} e B = {2}: A × B = {(1, 2)} e B × A = {(2, 1)}. Só coincidem em casos especiais (como A = B).'},
    {t:'choice', q:'Uma tabela PEDIDOS (cliente_id, produto_id) representa...', o:['Um subconjunto do produto cartesiano CLIENTES × PRODUTOS','Sempre o produto cartesiano inteiro','A união de CLIENTES e PRODUTOS','A interseção de CLIENTES e PRODUTOS'], a:0, why:'Cada pedido é um par (cliente, produto). Nem todos os pares possíveis existem: só os que de fato aconteceram.'},
    {t:'choice', q:'Qual comando SQL calcula o produto cartesiano de duas tabelas?', o:['CROSS JOIN','INTERSECT','EXCEPT','GROUP BY'], a:0, why:'CROSS JOIN combina cada linha de uma tabela com cada linha da outra: |A| · |B| linhas.'},
    {t:'type', q:'Em Python, gere a lista do produto cartesiano de A e B com product.', pre:'py> ', tk:['list','(','product','(','A',',','B',')',')'], nosp:true, rx:['^list\\(\\s*product\\(\\s*A\\s*,\\s*B\\s*\\)\\s*\\)$'], ex:'list(product(A, B))', hint:'list( product( A, B ) )', why:'itertools.product(A, B) gera todos os pares (a, b).'}
    ]},
  { title:'Diagramas de Venn interativos', draw:8,
    lesson:`<p>Agora é você quem <b>desenha</b>: clique nas regiões do diagrama para sombrear a região que representa a expressão pedida.</p>
    <pre>Cada região tem um código binário (ordem A, B, C):  1 = dentro do conjunto, 0 = fora

2 conjuntos:   00 fora de tudo   10 só A   01 só B   11 A e B
3 conjuntos:   100 só A   010 só B   001 só C   110 A∩B só   101 A∩C só   011 B∩C só   111 centro   000 fora</pre>
    <div class="note"><b>Dicas:</b> comece traduzindo a expressão em regiões. A ∪ B = tudo o que tem pelo menos um 1. A ∩ B = códigos com 1 nos dois. A Δ B = só um dos dois é 1. O complemento A′ troca 1 por 0.</div>`,
    ch:[ VENN_GEN(2), VENN_GEN(2), VENN_GEN(2), VENN_GEN(2), VENN_GEN(3), VENN_GEN(3), VENN_GEN(3), VENN_GEN(3), VENN_GEN(2), VENN_GEN(3) ]},
  { title:'Códigos binários e tabelas-verdade de conjuntos', draw:10,
    lesson:`<p>O Diagrama de Venn pode representar <b>todas</b> as relações possíveis entre conjuntos. Usamos uma <b>numeração binária</b>: um dígito por conjunto (1 = pertence, 0 = não pertence).</p>
    <pre>2 conjuntos → 2² = 4 regiões:   00, 01, 10, 11
3 conjuntos → 2³ = 8 regiões:   000, 001, ..., 111
n conjuntos → 2ⁿ regiões

110 = A ∩ B ∩ C^C      101 = A ∩ B^C ∩ C      011 = A^C ∩ B ∩ C      111 = A ∩ B ∩ C</pre>
    <p>Cada região vira uma linha de uma <b>tabela-verdade</b>. Exemplo para x ∈ A ∪ (B ∩ C):</p>
    <pre>região  x∈A  x∈B  x∈C  x∈B∩C  x∈A∪(B∩C)
 000     F    F    F     F        F
 011     F    V    V     V        V
 100     V    F    F     F        V
 111     V    V    V     V        V</pre>
    <div class="note"><b>Ligação com o que você já viu:</b> a união corresponde ao ∨, a interseção ao ∧ e o complemento ao ~. Os códigos binários são os mesmos <b>bitmasks</b> usados para listar os subconjuntos (2ⁿ).</div>`,
    ch:[
    BIN_N_GEN, BIN_N_GEN, BIN_DESC_GEN, BIN_DESC_GEN, BIN_DESC_GEN, BIN_CODE_GEN, BIN_CODE_GEN, BIN_CODE_GEN, TABLE3_GEN, TABLE3_GEN, TABLE3_GEN,
    {t:'table', q:'Complete a tabela-verdade de x ∈ B ∩ C (linhas 000 a 111, na ordem binária).', vars:['x∈A','x∈B','x∈C'], f:'x ∈ B ∩ C', fn:(a,b,c)=>b&&c, fFirst:true, hint:'Só é V quando x está em B e em C.', why:'B ∩ C só é verdadeiro nas regiões 011 e 111.'},
    {t:'table', q:'Complete a tabela-verdade de x ∈ A ∪ (B ∩ C) (linhas 000 a 111, na ordem binária).', vars:['x∈A','x∈B','x∈C'], f:'x ∈ A ∪ (B ∩ C)', fn:(a,b,c)=>a||(b&&c), fFirst:true, hint:'V se x está em A, ou em B e C ao mesmo tempo.', why:'A ∪ (B ∩ C) é falso só em 000, 001 e 010: nas demais regiões x está em A ou em B ∩ C.'}
    ]},
  { title:'Estudo de caso: conjuntos numéricos nas finanças da Maria', grp:'Fechamento: Álgebra de conjuntos (Unidade 2 / Aula 5)', open:true,
    lesson:`<p><b>Cenário:</b> Maria ganha R$ 3.000 por mês e quer poupar para uma viagem, uma reserva de emergência e investimentos. Cada necessidade usa um conjunto numérico:</p>
    <pre>ℕ naturais   → contar meses (12 meses até a viagem)
ℤ inteiros   → saldo positivo (economias) ou negativo (dívidas)
ℚ racionais  → frações da renda (poupar 20% = 0,2 da renda)
ℝ reais      → retornos de investimentos, que variam de forma contínua</pre>
    <p><b>Resumo da unidade (Ponto de Chegada):</b> conjuntos numéricos (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ), notação de conjuntos, operações (união, interseção, diferença, complemento e diferença simétrica), diagramas de Venn e diferença simétrica.</p>
    <div class="note"><b>Programação financeira:</b> sistemas reais evitam <code>float</code> para dinheiro, porque 0,1 e 0,2 não têm representação binária exata. Guardam centavos como inteiros ou usam <code>Decimal</code>.</div>
    <p><small>Referências da unidade: Araujo et al. (2018); Lustosa (2023); Quilelli (2015); Rosen (2010).</small></p>`,
    ch:[
    {t:'choice', q:'Para contar os meses que faltam até a viagem, qual conjunto numérico Maria usa?', o:['ℕ (naturais)','ℤ (inteiros)','ℚ (racionais)','ℝ (reais)'], a:0, why:'Contagem de meses usa números naturais: 0, 1, 2, 3, ...'},
    {t:'choice', q:'Maria quer registrar o saldo mesmo quando há dívidas (valores negativos). Qual o menor conjunto adequado?', o:['ℤ (inteiros)','ℕ (naturais)','ℚ (racionais)','I (irracionais)'], a:0, why:'Os inteiros incluem os negativos. (Para centavos, ela precisaria de racionais.)'},
    {t:'choice', q:'Poupar 20% da renda é multiplicar por 0,2. Em qual conjunto esse número se encaixa melhor?', o:['ℚ (racionais): 0,2 = 1/5','ℕ (naturais)','ℤ (inteiros)','I (irracionais)'], a:0, why:'0,2 é uma fração (1/5): número racional.'},
    {t:'choice', q:'Os retornos de uma ação variam continuamente ao longo do tempo. Qual conjunto o material associa a eles?', o:['ℝ (reais)','ℕ (naturais)','ℤ (inteiros)','Só ∅'], a:0, why:'Valores contínuos, que podem ser racionais ou irracionais, pertencem a ℝ.'},
    {t:'choice', q:'Qual afirmação sobre os conjuntos numéricos está correta?', o:['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ','ℝ ⊂ ℚ ⊂ ℤ ⊂ ℕ','ℤ ⊂ ℕ','ℚ ∩ I = ℚ'], a:0, why:'Cada conjunto está contido no seguinte. E ℚ ∩ I = ∅.'},
    {t:'choice', q:'Por que sistemas financeiros evitam float para dinheiro?', o:['Porque números como 0,1 não têm representação binária exata e geram erros de arredondamento','Porque float não guarda números positivos','Porque float só guarda inteiros','Porque float é mais lento que Decimal'], a:0, why:'Em Python 0.1 + 0.2 dá 0.30000000000000004. Para dinheiro usa-se Decimal ou centavos inteiros.'},
    PERC_GEN, PERC_GEN, PERC_GEN
    ]},
  { title:'Arena de conjuntos: revisão da Unidade 2', open:true, draw:12, ch:SETS_POOL,
    lesson:`<p>Esta arena sorteia <b>12 desafios</b> de todo o banco de conjuntos: propriedades, conjuntos numéricos, quantificadores, subconjuntos, operações, complemento, produto cartesiano, problemas de Venn, diagramas interativos e códigos binários.</p>
    <div class="note">Cada partida é diferente. Meta: 3 estrelas em 3 partidas seguidas.</div>`},
  { title:'Atividades 1 e 2: conceitos, cardinalidade e relações', grp:'Aula-atividade da faculdade (Unidade 2 · Álgebra de Conjuntos)', open:true,
    lesson:`<p>Questões da <b>aula-atividade da Unidade 2</b> (Álgebra de Conjuntos), adaptadas para o jogo, seguindo os enunciados da faculdade. Material recomendado: Matemática Discreta (Portal eduCAPES), Cap. 1, "Teoria dos Conjuntos e Operações Básicas".</p>
    <div class="note">Nos itens com listas, lembre: conjuntos não repetem elementos e a ordem não importa.</div>`,
    ch:[
    {t:'choice', q:'Exercício 1.1a: qual notação por propriedade representa "os números pares menores que 20" (naturais)?', o:['{x ∈ ℕ | x é par e x < 20}','{x ∈ ℕ | x é par e x ≤ 20}','{x ∈ ℕ | x é ímpar e x < 20}','{x | x < 20}'], a:0, why:'"Menores que 20" é x < 20 (o 20 fica de fora). x ≤ 20 incluiria o 20, que é par.'},
    {t:'choice', q:'Exercício 1.1a: qual lista corresponde a esse conjunto (com o 0 como natural, como neste material)?', o:['{0, 2, 4, 6, 8, 10, 12, 14, 16, 18}','{2, 4, 6, ..., 20}','{0, 2, 4, ..., 20}','{1, 3, 5, ..., 19}'], a:0, why:'Os pares naturais menores que 20 são 0, 2, 4, ..., 18. (Se o seu professor não contar o 0, a lista começa em 2.)'},
    {t:'choice', q:'Exercício 1.1b: qual é o conjunto das vogais da palavra "ALGORITMO"?', o:['{A, I, O}','{A, O, I, O}','{A, E, I, O, U}','{A, L, G, O, R, I, T, M}'], a:0, why:'As vogais são A, O, I, O, mas o O aparece duas vezes e conjuntos não repetem elementos: {A, I, O}.'},
    {t:'num', q:'Exercício 1.1b: qual a cardinalidade do conjunto das vogais de "ALGORITMO"?', ans:3, hint:'O O repetido conta uma vez.', why:'|{A, I, O}| = 3.'},
    {t:'choice', q:'Exercício 1.1c: qual é o conjunto dos meses do ano com menos de 31 dias?', o:['{fevereiro, abril, junho, setembro, novembro}','{fevereiro}','{abril, junho, setembro, novembro}','{janeiro, março, maio, julho, agosto, outubro, dezembro}'], a:0, why:'Fevereiro (28 ou 29 dias) e os meses de 30 dias: abril, junho, setembro e novembro.'},
    {t:'num', q:'Exercício 1.1c: qual a cardinalidade desse conjunto?', ans:5, hint:'Fevereiro + 4 meses de 30 dias', why:'São 5 meses.'},
    {t:'num', q:'Exercício 1.2a: A = {x | x é um número primo menor que 15}. Qual a cardinalidade de A?', ans:6, hint:'2, 3, 5, 7, 11, 13', why:'A = {2, 3, 5, 7, 11, 13}, então |A| = 6.'},
    {t:'num', q:'Exercício 1.2b: B = {Python, Java, C++, JavaScript, SQL}. Qual a cardinalidade de B?', ans:5, hint:'Conte as linguagens.', why:'|B| = 5.'},
    {t:'num', q:'Exercício 1.2c: C = {x ∈ ℕ | 5 ≤ x ≤ 12}. Qual a cardinalidade de C?', ans:8, hint:'5, 6, 7, 8, 9, 10, 11, 12', why:'Os dois extremos entram (≤): são 12 − 5 + 1 = 8 elementos.'},
    {t:'choice', q:'Exercício 2.1: U = {1, ..., 10}, A = {2, 4, 6, 8}. A ⊆ U?', o:['Sim','Não'], a:0, why:'Todos os elementos de A (2, 4, 6 e 8) estão em U.'},
    {t:'choice', q:'Exercício 2.1: com A = {2, 4, 6, 8} e C = {2, 4}, vale C ⊆ A?', o:['Sim','Não'], a:0, why:'2 e 4 pertencem a A.'},
    {t:'choice', q:'Exercício 2.1: A = {2, 4, 6, 8} e B = {1, 3, 5, 7, 9}. A ∩ B = ∅?', o:['Sim','Não'], a:0, why:'Pares e ímpares não têm elementos em comum: os conjuntos são disjuntos.'},
    {t:'num', q:'Exercício 2.1d: C = {2, 4}. Qual a cardinalidade do conjunto das partes de C, |P(C)|?', ans:4, hint:'2^|C|', why:'P(C) = {∅, {2}, {4}, {2, 4}}, com 2² = 4 elementos.'},
    {t:'choice', q:'Exercício 2.2: D = {Ana, Bruno, Carlos, Diana}, F = {Ana, Eduardo, Diana}, B = {Bruno, Carlos, Fabio}. Quais desenvolvedores são versáteis em MÚLTIPLAS áreas (estão em pelo menos dois conjuntos)?', o:['{Ana, Bruno, Carlos, Diana}','{Ana, Diana}','{Bruno, Carlos}','{Ana, Bruno, Carlos, Diana, Eduardo, Fabio}'], a:0, why:'Ana e Diana estão em D e F; Bruno e Carlos estão em D e B. Eduardo (só F) e Fabio (só B) têm uma área apenas.'},
    {t:'choice', q:'Exercício 2.2: quem está em D ∩ F (Python e Frontend)?', o:['{Ana, Diana}','{Bruno, Carlos}','{Ana, Bruno, Carlos, Diana}','∅'], a:0, why:'Ana e Diana aparecem nos dois conjuntos.'},
    {t:'choice', q:'Exercício 2.2: quem está em F ∩ B (Frontend e Backend)?', o:['∅','{Ana}','{Carlos}','{Eduardo, Fabio}'], a:0, why:'F = {Ana, Eduardo, Diana} e B = {Bruno, Carlos, Fabio} não têm elementos em comum: os conjuntos são disjuntos.'}
    ]},
  { title:'Atividades 3 e 4: subconjuntos e operações básicas', open:true,
    lesson:`<p>Exercícios 3 (subconjuntos e conjunto das partes) e 4 (união, interseção, diferença, diferença simétrica).</p>
    <pre>Nº de subconjuntos de A = 2^|A|        Com exatamente k elementos: C(|A|, k)
A Δ C = (A − C) ∪ (C − A)</pre>`,
    ch:[
    {t:'num', q:'Exercício 3.1: A = {a, b, c, d}. Quantos subconjuntos A tem no total?', ans:16, hint:'2^4', why:'2⁴ = 16: 1 + 4 + 6 + 4 + 1 por cardinalidade (0, 1, 2, 3 e 4 elementos).'},
    {t:'num', q:'Exercício 3.1: quantos desses subconjuntos têm exatamente 2 elementos?', ans:6, hint:'C(4,2)', why:'C(4,2) = 6: {a,b}, {a,c}, {a,d}, {b,c}, {b,d}, {c,d}.'},
    {t:'choice', q:'Exercício 3.1: qual alternativa lista os subconjuntos de A com exatamente 3 elementos?', o:['{a,b,c}, {a,b,d}, {a,c,d}, {b,c,d}','{a,b}, {a,c}, {a,d}, {b,c}, {b,d}, {c,d}','{a}, {b}, {c}, {d}','{a,b,c,d}'], a:0, why:'São C(4,3) = 4 subconjuntos: cada um deixa de fora um elemento diferente.'},
    {t:'num', q:'Exercício 3.2a: equipes a partir de 5 funcionários {João, Maria, Pedro, Ana, Carlos}, sem restrição de tamanho (conte todos os subconjuntos, inclusive a equipe vazia). Quantas?', ans:32, hint:'2^5', why:'2⁵ = 32. Se a equipe precisar ter pelo menos 1 pessoa, são 31 (tirando o ∅).'},
    {t:'num', q:'Exercício 3.2b: equipes com exatamente 3 membros entre os 5 funcionários. Quantas?', ans:10, hint:'C(5,3)', why:'C(5,3) = 10.'},
    {t:'choice', q:'Exercício 4.1a: A = {1, 3, 5, 7, 9} e B = {2, 4, 6, 8}. Qual é A ∪ B?', o:['{1, 2, 3, 4, 5, 6, 7, 8, 9}','{1, 3, 5, 7, 9}','{2, 4, 6, 8}','∅'], a:0, why:'A e B são disjuntos, então a união junta todos os elementos.'},
    {t:'choice', q:'Exercício 4.1b: com C = {1, 2, 3, 4}, qual é A ∩ C?', o:['{1, 3}','{1, 2, 3, 4}','{5, 7, 9}','{2, 4}'], a:0, why:'Elementos comuns a A = {1, 3, 5, 7, 9} e C: 1 e 3.'},
    {t:'choice', q:'Exercício 4.1c: qual é A − C?', o:['{5, 7, 9}','{1, 3}','{2, 4}','{1, 2, 3, 4, 5, 7, 9}'], a:0, why:'Elementos de A que não estão em C: 5, 7 e 9.'},
    {t:'choice', q:'Exercício 4.1d: com B = {2, 4, 6, 8}, qual é B − C?', o:['{6, 8}','{2, 4}','{1, 3}','{2, 4, 6, 8}'], a:0, why:'De B tiramos 2 e 4 (que estão em C): sobram 6 e 8.'},
    {t:'choice', q:'Exercício 4.1e: qual é A Δ C?', o:['{2, 4, 5, 7, 9}','{1, 3}','{5, 7, 9}','{1, 2, 3, 4, 5, 7, 9}'], a:0, why:'A − C = {5, 7, 9} e C − A = {2, 4}. A união dos dois: {2, 4, 5, 7, 9}.'},
    {t:'choice', q:'Exercício 4.1f: qual é (A ∪ C) ∩ B?', o:['{2, 4}','{1, 3}','{2, 4, 6, 8}','∅'], a:0, why:'A ∪ C = {1, 2, 3, 4, 5, 7, 9}. Intersectando com B = {2, 4, 6, 8}, sobram 2 e 4.'},
    {t:'choice', q:'Exercício 4.2a: E = {notebook, smartphone, tablet, fone}, R = {notebook, sapato, livro, fone}. Quais produtos eletrônicos estão EM promoção (E ∩ R)?', o:['{notebook, fone}','{smartphone, tablet}','{sapato, livro}','{notebook, smartphone, tablet, fone}'], a:0, why:'Notebook e fone estão em E e em R.'},
    {t:'choice', q:'Exercício 4.2b: com N = {tablet, sapato, relógio, fone}, quais produtos são novos OU em promoção (N ∪ R)?', o:['{notebook, sapato, livro, fone, tablet, relógio}','{sapato, fone}','{tablet, relógio}','{notebook, livro}'], a:0, why:'Juntamos N e R sem repetir: notebook, sapato, livro, fone, tablet, relógio (6 produtos).'},
    {t:'choice', q:'Exercício 4.2c: quais produtos eletrônicos NÃO estão em promoção (E − R)?', o:['{smartphone, tablet}','{notebook, fone}','{sapato, livro}','{tablet, relógio}'], a:0, why:'De E tiramos notebook e fone (que estão em R): sobram smartphone e tablet.'},
    {t:'choice', q:'Exercício 4.2d: quais produtos estão APENAS em uma das categorias R ou N (R Δ N)?', o:['{notebook, livro, tablet, relógio}','{sapato, fone}','{notebook, sapato, livro, fone, tablet, relógio}','{notebook, tablet}'], a:0, why:'R − N = {notebook, livro} e N − R = {tablet, relógio}. Sapato e fone estão nas duas categorias, então saem.'}
    ]},
  { title:'Atividades 5 e 6: complemento e produto cartesiano', open:true,
    lesson:`<p>Exercício 5 (complemento e usuários inativos) e Exercício 6 (produto cartesiano).</p>
    <pre>A^C = U − A        (A^C)^C = A        A ∪ A^C = U
A × B = {(a, b) | a ∈ A, b ∈ B}        |A × B| = |A| · |B|</pre>`,
    ch:[
    {t:'choice', q:'Exercício 5.1a: U = {0, 1, ..., 9} e A = {0, 2, 4, 6, 8}. Qual é o complemento de A?', o:['{1, 3, 5, 7, 9}','{0, 2, 4, 6, 8}','{0, 1, 2, ..., 9}','∅'], a:0, why:'Os elementos de U que não estão em A: os ímpares.'},
    {t:'choice', q:'Exercício 5.1b: qual é o complemento do complemento de A, (A^C)^C?', o:['{0, 2, 4, 6, 8} (o próprio A)','{1, 3, 5, 7, 9}','U','∅'], a:0, why:'Complementar duas vezes devolve o conjunto original: (A^C)^C = A.'},
    {t:'choice', q:'Exercício 5.1c: A ∪ A^C = U?', o:['Sim','Não'], a:0, why:'{0, 2, 4, 6, 8} ∪ {1, 3, 5, 7, 9} = {0, ..., 9} = U.'},
    {t:'choice', q:'Exercício 5.2: U = {admin, dev1, dev2, user1, user2, guest} e os usuários ativos são A = {admin, dev1, user2}. Quais são os usuários INATIVOS (A^C)?', o:['{dev2, user1, guest}','{dev2, user1}','{admin, dev1, user2}','{guest}'], a:0, why:'Inativos = U − A: dev2, user1 e guest.'},
    {t:'choice', q:'Exercício 5.2 (extra): S = {admin, dev1, dev2, user1, user2} são os usuários COM acesso. Quais têm acesso, mas estão inativos (S − A)?', o:['{dev2, user1}','{dev2, user1, guest}','{admin, dev1, user2}','{guest}'], a:0, why:'S − A tira os ativos de S. O guest não tem acesso, então não entra.'},
    {t:'choice', q:'Exercício 6.1a: A = {1, 2} e B = {x, y, z}. Qual é A × B?', o:['{(1,x), (1,y), (1,z), (2,x), (2,y), (2,z)}','{(x,1), (y,1), (z,1), (x,2), (y,2), (z,2)}','{(1,x), (2,y)}','{(1,2), (x,y), (z,z)}'], a:0, why:'Cada elemento de A (1º componente) combinado com cada elemento de B (2º componente).'},
    {t:'choice', q:'Exercício 6.1b: qual é B × A?', o:['{(x,1), (y,1), (z,1), (x,2), (y,2), (z,2)}','{(1,x), (1,y), (1,z), (2,x), (2,y), (2,z)}','{(x,y), (y,z)}','{(1,2), (2,1)}'], a:0, why:'Agora o 1º componente vem de B e o 2º vem de A.'},
    {t:'num', q:'Exercício 6.1c: quanto vale |A × B| (e também |B × A|)?', ans:6, hint:'2 · 3', why:'|A| · |B| = 2 · 3 = 6, e |B × A| = 3 · 2 = 6.'},
    {t:'choice', q:'Exercício 6.1d: A × B = B × A?', o:['Não: os pares têm componentes em ordem diferente','Sim: têm o mesmo número de elementos','Sim, sempre','Só se A ⊆ B'], a:0, why:'Têm a mesma cardinalidade (6), mas pares como (1, x) e (x, 1) são diferentes.'},
    {t:'num', q:'Exercício 6.2: o eixo X tem posições {0, 1, 2} e o eixo Y tem {0, 1}. Quantas posições diferentes existem no jogo?', ans:6, hint:'|X × Y| = 3 · 2', why:'3 · 2 = 6 posições.'},
    {t:'choice', q:'Exercício 6.2: qual lista contém todas as posições (x, y) do jogo?', o:['(0,0), (0,1), (1,0), (1,1), (2,0), (2,1)','(0,0), (1,1), (2,2)','(0,1), (1,0), (2,1)','(0,0), (0,1), (0,2), (1,0), (1,1), (1,2)'], a:0, why:'x ∈ {0, 1, 2} e y ∈ {0, 1}. A última opção é Y × X (invertida).'}
    ]},
  { title:'Atividade 7: diagramas de Venn (sombreie!)', open:true,
    lesson:`<p>Exercício 7: desenhar diagramas de Venn. No jogo você <b>sombreia</b> as regiões clicando nelas. O 7.2 é uma pesquisa com 100 estudantes de programação.</p>
    <pre>7.2:  100 estudantes · 60 conhecem Python · 45 conhecem Java · 25 conhecem as duas</pre>`,
    ch:[
    vennQ(vennCh(2,['i','A','B']), 'Exercício 7.1a: dois conjuntos A e B com A ∩ B ≠ ∅. Sombreie a região A ∩ B.'),
    {t:'venn', n:3, q:'Exercício 7.1b: três conjuntos A, B e C com interseções não vazias. Sombreie TODAS as regiões onde há interseção de pelo menos dois conjuntos.', f:(a,b,c)=>((a?1:0)+(b?1:0)+(c?1:0))>=2, hint:'Procure os códigos com pelo menos dois dígitos 1.', why:'As regiões com pelo menos dois 1 no código: 110, 101, 011 e 111.'},
    vennQ(vennCh(2,['s','A','B']), 'Exercício 7.1c: sombreie a diferença simétrica A Δ B.'),
    {t:'num', q:'Exercício 7.2: de 100 estudantes, 60 conhecem Python, 45 conhecem Java e 25 conhecem as duas. Quantos conhecem apenas Python?', ans:35, hint:'60 − 25', why:'Só Python = 60 − 25 = 35.'},
    {t:'num', q:'Exercício 7.2: quantos conhecem apenas Java?', ans:20, hint:'45 − 25', why:'Só Java = 45 − 25 = 20.'},
    {t:'num', q:'Exercício 7.2: quantos conhecem Python OU Java?', ans:80, hint:'60 + 45 − 25', why:'|P ∪ J| = 60 + 45 − 25 = 80.'},
    {t:'num', q:'Exercício 7.2: quantos estudantes NÃO conhecem nenhuma das duas linguagens?', ans:20, hint:'100 − 80', why:'Fora da união: 100 − 80 = 20.'}
    ]},
  { title:'Atividades 8 e 9: Venn, bancos de dados e Python', open:true,
    lesson:`<p>Exercício 8 (problemas de Venn) e 9 (programação com <code>set</code>).</p>
    <pre>8.1:  200 funcionários · Git 120 · Docker 90 · VS Code 110
      Git∩Docker 50 · Git∩VS Code 60 · Docker∩VS Code 40 · os três 25

Python:  |  união     &amp;  interseção     -  diferença     ^  dif. simétrica</pre>
    <div class="note">No 9.1 as listas são de <b>competências</b> (tecnologias), e as perguntas pedem as competências que atendem a cada condição.</div>`,
    ch:[
    {t:'num', q:'Exercício 8.1a: quantos funcionários usam APENAS Git?', ans:35, hint:'120 − (só Git∩Docker) − (só Git∩VS Code) − (os três)', why:'Só Git∩Docker = 50 − 25 = 25; só Git∩VS Code = 60 − 25 = 35. Só Git = 120 − 25 − 35 − 25 = 35.'},
    {t:'num', q:'Exercício 8.1b: quantos usam EXATAMENTE duas ferramentas?', ans:75, hint:'25 + 35 + 15', why:'Só Git∩Docker = 25; só Git∩VS Code = 35; só Docker∩VS Code = 40 − 25 = 15. Soma: 75.'},
    {t:'num', q:'Exercício 8.1c: quantos NÃO usam nenhuma das três ferramentas?', ans:5, hint:'200 − (união dos três)', why:'União = 120 + 90 + 110 − 50 − 60 − 40 + 25 = 195. Nenhuma: 200 − 195 = 5.'},
    {t:'num', q:'Exercício 8.2: 60 comandos no total, 20 acessam o Banco A e 12 acessam os dois. Quantos acessam APENAS o Banco B?', ans:40, hint:'60 − 20', why:'Quem não acessa A acessa só B: 60 − 20 = 40. (O Banco B tem 52 comandos no total, contando os 12 compartilhados.)'},
    {t:'choice', q:'Exercício 9.1a: frontend = {HTML, CSS, JavaScript, React} e backend = {Python, Java, SQL, Node.js}. Qual é frontend ∩ backend?', o:['∅ (nenhuma competência em comum)','{React}','{Java}','{HTML, Python}'], a:0, why:'Nenhuma competência aparece nas duas listas, então a interseção é vazia.'},
    {t:'num', q:'Exercício 9.1a: quantas competências existem reunindo as de frontend e backend (full-stack)? |frontend ∪ backend|', ans:8, hint:'4 + 4, sem elementos em comum', why:'Como a interseção é vazia, |união| = 4 + 4 = 8.'},
    {t:'choice', q:'Exercício 9.1b: com mobile = {React, Java, Swift, Kotlin}, quais competências servem a QUALQUER projeto (frontend ∩ backend ∩ mobile)?', o:['∅','{React, Java}','{React}','{Java}'], a:0, why:'React está em frontend e mobile; Java em backend e mobile; nenhuma está nas três listas.'},
    {t:'choice', q:'Exercício 9.1c: quais são as competências ÚNICAS do frontend (frontend − (backend ∪ mobile))?', o:['{HTML, CSS, JavaScript}','{HTML, CSS, JavaScript, React}','{React}','{HTML, CSS}'], a:0, why:'React também está em mobile, então não é exclusivo do frontend.'},
    {t:'choice', q:'Exercício 9.1c: quais são as competências ÚNICAS do backend (backend − (frontend ∪ mobile))?', o:['{Python, SQL, Node.js}','{Python, Java, SQL, Node.js}','{Java}','{Python, SQL}'], a:0, why:'Java também está em mobile, então sai.'},
    {t:'choice', q:'Exercício 9.1c: quais são as competências ÚNICAS de mobile (mobile − (frontend ∪ backend))?', o:['{Swift, Kotlin}','{React, Java, Swift, Kotlin}','{React, Java}','{Swift}'], a:0, why:'React (frontend) e Java (backend) aparecem em outras áreas.'},
    {t:'type', q:'Em Python, expresse as competências full-stack (frontend e backend reunidas).', pre:'py> ', tk:['frontend','|','backend'], rx:['^frontend\\s*\\|\\s*backend$'], ex:'frontend | backend', hint:'Operador | é a união.', why:'frontend | backend equivale a frontend.union(backend).'},
    {t:'type', q:'Em Python, expresse as competências exclusivas do frontend em relação a backend e mobile.', pre:'py> ', tk:['frontend','-','(','backend','|','mobile',')'], rx:['^frontend\\s*-\\s*\\(\\s*backend\\s*\\|\\s*mobile\\s*\\)$'], ex:'frontend - (backend | mobile)', hint:'frontend menos a união dos outros dois.', why:'Tira de frontend tudo o que aparece em backend ou mobile.'},
    {t:'choice', q:'Exercício 9.2a: READ = {user1, user2, admin, guest}, WRITE = {user1, admin, developer}, EXECUTE = {admin, developer, system}. Quem tem TODAS as permissões?', o:['{admin}','{user1, admin}','{admin, developer}','∅'], a:0, why:'READ ∩ WRITE = {user1, admin}; intersectando com EXECUTE sobra só admin.'},
    {t:'choice', q:'Exercício 9.2b: quem tem APENAS permissão de leitura?', o:['{user2, guest}','{user1, user2, admin, guest}','{guest}','{user1, admin}'], a:0, why:'READ − (WRITE ∪ EXECUTE) = {user2, guest}: user1 e admin também escrevem.'},
    {t:'choice', q:'Exercício 9.2c: quem tem EXATAMENTE duas permissões?', o:['{user1, developer}','{admin}','{user2, guest, system}','{user1, admin, developer}'], a:0, why:'user1 tem READ e WRITE; developer tem WRITE e EXECUTE. admin tem as três; user2, guest e system têm só uma.'}
    ]},
  { title:'Atividade 10: modelagem de sistemas', open:true,
    lesson:`<p>Exercício 10: usar operações de conjuntos para <b>classificar perfis</b> e o produto cartesiano para <b>modelar combinações</b> em banco de dados.</p>
    <pre>TECH = {programação, IA, blockchain, robótica}      GAMES = {RPG, FPS, estratégia, mobile}
COMMON = {programação, mobile}      Usuário: I = {programação, IA, RPG}</pre>
    <div class="note">No 10.2, os conjuntos CLIENTES, PRODUTOS e PEDIDOS do enunciado listam as <b>colunas</b> (atributos) de cada tabela. Para recomendações, o produto cartesiano é feito entre os <b>registros</b> (linhas): cada par (cliente, produto).</div>`,
    ch:[
    {t:'choice', q:'Exercício 10.1: qual é I ∩ TECH (interesses do usuário na categoria TECH)?', o:['{programação, IA}','{programação}','{RPG}','{programação, IA, RPG}'], a:0, why:'Programação e IA estão em I e em TECH.'},
    {t:'choice', q:'Exercício 10.1: qual é I ∩ GAMES?', o:['{RPG}','{programação, IA}','{programação}','∅'], a:0, why:'Só RPG está em I e em GAMES.'},
    {t:'num', q:'Exercício 10.1: quantos interesses do usuário caem em TECH? |I ∩ TECH|', ans:2, hint:'programação e IA', why:'|I ∩ TECH| = 2, contra |I ∩ GAMES| = 1.'},
    {t:'choice', q:'Exercício 10.1: qual é a categoria de perfil do usuário?', o:['Perfil predominantemente TECH (2 interesses), com um interesse em GAMES','Perfil só GAMES','Perfil sem nenhuma categoria','Perfil só COMMON'], a:0, why:'Comparando as interseções, |I ∩ TECH| = 2 é maior que |I ∩ GAMES| = 1. Há interesse nas duas categorias (um perfil misto, com ênfase em TECH).'},
    {t:'num', q:'Exercício 10.2: uma loja tem 1.000 clientes e 200 produtos. Quantos pares (cliente, produto) existem em CLIENTES × PRODUTOS?', ans:200000, hint:'1.000 · 200', why:'|C × P| = 1.000 · 200 = 200.000 combinações possíveis para análise de recomendações.'},
    {t:'choice', q:'Exercício 10.2: qual comando SQL gera todas as combinações (cliente, produto)?', o:['CLIENTES CROSS JOIN PRODUTOS','CLIENTES INTERSECT PRODUTOS','CLIENTES EXCEPT PRODUTOS','CLIENTES UNION PRODUTOS'], a:0, why:'CROSS JOIN é o produto cartesiano.'},
    {t:'choice', q:'Exercício 10.2: na modelagem, os pedidos reais são...', o:['Um subconjunto do produto cartesiano CLIENTES × PRODUTOS','O próprio produto cartesiano inteiro','A união de CLIENTES com PRODUTOS','Sempre vazios'], a:0, why:'Dos 200.000 pares possíveis, só alguns viraram pedidos. Os pares que NÃO são pedidos (produto cartesiano − pedidos) são candidatos a recomendação.'}
    ]},
  { title:'Argumento ou não? Tipos de sentença', grp:'Introdução à lógica proposicional (Unidade 3 / Aula 1)', open:true, draw:10,
    lesson:`<p>Na lógica computacional usamos as regras da lógica formal, mas <b>valorando</b> o conteúdo como verdadeiro ou falso. Na linguagem natural, muitas frases são <b>argumentos</b>: premissas (razões) que levam a uma conclusão.</p>
    <pre>"É lógico que Pedro será aprovado, pois ele é inteligente e estuda muito
 e todos os alunos inteligentes e estudiosos são aprovados."

Premissas:  1. Pedro é inteligente.  2. Pedro estuda muito.
            3. Todos os alunos inteligentes e estudiosos são aprovados.
Conclusão:  Pedro será aprovado.</pre>
    <p><b>Nem toda frase é um argumento:</b> precisa existir uma conclusão. Não são argumentos:</p>
    <pre>Imperativa (ordem)         "Segure firme!"
Interrogativa (pergunta)   "Você pode abrir a porta?"
Exclamativa                "Que lindo!", "Parabéns!"</pre>
    <div class="note">Só as sentenças <b>declarativas</b> podem ser valoradas como V ou F. Uma sentença declarativa que pode ser V ou F (nunca as duas) é uma <b>proposição</b>. A classificação é <b>binária</b>: V ou F, ou ainda 1 ou 0. Em programação, essas premissas viram <b>regras</b> do algoritmo.</div>
    <p><small>Base: Machado e Cunha (2008, p. 16).</small></p>`,
    ch:[
    SENT_GEN, SENT_GEN, SENT_GEN, SENT_GEN, SENT_GEN, ARG_GEN, ARG_GEN, ARG_GEN, ARG_GEN,
    {t:'choice', q:'"É lógico que o job vai rodar, pois o servidor está ligado, a fila está livre e todo job com servidor ligado e fila livre roda." Qual é a CONCLUSÃO?', o:['O job vai rodar','O servidor está ligado','A fila está livre','Todo job roda'], a:0, why:'A conclusão é o que as razões sustentam: "o job vai rodar". As outras três frases são as premissas.'},
    {t:'choice', q:'Por que "Você pode abrir a porta?" não é um argumento?', o:['É uma pergunta: não tem premissas nem conclusão','Porque é falsa','Porque é longa demais','Porque tem verbo'], a:0, why:'Perguntas, ordens e exclamações não afirmam nada que possa ser valorado como V ou F, e não formam premissas e conclusão.'},
    {t:'choice', q:'Em um algoritmo que decide se um aluno foi aprovado, as premissas ("é inteligente", "estuda muito", "todo aluno inteligente e estudioso é aprovado") viram...', o:['Regras (condições) do programa','Comentários inúteis','Variáveis sem valor','Um loop infinito'], a:0, why:'Premissas viram regras: if inteligente and estuda: aprovado = True.'}
    ]},
  { title:'Proposição, contexto e valoração', draw:10,
    lesson:`<p><b>Proposição</b> é uma sentença <b>declarativa</b> que pode ser classificada como <b>verdadeira ou falsa, jamais ambas</b>. Não pode haver <b>dúvida</b> sobre a classificação. É uma classificação binária: V ou F (1 ou 0).</p>
    <pre>"O Brasil é um país da América Latina."   V
"Minas Gerais é um estado do Nordeste."   F
"São Paulo é a capital do Paraná."        F
"Três mais um é igual a quatro."          V
"Que horas são?"                          não é proposição (pergunta)</pre>
    <p><b>Nem sempre é trivial:</b> "<b>Está chovendo agora</b>" deixa dúvida (onde? pode chover em um ponto da cidade e em outro não), então <b>não</b> é proposição. Com contexto, "Está chovendo agora <b>na minha rua</b>" já pode ser valorada.</p>
    <div class="note"><b>Falsa continua sendo proposição:</b> "9 é primo" é falsa, mas é proposição. Já opiniões ("aquele código é bonito"), ordens, perguntas e sentenças abertas ("x + 2 = 5") não são.</div>`,
    ch:[
    CLASS_GEN, CLASS_GEN, CLASS_GEN, CLASS_GEN, ARITH_PROP_GEN, ARITH_PROP_GEN, ARITH_PROP_GEN, PRIME_PROP_GEN, PRIME_PROP_GEN, PRIME_PROP_GEN,
    {t:'choice', q:'Por que "Está chovendo agora" não é uma proposição, mas "Está chovendo agora na minha rua" é?', o:['A segunda tem contexto (o local), que elimina a dúvida sobre o valor lógico','A primeira é falsa','A segunda é uma pergunta','Não há diferença'], a:0, why:'Proposição exige que não haja dúvida quanto à classificação. O local transforma a frase em algo valorável.'},
    {t:'choice', q:'Qual das duas classificações é possível para uma proposição?', o:['Verdadeira (V ou 1) ou falsa (F ou 0), nunca as duas','As duas ao mesmo tempo','Apenas verdadeira','Verdadeira, falsa ou talvez'], a:0, why:'É uma classificação binária: V/F ou 1/0.'}
    ]},
  { title:'Os três princípios da lógica', draw:9,
    lesson:`<p>Segundo Bispo e Castanheira (2011), toda proposição segue três princípios básicos:</p>
    <pre>Identidade           "Toda proposição é idêntica a si mesma."          P é P
Não contradição      "Uma proposição não pode ser V e F ao mesmo tempo."   não (P e não P)
Terceiro excluído    "Toda proposição é V ou F; não há terceiro valor."    P ou não P</pre>
    <p><b>Notação:</b> usamos letras maiúsculas para as proposições.</p>
    <pre>A: Quinze é menor que vinte.
B: Todos os italianos são europeus.</pre>
    <div class="note"><b>Em programação:</b> um <code>bool</code> vale <code>True</code> ou <code>False</code>, nunca os dois (não contradição) nem um terceiro valor (terceiro excluído). Em SQL, <code>NULL</code> gera <code>UNKNOWN</code>: é uma lógica de <b>três valores</b>, que foge do terceiro excluído.</div>`,
    ch:[
    PRINC_GEN, PRINC_GEN, PRINC_GEN, PRINC_GEN, PRINC_GEN, PRINC_GEN,
    {t:'table', q:'Complete a tabela-verdade de P ∨ ~P (princípio do terceiro excluído).', vars:['P'], f:'P ∨ ~P', fn:p=>p||!p, hint:'Se P é V, a disjunção já é V. Se P é F, ~P é V.', why:'P ∨ ~P é sempre verdadeira: é uma tautologia (terceiro excluído).'},
    {t:'table', q:'Complete a tabela-verdade de P ∧ ~P (negação do princípio da não contradição).', vars:['P'], f:'P ∧ ~P', fn:p=>p&&!p, hint:'P e ~P nunca são verdadeiras juntas.', why:'P ∧ ~P é sempre falsa: é uma contradição. Por isso ~(P ∧ ~P) é sempre verdadeira (não contradição).'},
    {t:'table', q:'Complete a tabela-verdade de ~(P ∧ ~P) (princípio da não contradição).', vars:['P'], f:'~(P ∧ ~P)', fn:p=>!(p&&!p), hint:'Primeiro P ∧ ~P, depois inverta.', why:'~(P ∧ ~P) é sempre verdadeira: nenhuma proposição é V e F ao mesmo tempo.'},
    {t:'table', q:'Complete a tabela-verdade de P ↔ P (identidade: P é P).', vars:['P'], f:'P ↔ P', fn:p=>p===p, hint:'O bicondicional é V quando os dois lados têm o mesmo valor.', why:'P ↔ P é sempre verdadeira: toda proposição é idêntica a si mesma.'}
    ]},
  { title:'Proposições simples, compostas e Diagramas de Euler', draw:10,
    lesson:`<p>Uma proposição é <b>simples</b> quando tem uma única afirmação. É <b>composta</b> quando tem pelo menos duas simples ligadas por um <b>conectivo lógico</b> (conector, operação lógica).</p>
    <pre>A: 11 é um número ímpar.           (simples, V)
B: 11 é um número primo.           (simples, V)
C: 11 é um número ímpar e primo.   (composta: A e B)

"Os suíços fabricam os melhores relógios e os franceses, o melhor vinho"  →  P e S
"Se eu prestar atenção na aula, então tirarei boa nota"                   →  A → R</pre>
    <p>Ao extrair as proposições simples podemos <b>adequar os verbos</b>. O valor da composta depende do valor de cada simples e do conectivo.</p>
    <p><b>Diagramas de Euler:</b> representam frases sobre conjuntos que são proposições:</p>
    <pre>Todo A é B       A dentro de B  (A ⊆ B)
Nenhum A é B     A e B separados (A ∩ B = ∅)</pre>
    <div class="note">As proposições A e B do exemplo são <b>simples</b>, cada uma com uma única afirmação.</div>`,
    ch:[
    SIMPLE_GEN, SIMPLE_GEN, SIMPLE_GEN, CONN_GEN, CONN_GEN, CONN_GEN,
    {t:'choice', q:'Qual diagrama de Euler representa "Todo gato é mamífero"?', o:['O círculo de gato dentro do círculo de mamífero','Os dois círculos separados','O círculo de mamífero dentro do de gato','Os dois círculos iguais e sobrepostos exatamente'], a:0, why:'"Todo A é B" significa A ⊆ B: o conjunto A fica dentro de B.'},
    {t:'choice', q:'Qual diagrama de Euler representa "Nenhum servidor é impressora"?', o:['Dois círculos separados, sem região em comum','Um círculo dentro do outro','Dois círculos que se cruzam','Um único círculo'], a:0, why:'"Nenhum A é B" significa A ∩ B = ∅: os conjuntos são disjuntos.'},
    {t:'choice', q:'"Todo A é B" corresponde, na teoria dos conjuntos, a...', o:['A ⊆ B','A ∩ B = ∅','A = ∅','A ∪ B = ∅'], a:0, why:'Todo elemento de A também está em B: A é subconjunto de B.'},
    {t:'choice', q:'Escrevendo "Se eu prestar atenção na aula, então tirarei boa nota" com A (prestar atenção) e R (tirar boa nota), temos...', o:['A → R','A ∧ R','A ∨ R','R → A'], a:0, why:'"Se... então" é o condicional: antecedente A e consequente R.'},
    {t:'choice', q:'Se A: "11 é ímpar" (V) e B: "11 é primo" (V), qual o valor de C: "11 é ímpar e primo" (A e B)?', o:['Verdadeiro','Falso'], a:0, why:'A composta C = A ∧ B só é verdadeira se as duas simples forem verdadeiras. Aqui são.'}
    ]},
  { title:'Silogismos em cadeia', draw:8,
    lesson:`<p>Um <b>silogismo</b> conclui uma proposição a partir de duas premissas relacionadas. As premissas podem se <b>encadear</b>:</p>
    <pre>1. Todos os seres humanos são mortais.        1. Todos os mamíferos têm espinha dorsal.
2. Sócrates é um ser humano.                  2. Todos os cães são mamíferos.
Conclusão: Sócrates é mortal.                 3. Max é um cão.
                                              Conclusão: Max tem espinha dorsal.</pre>
    <p>A regra geral liga um grupo ao seguinte, e a premissa do indivíduo o coloca no primeiro grupo. Na teoria dos conjuntos é a <b>transitividade</b>: se A ⊆ B e B ⊆ C, então A ⊆ C.</p>
    <div class="note"><b>Cuidado:</b> "Todo A é B" <b>não</b> permite concluir "Todo B é A". Trocar o sentido da regra é uma falácia.</div>`,
    ch:[
    SYLL_GEN, SYLL_GEN, SYLL_GEN, SYLL_GEN, FALL_GEN, FALL_GEN, FALL_GEN,
    {t:'choice', q:'Se A ⊆ B e B ⊆ C, o que se conclui?', o:['A ⊆ C','C ⊆ A','A = C sempre','A ∩ C = ∅'], a:0, why:'Transitividade: tudo que está em A está em B, e tudo que está em B está em C.'},
    {t:'choice', q:'De "Todo A é B" podemos concluir "Todo B é A"?', o:['Não: a regra não vale no sentido contrário','Sim, sempre','Só se A for vazio','Só se B for infinito'], a:0, why:'Todo cão é mamífero, mas nem todo mamífero é cão. Inverter a regra é falácia.'}
    ]},
  { title:'Estudo de caso: controle de acesso às salas', draw:10,
    lesson:`<p><b>Cenário:</b> você precisa criar um programa que decide o acesso de funcionários às salas A, B e C com base em <b>premissas</b>:</p>
    <pre>Alice → Sala A         Bob → Salas A e B       Carol → Sala B
Dave  → nenhuma sala   Eve → Sala C</pre>
    <p>O algoritmo recebe o <b>nome do funcionário</b> e o <b>nome da área</b> e devolve uma conclusão lógica:</p>
    <pre>Se o funcionário tem permissão para a área  →  "Acesso Permitido"
Se não tem                                  →  "Acesso Negado"</pre>
    <p><b>Em Python</b>, cada funcionário é um <b>conjunto</b> de permissões, e a decisão é uma pertinência (<code>∈</code>):</p>
    <pre>permissoes = {"Alice": {"A"}, "Bob": {"A", "B"}, "Carol": {"B"}, "Dave": set(), "Eve": {"C"}}
if sala in permissoes[nome]:  return "Acesso Permitido"
else:                          return "Acesso Negado"</pre>
    <div class="note">Dave não tem nenhuma permissão: seu conjunto é <b>vazio</b>, então a pertinência é sempre falsa. Esse é o ponto em que lógica, conjuntos e programação se encontram.</div>`,
    ch:[
    ACCESS_GEN, ACCESS_GEN, ACCESS_GEN, ACCESS_GEN, ACCESS_GEN, ACCESS_GEN,
    {t:'order', q:'Ordene os passos do algoritmo de controle de acesso.', l:['Receber o nome do funcionário e o nome da sala','Buscar as permissões do funcionário','Verificar se a sala pertence às permissões','Se pertence, devolver "Acesso Permitido"','Senão, devolver "Acesso Negado"'], why:'Primeiro buscamos os dados, depois testamos a pertinência e só então concluímos permitir ou negar.'},
    {t:'num', q:'Quantos funcionários têm acesso à Sala B?', ans:2, hint:'Bob e Carol', why:'Bob (Salas A e B) e Carol (Sala B): 2 funcionários.'},
    {t:'choice', q:'Quem tem acesso a MAIS DE UMA sala?', o:['Bob','Alice','Dave','Eve'], a:0, why:'Só Bob tem permissão para duas salas (A e B).'},
    {t:'choice', q:'Quem tem acesso às Salas A e B ao mesmo tempo? (interseção dos conjuntos de acesso)', o:['{Bob}','{Alice, Bob}','{Bob, Carol}','∅'], a:0, why:'A = {Alice, Bob} e B = {Bob, Carol}: A ∩ B = {Bob}.'},
    {t:'num', q:'Quantos funcionários têm acesso a pelo menos uma sala? (união dos conjuntos de acesso das três salas)', ans:4, hint:'Alice, Bob, Carol, Eve', why:'A ∪ B ∪ C = {Alice, Bob, Carol, Eve}: 4 funcionários. Dave não entra em nenhuma.'},
    {t:'choice', q:'Qual o resultado?', code:'permissoes = {"Alice": {"A"}, "Bob": {"A", "B"}, "Carol": {"B"}, "Dave": set(), "Eve": {"C"}}\nprint("B" in permissoes["Bob"])', o:['True','False','Erro','{"A", "B"}'], a:0, why:'"B" pertence ao conjunto de permissões de Bob, então a pertinência é True: Acesso Permitido.'},
    {t:'choice', q:'Qual o resultado?', code:'permissoes = {"Dave": set()}\nprint("C" in permissoes["Dave"])', o:['False','True','Erro','None'], a:0, why:'O conjunto de Dave é vazio: nenhuma sala pertence a ele. Acesso Negado.'},
    {t:'type', q:'Em Python, escreva a condição que testa se a sala pertence às permissões do funcionário nome (dicionário permissoes).', pre:'py> ', tk:['sala','in','permissoes','[','nome',']'], rx:['^sala\\s+in\\s+permissoes\\s*\\[\\s*nome\\s*\\]$'], ex:'sala in permissoes[nome]', hint:'sala in permissoes[nome]', why:'O operador in testa a pertinência (∈). Se for True, o acesso é permitido.'}
    ]},
  { title:'Conjunção, disjunção e negação', grp:'Conectivos e classificação textual (Unidade 3 / Aula 2)', open:true, draw:10,
    lesson:`<p><b>Conjunção — "e" (AND, ∧):</b> verdadeira <b>somente</b> quando as duas proposições simples são verdadeiras.</p>
    <p><b>Disjunção — "ou" (OR, ∨), forma inclusiva:</b> falsa <b>somente</b> quando as duas são falsas. (Existe também o "ou" exclusivo, visto na missão do bicondicional.)</p>
    <p><b>Negação — "não" (NOT, ~, ¬ ou ′):</b> operador <b>unário</b>: age sobre uma só proposição e <b>troca</b> o valor-verdade. "~A" pode ser lido "Luís não gosta de viajar", "é falso que Luís gosta de viajar" ou "não é verdade que...".</p>
    <pre>A: Quatro é um número par (V)      B: Três é um número ímpar (V)
C: Cinco é maior que dez (F)       D: Sete é um número par (F)

A ∧ B = V     A ∧ C = F     A ∨ C = V     C ∨ D = F     ¬C = V</pre>
    <div class="note"><b>Em Python:</b> <code>and</code>, <code>or</code>, <code>not</code> (em JavaScript: <code>&&</code>, <code>||</code>, <code>!</code>).<br>
    <b>Atenção à precedência:</b> o material trata ∧ e ∨ no mesmo nível (da esquerda para a direita), mas em Python o <code>and</code> é resolvido <b>antes</b> do <code>or</code>. Ao misturar os dois, use <b>parênteses</b>.</div>`,
    ch:[
    EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN,
    {t:'choice', q:'A conjunção A ∧ B é verdadeira quando...', o:['As duas proposições são verdadeiras','Pelo menos uma é verdadeira','As duas são falsas','As duas têm valores diferentes'], a:0, why:'O "e" exige as duas verdadeiras. Se qualquer uma for falsa, o resultado é falso.'},
    {t:'choice', q:'A disjunção inclusiva A ∨ B é falsa quando...', o:['As duas proposições são falsas','Pelo menos uma é falsa','As duas são verdadeiras','Só A é falsa'], a:0, why:'O "ou" inclusivo só falha quando as duas são falsas. Com uma verdadeira (ou as duas) já é verdadeiro.'},
    {t:'choice', q:'Por que a negação é um operador UNÁRIO, enquanto ∧ e ∨ são binários?', o:['Porque age sobre uma só proposição, e ∧ e ∨ unem duas','Porque só vale para números','Porque é mais fraco que os outros','Porque não tem tabela-verdade'], a:0, why:'¬A só precisa de A. Conjunção e disjunção precisam de duas proposições (operandos).'},
    {t:'choice', q:'Qual o resultado em Python?', code:'print(not True and False)', o:['False','True','Erro','None'], a:0, why:'not é resolvido primeiro: (not True) and False = False and False = False.'},
    {t:'choice', q:'Qual o resultado em Python? (atenção à precedência)', code:'print(True or False and False)', o:['True','False','Erro','None'], a:0, why:'Em Python, and é resolvido antes de or: True or (False and False) = True or False = True. Lendo da esquerda para a direita, como no material, daria False. Por isso: use parênteses.'}
    ]},
  { title:'Negação e condicional (as 8 formas)', draw:10,
    lesson:`<p><b>Condicional (implicação) — "se A, então B":</b> A é o <b>antecedente</b> e B o <b>consequente</b>. Símbolo: <b>A → B</b>.</p>
    <pre>V → V = V      V → F = F      F → V = V      F → F = V</pre>
    <p>O condicional só é <b>falso</b> quando o antecedente é verdadeiro e o consequente é falso (a "promessa" é quebrada).</p>
    <p><b>Exemplo:</b> A: "o interruptor foi desligado", B: "a luz apagou". A → B é falso se o interruptor foi desligado e a luz não apagou.</p>
    <p><b>As 8 formas de dizer A → B</b> (Quadro 1, adaptado de Gersting, 2017):</p>
    <pre>1. Se A, então B                  5. B segue de A
2. A condicional B                6. A é condição suficiente para B
3. A, logo B                      7. Basta A para B
4. A só se B; A somente se B      8. B é condição necessária para A</pre>
    <div class="note"><b>Em algoritmos</b> o condicional é o desvio condicional: "se o pagamento for à vista, então conceda 10% de desconto" (<code>if a_vista: desconto = 0.10</code>). <b>Trocar antecedente e consequente muda o sentido:</b> B → A (a recíproca) <b>não</b> é equivalente a A → B.</div>`,
    ch:[
    COND_FORM_GEN, COND_FORM_GEN, COND_FORM_GEN, COND_FORM_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN,
    {t:'table', q:'Complete a tabela-verdade da recíproca B → A.', vars:['A','B'], f:'B → A', fn:(a,b)=>!b||a, hint:'Agora o antecedente é B e o consequente é A.', why:'B → A só é falso quando B é V e A é F. Difere de A → B (falso quando A é V e B é F).'},
    {t:'choice', q:'"Se o interruptor for desligado, então a luz se apagará." O interruptor foi desligado e a luz NÃO apagou. O condicional é...', o:['Falso (V → F)','Verdadeiro','Indeterminado','Uma negação'], a:0, why:'Antecedente verdadeiro e consequente falso: V → F = F. A promessa foi quebrada.'},
    {t:'choice', q:'Por que F → B é sempre verdadeiro, qualquer que seja B?', o:['Porque a "promessa" só é quebrada quando o antecedente é verdadeiro','Porque B é sempre V','Porque F é V','Porque o condicional ignora B'], a:0, why:'Se a condição (antecedente) não aconteceu, nada foi prometido e nada foi quebrado: o condicional é verdadeiro.'},
    {t:'choice', q:'A regra do sistema é: "Se o pagamento for à vista (A), então conceda 10% de desconto (B)". Em qual caso o programa VIOLA a regra?', o:['Pagamento à vista e desconto NÃO concedido','Pagamento a prazo e sem desconto','Pagamento a prazo e com desconto','Pagamento à vista e desconto concedido'], a:0, why:'A → B só é falso com A verdadeiro e B falso. O pagamento a prazo não viola a regra, qualquer que seja o desconto.'},
    {t:'choice', q:'Qual é a negação de A: "Luís gosta de viajar"?', o:['Luís não gosta de viajar','Luís gosta muito de viajar','Luís viaja sempre','Luís gosta de ficar em casa'], a:0, why:'¬A troca o valor-verdade: "Luís não gosta de viajar" (ou "é falso que Luís gosta de viajar").'},
    {t:'choice', q:'"Passar na prova só se estudar." Qual é a leitura correta em símbolos (P: passar, E: estudar)?', o:['P → E','E → P','P ∧ E','P ↔ E'], a:0, why:'"A só se B" é A → B: passar só se estudar significa que, se passou, então estudou.'}
    ]},
  { title:'Bicondicional e ou exclusivo', draw:10,
    lesson:`<p><b>Bicondicional — "A se, e somente se, B" (A ↔ B):</b> é um atalho para <b>(A → B) ∧ (B → A)</b>. É verdadeiro quando A e B têm o <b>mesmo</b> valor (V ↔ V = V e F ↔ F = V).</p>
    <pre>"Lucas receberá o dinheiro se, e somente se, completar o trabalho"
  = "Se receber, completou; e se completou, recebe."</pre>
    <p><b>Ou exclusivo (⊕, XOR):</b> verdadeiro quando A e B têm valores <b>diferentes</b>: A ⊕ B = ¬(A ↔ B) = (A ∨ B) ∧ ¬(A ∧ B).</p>
    <pre>A B | A↔B  A⊕B
V V |  V     F
V F |  F     V
F V |  F     V
F F |  V     F</pre>
    <div class="note"><b>Em Python:</b> A ↔ B é <code>a == b</code>; o ou exclusivo é <code>a != b</code> (ou <code>a ^ b</code> para booleanos).<br>
    No material o exemplo bicondicional aparece com <code>S: A ↔ B</code>, mas as proposições definidas eram P e Q (o certo é P ↔ Q).</div>`,
    ch:[
    EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL2_GEN,
    {t:'table', q:'Complete a tabela-verdade de (A → B) ∧ (B → A).', vars:['A','B'], f:'(A → B) ∧ (B → A)', fn:(a,b)=>imp(a,b)&&imp(b,a), hint:'Resolva os dois condicionais e depois o ∧.', why:'O resultado é idêntico ao de A ↔ B: V quando A e B têm o mesmo valor.'},
    {t:'table', q:'Complete a tabela-verdade do ou exclusivo A ⊕ B.', vars:['A','B'], f:'A ⊕ B', fn:(a,b)=>a!==b, hint:'É verdadeiro quando A e B têm valores diferentes.', why:'A ⊕ B só é V nas linhas em que A e B diferem.'},
    {t:'table', q:'Complete a tabela-verdade de ¬(A ↔ B).', vars:['A','B'], f:'¬(A ↔ B)', fn:(a,b)=>!(a===b), hint:'Primeiro A ↔ B, depois inverta.', why:'¬(A ↔ B) é igual ao ou exclusivo A ⊕ B.'},
    {t:'choice', q:'O bicondicional A ↔ B é verdadeiro quando...', o:['A e B têm o mesmo valor-verdade','A é verdadeiro','B é verdadeiro','A e B têm valores diferentes'], a:0, why:'V ↔ V = V e F ↔ F = V. Com valores diferentes, é falso.'},
    {t:'choice', q:'"O arquivo só abre se, e somente se, a senha estiver correta." Se a senha está ERRADA e o arquivo abriu, a afirmação é...', o:['Falsa (valores diferentes)','Verdadeira','Indeterminada','Uma negação'], a:0, why:'S (senha correta) = F e Q (arquivo abre) = V: valores diferentes, então S ↔ Q é falso.'},
    {t:'type', q:'Em Python, expresse o bicondicional entre os booleanos a e b.', pre:'py> ', tk:['a','==','b'], rx:['^a\\s*==\\s*b$'], ex:'a == b', hint:'Verdadeiro quando os dois têm o mesmo valor.', why:'a == b é True quando a e b são iguais: exatamente o bicondicional.'},
    {t:'type', q:'Em Python, expresse o ou exclusivo entre os booleanos a e b.', pre:'py> ', tk:['a','!=','b'], rx:['^a\\s*(!=|\\^)\\s*b$'], ex:'a != b', hint:'Verdadeiro quando os dois têm valores diferentes.', why:'a != b (ou a ^ b) é True quando exatamente um dos dois é verdadeiro.'}
    ]},
  { title:'Fórmulas bem-formuladas (fbf) e precedência', draw:10,
    lesson:`<p>Encadeando proposições, conectivos e parênteses formamos <b>fórmulas</b>. Nem toda fórmula é válida: só as que seguem as regras de sintaxe, chamadas <b>fórmulas bem-formuladas (fbf, ou wff)</b>.</p>
    <pre>fbf:       (A → B) ∨ C        (A → B) ∧ (B → A)        A → B ∧ ¬C
não fbf:   A A ∧ B     A B     A →     ∧ B     (A ∨ B</pre>
    <p><b>Regras:</b> entre duas proposições há sempre um conectivo binário; a negação (unária) pode vir junto de outro conectivo; parênteses precisam abrir e fechar.</p>
    <p><b>Ordem de precedência</b> (como na matemática: (2+3)×5 = 25, mas 2+3×5 = 17):</p>
    <pre>1. Parênteses (os mais internos primeiro)
2. Negação (¬)
3. Conjunção e disjunção (∧, ∨)   → mesma ordem: da esquerda para a direita
4. Condicional (→)
5. Bicondicional (↔)</pre>
    <p><b>Exemplo:</b> A = V, B = F, C = F em <b>A → B ∧ ¬C</b>: ¬F = V; F ∧ V = F; V → F = <b>F</b>.</p>
    <div class="note">Em Python: <code>not</code> vem antes de <code>and</code>, que vem antes de <code>or</code>. Misturando ∧ e ∨, sempre use parênteses.</div>`,
    ch:[
    FBF_GEN, FBF_GEN, FBF_GEN, FBF_GEN, EVAL3_GEN, EVAL3_GEN, EVAL3_GEN, EVAL3_GEN, TABLE3F_GEN, TABLE3F_GEN,
    {t:'order', q:'Ordene os passos para valorar A → B ∧ ¬C com A = V, B = F e C = F.', l:['Substituir os valores: V → F ∧ ¬F','Resolver a negação: ¬F = V','Resolver a conjunção: F ∧ V = F','Resolver o condicional: V → F = F'], why:'Primeiro a negação, depois a conjunção e por último o condicional. O resultado de cada etapa alimenta a seguinte.'},
    {t:'choice', q:'Qual conectivo é resolvido PRIMEIRO em A → B ∧ ¬C (sem parênteses)?', o:['A negação ¬C','O condicional →','A conjunção ∧','O bicondicional ↔'], a:0, why:'Ordem: ¬, depois ∧/∨, depois →. Então ¬C, depois B ∧ ¬C e, por fim, A → (B ∧ ¬C).'},
    {t:'choice', q:'Por que os parênteses importam? Compare (2 + 3) × 5 e 2 + 3 × 5.', o:['Mudam a ordem das operações: 25 contra 17','Não mudam nada','Só servem para enfeitar','Tornam a fórmula inválida'], a:0, why:'Parênteses indicam o que resolver primeiro. O mesmo vale para fórmulas lógicas: (A → B) ∨ C é diferente de A → (B ∨ C).'}
    ]},
  { title:'Equivalências: De Morgan e outras', draw:9,
    lesson:`<p>Duas fórmulas são <b>equivalentes</b> quando têm o mesmo resultado para <b>todas</b> as combinações de entrada. Dá para provar comparando as tabelas-verdade.</p>
    <p><b>Exemplo (De Morgan):</b> ¬(A ∨ B) e ¬A ∧ ¬B dão F, F, F, V nas entradas (V,V), (V,F), (F,V), (F,F): são equivalentes.</p>
    <pre>¬(A ∨ B)  ≡  ¬A ∧ ¬B          ¬(A ∧ B)  ≡  ¬A ∨ ¬B        (De Morgan)
A → B     ≡  ¬A ∨ B            A → B     ≡  ¬B → ¬A          (contrapositiva)
A ↔ B     ≡  (A → B) ∧ (B → A)  ¬¬A       ≡  A                 (dupla negação)</pre>
    <div class="note"><b>Em código:</b> <code>not (a or b)</code> equivale a <code>not a and not b</code>. E <code>not (idade >= 18 and tem_cnh)</code> equivale a <code>idade < 18 or not tem_cnh</code>.</div>`,
    ch:[
    EQUIV_GEN, EQUIV_GEN, EQUIV_GEN, EQUIV_GEN, EQUIV_GEN, EQUIV_GEN, EQUIV_GEN,
    {t:'table', q:'Complete a tabela-verdade de ¬A ∧ ¬B (compare com ¬(A ∨ B)).', vars:['A','B'], f:'¬A ∧ ¬B', fn:(a,b)=>!a&&!b, hint:'Só é verdadeira quando as duas são falsas.', why:'F, F, F, V: igual a ¬(A ∨ B). Por isso são equivalentes (lei de De Morgan).'},
    {t:'choice', q:'Qual condição em Python é equivalente a: not (idade >= 18 and tem_cnh)?', o:['idade < 18 or not tem_cnh','idade < 18 and not tem_cnh','idade >= 18 or tem_cnh','not idade >= 18 and tem_cnh'], a:0, why:'De Morgan: a negação do "e" vira "ou" das negações. A negação de idade >= 18 é idade < 18.'},
    {t:'choice', q:'Qual condição em Python é equivalente a: not (chovendo or frio)?', o:['not chovendo and not frio','not chovendo or not frio','chovendo and frio','chovendo or not frio'], a:0, why:'De Morgan: a negação do "ou" vira "e" das negações.'}
    ]},
  { title:'Estudo de caso: as férias de Carlos (disjunção)', draw:10,
    lesson:`<p><b>Cenário:</b> Carlos tem duas opções de férias: <b>M</b> (passeio pelas montanhas) e <b>P</b> (viagem à praia). Ele gosta das duas, prefere montanhas (esportes ao ar livre), mas amigos vão à praia na mesma época.</p>
    <pre>M ∨ P      "Carlos prefere as montanhas OU quer passar tempo com os amigos na praia"</pre>
    <p>Com a disjunção, ele pode escolher M ou P conforme o que valoriza mais.</p>
    <div class="note"><b>Para pensar:</b> o "ou" do material é o <b>inclusivo</b> (M ∨ P é V também quando os dois são V). Na vida real, Carlos <b>não pode estar nos dois lugares ao mesmo tempo</b>; se a regra for "um ou outro, nunca os dois", o operador certo é o <b>ou exclusivo (M ⊕ P)</b>.</div>`,
    ch:[
    EVAL2_GEN, EVAL2_GEN, EVAL2_GEN,
    {t:'choice', q:'M: "Passeio pelas montanhas" e P: "Viagem à praia". Como escrever "Carlos prefere montanhas OU quer passar tempo com os amigos na praia"?', o:['M ∨ P','M ∧ P','M → P','¬M ∧ ¬P'], a:0, why:'"Ou" é a disjunção (∨).'},
    {t:'table', q:'Complete a tabela-verdade de M ∨ P.', vars:['M','P'], f:'M ∨ P', fn:(m,p)=>m||p, hint:'Só é falsa quando as duas são falsas.', why:'M ∨ P só é F se Carlos não escolher nenhuma das duas opções.'},
    {t:'choice', q:'Com M = V e P = V (as duas escolhas ao mesmo tempo), qual o valor de M ∨ P no "ou" inclusivo?', o:['Verdadeiro','Falso'], a:0, why:'O ou inclusivo é verdadeiro quando pelo menos uma é verdadeira, inclusive as duas.'},
    {t:'choice', q:'Carlos só tem férias para UM destino: "ou montanhas, ou praia, nunca os dois". Que operador modela melhor?', o:['Ou exclusivo (M ⊕ P)','Conjunção (M ∧ P)','Ou inclusivo (M ∨ P)','Bicondicional (M ↔ P)'], a:0, why:'O ou exclusivo é verdadeiro quando exatamente uma das opções é escolhida.'},
    {t:'table', q:'Complete a tabela-verdade do ou exclusivo M ⊕ P.', vars:['M','P'], f:'M ⊕ P', fn:(m,p)=>m!==p, hint:'Verdadeiro quando os valores diferem.', why:'M ⊕ P é F quando as duas são V (nos dois lugares) ou as duas são F (em lugar nenhum).'},
    {t:'type', q:'Em Python, expresse a decisão de Carlos com o ou inclusivo (variáveis montanha e praia).', pre:'py> ', tk:['montanha','or','praia'], rx:['^montanha\\s+or\\s+praia$'], ex:'montanha or praia', hint:'Use o operador or.', why:'montanha or praia é True se pelo menos uma das opções é True.'},
    {t:'type', q:'Em Python, expresse a regra "um destino ou o outro, nunca os dois" (ou exclusivo) com as variáveis montanha e praia.', pre:'py> ', tk:['montanha','!=','praia'], rx:['^montanha\\s*(!=|\\^)\\s*praia$'], ex:'montanha != praia', hint:'Os valores devem ser diferentes.', why:'montanha != praia é True quando exatamente uma é True: o ou exclusivo.'}
    ]},
  { title:'Arena de conectivos: revisão da Aula 2', open:true, draw:12, ch:[ EVAL2_GEN, EVAL2_GEN, EVAL2_GEN, EVAL3_GEN, EVAL3_GEN, EVAL3_GEN, EQUIV_GEN, EQUIV_GEN, FBF_GEN, FBF_GEN, COND_FORM_GEN, COND_FORM_GEN, TABLE3F_GEN, TABLE3F_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> sobre conectivos: valoração com 2 e 3 proposições, tabelas-verdade, as 8 formas do condicional, fórmulas bem-formuladas, precedência e equivalências.</p>
    <div class="note">Dica: sempre resolva primeiro os parênteses, depois a negação, depois ∧/∨, depois → e por último ↔.</div>`},
  { title:'O que são métodos dedutivos', grp:'Métodos dedutivos (Unidade 3 / Aula 3)', open:true, draw:10,
    lesson:`<p><b>Métodos dedutivos</b> aplicam <b>regras lógicas</b> a premissas (ou axiomas) para chegar a conclusões. Se as premissas são verdadeiras e as regras são válidas, a conclusão também é verdadeira.</p>
    <pre>Validade dedutiva   a estrutura garante: premissas verdadeiras ⇒ conclusão verdadeira
Regras de inferência  modus ponens, modus tollens, silogismo hipotético...
Lógica proposicional  afirmações simples, ligadas por conectivos
Lógica de 1ª ordem    predicados e quantificadores (∀, ∃): relações mais complexas
Prova de teoremas     parte de axiomas e aplica regras até a conclusão
Sistemas formais      Peano (aritmética), provadores assistidos por computador como o Coq</pre>
    <p><b>Na computação:</b> verificação formal de software, raciocínio baseado em conhecimento e resolução de problemas de IA.</p>
    <div class="note"><b>Limitações:</b> a dedução depende da qualidade das premissas e das regras. Nem todo problema se resolve por dedução: usam-se também a <b>indução</b> (generalizar a partir de casos) e a <b>abdução</b> (inferir a melhor explicação, como ao depurar um bug).</div>`,
    ch:[
    INFER_GEN, INFER_GEN, INFER_GEN, FOL_GEN, FOL_GEN, FOL_GEN,
    {t:'choice', q:'Em um argumento dedutivo VÁLIDO cujas premissas são todas verdadeiras, a conclusão é...', o:['Necessariamente verdadeira','Apenas provável','Possivelmente falsa','Indeterminada'], a:0, why:'Essa é a garantia da validade dedutiva: a estrutura lógica faz a verdade das premissas "passar" para a conclusão.'},
    {t:'choice', q:'Qual destes é um exemplo de regra de inferência?', o:['Modus ponens','Tabela periódica','Diagrama de Venn','Notação de conjuntos'], a:0, why:'Modus ponens, modus tollens e silogismo hipotético são regras de inferência da lógica proposicional.'},
    {t:'choice', q:'Qual destes é um sistema formal ou ferramenta de prova assistida por computador?', o:['O provador Coq (e o sistema axiomático de Peano)','O Excel','O Photoshop','O Git'], a:0, why:'Sistemas formais definem rigorosamente estrutura e regras. O Coq é usado para verificar provas por computador.'},
    {t:'choice', q:'Qual aplicação da dedução lógica na ciência da computação o material cita?', o:['Verificação formal de software','Edição de imagens','Compressão de áudio','Renderização 3D'], a:0, why:'Dedução lógica é usada para provar que um programa respeita sua especificação, além de raciocínio baseado em conhecimento e IA.'},
    {t:'choice', q:'Qual é uma limitação dos métodos dedutivos?', o:['Dependem da qualidade das premissas e das regras usadas','Nunca garantem nada','Só funcionam com números','Não podem ser usados em computação'], a:0, why:'Se as premissas forem falsas, uma dedução válida pode levar a uma conclusão falsa ("lixo entra, lixo sai").'}
    ]},
  { title:'Argumentos, validade e tautologias', draw:10,
    lesson:`<p>Um <b>argumento</b> é um conjunto de proposições (ou fbf) em que uma, a <b>conclusão C</b>, é consequência das outras, as <b>hipóteses (premissas)</b>. Simbolicamente:</p>
    <pre>P1 ∧ P2 ∧ P3 ∧ ... ∧ Pn  →  C</pre>
    <p>As hipóteses se ligam pela conjunção e implicam a conclusão pelo condicional. Um argumento é <b>válido</b> quando essa fórmula é uma <b>tautologia</b> (V para todas as combinações de entrada). Basta <b>um contraexemplo</b> para torná-lo inválido.</p>
    <div class="note"><b>Proposições são V ou F; argumentos são válidos ou inválidos</b> (nunca "verdadeiros"). Só a forma conta, e não o conteúdo.</div>
    <p><b>Exemplo (modus ponens):</b> "Se Washington foi o 1º presidente, então Adams foi o 1º vice. Washington foi o 1º presidente. Portanto, Adams foi o 1º vice." Forma: <code>(A → B) ∧ A → B</code>, uma tautologia, logo é válido.</p>
    <p><b>Exemplo inválido:</b> "Pedro I proclamou a independência (A) e Jefferson escreveu a Declaração dos EUA (B). Portanto, todo dia tem 24 horas (C)." Forma: <code>A ∧ B → C</code>. As três são verdadeiras, mas o argumento é <b>inválido</b>: ele falha, por exemplo, para <b>A = V, B = V, C = F</b>, pois a conclusão nada tem a ver com as hipóteses.</p>
    <pre>Testar a validade por tabela-verdade: 2^n linhas para n proposições simples.</pre>`,
    ch:[
    ARGV_GEN, ARGV_GEN, ARGV_GEN, ARGV_GEN, CEX_GEN, CEX_GEN, CEX_GEN, TT_ROWS_GEN, TT_ROWS_GEN,
    {t:'table', q:'Complete a tabela-verdade do modus ponens: (A → B) ∧ A → B.', vars:['A','B'], f:'(A → B) ∧ A → B', fn:(a,b)=>imp(imp(a,b)&&a,b), hint:'Resolva (A → B), depois ∧ A, e por último o → B.', why:'O resultado é V nas quatro linhas: é uma tautologia, então o argumento é válido.'},
    {t:'table', q:'Complete a tabela-verdade de (A → B) ∧ B → A (afirmação do consequente).', vars:['A','B'], f:'(A → B) ∧ B → A', fn:(a,b)=>imp(imp(a,b)&&b,a), hint:'Procure a linha em que A → B e B são V mas A é F.', why:'Falha em A = F, B = V: não é tautologia. A forma é a falácia da afirmação do consequente.'},
    {t:'choice', q:'Um argumento tem premissas e conclusão todas VERDADEIRAS no mundo real, mas a forma é A ∧ B → C (conclusão sem relação com as premissas). Ele é...', o:['Inválido: a validade depende da forma, e não do conteúdo','Válido, porque tudo é verdadeiro','Verdadeiro','Uma tautologia'], a:0, why:'A ∧ B → C não é tautologia (falha com A = V, B = V, C = F). Premissas e conclusão verdadeiras não bastam para validade.'},
    {t:'choice', q:'Um argumento que contém proposições FALSAS pode ser válido?', o:['Sim: a validade depende só da forma','Não, nunca','Só se a conclusão for verdadeira','Só se todas as premissas forem falsas'], a:0, why:'Ex.: "Todo pássaro tem 4 patas. Pingu é pássaro. Logo, Pingu tem 4 patas." tem premissa falsa e forma válida. Mas só garante conclusão verdadeira se as premissas forem verdadeiras.'},
    {t:'choice', q:'Qual afirmação usa corretamente os termos?', o:['A proposição é verdadeira ou falsa; o argumento é válido ou inválido','O argumento é verdadeiro ou falso; a proposição é válida ou inválida','Os dois são verdadeiros ou falsos','Os dois são válidos ou inválidos'], a:0, why:'Proposições têm valor lógico (V/F). Argumentos têm validade (válido/inválido).'},
    {t:'type', q:'Em Python, gere todas as combinações de entrada V/F para 3 proposições (use product).', pre:'py> ', tk:['product','(','[','True',',','False',']',',','repeat','=','3',')'], nosp:true, rx:['^product\\(\\s*\\[\\s*True\\s*,\\s*False\\s*\\]\\s*,\\s*repeat\\s*=\\s*3\\s*\\)$'], ex:'product([True, False], repeat=3)', hint:'product([True, False], repeat=n)', why:'Isso gera as 2³ = 8 linhas da tabela-verdade. É a base do algoritmo TestaTautologia: testar se a fórmula é V em todas as linhas.'}
    ]},
  { title:'Regras de inferência', draw:10,
    lesson:`<p><b>Regras de inferência</b> permitem passar das premissas à conclusão. As principais:</p>
    <pre>Modus ponens (afirmação)     A → B,  A          ⊢  B
Modus tollens (negação)      A → B,  ¬B         ⊢  ¬A
Silogismo hipotético         A → B,  B → C      ⊢  A → C
Silogismo disjuntivo         A ∨ B,  ¬A         ⊢  B</pre>
    <p>Cada uma corresponde a uma <b>tautologia</b>: por exemplo, modus ponens é <code>(A → B) ∧ A → B</code>.</p>
    <div class="note"><b>Cuidado com as falácias parecidas:</b><br>
    • <b>Afirmação do consequente</b>: A → B, B ⊢ A (inválida)<br>
    • <b>Negação do antecedente</b>: A → B, ¬A ⊢ ¬B (inválida)</div>
    <p><small>O silogismo disjuntivo é uma regra clássica adicional; o material destaca modus ponens, modus tollens e silogismo hipotético.</small></p>`,
    ch:[
    RULE_GEN, RULE_GEN, RULE_GEN, RULE_GEN, RULE_GEN, RULE_GEN, RULE_GEN,
    {t:'choice', q:'Qual regra permite concluir ¬A a partir de A → B e ¬B?', o:['Modus tollens','Modus ponens','Silogismo hipotético','Afirmação do consequente'], a:0, why:'Modus tollens: se a consequência não ocorreu, a condição não ocorreu.'},
    {t:'choice', q:'Qual regra permite concluir A → C a partir de A → B e B → C?', o:['Silogismo hipotético','Modus ponens','Modus tollens','Silogismo disjuntivo'], a:0, why:'Silogismo hipotético: encadeia dois condicionais.'},
    {t:'choice', q:'De "A → B" e "B" podemos concluir "A"?', o:['Não: é a falácia da afirmação do consequente','Sim, por modus ponens','Sim, por modus tollens','Sim, sempre'], a:0, why:'B pode ser verdadeiro por outros motivos. A tabela falha para A = F e B = V.'},
    {t:'order', q:'Ordene a sequência de demonstração (hipóteses primeiro, depois as regras aplicadas).', l:['A → B   (hipótese)','B → C   (hipótese)','A   (hipótese)','B   (1, 3, modus ponens)','C   (2, 4, modus ponens)'], why:'Primeiro listamos as hipóteses. Depois cada linha nova vem de aplicar uma regra a linhas anteriores, indicando a regra e as linhas usadas. A última linha é a conclusão.'},
    {t:'choice', q:'Na sequência de demonstração, o que cada linha representa?', o:['Uma hipótese ou o resultado de aplicar uma regra a linhas anteriores','Uma opinião do autor','Sempre uma tautologia nova','Um contraexemplo'], a:0, why:'Cada fbf da sequência é uma hipótese ou resulta de uma regra de dedução aplicada a fbfs anteriores. Ao lado de cada linha indicamos qual dos dois casos é.'},
    {t:'choice', q:'Na demonstração "1. A → B (hip.), 2. A (hip.)", qual é a linha 3 correta?', o:['B   (1, 2, modus ponens)','A   (1, 2, modus tollens)','¬B   (1, 2, modus ponens)','C   (hipótese)'], a:0, why:'Com A → B e A aplicamos modus ponens e obtemos B.'}
    ]},
  { title:'Valoração de fbf e tabelas-verdade', draw:10,
    lesson:`<p>Uma fbf é valorada em V ou F a partir dos <b>valores de entrada</b> das proposições, aplicando os conectivos na ordem de precedência. O mesmo conectivo dá resultados diferentes conforme as entradas.</p>
    <pre>A ∧ B ∨ C   com A = V, B = V, C = F:   V ∧ V = V;  V ∨ F = V   →  V
A ∧ B ∨ C   com A = V, B = F, C = F:   V ∧ F = F;  F ∨ F = F   →  F</pre>
    <p>A <b>tabela-verdade</b> mostra a valoração para todas as combinações de entrada. Se o resultado é V em todas, é uma <b>tautologia</b>; se é F em todas, uma <b>contradição</b>.</p>
    <div class="note">Misturando ∧ e ∨, use parênteses para não depender da precedência (em Python, <code>and</code> é resolvido antes de <code>or</code>).</div>`,
    ch:[
    EVAL3_GEN, EVAL3_GEN, EVAL3_GEN, EVAL3_GEN, TABLE3F_GEN, TABLE3F_GEN, TABLE3F_GEN,
    {t:'choice', q:'Qual o valor de (A ∧ B) ∨ C com A = V, B = V e C = F?', o:['Verdadeiro','Falso'], a:0, why:'(V ∧ V) ∨ F = V ∨ F = V.'},
    {t:'choice', q:'Qual o valor de (A ∧ B) ∨ C com A = V, B = F e C = F?', o:['Falso','Verdadeiro'], a:0, why:'(V ∧ F) ∨ F = F ∨ F = F.'},
    {t:'choice', q:'Uma fórmula resulta em V para todas as combinações de entrada. Como se chama?', o:['Tautologia','Contradição','Contingência','Falácia'], a:0, why:'Tautologia: sempre verdadeira. Contradição: sempre falsa. Contingência: depende das entradas.'},
    {t:'choice', q:'A fórmula A ∧ ¬A é...', o:['Uma contradição (sempre falsa)','Uma tautologia','Verdadeira se A é V','Uma contingência'], a:0, why:'A e ¬A nunca são verdadeiras juntas: A ∧ ¬A é F em todas as linhas.'}
    ]},
  { title:'Estudo de caso: avaliação automática de alunos', draw:8,
    lesson:`<p><b>Cenário:</b> uma escola quer um sistema que avalie o desempenho dos alunos e emita relatórios de aprovação ou reprovação, aplicando <b>fórmulas lógicas</b>.</p>
    <pre>1. Definir os critérios (ex.: média em Matemática ≥ 5,0)
2. Modelar as fórmulas lógicas
3. Entrada de notas (o sistema calcula as médias)
4. Valoração das fórmulas: se todas forem V, o aluno é aprovado
5. Emissão de relatórios
6. Testes e verificação</pre>
    <p><b>Em código:</b> cada critério é uma proposição e a decisão combina os conectivos.</p>
    <pre>aprovado = media_mat >= 5.0 and media_port >= 5.0 and freq >= 75</pre>
    <div class="note"><b>Teste de limites:</b> como a regra usa "≥", um aluno com média exatamente 5,0 é <b>aprovado</b>; se a regra fosse "&gt;", seria reprovado. Casos de borda são os que mais quebram sistemas reais.</div>`,
    ch:[
    STUDENT_GEN, STUDENT_GEN, STUDENT_GEN, STUDENT_GEN, STUDENT_GEN, STUDENT_GEN,
    {t:'order', q:'Ordene as etapas do sistema de avaliação.', l:['Definir os critérios de avaliação','Modelar as fórmulas lógicas','Receber as notas e calcular as médias','Valorar as fórmulas lógicas','Emitir os relatórios de aprovação ou reprovação','Testar e verificar o sistema'], why:'Primeiro as regras (critérios e fórmulas), depois os dados (notas), então a valoração, os relatórios e, por fim, os testes de verificação.'},
    {t:'choice', q:'Regra: aprovado se média ≥ 5,0. Um aluno tem média exatamente 5,0. Resultado?', o:['Aprovado','Reprovado'], a:0, why:'5,0 ≥ 5,0 é verdadeiro. Se a regra fosse "média > 5,0", seria reprovado.'},
    {t:'choice', q:'Se a regra fosse "média > 5,0" (maior estrito), um aluno com média 5,0 seria...', o:['Reprovado','Aprovado'], a:0, why:'5,0 > 5,0 é falso. Uma diferença de um símbolo (≥ ou >) muda o resultado, por isso testamos os valores de borda.'},
    {t:'choice', q:'No material, quando o aluno é aprovado na disciplina?', o:['Quando todas as fórmulas lógicas da disciplina são verdadeiras','Quando uma fórmula é verdadeira','Quando nenhuma é verdadeira','Sempre'], a:0, why:'O sistema avalia as fórmulas com as notas; se todas são V, aprova; caso contrário, reprova.'},
    {t:'type', q:'Em Python, escreva a condição: média de Matemática maior ou igual a 5,0 E frequência maior ou igual a 75 (variáveis media e freq).', pre:'py> ', tk:['media','>=','5.0','and','freq','>=','75'], rx:['^media\\s*>=\\s*5(\\.0)?\\s+and\\s+freq\\s*>=\\s*75$'], ex:'media >= 5.0 and freq >= 75', hint:'Duas comparações ligadas por and.', why:'Cada comparação é uma proposição; o and é a conjunção. Aprovado só se as duas forem True.'}
    ]},
  { title:'Arena de métodos dedutivos', open:true, draw:12, ch:[ ARGV_GEN, ARGV_GEN, CEX_GEN, RULE_GEN, RULE_GEN, RULE_GEN, INFER_GEN, FOL_GEN, STUDENT_GEN, STUDENT_GEN, TT_ROWS_GEN, EVAL3_GEN, TABLE3F_GEN, EQUIV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de métodos dedutivos: validade de argumentos, contraexemplos, regras de inferência, tipos de raciocínio, lógica proposicional x de 1ª ordem e o sistema de avaliação de alunos.</p>
    <div class="note">Para decidir se um argumento é válido: monte a fórmula P1 ∧ ... ∧ Pn → C e procure um contraexemplo. Se não houver nenhum, é tautologia.</div>`},
  { title:'Regras de equivalência', grp:'Inferência lógica (Unidade 3 / Aula 4)', open:true, draw:10,
    lesson:`<p>As regras de dedução se dividem em <b>equivalência</b> e <b>inferência</b>. Duas fbf são equivalentes quando dão o mesmo resultado para todas as entradas. Com uma <b>regra de equivalência</b> podemos <b>substituir</b> uma fbf pela outra sem mudar o resultado lógico.</p>
    <pre>Regra                       Expressão          Equivalente
Comutatividade (com)        P ∨ Q              Q ∨ P         (idem com ∧)
Associatividade (ass)       (P ∨ Q) ∨ R        P ∨ (Q ∨ R)   (idem com ∧)
Leis de De Morgan           ¬(P ∨ Q)           ¬P ∧ ¬Q
                            ¬(P ∧ Q)           ¬P ∨ ¬Q
Condicional (cond)          P → Q              ¬P ∨ Q
Dupla negação (dn)          P                  ¬¬P
Definição de equivalência   P ↔ Q              (P → Q) ∧ (Q → P)</pre>
    <div class="note"><b>As regras de equivalência valem nos dois sentidos:</b> onde aparecer Q ∨ P podemos escrever P ∨ Q, e vice-versa.<br>
    <b>Atenção:</b> no Quadro 1 do material, as leis de De Morgan aparecem com as negações incompletas ("¬P ∨ Q" e "¬P ∧ Q"). O correto é <b>¬(P ∨ Q) ≡ ¬P ∧ ¬Q</b> e <b>¬(P ∧ Q) ≡ ¬P ∨ ¬Q</b>.<br>
    <b>Em código:</b> <code>not (a or b)</code> ≡ <code>not a and not b</code>; <code>p → q</code> ≡ <code>not p or q</code>; <code>not not p</code> ≡ <code>p</code>.</div>`,
    ch:[
    EQNAME_GEN, EQNAME_GEN, EQNAME_GEN, EQNAME_GEN, EQNAME_GEN, EQAPPLY_GEN, EQAPPLY_GEN, EQAPPLY_GEN, EQAPPLY_GEN, EQAPPLY_GEN,
    {t:'choice', q:'As regras de equivalência podem ser usadas em quais sentidos?', o:['Nos dois sentidos (a substituição vale de ida e de volta)','Só da esquerda para a direita','Só da direita para a esquerda','Em nenhum sentido'], a:0, why:'Como as duas fbf são equivalentes, uma pode substituir a outra em qualquer direção.'},
    {t:'choice', q:'Qual é a forma correta da primeira lei de De Morgan?', o:['¬(P ∨ Q) ≡ ¬P ∧ ¬Q','¬(P ∨ Q) ≡ ¬P ∨ Q','¬(P ∨ Q) ≡ ¬P ∨ ¬Q','¬(P ∨ Q) ≡ P ∧ Q'], a:0, why:'A negação de um "ou" vira "e" das negações. Cuidado: as duas partes são negadas.'},
    {t:'choice', q:'Qual condição em Python é equivalente a: not (a or b)?', o:['not a and not b','not a or not b','a and b','not a or b'], a:0, why:'Lei de De Morgan: a negação do "ou" vira "e" das negações.'},
    {t:'choice', q:'Em Python, como escrever o condicional "se p então q" usando só not e or?', o:['not p or q','p or not q','not p and q','p and q'], a:0, why:'Regra do condicional: P → Q ≡ ¬P ∨ Q.'}
    ]},
  { title:'Regras de inferência (a tabela corrigida)', draw:10,
    lesson:`<p>Na <b>inferência</b>, dadas certas fbf (as "hipóteses"), podemos <b>deduzir</b> outra. Seis regras principais (o Quadro 2 do material chegou embaralhado; esta é a forma correta):</p>
    <pre>Modus ponens (MP)        P → Q,  P          ⊢  Q
Modus tollens (MT)       P → Q,  ¬Q         ⊢  ¬P
Silogismo hipotético (SH) P → Q,  Q → R     ⊢  P → R
Conjunção (conj)         P,  Q              ⊢  P ∧ Q
Simplificação (simp)     P ∧ Q              ⊢  P
Adição (ad)              P                  ⊢  P ∨ Q</pre>
    <p>Exemplos: <b>MP</b> — "Se João receber o salário, vai ao cinema. João recebeu. Logo, vai ao cinema." <b>MT</b> — "Se João desligar o interruptor, a lâmpada apaga. A lâmpada não apagou. Logo, ele não desligou." <b>SH</b> — "Se as árvores florescem, começa a primavera. Se começa a primavera, dão frutos. Logo, se florescem, dão frutos."</p>
    <div class="note"><b>Só um sentido:</b> ao contrário das equivalências, as regras de inferência <b>não funcionam ao contrário</b>: de Q não se deduz P → Q com segurança. Cada regra, escrita como fórmula, é uma tautologia (por exemplo <code>(P → Q) ∧ P → Q</code>).<br>
    <b>Cuidado com a adição:</b> no material o texto diz que ela acrescenta uma proposição "por meio de uma conjunção", mas a regra usa a <b>disjunção</b>: <b>P ⊢ P ∨ Q</b>.</div>`,
    ch:[
    INFC_GEN, INFC_GEN, INFC_GEN, INFC_GEN, INFN_GEN, INFN_GEN, INFN_GEN, INFN_GEN,
    {t:'choice', q:'As regras de inferência valem nos dois sentidos, como as de equivalência?', o:['Não: só da coluna "De" para a coluna "Podemos deduzir"','Sim, sempre','Só o modus ponens','Só a adição'], a:0, why:'A inferência é unidirecional. Por exemplo, de P deduz-se P ∨ Q, mas de P ∨ Q não se deduz P.'},
    {t:'choice', q:'Qual é a regra da ADIÇÃO?', o:['De P deduz-se P ∨ Q','De P deduz-se P ∧ Q','De P ∨ Q deduz-se P','De P e Q deduz-se P ∨ Q'], a:0, why:'Adição: acrescenta uma proposição qualquer por DISJUNÇÃO. Se P é verdadeira, P ∨ Q é verdadeira, qualquer que seja Q.'},
    {t:'choice', q:'A regra da SIMPLIFICAÇÃO "faz o contrário" da conjunção. Qual é ela?', o:['De P ∧ Q deduz-se P','De P deduz-se P ∧ Q','De P ∨ Q deduz-se P','De P → Q deduz-se P'], a:0, why:'Conjunção junta P e Q em P ∧ Q; simplificação separa: de P ∧ Q deduz-se P (ou Q).'},
    {t:'choice', q:'De "P ∨ Q" podemos deduzir "P" pelas regras de inferência?', o:['Não: de uma disjunção não se deduz um dos lados','Sim, por simplificação','Sim, por adição','Sim, por modus ponens'], a:0, why:'P ∨ Q pode ser verdadeira só por causa de Q. A adição vai de P para P ∨ Q, e não ao contrário.'},
    {t:'table', q:'Complete a tabela-verdade da regra da adição: P → P ∨ Q.', vars:['P','Q'], f:'P → P ∨ Q', fn:(p,q)=>!p||(p||q), hint:'Quando P é V, P ∨ Q é V.', why:'É sempre verdadeira (tautologia): a adição é uma regra válida.'}
    ]},
  { title:'Sequências de demonstração', draw:10,
    lesson:`<p>Para mostrar que um argumento é <b>válido</b> sem montar toda a tabela-verdade, usamos uma <b>sequência de demonstração</b>: cada linha é uma <b>hipótese</b> ou o <b>resultado de uma regra</b> aplicada a linhas anteriores, e a última linha é a <b>conclusão</b>.</p>
    <p><b>Exemplo:</b> (¬A ∨ B) ∧ (B → C) → (A → C). Hipóteses: ¬A ∨ B e B → C. Conclusão: A → C (um condicional: sugere o silogismo hipotético).</p>
    <pre>1. ¬A ∨ B   (hipótese)
2. B → C    (hipótese)
3. A → B    (1, condicional)             ← equivalência
4. A → C    (3, 2, silogismo hipotético)  ← inferência</pre>
    <p>Em 4 passos provamos que o argumento é válido. No material a linha 4 traz "(3, 4, SH)", mas o correto é <b>(3, 2, SH)</b>.</p>
    <div class="note"><b>Analogia com programação:</b> é como uma sequência de comandos: cada linha segue as regras da linguagem e leva da entrada à saída desejada. Não existe receita; a prática desenvolve o raciocínio.</div>`,
    ch:[
    PJ_GEN, PJ_GEN, PJ_GEN, PJ_GEN, PJ_GEN, PJ_GEN,
    {t:'order', q:'Ordene a demonstração do argumento (¬A ∨ B) ∧ (B → C) → (A → C).', l:['¬A ∨ B   (hipótese)','B → C   (hipótese)','A → B   (1, condicional)','A → C   (3, 2, silogismo hipotético)'], why:'Primeiro as hipóteses; depois a equivalência do condicional transforma ¬A ∨ B em A → B; por fim o silogismo hipotético encadeia A → B e B → C.'},
    {t:'order', q:'Ordene a demonstração de P → Q, P ∧ R ⊢ Q.', l:['P → Q   (hipótese)','P ∧ R   (hipótese)','P   (2, simplificação)','Q   (1, 3, modus ponens)'], why:'Simplificação extrai P de P ∧ R; com P → Q, o modus ponens dá Q.'},
    {t:'order', q:'Ordene a demonstração de ¬(A ∨ B) ⊢ ¬A.', l:['¬(A ∨ B)   (hipótese)','¬A ∧ ¬B   (1, De Morgan)','¬A   (2, simplificação)'], why:'De Morgan transforma a negação do "ou" em "e" das negações; a simplificação separa ¬A.'},
    {t:'order', q:'Ordene a demonstração de A ⊢ ¬¬A ∨ B.', l:['A   (hipótese)','¬¬A   (1, dupla negação)','¬¬A ∨ B   (2, adição)'], why:'A dupla negação (equivalência) dá ¬¬A; a adição (inferência) acrescenta B por disjunção.'},
    {t:'choice', q:'Na demonstração, a linha "3. A → B (1, condicional)" usa qual tipo de regra?', o:['Uma regra de equivalência (substituição de ¬A ∨ B por A → B)','Uma regra de inferência','Uma hipótese','Nenhuma regra'], a:0, why:'¬A ∨ B e A → B são equivalentes, então o condicional é uma regra de equivalência.'},
    {t:'choice', q:'Em uma sequência de demonstração, o que deve aparecer ao lado de cada linha?', o:['Se é uma hipótese ou qual regra foi aplicada (e em quais linhas)','O resultado da tabela-verdade','Um comentário livre','O nome do autor'], a:0, why:'Indicamos "(hipótese)" ou a regra e as linhas usadas, por exemplo "(3, 2, SH)".'}
    ]},
  { title:'Estudo de caso: tornassol e xadrez', draw:9,
    lesson:`<p><b>Argumento (a):</b> "Se o papel de tornassol ficar vermelho, a solução é ácida. O papel ficou vermelho. Portanto, a solução é ácida." Com P: tornassol vermelho e Q: solução ácida, a forma é <b>(P → Q) ∧ P → Q</b>.</p>
    <pre>1. P → Q   (hipótese)
2. P       (hipótese)
3. Q       (1, 2, MP)        ← válido</pre>
    <p><b>Argumento (b):</b> "Se treino, venço o campeonato de xadrez. Se não jogo vôlei, então treino xadrez. Não venci o campeonato. Portanto, joguei vôlei." Com P: treino, Q: venci, R: jogo vôlei: <b>(P → Q) ∧ (¬R → P) ∧ ¬Q → R</b>.</p>
    <pre>1. P → Q    (hipótese)
2. ¬R → P   (hipótese)
3. ¬Q       (hipótese)
4. ¬P       (1, 3, MT)
5. ¬¬R      (2, 4, MT)
6. R        (5, dupla negação)   ← válido</pre>
    <div class="note">No material a linha 6 cita "(6, dn)"; o certo é <b>(5, dn)</b>. Note que o modus tollens em 2 e 4 usa a hipótese ¬R → P (antecedente ¬R): como P é falso, conclui-se ¬¬R.</div>`,
    ch:[
    EQNAME_GEN, EQAPPLY_GEN, INFC_GEN, INFN_GEN, PJ_GEN,
    {t:'order', q:'Ordene a demonstração do argumento (a): (P → Q) ∧ P → Q.', l:['P → Q   (hipótese)','P   (hipótese)','Q   (1, 2, modus ponens)'], why:'Duas hipóteses e uma aplicação do modus ponens, que leva exatamente à conclusão.'},
    {t:'order', q:'Ordene a demonstração do argumento (b): (P → Q) ∧ (¬R → P) ∧ ¬Q → R.', l:['P → Q   (hipótese)','¬R → P   (hipótese)','¬Q   (hipótese)','¬P   (1, 3, modus tollens)','¬¬R   (2, 4, modus tollens)','R   (5, dupla negação)'], why:'MT entre 1 e 3 dá ¬P; MT entre 2 e 4 dá ¬¬R; a dupla negação (equivalência) transforma ¬¬R em R, a conclusão.'},
    {t:'table', q:'Complete a tabela-verdade do argumento (b): (P → Q) ∧ (¬R → P) ∧ ¬Q → R. (precedência: ¬, ∧, →)', vars:['P','Q','R'], f:'(P → Q) ∧ (¬R → P) ∧ ¬Q → R', fn:(p,q,r)=>imp((imp(p,q)&&imp(!r,p))&&!q, r), hint:'Para ser falsa, as hipóteses teriam de ser verdadeiras e R falso: isso é possível?', why:'É verdadeira nas 8 linhas: tautologia, logo o argumento é válido (a demonstração por regras chega à mesma conclusão).'},
    {t:'choice', q:'No argumento (b), qual regra justifica a linha 4 (¬P a partir de P → Q e ¬Q)?', o:['Modus tollens','Modus ponens','Silogismo hipotético','Dupla negação'], a:0, why:'Se o consequente Q não ocorreu (¬Q), o antecedente P também não ocorreu: modus tollens.'},
    {t:'choice', q:'Por que o argumento (b) é válido?', o:['Porque a conclusão R pode ser demonstrada a partir das hipóteses por regras de dedução','Porque as frases são verdadeiras no mundo real','Porque tem três hipóteses','Porque usa a palavra "portanto"'], a:0, why:'Validade é uma questão de forma: existe uma sequência de demonstração (MT, MT, dupla negação) das hipóteses até a conclusão.'},
    {t:'choice', q:'"Se o servidor cai, o alerta dispara. O alerta não disparou. Logo, o servidor não caiu." Qual regra de inferência valida esse argumento?', o:['Modus tollens','Modus ponens','Silogismo hipotético','Afirmação do consequente'], a:0, why:'De "A → B" e "¬B" deduz-se "¬A".'}
    ]},
  { title:'Arena de inferência lógica', open:true, draw:12, ch:[ EQNAME_GEN, EQNAME_GEN, EQAPPLY_GEN, EQAPPLY_GEN, INFC_GEN, INFC_GEN, INFN_GEN, INFN_GEN, PJ_GEN, PJ_GEN, PJ_GEN, RULE_GEN, ARGV_GEN, EQUIV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> sobre regras de equivalência (comutatividade, associatividade, De Morgan, condicional, dupla negação, definição de equivalência), regras de inferência (MP, MT, SH, conjunção, simplificação, adição) e justificativas de demonstrações.</p>
    <div class="note">Resumo: equivalência vale nos <b>dois sentidos</b>; inferência vale em <b>um só</b>.</div>`},
  { title:'Estudo de caso: aprovação de empréstimos', grp:'Fechamento: Fundamentos da Lógica (Unidade 3 / Aula 5)', open:true, draw:9,
    lesson:`<p><b>Cenário:</b> o banco ABCXY quer um sistema que decida automaticamente se um cliente é <b>elegível</b> a um empréstimo, usando três fatores: histórico de crédito (<b>C</b>), renda mensal (<b>R</b>) e idade (<b>A</b>).</p>
    <pre>(C = Verdadeiro)  E  (R ≥ Valor Mínimo)  E  (A ≥ 18)</pre>
    <p>Se <b>todos</b> os critérios são atendidos, o cliente é elegível; caso contrário, a solicitação é rejeitada. Em código:</p>
    <pre>elegivel = bom_historico and renda >= minimo and idade >= 18</pre>
    <div class="note"><b>Atenção à fronteira:</b> o texto fala em "maior de 18 anos", mas a fórmula usa <b>A ≥ 18</b> (18 anos já é elegível). Com "A > 18", quem tem exatamente 18 anos seria rejeitado. Casos de borda (17, 18, 19 anos; renda igual ao mínimo) são os que mais quebram sistemas reais.</div>
    <p><b>Reflexão do material:</b> a inferência lógica permite que máquinas e sistemas de IA tomem decisões, mas no mundo real há desafios: premissas incertas ou incompletas, regras conflitantes e dados inconsistentes.</p>`,
    ch:[
    LOAN_GEN, LOAN_GEN, LOAN_GEN, LOAN_GEN, LOAN_GEN, LOAN_GEN,
    {t:'choice', q:'Qual conectivo lógico combina os três critérios do banco?', o:['Conjunção (E)','Disjunção (OU)','Negação (NÃO)','Bicondicional'], a:0, why:'Os três critérios devem ser verdadeiros ao mesmo tempo: é uma conjunção C ∧ R ∧ A.'},
    {t:'choice', q:'Um cliente tem bom histórico e renda adequada, mas 17 anos. Qual o resultado?', o:['Solicitação rejeitada','Elegível','Elegível, porque 2 de 3 critérios bastam','Depende do banco'], a:0, why:'A ≥ 18 é falso. Numa conjunção, um único critério falso torna o resultado falso.'},
    {t:'choice', q:'Um cliente tem exatamente 18 anos, bom histórico e renda adequada. Com a regra A ≥ 18, o resultado é...', o:['Elegível','Rejeitado'], a:0, why:'18 ≥ 18 é verdadeiro. Se a regra fosse A > 18 (maior estrito), seria rejeitado: um único símbolo muda o resultado.'},
    {t:'table', q:'Complete a tabela-verdade de C ∧ R ∧ A (elegibilidade com três critérios).', vars:['C','R','A'], f:'C ∧ R ∧ A', fn:(c,r,a)=>c&&r&&a, hint:'Só é verdadeira quando as três são verdadeiras.', why:'Apenas a linha V, V, V resulta em elegível.'},
    {t:'type', q:'Em Python, escreva a regra de elegibilidade (variáveis bom_historico, renda, minimo e idade).', pre:'py> ', tk:['bom_historico','and','renda','>=','minimo','and','idade','>=','18'], rx:['^bom_historico\\s+and\\s+renda\\s*>=\\s*minimo\\s+and\\s+idade\\s*>=\\s*18$'], ex:'bom_historico and renda >= minimo and idade >= 18', hint:'Três condições ligadas por and.', why:'Cada critério é uma proposição e o and é a conjunção.'},
    {t:'choice', q:'Qual é um desafio de aplicar inferência lógica no mundo real?', o:['Premissas incertas, incompletas ou inconsistentes','O computador não consegue calcular E e OU','A lógica só funciona com números','Nenhum: a lógica resolve tudo sozinha'], a:0, why:'A dedução é tão boa quanto as premissas. Dados faltando ou contraditórios exigem tratamento especial.'}
    ]},
  { title:'Chefão da Unidade 3: revisão geral', open:true, draw:12, ch:[ SENT_GEN, CLASS_GEN, EVAL2_GEN, EVAL3_GEN, FBF_GEN, EQUIV_GEN, ARGV_GEN, RULE_GEN, EQNAME_GEN, INFC_GEN, PJ_GEN, TABLE3F_GEN, ACC2_GEN, LOAN_GEN, PRINC_GEN ],
    lesson:`<p>Revisão dos <b>quatro blocos</b> da unidade: (1) premissas, conclusões e proposições; (2) conectivos lógicos e fórmulas bem-formuladas; (3) métodos dedutivos; (4) inferência lógica.</p>
    <pre>Proposição       declarativa, V ou F (nunca os dois), sem dúvida
Conectivos       ∧  ∨  ¬  →  ↔    (precedência: ( ), ¬, ∧/∨, →, ↔)
Argumento válido P1 ∧ ... ∧ Pn → C é tautologia (sem contraexemplo)
Inferência       MP, MT, SH, conjunção, simplificação, adição (um sentido)
Equivalência     comutatividade, associatividade, De Morgan, condicional, dupla negação (dois sentidos)</pre>
    <div class="note">A arena sorteia <b>12 desafios</b> de todo o banco da Unidade 3.</div>
    <p><small>Referências: Bispo Filho et al. (2017); Gersting (2017); Rosen (2010); Silva, Finger e Melo (2018).</small></p>`},
  { title:'Atividades 1 e 2: proposições e conectivos', grp:'Aula-atividade da faculdade (Unidade 3 · Fundamentos da Lógica)', open:true,
    lesson:`<p>Questões da <b>aula-atividade da Unidade 3</b> (Fundamentos da Lógica), adaptadas para o jogo, seguindo os enunciados da faculdade.</p>
    <pre>Exercício 2:  A: "João estuda programação"   B: "João passa no teste"   C: "João consegue o emprego"</pre>`,
    ch:[
    {t:'choice', q:'Exercício 1a: "O Brasil tem mais de 200 milhões de habitantes."', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:0, why:'Declarativa, sem dúvida quanto ao valor: o Brasil tem mais de 200 milhões de habitantes (verdadeira).'},
    {t:'choice', q:'Exercício 1b: "Que horas são?"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'É uma pergunta (interrogativa): não pode ser V nem F.'},
    {t:'choice', q:'Exercício 1c: "Feche a porta!"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'É uma ordem (imperativa).'},
    {t:'choice', q:'Exercício 1d: "2 + 3 = 5"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:0, why:'Declarativa e verdadeira.'},
    {t:'choice', q:'Exercício 1e: "Python é uma linguagem de programação."', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:0, why:'Declarativa e verdadeira.'},
    {t:'choice', q:'Exercício 1f: "x + 5 = 10"', o:['Proposição verdadeira','Proposição falsa','Não é proposição (sentença aberta)'], a:2, why:'Sem fixar x não há valor lógico: é uma sentença aberta. Só vira proposição com um valor para x ou com um quantificador.'},
    {t:'choice', q:'Exercício 1g: "Todo programador conhece lógica." É uma proposição?', o:['Sim: é declarativa e pode ser julgada V ou F','Não: é uma pergunta','Não: é uma ordem','Não: é uma exclamação'], a:0, why:'É declarativa e valorável. O valor lógico depende do universo considerado: um único programador que não conheça lógica a torna falsa (nas aulas ela foi usada como premissa assumida verdadeira). Vale confirmar com o professor qual valor ele espera.'},
    {t:'choice', q:'Exercício 1h: "Parabéns pelo seu trabalho!"', o:['Proposição verdadeira','Proposição falsa','Não é proposição'], a:2, why:'É uma exclamação: não afirma algo valorável.'},
    {t:'choice', q:'Exercício 2a: traduza A ∧ B.', o:['João estuda programação e passa no teste','João estuda programação ou passa no teste','Se João estuda programação, então passa no teste','João não estuda programação e passa no teste'], a:0, why:'∧ é o "e".'},
    {t:'choice', q:'Exercício 2b: traduza ¬A ∨ B.', o:['João não estuda programação ou passa no teste','João não estuda programação e passa no teste','Não é verdade que João estuda programação ou passa no teste','Se João não estuda programação, então passa no teste'], a:0, why:'¬A é "João não estuda programação" e ∨ é "ou". (Curiosidade: ¬A ∨ B equivale ao condicional A → B.)'},
    {t:'choice', q:'Exercício 2c: traduza A → (B ∧ C).', o:['Se João estuda programação, então passa no teste e consegue o emprego','João estuda programação e, se passa no teste, consegue o emprego','Se João estuda programação e passa no teste, então consegue o emprego','João estuda programação ou passa no teste e consegue o emprego'], a:0, why:'O antecedente é só A; o consequente é a conjunção B ∧ C.'},
    {t:'choice', q:'Exercício 2d: traduza (A ∧ B) → C.', o:['Se João estuda programação e passa no teste, então consegue o emprego','Se João estuda programação, então passa no teste e consegue o emprego','João estuda programação e, se passa no teste, consegue o emprego','João consegue o emprego se, e somente se, estuda e passa'], a:0, why:'Agora o antecedente é a conjunção A ∧ B e o consequente é C.'},
    {t:'choice', q:'Exercício 2e: traduza A ↔ B.', o:['João estuda programação se, e somente se, passa no teste','Se João estuda programação, então passa no teste','João estuda programação ou passa no teste','João estuda programação e passa no teste'], a:0, why:'↔ é o "se, e somente se" (bicondicional).'}
    ]},
  { title:'Atividades 3 e 4: fbf e tabela-verdade', open:true,
    lesson:`<p>Exercício 3: dizer se cada expressão é uma <b>fbf</b>. Exercício 4: completar a tabela-verdade de <code>(A ∧ B) → ¬C</code>.</p>
    <pre>fbf: entre duas proposições há sempre um conectivo binário; ¬ é unário; parênteses balanceados.</pre>`,
    ch:[
    {t:'choice', q:'Exercício 3a: "A ∧ B → C" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:0, why:'Bem formada: pela precedência é (A ∧ B) → C.'},
    {t:'choice', q:'Exercício 3b: "(A ∨ B) ∧ (C → D)" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:0, why:'Duas fórmulas entre parênteses ligadas por ∧.'},
    {t:'choice', q:'Exercício 3c: "A ∧ ∧ B" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:1, why:'Dois conectivos binários seguidos: falta uma proposição entre eles.'},
    {t:'choice', q:'Exercício 3d: "¬(A → B) ∨ C" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:0, why:'A negação age sobre a fórmula entre parênteses e depois há um ∨ com C.'},
    {t:'choice', q:'Exercício 3e: "A → B C" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:1, why:'B C são duas proposições seguidas, sem conectivo entre elas.'},
    {t:'choice', q:'Exercício 3f: "((A ∧ B) → C) ∨ ¬D" é uma fbf?', o:['Sim, é fbf','Não, não é fbf'], a:0, why:'Parênteses balanceados e todos os conectivos têm dois operandos (¬ tem um).'},
    {t:'table', q:'Exercício 4: complete a tabela-verdade de (A ∧ B) → ¬C.', vars:['A','B','C'], f:'(A ∧ B) → ¬C', fn:(a,b,c)=>imp(a&&b,!c), hint:'O condicional só falha quando A ∧ B é V e ¬C é F.', why:'(A ∧ B) → ¬C só é falso quando A, B e C são todos V (A ∧ B = V e ¬C = F).'},
    {t:'num', q:'Exercício 4: em quantas das 8 linhas a fórmula (A ∧ B) → ¬C é FALSA?', ans:1, hint:'Procure V → F.', why:'Só na linha A = V, B = V, C = V: (V ∧ V) → ¬V = V → F = F.'},
    {t:'choice', q:'Exercício 4: (A ∧ B) → ¬C é uma tautologia?', o:['Não: falha quando A, B e C são verdadeiros','Sim, é verdadeira em todas as linhas'], a:0, why:'Existe um contraexemplo (V, V, V), então não é tautologia.'}
    ]},
  { title:'Atividades 5 e 6: valoração e argumentos', open:true,
    lesson:`<p>Exercício 5: valorar <code>¬A ∨ (B → C) ∧ ¬(A ∧ C)</code> com A = V, B = F, C = V, mostrando os passos. Exercício 6: identificar premissas e conclusão.</p>
    <pre>Passos: parênteses internos → negações → ∧/∨ (esquerda para a direita) → →
(B → C) = (F → V) = V     (A ∧ C) = (V ∧ V) = V     ¬A = F     ¬(A ∧ C) = F
Resultado: (F ∨ V) ∧ F = V ∧ F = F</pre>
    <div class="note">Se você resolver ∧ antes de ∨ (como em Python), obtém F ∨ (V ∧ F) = F ∨ F = F: o mesmo resultado neste caso.</div>`,
    ch:[
    {t:'choice', q:'Exercício 5: com A = V, B = F e C = V, qual o valor de (B → C)?', o:['Verdadeiro','Falso'], a:0, why:'F → V = V (antecedente falso).'},
    {t:'choice', q:'Exercício 5: qual o valor de ¬(A ∧ C)?', o:['Falso','Verdadeiro'], a:0, why:'A ∧ C = V ∧ V = V, e ¬V = F.'},
    {t:'order', q:'Exercício 5: ordene os passos da valoração de ¬A ∨ (B → C) ∧ ¬(A ∧ C).', l:['Substituir os valores: ¬V ∨ (F → V) ∧ ¬(V ∧ V)','Resolver os parênteses: (F → V) = V e (V ∧ V) = V','Resolver as negações: ¬V = F e ¬V = F','Resolver da esquerda para a direita: F ∨ V = V','Concluir: V ∧ F = F'], why:'Parênteses primeiro, depois as negações, depois os conectivos ∨ e ∧ na ordem. O resultado é Falso.'},
    {t:'choice', q:'Exercício 5: qual o valor-lógico final da fórmula ¬A ∨ (B → C) ∧ ¬(A ∧ C)?', o:['Falso','Verdadeiro'], a:0, why:'(¬A ∨ (B → C)) ∧ ¬(A ∧ C) = (F ∨ V) ∧ F = V ∧ F = F.'},
    {t:'choice', q:'Exercício 6, argumento 1: "Se Maria estudar, então ela passará no concurso. Maria estudou muito. Portanto, Maria passará no concurso." Qual é a CONCLUSÃO?', o:['Maria passará no concurso','Maria estudou muito','Se Maria estudar, passará no concurso','Não há conclusão'], a:0, why:'A conclusão vem depois de "Portanto".'},
    {t:'choice', q:'Exercício 6, argumento 1: quais são as PREMISSAS?', o:['"Se Maria estudar, passará no concurso" e "Maria estudou muito"','Apenas "Maria estudou muito"','"Maria passará no concurso"','"Portanto..." e "Maria estudou muito"'], a:0, why:'As duas primeiras frases sustentam a conclusão (forma do modus ponens).'},
    {t:'choice', q:'Exercício 6, argumento 2: "Todos os desenvolvedores conhecem algoritmos. Pedro é desenvolvedor. Logo, Pedro conhece algoritmos." Qual é a CONCLUSÃO?', o:['Pedro conhece algoritmos','Pedro é desenvolvedor','Todos os desenvolvedores conhecem algoritmos','Não há conclusão'], a:0, why:'Depois de "Logo".'},
    {t:'choice', q:'Exercício 6, argumento 2: quais são as PREMISSAS?', o:['"Todos os desenvolvedores conhecem algoritmos" e "Pedro é desenvolvedor"','Apenas "Pedro é desenvolvedor"','"Pedro conhece algoritmos" e "Pedro é desenvolvedor"','Nenhuma'], a:0, why:'Premissa maior (regra geral) e premissa menor (caso particular).'},
    {t:'choice', q:'O argumento 2 usa "Todos os desenvolvedores..." Que tipo de lógica expressa melhor essa premissa?', o:['Lógica de primeira ordem (quantificador ∀)','Só proposições simples','Nenhuma lógica','Lógica de três valores'], a:0, why:'"Todos os..." é um quantificador universal: ∀x (Desenvolvedor(x) → ConheceAlgoritmos(x)).'}
    ]},
  { title:'Atividades 7 e 8: demonstração e controle de acesso', open:true,
    lesson:`<p>Exercício 7: demonstrar P → Q, Q → R, P ⊢ R. Exercício 8: sistema de controle de acesso.</p>
    <pre>A: cartão válido    B: autorização nível 1    C: autorização nível 2    D: acesso liberado
Regra 1: D exige  A ∧ (B ∨ C)
Regra 2: sem cartão válido, acesso negado     (¬A → ¬D)
Regra 3: nível 2 tem automaticamente nível 1  (C → B)</pre>
    <div class="note"><b>Cuidado no caso 3 (A = V, B = F, C = V):</b> pela regra 1, A ∧ (B ∨ C) = V e o acesso seria liberado; mas B = F com C = V <b>viola a regra 3</b> (nível 2 sem nível 1). Os dados são inconsistentes e um bom sistema deveria sinalizar o erro.</div>`,
    ch:[
    {t:'order', q:'Exercício 7: ordene a demonstração de P → Q, Q → R, P ⊢ R.', l:['P → Q   (hipótese)','Q → R   (hipótese)','P   (hipótese)','Q   (1, 3, modus ponens)','R   (2, 4, modus ponens)'], why:'MP em P → Q com P dá Q; MP em Q → R com Q dá R, a conclusão.'},
    {t:'choice', q:'Exercício 7: qual outra demonstração (mais curta) também funciona?', o:['Silogismo hipotético: P → R (1, 2); depois modus ponens com P (3) para obter R','Modus tollens entre 1 e 2','Adição de R','Não há outra demonstração'], a:0, why:'SH encadeia P → Q e Q → R em P → R; com P, o modus ponens dá R.'},
    {t:'choice', q:'Exercício 8a: qual fórmula representa a regra 1 (cartão válido E (nível 1 OU nível 2))?', o:['A ∧ (B ∨ C)','A ∨ (B ∧ C)','(A ∧ B) ∨ C','A → (B ∨ C)'], a:0, why:'"cartão válido E (autorização 1 OU 2)": A ∧ (B ∨ C). Os parênteses são essenciais.'},
    {t:'choice', q:'Exercício 8: qual fórmula representa a regra 2 ("sem cartão válido, o acesso é negado")?', o:['¬A → ¬D','A → D','¬A ∧ D','D → ¬A'], a:0, why:'Se não tem cartão (¬A), então acesso negado (¬D). É a contrapositiva de D → A.'},
    {t:'choice', q:'Exercício 8: qual fórmula representa a regra 3 ("nível 2 automaticamente tem nível 1")?', o:['C → B','B → C','B ∧ C','B ↔ C'], a:0, why:'Ter nível 2 (C) implica ter nível 1 (B): C → B.'},
    {t:'choice', q:'Exercício 8b, caso 1 (A = V, B = V, C = F): o acesso será liberado?', o:['Sim: A ∧ (B ∨ C) = V ∧ (V ∨ F) = V','Não','Depende da regra 2','Dados inconsistentes'], a:0, why:'Tem cartão válido e nível 1: regra 1 satisfeita. C = F e B = V não violam a regra 3.'},
    {t:'choice', q:'Exercício 8b, caso 2 (A = F, B = V, C = V): o acesso será liberado?', o:['Não: sem cartão válido, acesso negado','Sim, porque B e C são verdadeiros','Sim, pela regra 3','Depende'], a:0, why:'A = F torna A ∧ (B ∨ C) falso, e a regra 2 confirma: sem cartão, acesso negado.'},
    {t:'choice', q:'Exercício 8b, caso 3 (A = V, B = F, C = V): aplicando só a regra 1, o acesso é...', o:['Liberado: A ∧ (B ∨ C) = V ∧ (F ∨ V) = V','Negado','Indeterminado','Liberado, e os dados são consistentes'], a:0, why:'Pela regra 1, basta cartão válido e um dos níveis.'},
    {t:'choice', q:'Exercício 8b, caso 3 (A = V, B = F, C = V): qual problema existe nesses dados?', o:['Violam a regra 3: tem nível 2 mas não tem nível 1','Violam a regra 2','Violam a regra 1','Nenhum problema'], a:0, why:'C → B = V → F = F. Um funcionário com nível 2 deveria ter nível 1 automaticamente: os dados estão inconsistentes.'},
    ACC2_GEN, ACC2_GEN
    ]},
  { title:'Atividade 9: o paradoxo "Esta frase é falsa"', open:true,
    lesson:`<p>Exercício 9: por que "<b>Esta frase é falsa</b>" é um <b>paradoxo lógico</b> e como isso se relaciona com os princípios da não contradição e do terceiro excluído?</p>
    <pre>Suponha que seja VERDADEIRA → então diz a verdade ao afirmar que é falsa → logo é FALSA.
Suponha que seja FALSA     → então o que diz ("é falsa") é verdade → logo é VERDADEIRA.</pre>
    <div class="note"><b>Relação com os princípios:</b> qualquer valor que se atribua leva ao valor oposto: a frase seria V e F ao mesmo tempo, o que <b>viola a não contradição</b>. E ela não se deixa classificar nem como V nem como F sem contradição, o que desafia o <b>terceiro excluído</b>. Por isso, não é uma proposição.</div>`,
    ch:[
    {t:'choice', q:'Se a frase "Esta frase é falsa" for verdadeira, o que acontece?', o:['Ela afirma que é falsa, então seria falsa: contradição','Nada, ela é simplesmente verdadeira','Ela vira uma tautologia','Ela vira uma pergunta'], a:0, why:'Se é verdadeira, o que ela diz (que é falsa) é verdade; logo é falsa. Isso contradiz a suposição.'},
    {t:'choice', q:'Se a frase "Esta frase é falsa" for falsa, o que acontece?', o:['O que ela diz seria verdade, então seria verdadeira: contradição','Nada, ela é simplesmente falsa','Ela vira uma ordem','Ela passa a ser válida'], a:0, why:'Se é falsa, "ela é falsa" é verdadeiro; logo ela é verdadeira. Contradição de novo.'},
    {t:'choice', q:'Qual princípio é violado quando a frase acaba sendo verdadeira E falsa ao mesmo tempo?', o:['Não contradição','Identidade','Terceiro excluído','Nenhum'], a:0, why:'Princípio da não contradição: nenhuma proposição pode ser V e F ao mesmo tempo.'},
    {t:'choice', q:'Qual princípio é posto à prova quando concluímos que a frase não pode ser nem V nem F sem contradição?', o:['Terceiro excluído','Identidade','Não contradição apenas','Nenhum'], a:0, why:'O terceiro excluído diz que toda proposição é V ou F, sem terceiro valor. A frase não se encaixa em nenhum dos dois sem se contradizer.'},
    {t:'choice', q:'Portanto, "Esta frase é falsa" é uma proposição?', o:['Não: não admite um valor lógico consistente (V ou F)','Sim, verdadeira','Sim, falsa','Sim, composta'], a:0, why:'Uma proposição precisa ter exatamente um valor lógico sem dúvida. O paradoxo do mentiroso não tem.'},
    {t:'choice', q:'Em qual situação de programação aparece um problema parecido (uma regra que se contradiz)?', o:['Uma condição que depende do próprio resultado: x = not x em um loop de decisão','Somar dois inteiros','Declarar uma variável','Imprimir um texto'], a:0, why:'Definições circulares que se negam geram contradições ou oscilações, como o paradoxo, e precisam ser evitadas no projeto de regras.'}
    ]},
  { title:'Tabela-verdade: estrutura e aplicações', grp:'Fundamentos da tabela verdade (Unidade 4 / Aula 1)', open:true, draw:10,
    lesson:`<p>Uma <b>tabela-verdade</b> é uma representação tabular de <b>todas as combinações</b> de valores de entrada e das saídas de uma expressão lógica (função booleana). Serve para saber o valor da expressão em <b>todas</b> as situações possíveis.</p>
    <p><b>Estrutura:</b> uma coluna para cada <b>variável de entrada</b> e uma coluna de <b>resultado</b>. Com <b>n</b> variáveis há <b>2ⁿ linhas</b>. Aqui usamos <b>0 = falso</b> e <b>1 = verdadeiro</b>.</p>
    <pre>A B | A ∧ B
0 0 |   0
0 1 |   0
1 0 |   0
1 1 |   1</pre>
    <p><b>Aplicações:</b></p>
    <pre>1. Análise de expressões lógicas (simplificar/otimizar)
2. Projeto de circuitos lógicos (testar o circuito para todas as entradas)
3. Programação com lógica booleana (condicionais e loops)
4. Tomada de decisões (controle, automação, IA)</pre>
    <div class="note"><b>Em Python</b>, você gera as linhas com <code>product([0, 1], repeat=n)</code> e imprime o resultado de cada expressão, por exemplo <code>a &amp; b</code> (AND com inteiros 0 e 1).</div>`,
    ch:[
    {t:'tabx', q:'Complete a tabela-verdade da operação AND (E) entre A e B (0 = falso, 1 = verdadeiro). Coluna E = A ∧ B.', vars:['A','B'], cols:[['E','A ∧ B',e=>e.A&&e.B]], fFirst:true, hint:'AND só dá 1 quando as duas entradas são 1.', why:'A ∧ B só vale 1 na linha em que A e B valem 1.'},
    TT_ROWS_GEN, TT_ROWS_GEN, TRUEROWS_GEN, TRUEROWS_GEN, TRUEROWS_GEN, TRUEROWS_GEN,
    {t:'choice', q:'Como é a estrutura de uma tabela-verdade?', o:['Uma coluna por variável de entrada e uma coluna para o resultado, com todas as combinações nas linhas','Uma única coluna com o resultado','Só as linhas em que o resultado é verdadeiro','Uma linha por variável'], a:0, why:'A tabela lista todas as combinações possíveis das entradas e o resultado da expressão para cada uma.'},
    {t:'choice', q:'Qual destas é uma aplicação das tabelas-verdade citada no material?', o:['Projeto e teste de circuitos lógicos','Compressão de imagens','Edição de vídeo','Criptografia de arquivos'], a:0, why:'Engenheiros usam tabelas-verdade para verificar como um circuito se comporta para todas as combinações de entrada. Também servem para analisar expressões, programar condicionais e tomar decisões.'},
    {t:'choice', q:'Qual a última linha impressa por este código?', code:'for a in (0, 1):\n    for b in (0, 1):\n        print(a, b, a & b)', o:['1 1 1','0 0 0','1 1 0','1 0 1'], a:0, why:'O código imprime a tabela do AND: 0 0 0, 0 1 0, 1 0 0 e 1 1 1. A última linha é 1 1 1.'}
    ]},
  { title:'Tabelas com proposições intermediárias', draw:9,
    lesson:`<p>Uma <b>tabela-verdade estendida</b> (com <b>proposições intermediárias</b>) tem colunas extras para as etapas do cálculo, antes do resultado final. É útil em sistemas lógicos complexos, otimização de circuitos e verificação de algoritmos.</p>
    <pre>Entradas: A, B, C
X = A ∧ B        Y = B ∨ C        Z = X ∧ Y

A B C | X Y | Z
0 0 0 | 0 0 | 0
0 0 1 | 0 1 | 0
0 1 0 | 0 1 | 0
0 1 1 | 0 1 | 0
1 0 0 | 0 0 | 0
1 0 1 | 0 1 | 0
1 1 0 | 1 1 | 1
1 1 1 | 1 1 | 1</pre>
    <div class="note">Cada intermediária é calculada <b>a partir das entradas</b>, e o resultado final <b>a partir das intermediárias</b>. As intermediárias não criam linhas novas: o número de linhas é sempre 2ⁿ, em que n é o número de entradas.</div>`,
    ch:[
    {t:'tabx', q:'Complete a tabela estendida (exemplo do material). Entradas: A, B, C. X = A ∧ B; Y = B ∨ C; Z = X ∧ Y.', vars:['A','B','C'], cols:TABX_POOL[0].c, fFirst:true, hint:'Calcule X e Y para cada linha e depois Z = X ∧ Y.', why:'Z só vale 1 quando X e Y valem 1: nas linhas 110 e 111.'},
    {t:'tabx', q:'Complete a tabela estendida (exercício do material). Entradas: P, Q, R. X = P ∧ Q; Y = ¬R; Z = X ∨ Y.', vars:['P','Q','R'], cols:TABX_POOL[1].c, fFirst:true, hint:'Y é o inverso de R. Z é 1 se X ou Y for 1.', why:'Z só vale 0 quando X = 0 e Y = 0: nas linhas em que R = 1 e P ∧ Q = 0.'},
    TABX_GEN, TABX_GEN, TABX_GEN, TABX_GEN, TABX_GEN, COLS_GEN, COLS_GEN, COLS_GEN,
    {t:'choice', q:'Para que servem as proposições intermediárias em uma tabela-verdade estendida?', o:['Para mostrar as etapas do cálculo e como elas afetam a saída final','Para aumentar o número de linhas','Para substituir as variáveis de entrada','Para esconder o resultado'], a:0, why:'Elas representam etapas intermediárias do cálculo ou do sistema lógico e ajudam a entender como a saída final é formada.'}
    ]},
  { title:'Tabelas-verdade e as leis de De Morgan', draw:9,
    lesson:`<p>A tabela-verdade <b>demonstra</b> que duas fórmulas são equivalentes: se as duas colunas de resultado são <b>idênticas</b> em todas as linhas, as fórmulas são equivalentes.</p>
    <pre>1ª lei:  ¬(A ∧ B)  =  ¬A ∨ ¬B        (negação de conjunção: NAND)
2ª lei:  ¬(A ∨ B)  =  ¬A ∧ ¬B        (negação de disjunção: NOR)

A B | ¬(A ∧ B) | ¬A ∨ ¬B        A B | ¬(A ∨ B) | ¬A ∧ ¬B
0 0 |     1     |    1           0 0 |     1     |    1
0 1 |     1     |    1           0 1 |     0     |    0
1 0 |     1     |    1           1 0 |     0     |    0
1 1 |     0     |    0           1 1 |     0     |    0</pre>
    <div class="note">As leis de De Morgan são essenciais para <b>simplificar expressões</b> e projetar <b>circuitos digitais</b>: <b>NAND</b> é a negação do AND e <b>NOR</b> é a negação do OR.</div>`,
    ch:[
    {t:'tabx', q:'Demonstre a 1ª lei de De Morgan: complete as duas colunas e compare. Entradas A, B.', vars:['A','B'], cols:[['¬(A ∧ B)','¬(A ∧ B)',e=>!(e.A&&e.B)],['¬A ∨ ¬B','¬A ∨ ¬B',e=>!e.A||!e.B]], fFirst:true, hint:'Em cada linha, calcule os dois lados separadamente.', why:'As duas colunas são idênticas (1, 1, 1, 0): ¬(A ∧ B) ≡ ¬A ∨ ¬B.'},
    {t:'tabx', q:'Demonstre a 2ª lei de De Morgan: complete as duas colunas e compare. Entradas P, Q.', vars:['P','Q'], cols:[['¬(P ∨ Q)','¬(P ∨ Q)',e=>!(e.P||e.Q)],['¬P ∧ ¬Q','¬P ∧ ¬Q',e=>!e.P&&!e.Q]], fFirst:true, hint:'¬(P ∨ Q) só vale 1 quando P e Q valem 0.', why:'As duas colunas são idênticas (1, 0, 0, 0): ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.'},
    EQCOL_GEN, EQCOL_GEN, EQCOL_GEN, EQCOL_GEN, EQCOL_GEN, EQCOL_GEN,
    {t:'choice', q:'Como uma tabela-verdade demonstra que duas fórmulas são equivalentes?', o:['As colunas de resultado são idênticas em todas as linhas','Elas têm o mesmo número de variáveis','Uma delas é sempre verdadeira','As duas têm negação'], a:0, why:'Equivalência = mesmo resultado para todas as combinações de entrada. Basta uma linha diferente para refutar.'},
    {t:'choice', q:'¬(A ∧ B) corresponde a qual operação (porta lógica)?', o:['NAND','NOR','XOR','AND'], a:0, why:'NAND = NOT AND. Já NOR = NOT OR, que corresponde a ¬(A ∨ B).'},
    {t:'choice', q:'¬(A ∨ B) corresponde a qual operação (porta lógica)?', o:['NOR','NAND','XOR','OR'], a:0, why:'NOR = NOT OR: só dá 1 quando as duas entradas são 0.'}
    ]},
  { title:'Estudo de caso: acesso ao escritório', draw:9,
    lesson:`<p><b>Cenário:</b> o funcionário pode entrar se tiver <b>cartão válido (C)</b>, <b>OU</b> for da <b>equipe de segurança (S)</b>, <b>OU</b> for <b>gerente (M)</b>.</p>
    <pre>E  = C ∨ S ∨ M                 (permitido a entrar)
¬E = ¬(C ∨ S ∨ M) = ¬C ∧ ¬S ∧ ¬M     (De Morgan: deve ser NEGADO)</pre>
    <pre>C S M | ¬E
0 0 0 |  1       ← única combinação que nega o acesso
0 0 1 |  0
0 1 0 |  0
0 1 1 |  0
1 0 0 |  0
1 0 1 |  0
1 1 0 |  0
1 1 1 |  0</pre>
    <div class="note">Em <b>7 das 8</b> combinações o acesso é permitido (¬E = 0): basta atender a <b>pelo menos uma</b> condição. O texto do material descreve isso com uma dupla negação confusa ("apenas quando nenhuma das condições não for atendida"); a leitura correta é: o acesso é negado <b>só</b> quando as três condições são falsas.</div>`,
    ch:[
    {t:'tabx', q:'Complete a tabela do acesso: E = C ∨ S ∨ M e ¬E (1 = acesso negado). Entradas C, S, M.', vars:['C','S','M'], cols:[['E','C ∨ S ∨ M',e=>e.C||e.S||e.M],['¬E','¬E',e=>!e.E]], fFirst:true, hint:'E vale 1 quando pelo menos uma entrada vale 1; ¬E é o inverso de E.', why:'E é 0 só na linha 000, e é aí que ¬E = 1 (acesso negado).'},
    ACCESS3_GEN, ACCESS3_GEN, ACCESS3_GEN, ACCESS3_GEN,
    {t:'num', q:'Em quantas das 8 combinações de (C, S, M) o acesso é PERMITIDO?', ans:7, hint:'Só uma combinação nega.', why:'Só C = S = M = 0 nega o acesso: 8 − 1 = 7 combinações permitem.'},
    {t:'choice', q:'Qual é a ÚNICA combinação em que o acesso é negado?', o:['C = 0, S = 0, M = 0','C = 1, S = 1, M = 1','C = 1, S = 0, M = 0','C = 0, S = 1, M = 1'], a:0, why:'¬E = ¬C ∧ ¬S ∧ ¬M só é verdadeiro quando as três condições são falsas.'},
    {t:'choice', q:'Qual afirmação descreve corretamente a política do escritório?', o:['O funcionário entra se atender a pelo menos uma das condições','O funcionário entra só se atender às três condições','O funcionário entra se não atender a nenhuma condição','O funcionário nunca entra'], a:0, why:'É uma disjunção (∨): basta uma condição verdadeira.'},
    {t:'bug', q:'A política é "entra quem atende a pelo menos uma condição". Qual linha do código está errada?', code:['# política: pelo menos uma condição','if cartao and seguranca and gerente:','    permitir()','else:','    negar()'], a:1, why:'Com and, só entraria quem atende às três condições. A política pede or: cartao or seguranca or gerente.'},
    {t:'type', q:'Em Python, escreva a negação do acesso usando De Morgan: não tem cartão E não é da segurança E não é gerente (variáveis cartao, seguranca, gerente).', pre:'py> ', tk:['not','cartao','and','not','seguranca','and','not','gerente'], rx:['^not\\s+cartao\\s+and\\s+not\\s+seguranca\\s+and\\s+not\\s+gerente$'], ex:'not cartao and not seguranca and not gerente', hint:'¬C ∧ ¬S ∧ ¬M', why:'É equivalente a not (cartao or seguranca or gerente), pela lei de De Morgan.'}
    ]},
  { title:'Arena de tabelas-verdade', open:true, draw:12, ch:[ TABX_GEN, TABX_GEN, TRUEROWS_GEN, TRUEROWS_GEN, TT_ROWS_GEN, COLS_GEN, EQCOL_GEN, EQCOL_GEN, ACCESS3_GEN, ACCESS3_GEN, EVAL3_GEN, TABLE3F_GEN, EQUIV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> sobre tabelas-verdade: tabelas estendidas para preencher, contagem de linhas verdadeiras, número de linhas e colunas, comparação de colunas (De Morgan) e o acesso ao escritório.</p>
    <div class="note">Lembrete: n variáveis têm 2ⁿ linhas, e as colunas intermediárias servem para calcular o resultado final em etapas.</div>`},
  { title:'Portas lógicas e o método da tabela-verdade', grp:'Construção da tabela verdade (Unidade 4 / Aula 2)', open:true, draw:10,
    lesson:`<p>O <b>hardware</b> é feito de <b>transistores</b>, que lidam com dois estados (aberto ou fechado). Um conjunto de transistores forma uma <b>porta lógica</b>: recebe sinais digitais (1 = ligado, 0 = desligado) e produz uma saída conforme a operação.</p>
    <pre>AND  com entradas 1 e 0  →  0 (desligado)        OR  com entradas 1 e 0  →  1 (ligado)
NAND = NOT AND            NOR = NOT OR            NOT inverte a entrada</pre>
    <p>O <b>software</b> também usa operações lógicas: um programa que soma dois valores só se ambos forem positivos usa o operador <b>AND</b>.</p>
    <p>A <b>tabela-verdade</b> é um método <b>exaustivo</b> de gerar valorações de uma fórmula: nas colunas, primeiro as proposições e depois as operações; nas linhas, <b>todas</b> as combinações de V e F (ou 1 e 0). Depois de pronta, basta consultá-la, como um mapa de resultados.</p>
    <div class="note"><b>Ordem das linhas (V primeiro):</b> com 2 proposições, A = V V F F e B = V F V F. Com 3: <b>A = V V V V F F F F</b>, <b>B = V V F F V V F F</b>, <b>C = V F V F V F V F</b>. A primeira coluna alterna em blocos de 2ⁿ⁻¹ linhas e cada coluna seguinte divide o bloco ao meio. Com n proposições há <b>2ⁿ linhas</b>.</div>`,
    ch:[
    GATE_GEN, GATE_GEN, GATE_GEN, GATE_GEN, ROWORDER_GEN, ROWORDER_GEN, ROWORDER_GEN, ROWORDER_GEN, TT_ROWS_GEN, TT_ROWS_GEN,
    {t:'choice', q:'O que são os transistores e qual a relação deles com as portas lógicas?', o:['Componentes que lidam com dois estados (aberto/fechado); um conjunto deles forma uma porta lógica','Programas que calculam fórmulas','Linhas de uma tabela-verdade','Um tipo de linguagem de programação'], a:0, why:'Os transistores são os elementos básicos do hardware. Combinados, constroem portas lógicas (AND, OR, NOT...).'},
    {t:'choice', q:'Uma porta lógica AND recebe 1 (ligado) em uma entrada e 0 (desligado) na outra. Qual a saída?', o:['0 (desligado)','1 (ligado)'], a:0, why:'AND só liga quando as duas entradas estão ligadas. Já um OR com as mesmas entradas daria 1.'},
    {t:'choice', q:'Por que dizemos que a tabela-verdade é um método "exaustivo"?', o:['Porque examina TODAS as combinações possíveis das entradas','Porque é cansativo','Porque só testa uma combinação','Porque usa muitos conectivos'], a:0, why:'Ela gera a valoração para todas as combinações de V e F, funcionando como um mapa completo de resultados.'}
    ]},
  { title:'Conjunção, disjunção e negação em tabelas', draw:10,
    lesson:`<p>Na tabela, cada <b>linha</b> é uma combinação de entradas e cada <b>coluna</b> de resultado é uma fórmula. Ordem padrão: <b>L1 = VV, L2 = VF, L3 = FV, L4 = FF</b>.</p>
    <pre>A B | A ∧ B | A ∨ B | ¬(A ∧ B) | ¬(A ∨ B)
V V |   V   |   V   |    F     |    F
V F |   F   |   V   |    V     |    F
F V |   F   |   V   |    V     |    F
F F |   F   |   F   |    V     |    V</pre>
    <p><b>Conjunção (E):</b> verdadeira só se as duas são verdadeiras. <b>Disjunção (OU):</b> falsa só se as duas são falsas. <b>Negação (¬):</b> operador unário que <b>inverte</b> o valor.</p>
    <p><b>Os parênteses importam:</b> <code>¬(A ∧ B)</code> inverte o resultado da operação toda; <code>A ∧ ¬B</code> inverte só B e depois faz a conjunção com A. São fórmulas diferentes:</p>
    <pre>A B | ¬B | ¬(A ∧ B) | A ∧ ¬B
V V |  F |    F     |   F
V F |  V |    V     |   V
F V |  F |    V     |   F
F F |  V |    V     |   F</pre>
    <div class="note"><b>Erros do material (corrigidos aqui):</b> na Tabela 3 (OR) o cabeçalho aparece como "A ∧ B", mas os valores são os do OR (A ∨ B). Na Tabela 5, o cabeçalho traz "(A ∨ ¬B)" e o texto cita "(A ∧ ¬B)": os valores da coluna são os de <b>A ∧ ¬B</b>. E a Tabela 4(a) mostra só 2 linhas; a tabela completa tem 4.<br>
    <b>Dica do material:</b> não decore os resultados; entenda os operadores básicos e resolva a fórmula parte por parte.</div>`,
    ch:[
    {t:'tabx', q:'Complete a tabela-verdade da conjunção A ∧ B (Tabela 2 do material, ordem VV, VF, FV, FF).', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B]], vf:true, hint:'Só é V quando A e B são V.', why:'A conjunção só é verdadeira na linha L1 (V, V).'},
    {t:'tabx', q:'Complete a tabela-verdade da disjunção A ∨ B (Tabela 3 do material, cujo cabeçalho está com "∧" por engano).', vars:['A','B'], cols:[['A ∨ B','A ∨ B',e=>e.A||e.B]], vf:true, hint:'Só é F quando A e B são F.', why:'A disjunção só é falsa na linha L4 (F, F): basta uma entrada verdadeira para o resultado ser verdadeiro.'},
    {t:'tabx', q:'Complete a tabela da negação (Tabela 4a completa, com as 4 linhas): ¬A e ¬B.', vars:['A','B'], cols:[['¬A','¬A',e=>!e.A],['¬B','¬B',e=>!e.B]], vf:true, hint:'A negação inverte: onde é V fica F, e vice-versa.', why:'Cada coluna é o inverso da entrada correspondente.'},
    {t:'tabx', q:'Complete a Tabela 4(b): A ∧ B, ¬(A ∧ B), A ∨ B e ¬(A ∨ B).', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['¬(A ∧ B)','¬(A ∧ B)',e=>!(e.A&&e.B)],['A ∨ B','A ∨ B',e=>e.A||e.B],['¬(A ∨ B)','¬(A ∨ B)',e=>!(e.A||e.B)]], vf:true, hint:'Calcule a operação e depois inverta o resultado da coluna anterior.', why:'¬(A ∧ B) é o inverso de A ∧ B, e ¬(A ∨ B) é o inverso de A ∨ B.'},
    {t:'tabx', q:'Tabela 5 (corrigida): complete ¬B, ¬(A ∧ B) e A ∧ ¬B e compare as duas últimas.', vars:['A','B'], cols:[['¬B','¬B',e=>!e.B],['¬(A ∧ B)','¬(A ∧ B)',e=>!(e.A&&e.B)],['A ∧ ¬B','A ∧ ¬B',e=>e.A&&!e.B]], vf:true, hint:'Em A ∧ ¬B, use a coluna ¬B e faça a conjunção com A.', why:'As colunas são diferentes: os parênteses mudam o resultado. ¬(A ∧ B) inverte tudo; A ∧ ¬B inverte só B.'},
    TABX2_GEN, TABX2_GEN, TABX2_GEN, TVAL_GEN, TVAL_GEN, TVAL_GEN,
    {t:'choice', q:'Por que os parênteses são obrigatórios em ¬(A ∧ B)?', o:['Indicam que a negação vale para a operação toda, e não só para A','Servem apenas para enfeitar','Transformam a negação em conjunção','Tornam a fórmula verdadeira'], a:0, why:'¬(A ∧ B) e ¬A ∧ B são fórmulas diferentes: no primeiro caso inverte-se o resultado da conjunção; no segundo, inverte-se só A.'},
    {t:'choice', q:'Qual é a diferença entre ¬(A ∧ B) e A ∧ ¬B?', o:['A primeira inverte o resultado da conjunção; a segunda inverte só B antes da conjunção','Nenhuma: são iguais','A primeira é sempre verdadeira','A segunda é sempre falsa'], a:0, why:'Com A = V e B = V, ¬(A ∧ B) = F e A ∧ ¬B = F; mas com A = F e B = V, ¬(A ∧ B) = V e A ∧ ¬B = F. Não são equivalentes.'}
    ]},
  { title:'Tabela-verdade em algoritmos: o imposto', draw:9,
    lesson:`<p><b>Exemplo prático:</b> um aplicativo informa se a pessoa paga imposto: <b>se o salário for superior a R$ 5 mil E a idade for menor que 40 anos, paga 10% do salário</b>.</p>
    <pre>A: o salário é maior que R$ 5 mil        B: a idade é menor que 40 anos
Regra: A ∧ B</pre>
    <p><b>Caso:</b> salário de R$ 4 mil e 32 anos → A = F e B = V → linha <b>L3</b> da tabela da conjunção → <b>A ∧ B = F</b>: a pessoa não paga os 10%.</p>
    <div class="note"><b>Fronteiras:</b> "superior a 5 mil" é <code>salario &gt; 5000</code> (5.000 exatos <b>não</b> passa), e "menor que 40" é <code>idade &lt; 40</code> (40 anos exatos <b>não</b> passa). Testar valores de borda evita bugs.<br>
    <b>Em Python:</b> <code>salario > 5000 and idade < 40</code>.</div>`,
    ch:[
    {t:'choice', q:'Salário de R$ 4.000 e 32 anos. Qual o resultado de A ∧ B (salário > 5.000 E idade < 40)?', o:['Falso (linha L3: A = F, B = V)','Verdadeiro','Verdadeiro, porque a idade é menor que 40','Depende'], a:0, why:'A é falsa (4.000 não é maior que 5.000) e B é verdadeira. Na tabela da conjunção, F e V dão F.'},
    TAX_GEN, TAX_GEN, TAX_GEN, TAX_GEN, TAX_GEN, ROWID_GEN, ROWID_GEN, ROWID_GEN,
    {t:'choice', q:'Uma pessoa com salário de exatamente R$ 5.000 e 30 anos paga os 10%?', o:['Não: 5.000 não é maior que 5.000','Sim: 5.000 é o limite','Sim, porque tem menos de 40 anos','Depende do mês'], a:0, why:'A regra diz "superior a 5 mil". Com ">" a igualdade não conta, então A é falsa e A ∧ B é falso.'},
    {t:'type', q:'Em Python, escreva a regra do imposto (variáveis salario e idade).', pre:'py> ', tk:['salario','>','5000','and','idade','<','40'], rx:['^salario\\s*>\\s*5000\\s+and\\s+idade\\s*<\\s*40$'], ex:'salario > 5000 and idade < 40', hint:'Duas comparações ligadas por and.', why:'Cada comparação é uma proposição e o and é a conjunção.'}
    ]},
  { title:'Estudo de caso: clientes da varejista', draw:9,
    lesson:`<p><b>Cenário:</b> você é da equipe de analytics de uma varejista. Proposições: <b>p</b>: o cliente é do sexo feminino; <b>q</b>: o cliente tem idade entre 20 e 30 anos. Monte a tabela-verdade (4 linhas, 6 colunas) e valore a conjunção (E) e a disjunção (OU) para cada cliente.</p>
    <pre>p q | p ∧ q | p ∨ q | ¬(p ∧ q) | ¬(p ∨ q)
V V |   V   |   V   |    F     |    F
V F |   F   |   V   |    V     |    F
F V |   F   |   V   |    V     |    F
F F |   F   |   F   |    V     |    V</pre>
    <pre>linha  gênero  idade   E   OU        (valores corretos)
  1      F       40    F   V
  2      M       49    F   F
  3      F       47    F   V
  4      F       34    F   V
  5      M       48    F   F      ← no material aparece V
  6      F       38    F   V      ← no material aparece F
  7      M       42    F   F      ← no material aparece V
  8      M       49    F   F
  9      M       46    F   F
 10      M       22    F   V</pre>
    <div class="note"><b>Erro no material:</b> na Tabela 2, a coluna OU está errada nas linhas <b>5, 6 e 7</b>. Para p ∨ q basta ser do sexo feminino <b>ou</b> ter idade entre 20 e 30: a linha 5 (M, 48) e a 7 (M, 42) são falsas; a linha 6 (F, 38) é verdadeira. No total, 5 clientes têm OU = V. A conclusão do material continua certa: com a <b>conjunção</b> ninguém recebe o comunicado (não há mulher entre 20 e 30), e com a <b>disjunção</b> vários recebem.</div>`,
    ch:[
    {t:'tabx', q:'Monte o Quadro 1 do caso: complete P ∧ Q, P ∨ Q, ¬(P ∧ Q) e ¬(P ∨ Q). (P: sexo feminino; Q: idade entre 20 e 30)', vars:['P','Q'], cols:[['P ∧ Q','P ∧ Q',e=>e.P&&e.Q],['P ∨ Q','P ∨ Q',e=>e.P||e.Q],['¬(P ∧ Q)','¬(P ∧ Q)',e=>!(e.P&&e.Q)],['¬(P ∨ Q)','¬(P ∨ Q)',e=>!(e.P||e.Q)]], vf:true, hint:'4 linhas (2 proposições) e 6 colunas no total.', why:'É o gabarito das operações: depois basta consultá-lo para cada registro da base.'},
    CLIENT_GEN, CLIENT_GEN, CLIENT_GEN, CLIENT_GEN,
    {t:'choice', q:'Linha 5 da base (Arden Battle, gênero M, 48 anos): qual o valor CORRETO da coluna OU (p ∨ q)?', o:['F','V'], a:0, why:'p é F (gênero M) e q é F (48 anos não está entre 20 e 30). F ∨ F = F. (O material mostra V por engano.)'},
    {t:'choice', q:'Linha 6 da base (Brittany Ramirez, gênero F, 38 anos): qual o valor CORRETO da coluna OU (p ∨ q)?', o:['V','F'], a:0, why:'p é V (gênero F) e q é F (38 anos). V ∨ F = V. (O material mostra F por engano.)'},
    {t:'choice', q:'Linha 7 da base (Moses Graham, gênero M, 42 anos): qual o valor CORRETO da coluna OU (p ∨ q)?', o:['F','V'], a:0, why:'p é F e q é F (42 anos). F ∨ F = F. (O material mostra V por engano.)'},
    {t:'num', q:'Pela regra da DISJUNÇÃO (p ∨ q), quantos dos 10 clientes da base atendem à regra e receberiam o comunicado?', ans:5, hint:'Linhas 1, 3, 4, 6 e 10.', why:'São mulheres (linhas 1, 3, 4, 6) ou têm entre 20 e 30 anos (linha 10): 5 clientes.'},
    {t:'num', q:'Pela regra da CONJUNÇÃO (p ∧ q), quantos dos 10 clientes receberiam o comunicado?', ans:0, hint:'Procure mulheres entre 20 e 30 anos.', why:'Nenhum cliente é mulher e tem entre 20 e 30 anos: ninguém recebe o comunicado.'},
    {t:'choice', q:'Qual o resultado do código?', code:'clientes = [("F",40),("M",49),("F",47),("F",34),("M",48),("F",38),("M",42),("M",49),("M",46),("M",22)]\nprint(sum(1 for g, i in clientes if g == "F" or 20 <= i <= 30))', o:['5','0','10','3'], a:0, why:'A condição é p ∨ q. Atendem as linhas 1, 3, 4, 6 (mulheres) e 10 (idade 22): 5 clientes.'},
    {t:'choice', q:'Qual o resultado do código?', code:'clientes = [("F",40),("M",49),("F",47),("F",34),("M",48),("F",38),("M",42),("M",49),("M",46),("M",22)]\nprint(sum(1 for g, i in clientes if g == "F" and 20 <= i <= 30))', o:['0','5','1','10'], a:0, why:'A condição é p ∧ q (mulher E entre 20 e 30). Nenhuma linha atende: resultado 0.'}
    ]},
  { title:'Arena da tabela-verdade (Aula 2)', open:true, draw:12, ch:[ TABX2_GEN, TABX2_GEN, TVAL_GEN, TVAL_GEN, GATE_GEN, GATE_GEN, ROWORDER_GEN, ROWID_GEN, TAX_GEN, CLIENT_GEN, TT_ROWS_GEN, EVAL3_GEN, TABLE3F_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da construção da tabela-verdade: portas lógicas, ordem das linhas, valoração de fórmulas, tabelas para preencher, o imposto e a base de clientes.</p>
    <div class="note">Lembrete: ordem padrão com V primeiro (VV, VF, FV, FF) e 2ⁿ linhas.</div>`},
  { title:'O condicional e a sua tabela', grp:'Resultados da tabela verdade (Unidade 4 / Aula 3)', open:true, draw:10,
    lesson:`<p>O <b>condicional</b> liga duas proposições na forma "<b>se A, então B</b>" (A → B). A parte antes do conectivo é o <b>antecedente</b> (A) e a parte depois é o <b>consequente</b> (B): B está condicionado a A.</p>
    <pre>A: há uma falha na rede elétrica      B: a chave central irá desligar
A → B  =  "Se houver falha na rede elétrica, então a chave central irá desligar."

(P ∧ Q) → R :  "Se a nota mínima é 6,0 e João tirou 8,0, então ele será aprovado."</pre>
    <pre>A B | A → B
V V |   V      L1: a pedra foi solta e caiu
V F |   F      L2: foi solta e NÃO caiu: promessa quebrada
F V |   V      L3: antecedente falso: não há como avaliar, resultado V
F F |   V      L4: antecedente falso: resultado V</pre>
    <div class="note"><b>Assimile (convenção):</b> se o antecedente é falso, o condicional é <b>sempre verdadeiro</b>, qualquer que seja o consequente. O condicional só é falso na linha V → F.<br>
    <b>Em Python:</b> A → B é <code>not a or b</code>.</div>`,
    ch:[
    {t:'tabx', q:'Complete a tabela-verdade do condicional A → B (Tabela 1, ordem VV, VF, FV, FF).', vars:['A','B'], cols:[['A → B','A → B',e=>imp(e.A,e.B)]], vf:true, hint:'Só é F quando A é V e B é F.', why:'A → B só é falso em L2 (V → F).'},
    COND_VAL_GEN, COND_VAL_GEN, COND_VAL_GEN, COND_VAL_GEN, COND_VAL_GEN, ANTEC_GEN, ANTEC_GEN, TVAL_GEN,
    {t:'choice', q:'(P ∧ Q) → R com P: "a nota mínima é 6,0" (V), Q: "João tirou 8,0" (V) e R: "João será aprovado" (V). Qual o valor da fórmula?', o:['Verdadeiro (V ∧ V = V e V → V = V)','Falso','Indeterminado','Depende de R apenas'], a:0, why:'P ∧ Q = V e R = V: o caso V → V, verdadeiro.'},
    {t:'choice', q:'Por que F → B é sempre verdadeiro, qualquer que seja B?', o:['Por convenção: se o antecedente é falso, não há como a "promessa" ser quebrada','Porque B é sempre V','Porque o F inverte o resultado','Porque o condicional ignora o antecedente'], a:0, why:'Se a condição não aconteceu, a regra não foi violada. Por isso as linhas L3 e L4 resultam em V.'},
    {t:'type', q:'Em Python, escreva A → B usando só not e or (variáveis a e b).', pre:'py> ', tk:['not','a','or','b'], rx:['^not\\s+a\\s+or\\s+b$','^\\(\\s*not\\s+a\\s*\\)\\s+or\\s+b$'], ex:'not a or b', hint:'A → B ≡ ¬A ∨ B', why:'not a or b só é False quando a é True e b é False.'}
    ]},
  { title:'Tautologia, contradição e contingência', draw:10,
    lesson:`<p>Olhando a <b>última coluna</b> da tabela-verdade:</p>
    <pre>Tautologia      só V       A ∨ ¬A     "hoje chove ou hoje não chove"
Contradição     só F       B ∧ ¬B     "hoje é segunda e hoje não é segunda"
Contingência    V e F      (nem uma nem outra)

A | ¬A | A ∨ ¬A          B | ¬B | B ∧ ¬B
V |  F |   V             V |  F |   F
F |  V |   V             F |  V |   F</pre>
    <div class="note"><b>Reflita (resposta):</b> tautologia <b>não</b> acontece só com OR, nem contradição só com AND. Há tautologias com outros conectivos (A → A, A ↔ A, ¬(A ∧ ¬A)) e contradições também (A ↔ ¬A, ¬(A ∨ ¬A)). O que define é a coluna de resultados, não o conectivo.<br>
    <b>No material</b> o cabeçalho do Quadro 3 aparece como "B ∨ ¬B", mas a fórmula (e os valores) são de B ∧ ¬B.</div>`,
    ch:[
    {t:'tabx', q:'Quadro 2: complete ¬A e A ∨ ¬A (ordem V, F).', vars:['A'], cols:[['¬A','¬A',e=>!e.A],['A ∨ ¬A','A ∨ ¬A',e=>e.A||!e.A]], vf:true, hint:'Em cada linha, um dos dois lados é verdadeiro.', why:'A ∨ ¬A é V nas duas linhas: tautologia.'},
    {t:'tabx', q:'Quadro 3 (com o cabeçalho corrigido): complete ¬B e B ∧ ¬B (ordem V, F).', vars:['B'], cols:[['¬B','¬B',e=>!e.B],['B ∧ ¬B','B ∧ ¬B',e=>e.B&&!e.B]], vf:true, hint:'B e ¬B nunca são verdadeiras ao mesmo tempo.', why:'B ∧ ¬B é F nas duas linhas: contradição.'},
    CLS3_GEN, CLS3_GEN, CLS3_GEN, CLS3_GEN, CLS3_GEN, CLS3_GEN, CLS3_GEN,
    {t:'choice', q:'Uma fórmula cuja última coluna da tabela-verdade tem V em todas as linhas é...', o:['Uma tautologia','Uma contradição','Uma contingência','Uma negação'], a:0, why:'Tautologia = sempre verdadeira. Contradição = sempre falsa. Contingência = depende das entradas.'},
    {t:'choice', q:'A tautologia só ocorre em fórmulas com disjunção (OR), e a contradição só em fórmulas com conjunção (AND)?', o:['Não: o que importa é a coluna de resultados (A → A é tautologia e A ↔ ¬A é contradição)','Sim, sempre','Só a tautologia','Só a contradição'], a:0, why:'Qualquer conectivo pode formar tautologias ou contradições. Basta olhar a tabela-verdade.'},
    {t:'choice', q:'A fórmula A ∨ B é...', o:['Uma contingência (V ou F conforme as entradas)','Uma tautologia','Uma contradição','Uma equivalência'], a:0, why:'É falsa só com A = F e B = F, e verdadeira nas outras linhas: contingência.'}
    ]},
  { title:'Equivalência por tabela-verdade', draw:9,
    lesson:`<p>Para saber se duas fórmulas são <b>equivalentes</b>, constrói-se a tabela e testa-se a equivalência <b>(A ⇔ B)</b>: se a coluna resultante for uma <b>tautologia</b> (V em todas as linhas), são equivalentes.</p>
    <pre>Quadro 6 (equivalências tautológicas):
Comutatividade    A ∨ B ⇔ B ∨ A                    A ∧ B ⇔ B ∧ A
Associatividade   (A ∨ B) ∨ C ⇔ A ∨ (B ∨ C)       (A ∧ B) ∧ C ⇔ A ∧ (B ∧ C)
Distributividade  A ∨ (B ∧ C) ⇔ (A ∨ B) ∧ (A ∨ C)   A ∧ (B ∨ C) ⇔ (A ∧ B) ∨ (A ∧ C)
De Morgan         ¬(A ∨ B) ⇔ ¬A ∧ ¬B               ¬(A ∧ B) ⇔ ¬A ∨ ¬B</pre>
    <p>Com 3 proposições a tabela tem <b>8 linhas</b> (2ⁿ) e usamos colunas intermediárias (resolver por partes: parênteses primeiro).</p>
    <div class="note"><b>Erros do material (corrigidos):</b><br>
    • <b>Quadro 6, linha 2:</b> as duas colunas mostram a mesma fórmula com ∨; a da direita deve ser a associatividade do <b>∧</b>: (A ∧ B) ∧ C ⇔ A ∧ (B ∧ C).<br>
    • <b>Quadro 8:</b> o texto escreve A ∧ (B ∨ C) ⇔ (A ∧ B) ∨ (<b>B</b> ∧ C), mas o correto é (A ∧ B) ∨ (<b>A</b> ∧ C) (os valores da coluna C7 são os de A ∧ C). Com (B ∧ C) as fórmulas <b>não</b> são equivalentes: com A = F, B = V, C = V o lado esquerdo é F e o direito é V.<br>
    • No <b>Quadro 4</b> a 4ª coluna deveria se chamar "B ∨ A".</div>`,
    ch:[
    {t:'tabx', q:'Quadro 4 (cabeçalho corrigido): complete A ∨ B, B ∨ A e a equivalência A ∨ B ⇔ B ∨ A.', vars:['A','B'], cols:[['A ∨ B','A ∨ B',e=>e.A||e.B],['B ∨ A','B ∨ A',e=>e.B||e.A],['⇔','A ∨ B ↔ B ∨ A',e=>(e.A||e.B)===(e.B||e.A)]], vf:true, hint:'A última coluna compara as duas anteriores: V quando são iguais.', why:'A coluna ⇔ é V nas 4 linhas: tautologia, então A ∨ B e B ∨ A são equivalentes (comutatividade).'},
    {t:'tabx', q:'Quadro 5: comutatividade do ∧. Complete A ∧ B, B ∧ A e a equivalência A ∧ B ⇔ B ∧ A.', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['B ∧ A','B ∧ A',e=>e.B&&e.A],['⇔','A ∧ B ↔ B ∧ A',e=>(e.A&&e.B)===(e.B&&e.A)]], vf:true, hint:'As duas primeiras colunas são iguais em todas as linhas.', why:'A coluna ⇔ é V nas 4 linhas: A ∧ B ≡ B ∧ A (a ordem dos fatores não altera o resultado).'},
    {t:'tabx', q:'Quadro 7: associatividade (A ∨ B) ∨ C ⇔ A ∨ (B ∨ C). Complete as colunas C4 a C8 (8 linhas).', vars:['A','B','C'], cols:[['C4','A ∨ B',e=>e.A||e.B],['C5','(A ∨ B) ∨ C',e=>(e.A||e.B)||e.C],['C6','B ∨ C',e=>e.B||e.C],['C7','A ∨ (B ∨ C)',e=>e.A||(e.B||e.C)],['C8','(A ∨ B) ∨ C ↔ A ∨ (B ∨ C)',e=>((e.A||e.B)||e.C)===(e.A||(e.B||e.C))]], vf:true, hint:'C5 usa C4; C7 usa C6; C8 compara C5 e C7.', why:'C8 é V em todas as linhas: tautologia, logo são equivalentes (associatividade).'},
    {t:'tabx', q:'Quadro 8 (corrigido): distributividade A ∧ (B ∨ C) ⇔ (A ∧ B) ∨ (A ∧ C). Complete C4 a C9.', vars:['A','B','C'], cols:[['C4','B ∨ C',e=>e.B||e.C],['C5','A ∧ (B ∨ C)',e=>e.A&&(e.B||e.C)],['C6','A ∧ B',e=>e.A&&e.B],['C7','A ∧ C',e=>e.A&&e.C],['C8','(A ∧ B) ∨ (A ∧ C)',e=>(e.A&&e.B)||(e.A&&e.C)],['C9','A ∧ (B ∨ C) ↔ (A ∧ B) ∨ (A ∧ C)',e=>(e.A&&(e.B||e.C))===((e.A&&e.B)||(e.A&&e.C))]], vf:true, hint:'C5 usa C4; C8 usa C6 e C7; C9 compara C5 e C8.', why:'C9 é V nas 8 linhas: as fórmulas são equivalentes (distributividade).'},
    {t:'tabx', q:'Quadro 9: 1ª lei de De Morgan ¬(A ∨ B) ⇔ ¬A ∧ ¬B. Complete as 3 colunas.', vars:['A','B'], cols:[['¬(A ∨ B)','¬(A ∨ B)',e=>!(e.A||e.B)],['¬A ∧ ¬B','¬A ∧ ¬B',e=>!e.A&&!e.B],['⇔','¬(A ∨ B) ↔ ¬A ∧ ¬B',e=>(!(e.A||e.B))===(!e.A&&!e.B)]], vf:true, hint:'A 3ª coluna é V quando as duas primeiras são iguais.', why:'Tautologia: a negação de uma disjunção equivale à conjunção das negações.'},
    {t:'tabx', q:'Quadro 10: 2ª lei de De Morgan ¬(A ∧ B) ⇔ ¬A ∨ ¬B. Complete as 3 colunas.', vars:['A','B'], cols:[['¬(A ∧ B)','¬(A ∧ B)',e=>!(e.A&&e.B)],['¬A ∨ ¬B','¬A ∨ ¬B',e=>!e.A||!e.B],['⇔','¬(A ∧ B) ↔ ¬A ∨ ¬B',e=>(!(e.A&&e.B))===(!e.A||!e.B)]], vf:true, hint:'¬(A ∧ B) só é F quando A e B são V.', why:'Tautologia: a negação de uma conjunção equivale à disjunção das negações.'},
    EQ3_GEN, EQ3_GEN, EQ3_GEN, EQ3_GEN, EQ3_GEN, EQCOL_GEN, EQCOL_GEN,
    {t:'choice', q:'Como saber, pela tabela-verdade, se duas fórmulas são equivalentes?', o:['Construir a coluna da equivalência (⇔) e verificar se é uma tautologia','Contar as variáveis das fórmulas','Verificar se as duas são contingências','Comparar só a primeira linha'], a:0, why:'Duas fórmulas são equivalentes quando A ⇔ B é verdadeira em todas as linhas.'},
    {t:'choice', q:'Por que A ∧ (B ∨ C) e (A ∧ B) ∨ (B ∧ C) (como no texto do material) NÃO são equivalentes?', o:['Com A = F, B = V e C = V o lado esquerdo é F e o direito é V','Porque faltam parênteses','Porque usam ∨ e ∧','Porque têm 3 variáveis'], a:0, why:'À esquerda: F ∧ (V ∨ V) = F. À direita: (F ∧ V) ∨ (V ∧ V) = F ∨ V = V. O correto é (A ∧ B) ∨ (A ∧ C).'}
    ]},
  { title:'Estudo de caso: o cupom do Dia da Mulher', draw:9,
    lesson:`<p><b>Cenário:</b> campanha para o dia internacional da mulher. <b>A</b>: o cliente é do sexo feminino. <b>B</b>: a compra foi superior a R$ 50,00. <b>C</b>: ganhar cupom de 10% de desconto. A regra é <b>C = A ∧ B</b>.</p>
    <pre>linha  gênero  valor    A  B   C (cupom)
  1      F     74,84    V  V    V
  2      M     98,04    F  V    F
  3      F     65,93    V  V    V
  4      F     94,01    V  V    V
  5      M     21,73    F  F    F
  6      F     42,23    V  F    F     ← mulher, mas compra ≤ 50
  7      M     37,20    F  F    F
  8      M     65,60    F  V    F
  9      M     77,40    F  V    F
 10      M     67,19    F  V    F
 11      F     73,98    V  V    V
 12      M     61,57    F  V    F</pre>
    <p><b>Ligação com o condicional:</b> a proposição genérica P do desafio é <b>A ∧ B</b>; a pergunta "P → C" tem resultado <b>V em todas as linhas</b>, pois C foi definida igual a P (V → V ou F → F).</p>
    <div class="note"><b>Detalhe do texto:</b> para o 2º registro (M, R$ 98,04), o material explica o caso F → F dizendo que o cliente "nem fez uma compra acima de R$ 50". Na verdade ele fez (B = V); o que é falso é A (não é do sexo feminino). Por isso A ∧ B = F e C = F, caso F → F. A tabela do material está correta.</div>`,
    ch:[
    CUPOM_GEN, CUPOM_GEN, CUPOM_GEN, CUPOM_GEN, CUPOM_GEN,
    {t:'num', q:'Quantos dos 12 clientes da tabela ganham o cupom de 10%?', ans:4, hint:'Mulheres com compra acima de R$ 50: linhas 1, 3, 4 e 11.', why:'A ∧ B é verdadeiro nas linhas 1, 3, 4 e 11: 4 clientes.'},
    {t:'choice', q:'Linha 6 (Brittany Ramirez, F, R$ 42,23): por que ela NÃO ganha o cupom, apesar de ser do sexo feminino?', o:['A compra não é superior a R$ 50 (B = F), então A ∧ B = V ∧ F = F','Porque o nome é estrangeiro','Porque A é falsa','Porque a idade é 38'], a:0, why:'A conjunção exige as duas proposições verdadeiras. B é falsa (42,23 ≤ 50).'},
    {t:'choice', q:'Na linha 2 (M, R$ 98,04): A = F e B = V. Qual o valor de A ∧ B e do cupom C?', o:['F e F (o cliente é do sexo masculino)','V e V','F e V','V e F'], a:0, why:'F ∧ V = F, e C foi definida igual a A ∧ B.'},
    {t:'num', q:'Em quantas das 12 linhas a implicação (A ∧ B) → C é FALSA?', ans:0, hint:'C foi definida como A ∧ B: nunca temos V → F.', why:'Como C = A ∧ B, cada linha é V → V ou F → F, ambas verdadeiras: 0 linhas falsas.'},
    {t:'tabx', q:'Quadro 11: complete a tabela-verdade da fórmula P → Q (ordem VV, VF, FV, FF).', vars:['P','Q'], cols:[['P → Q','P → Q',e=>imp(e.P,e.Q)]], vf:true, hint:'Só é F quando P é V e Q é F.', why:'No desafio, P é A ∧ B e Q é C: os casos reais são só V → V e F → F.'},
    {t:'choice', q:'Qual o resultado do código?', code:'clientes = [("F",74.84),("M",98.04),("F",65.93),("F",94.01),("M",21.73),("F",42.23),("M",37.20),("M",65.60),("M",77.40),("M",67.19),("F",73.98),("M",61.57)]\nprint(sum(1 for g, v in clientes if g == "F" and v > 50))', o:['4','5','10','12'], a:0, why:'A condição é A ∧ B: mulher E compra > 50. Atendem as linhas 1, 3, 4 e 11.'},
    {t:'choice', q:'E se o código usasse or em vez de and (g == "F" or v > 50)? Quantos clientes atenderiam?', o:['10','4','12','5'], a:0, why:'Com ∨: as 5 mulheres (linhas 1, 3, 4, 6, 11) mais os homens com compra > 50 (linhas 2, 8, 9, 10, 12): 10 clientes. Só os homens das linhas 5 e 7 ficam de fora.'}
    ]},
  { title:'Arena: resultados da tabela-verdade', open:true, draw:12, ch:[ COND_VAL_GEN, COND_VAL_GEN, ANTEC_GEN, CLS3_GEN, CLS3_GEN, CLS3_GEN, EQ3_GEN, EQ3_GEN, EQCOL_GEN, CUPOM_GEN, CUPOM_GEN, TABX2_GEN, TABX_GEN, TVAL_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 3: o condicional, tautologia/contradição/contingência, equivalências por tabela-verdade e o cupom.</p>
    <div class="note">Lembrete: condicional só é F em V → F; equivalência = coluna ⇔ tautológica.</div>`},
  { title:'Precedência dos conectivos na prática', grp:'Aplicações da tabela verdade (Unidade 4 / Aula 4)', open:true, draw:11,
    lesson:`<p>Na matemática, 2 + 3 × 4 = <b>14</b> e (2 + 3) × 4 = <b>20</b>: a multiplicação tem precedência sobre a soma. Já "2 ++ 3" é inválida (erro de <b>sintaxe</b>). Com a lógica é igual: proposições, conectivos e parênteses formam fórmulas, e os conectivos têm uma <b>ordem de precedência</b>.</p>
    <pre>1º  parênteses (os mais internos primeiro)
2º  ¬   negação (maior precedência)
3º  ∧ ∨ conjunção e disjunção
4º  →   implicação
5º  ↔   bicondicional</pre>
    <p><b>Quadro 1:</b> A ∧ B → A (resolvida como (A ∧ B) → A) é uma <b>tautologia</b>; já A ∧ (B → A), com parênteses forçando a implicação primeiro, não é.</p>
    <pre>A B | C3: A∧B | C4: A∧B→A | C5: B→A | C6: A∧(B→A)
V V |    V     |     V      |    V    |     V
V F |    F     |     V      |    V    |     V
F V |    F     |     V      |    F    |     F
F F |    F     |     V      |    V    |     F</pre>
    <p>Criar <b>uma coluna por operação</b> evita erros. Os resultados intermediários podem ganhar nomes (P, Q, R). Fórmula com parênteses dentro de parênteses: resolve-se de dentro para fora. Em ((A ∨ B) → C) ∧ A: 1) A ∨ B = P; 2) P → C = Q; 3) Q ∧ A = R (Quadro 3).</p>
    <div class="note"><b>Reflita (resposta):</b> (A ∨ B) → A e A → (A ∨ B) <b>não</b> dão o mesmo resultado: o condicional não é comutativo. (A ∨ B) → A equivale a B → A, e A → (A ∨ B) é uma tautologia.<br>
    <b>Cuidado na prática:</b> no material ∧ e ∨ têm o mesmo nível. Em Python, Java e SQL, porém, <code>and</code>/<code>&&</code>/AND vêm <b>antes</b> de <code>or</code>/<code>||</code>/OR. Por isso, sempre use parênteses ao misturar os dois.</div>
    <div class="note"><b>Erros do material (corrigidos):</b><br>
    • O título do Quadro 1 diz "A ∨ (B → A)", mas a coluna C6 (e o Quadro 2, "A ∧ R") é A <b>∧</b> (B → A). Com ∨ os valores seriam V V F V.<br>
    • O exemplo "A ∨ (¬B) pode ser escrita como A ∨ (¬B)" repete a mesma fórmula: o correto é A ∨ ¬B.</div>`,
    ch:[
    {t:'tabx', q:'Quadro 1 (título corrigido): complete C3 = A ∧ B, C4 = A ∧ B → A, C5 = B → A e C6 = A ∧ (B → A). Ordem VV, VF, FV, FF.', vars:['A','B'], cols:[['C3','A ∧ B',e=>e.A&&e.B],['C4','A ∧ B → A',e=>imp(e.A&&e.B,e.A)],['C5','B → A',e=>imp(e.B,e.A)],['C6','A ∧ (B → A)',e=>e.A&&imp(e.B,e.A)]], vf:true, hint:'C4 usa C3: a conjunção vem antes da implicação.', why:'C4 é V nas 4 linhas (tautologia), mas C6 não é: os parênteses mudaram a ordem das operações.'},
    {t:'tabx', q:'Quadro 3: ((A ∨ B) → C) ∧ A. Complete P = A ∨ B, Q = P → C e R = Q ∧ A (8 linhas, ordem V primeiro).', vars:['A','B','C'], cols:[['P','A ∨ B',e=>e.A||e.B],['Q','P → C',e=>imp(e.A||e.B,e.C)],['R','Q ∧ A',e=>imp(e.A||e.B,e.C)&&e.A]], vf:true, hint:'Primeiro P (parênteses mais internos), depois Q, depois R.', why:'R só é V quando A = V e (A ∨ B) → C é V: linhas VVV e VFV.'},
    {t:'tabx', q:'Reflita: compare (A ∨ B) → A com A → (A ∨ B). Complete as 3 colunas (ordem VV, VF, FV, FF).', vars:['A','B'], cols:[['A ∨ B','A ∨ B',e=>e.A||e.B],['(A ∨ B) → A','(A ∨ B) → A',e=>imp(e.A||e.B,e.A)],['A → (A ∨ B)','A → (A ∨ B)',e=>imp(e.A,e.A||e.B)]], vf:true, hint:'A segunda é F quando A ∨ B é V e A é F.', why:'As colunas 2 e 3 são diferentes: a ordem dos termos no condicional faz diferença. A → (A ∨ B) é tautologia.'},
    {t:'choice', q:'Qual conectivo tem a MAIOR precedência (é resolvido primeiro, fora os parênteses)?', o:['A negação ¬','A conjunção ∧','A implicação →','A bicondicional ↔'], a:0, why:'A ordem é: parênteses, ¬, ∧/∨, →, ↔.'},
    {t:'num', q:'Quanto vale 2 + 3 × 4, respeitando a ordem de precedência das operações?', ans:14, hint:'A multiplicação vem antes.', why:'3 × 4 = 12 e 2 + 12 = 14. Com parênteses, (2 + 3) × 4 = 20.'},
    {t:'choice', q:'Quando a fórmula tem parênteses dentro de parênteses, por onde começa a resolução?', o:['Pelos parênteses mais internos','Pelos parênteses mais externos','Pela operação mais à direita','Pelo último conectivo escrito'], a:0, why:'Resolve-se de dentro para fora: o resultado do parêntese interno alimenta a operação seguinte.'},
    {t:'choice', q:'Em A ∧ B → A, sem parênteses, qual operação é feita primeiro?', o:['A ∧ B (a conjunção precede a implicação)','B → A','A → A','A ∨ B'], a:0, why:'∧ tem precedência sobre →. Por isso A ∧ B → A é lida como (A ∧ B) → A.'},
    {t:'choice', q:'A fórmula A ∨ (¬B) pode ser escrita sem parênteses como...', o:['A ∨ ¬B','¬(A ∨ B)','A ∨ B','¬A ∨ B'], a:0, why:'A negação já é feita primeiro, mesmo sem parênteses: os parênteses em volta de ¬B são redundantes.'},
    {t:'choice', q:'Por que criar uma coluna para cada operação ajuda a montar a tabela-verdade?', o:['Cada resultado intermediário pode ser conferido e reaproveitado, evitando erros','Porque a tabela fica com menos linhas','Porque elimina a necessidade dos parênteses','Porque as colunas intermediárias mudam o resultado final'], a:0, why:'As colunas intermediárias (P, Q, R) dividem o problema em passos pequenos. O número de linhas continua 2ⁿ.'},
    {t:'order', q:'Ordene os passos para resolver ((A ∨ B) → C) ∧ A, como no Quadro 3.', l:['A ∨ B (parênteses mais internos)','(A ∨ B) → C (parênteses externos)','((A ∨ B) → C) ∧ A (operação fora dos parênteses)'], why:'De dentro para fora: P = A ∨ B, Q = P → C e R = Q ∧ A.'},
    PRECVAL_GEN, PRECVAL_GEN, PRECVAL_GEN, PRECFIRST_GEN, PRECFIRST_GEN, PARENS_GEN, PARENS_GEN, PARENS_GEN, RESOLVE_GEN, RESOLVE_GEN
    ]},
  { title:'Algoritmos: a lógica por trás das buscas', draw:10,
    lesson:`<p>As operações lógicas viram <b>estruturas condicionais</b> (de decisão) em um <b>algoritmo</b> (sequência de passos que resolve um problema). O teste altera o fluxo do programa conforme a resposta.</p>
    <p><b>Site de imóveis (Figura 1):</b> você clica em tipo, quartos, banheiros e vagas. Cada clique vira uma expressão lógica:</p>
    <pre>Simulação 1: Apartamento; 1 quarto; 1 banheiro; sem garagem
  Apartamento E 1 quarto E 1 banheiro E sem garagem            (só conjunções)

Simulação 2: Apartamento; 1 ou 2 quartos; 1 ou 2 banheiros; 0 ou 1 vaga
  Apartamento E (1 quarto OU 2 quartos) E (1 banheiro OU 2 banheiros) E (0 OU 1 vaga)</pre>
    <div class="note"><b>Regra de ouro:</b> <b>OU</b> dentro de cada grupo (um imóvel não tem 1 quarto E 2 quartos ao mesmo tempo) e <b>E</b> entre os grupos (todos os grupos precisam ser satisfeitos). Os parênteses mostram a ordem de resolução.<br>
    <b>Em Python:</b> <code>tipo == "Apartamento" and quartos in (1, 2) and banheiros in (1, 2) and vagas in (0, 1)</code>.</div>
    <div class="note"><b>Observação:</b> o material diz que, ao finalizar uma compra, o algoritmo faz uma "conjunção" dos itens do carrinho para calcular o preço. O preço final é uma <b>soma</b> (aritmética); a ideia lógica ali é só "todos os itens juntos".</div>`,
    ch:[
    {t:'choice', q:'Simulação 1 (Apartamento; 1 dormitório; 1 banheiro; sem garagem): qual conectivo liga todos os itens?', o:['Conjunção (E): todos os itens precisam valer','Disjunção (OU): basta um item','Negação','Bicondicional'], a:0, why:'Só aparecem os imóveis que satisfazem todas as alternativas: o conectivo é a conjunção.'},
    {t:'choice', q:'Simulação 2: por que usamos OU entre "1 quarto" e "2 quartos"?', o:['Um imóvel tem 1 OU 2 quartos, nunca os dois ao mesmo tempo; o E não retornaria nenhum resultado','Porque o OU é mais rápido','Porque o E é proibido em buscas','Porque o site só mostra imóveis de 1 quarto'], a:0, why:'Dentro de um grupo as opções são alternativas (OU). Entre grupos diferentes todos precisam valer (E).'},
    {t:'num', q:'Simulação 2: Apartamento; 1 ou 2 quartos; 1 ou 2 banheiros; 0 ou 1 vaga. Quantas combinações (quartos, banheiros, vagas) satisfazem a busca?', ans:8, hint:'Multiplique as opções de cada grupo: 2 × 2 × 2.', why:'1 tipo × 2 quartos × 2 banheiros × 2 opções de vaga = 8 combinações.'},
    {t:'choice', q:'Qual linha de Python implementa a Simulação 2?', o:['tipo == "Apartamento" and quartos in (1, 2) and banheiros in (1, 2) and vagas in (0, 1)','tipo == "Apartamento" and quartos == 1 and quartos == 2','tipo == "Apartamento" or quartos in (1, 2) or vagas in (0, 1)','not tipo and quartos and banheiros'], a:0, why:'E entre os grupos, e "in (1, 2)" é o OU dentro do grupo. A 2ª opção nunca é verdadeira; a 3ª aceita qualquer imóvel que satisfaça só um grupo.'},
    {t:'choice', q:'Em um algoritmo, as operações lógicas aparecem principalmente em...', o:['Estruturas condicionais (se... então...)','Comentários do código','Nomes de variáveis','Cores da interface'], a:0, why:'As estruturas de decisão testam uma condição lógica e mudam o fluxo de execução conforme o resultado.'},
    {t:'bug', q:'Este código deveria listar só apartamentos de 1 quarto. Qual linha tem o erro?', code:['tipo = "Apartamento"','quartos = 1','if tipo == "Apartamento" or quartos == 1:','    print("Mostrar imóvel")'], a:2, why:'Com or, qualquer apartamento OU qualquer imóvel de 1 quarto passa. O correto é and (conjunção).'},
    IMOVEL_GEN, IMOVEL_GEN, IMOVEL_GEN, IMOVEL_GEN, IMOVELCNT_GEN, IMOVELCNT_GEN, PYPREC_GEN, PYPREC_GEN
    ]},
  { title:'Estudo de caso: combustíveis e a regra da Petrobras', draw:11,
    lesson:`<p><b>Base real</b> (dados abertos, 2019): preços de combustíveis por estado, município, revenda, produto, valor de venda e bandeira. Proposições:</p>
    <pre>A: O município é Brasília.
B: O combustível é gasolina.
C: A bandeira é Petrobras.
Regra: "Se a cidade NÃO for Brasília e o combustível for gasolina, então a bandeira é Petrobras."
Fórmula: (¬A ∧ B) → C</pre>
    <pre>Quadro 4              Quadro 5 (por registro da Tabela 2)
A B C | ¬A | R=¬A∧B | R→C    reg  município        produto   A B | ¬A ∧ B
V V V |  F |   F    |  V      1   Brasília        Diesel    V F |   F
V V F |  F |   F    |  V      2   Brasília        Etanol    V F |   F
V F V |  F |   F    |  V      3   Rio de Janeiro  Gasolina  F V |   V
V F F |  F |   F    |  V      4   Brasília        Etanol    V F |   F   (corrigido)
F V V |  V |   V    |  V      5   Rio de Janeiro  Etanol    F F |   F
F V F |  V |   V    |  F      6   Brasília        Etanol    V F |   F
F F V |  V |   F    |  V      7   Brasília        Gasolina  V V |   F
F F F |  V |   F    |  V      8   Blumenau        Diesel    F F |   F
                              9   Blumenau        Gasolina  F V |   V</pre>
    <p>O condicional só é F quando <b>¬A ∧ B é V e C é F</b> (linha FVF). Em programação, "se... então" vira <code>if</code>:</p>
    <pre>C:      if (strcmp(A, "BRASILIA") != 0 &amp;&amp; strcmp(B, "GASOLINA") == 0) { printf("Petrobras"); }
Java:   if (!A.equals("BRASILIA") &amp;&amp; B.equals("GASOLINA")) { System.out.println("Petrobras"); }
Python: if A != "BRASILIA" and B == "GASOLINA":
            print("Petrobras")</pre>
    <div class="note"><b>Erros do material (corrigidos):</b><br>
    • <b>Quadro 5, registro 4</b> (Brasília, Etanol): o material mostra B = V, mas o produto é Etanol, então <b>B = F</b> (e ¬A ∧ B = F, que já era o valor impresso).<br>
    • Em C e Java, <code>!=</code> com textos (strings) <b>não</b> compara o conteúdo: em C compara endereços (use <code>strcmp</code>) e em Java compara referências (use <code>.equals</code>). Só em Python o <code>!=</code> serve. Além disso o material tem aspas desencontradas (<code>'BRASILIA'</code>).<br>
    • O texto cita "Quadro 4.18" (é o Quadro 6) e "registros do Quadro 5" (são os da Tabela 2).<br>
    • Diferença sutil: a tabela <b>avalia</b> se a regra é verdadeira; o <code>if</code> <b>executa</b> o consequente quando a condição vale.</div>`,
    ch:[
    {t:'tabx', q:'Quadro 4: complete ¬A, R = ¬A ∧ B e R → C (8 linhas, ordem V primeiro).', vars:['A','B','C'], cols:[['¬A','¬A',e=>!e.A],['R','¬A ∧ B',e=>!e.A&&e.B],['R → C','R → C',e=>imp(!e.A&&e.B,e.C)]], vf:true, hint:'R usa a negação já calculada. R → C só é F se R é V e C é F.', why:'R → C só é F na linha A = F, B = V, C = F: cidade diferente de Brasília, gasolina e bandeira que não é Petrobras.'},
    {t:'num', q:'Na Tabela 2 (9 registros), em quantos registros ¬A ∧ B é VERDADEIRO?', ans:2, hint:'Procure registros fora de Brasília com Gasolina.', why:'Registro 3 (Rio de Janeiro, Gasolina) e registro 9 (Blumenau, Gasolina): 2 registros.'},
    {t:'num', q:'Quantos dos 9 registros da Tabela 2 são de Brasília (A = V)?', ans:5, hint:'Registros 1, 2, 4, 6 e 7.', why:'Brasília aparece nos registros 1, 2, 4, 6 e 7: 5 registros.'},
    {t:'choice', q:'Registro 4 da Tabela 2: DF, Brasília, Etanol. Quais os valores de A e B?', o:['A = V e B = F','A = V e B = V','A = F e B = F','A = F e B = V'], a:0, why:'Brasília: A = V. Etanol não é gasolina: B = F. O Quadro 5 do material mostra B = V por engano.'},
    {t:'choice', q:'Registro 3 (Rio de Janeiro, Gasolina): se a bandeira fosse Petrobras, qual o valor de (¬A ∧ B) → C? E se fosse Shell?', o:['V com Petrobras e F com Shell','V nos dois casos','F nos dois casos','F com Petrobras e V com Shell'], a:0, why:'¬A ∧ B = V. Então o valor da regra é o de C: V → V = V (Petrobras) e V → F = F (Shell).'},
    {t:'choice', q:'Registro 1 (Brasília, Diesel) com qualquer bandeira: qual o valor de (¬A ∧ B) → C?', o:['V: o antecedente é falso','F: a bandeira não é Petrobras','Depende da bandeira','Indeterminado'], a:0, why:'¬A ∧ B = F, e antecedente falso torna o condicional verdadeiro, qualquer que seja C.'},
    {t:'choice', q:'Qual é o único caso em que o condicional (¬A ∧ B) → C é FALSO?', o:['¬A ∧ B verdadeiro e C falso','¬A ∧ B falso e C falso','¬A ∧ B falso e C verdadeiro','¬A ∧ B verdadeiro e C verdadeiro'], a:0, why:'O condicional só falha em V → F.'},
    {t:'choice', q:'Qual é a tradução correta de (¬A ∧ B) para Python?', o:['municipio != "Brasília" and combustivel == "Gasolina"','municipio == "Brasília" and combustivel == "Gasolina"','municipio != "Brasília" or combustivel == "Gasolina"','not municipio and combustivel'], a:0, why:'¬A é "município diferente de Brasília" (!=) e a conjunção é o and.'},
    {t:'choice', q:'Por que, em C e Java, comparar textos com != (por exemplo A != "BRASILIA") é um problema?', o:['Compara endereços/referências, não o conteúdo: use strcmp em C e .equals em Java','Porque != só existe em Python','Porque as aspas simples são obrigatórias','Porque o && não funciona com textos'], a:0, why:'O operador != compara o "endereço" do texto, não as letras. A forma correta é strcmp(...) != 0 em C e !A.equals(...) em Java.'},
    {t:'bug', q:'Um destes comandos não implementa ¬A ∧ B. Qual?', code:['municipio = "Rio de Janeiro"','combustivel = "Etanol"','if municipio != "Brasília" or combustivel == "Gasolina":','    print("Petrobras")'], a:2, why:'¬A ∧ B pede conjunção (and). Com or, um posto em Rio de Janeiro com Etanol (¬A = V) entraria na regra mesmo sem ser gasolina.'},
    COMB_GEN, COMB_GEN, COMB_GEN, COMB_GEN, COMB_GEN, COMB_GEN, COMB_GEN
    ]},
  { title:'Estudo de caso: clientes com potencial de compra', draw:12,
    lesson:`<p><b>Desafio (varejo):</b> identificar clientes com potencial para a nova campanha. Regras:</p>
    <pre>• Não importa o gênero (feminino OU masculino)
• Idade entre 30 e 45 anos          → idade >= 30 E idade <= 45
• Mais de 10 compras                → compras >= 10
• Ticket médio acima de R$ 50,00    → ticket_medio >= 50

cliente_potencial = (F OU M) E (idade >= 30 E idade <= 45) E (compras >= 10) E (ticket >= 50)</pre>
    <p>Todas as condições precisam valer (conjunções). A disjunção (F OU M) é sempre verdadeira nesta base, pois só há F e M. A faixa de idade precisa de uma <b>conjunção</b> para delimitar os dois lados.</p>
    <pre>nº  nome              gen idade compras ticket | material | pela fórmula
 1  Karly Dillon       F   40     5     45,00 |    F     |    F
 2  Channing Vazquez   M   49    20    200,00 |    F     |    F   (49 &gt; 45)
 3  Adria Key          F   47    12     34,00 |    F     |    F
 4  Ella Nelson        F   34    16    150,00 |    V     |    V
 5  Arden Battle       M   48     4     23,00 |    F     |    F
 6  Brittany Ramirez   F   38     1     42,23 |    F     |    F
 7  Moses Graham       M   42    29     45,00 |    F     |    F   (ticket &lt; 50)
 8  Jin Fuller         M   49    35    123,00 |    V     |    F   ← erro do material
 9  Phelan Blair       M   46    23     95,00 |    V     |    F   ← erro do material
10  Porter West        M   22     6     35,00 |    F     |    F
11  Zena Skinner       F   54    15     60,00 |    F     |    F
12  Teagan Rios        M   34    17     71,00 |    V     |    V</pre>
    <div class="note"><b>Erros do material:</b><br>
    • <b>Tabela 3:</b> Jin Fuller (49 anos) e Phelan Blair (46 anos) estão marcados V, mas passam do limite de 45 anos: pela fórmula só <b>Ella Nelson</b> e <b>Teagan Rios</b> são potenciais (2 clientes, não 4). Nem trocando o limite se corrige: Channing Vazquez também tem 49 anos, 20 compras e ticket de R$ 200 e está marcado F.<br>
    • O texto diz "acima de" 10 compras e "acima de" R$ 50, mas a fórmula usa <b>&gt;=</b> (10 e 50 contariam). Vale confirmar com o professor; aqui seguimos a fórmula escrita.<br>
    • Na análise da linha 1, o texto diz que "o valor da última compra" é satisfeito, mas esse não é um critério. O que reprova Karly são o total de compras (5) e o ticket (45).</div>`,
    ch:[
    {t:'num', q:'Pela fórmula, quantos dos 12 clientes da Tabela 3 são potenciais?', ans:2, hint:'Confira idade (30 a 45), compras (≥ 10) e ticket (≥ 50) de cada um.', why:'Só Ella Nelson (34, 16, 150) e Teagan Rios (34, 17, 71) atendem a todos os critérios.'},
    {t:'choice', q:'Jin Fuller: M, 49 anos, 35 compras, ticket médio R$ 123,00. Pela fórmula, é cliente potencial?', o:['Não: a idade (49) passa de 45','Sim: tem muitas compras e ticket alto','Sim: o gênero é masculino','Depende do valor da última compra'], a:0, why:'A conjunção exige idade ≤ 45. Como 49 > 45, a conjunção é F. O material marca V por engano.'},
    {t:'choice', q:'Phelan Blair: M, 46 anos, 23 compras, ticket R$ 95,00. Pela fórmula, é potencial?', o:['Não: 46 anos é maior que 45','Sim: todos os valores são altos','Sim: tem 23 compras','Só se for feminino'], a:0, why:'A idade 46 falha em idade <= 45, então a conjunção é F.'},
    {t:'choice', q:'Na Tabela 3, Channing Vazquez (M, 49, 20 compras, R$ 200) é F e Jin Fuller (M, 49, 35 compras, R$ 123) é V. O que isso mostra?', o:['A tabela do material é inconsistente: os dois têm a mesma idade e atendem às mesmas outras condições','Que o gênero decide o resultado','Que o ticket médio mais baixo é melhor','Nada: as duas marcações estão corretas'], a:0, why:'Os dois têm 49 anos e passam em compras e ticket; só podem ter o mesmo resultado. Pela fórmula, ambos são F.'},
    {t:'choice', q:'Por que (feminino OU masculino) não filtra nenhum cliente nesta base?', o:['Só existem os valores F e M, então a disjunção é sempre verdadeira','Porque o OU é falso quando os dois são verdadeiros','Porque o gênero não está na tabela','Porque a conjunção ignora o gênero'], a:0, why:'Todo cliente é F ou M: a disjunção é V em todas as linhas e não altera a conjunção final.'},
    {t:'choice', q:'Qual forma representa "idade entre 30 e 45 anos" na fórmula?', o:['idade >= 30 E idade <= 45','idade >= 30 OU idade <= 45','idade >= 45 E idade <= 30','idade == 30 E idade == 45'], a:0, why:'A faixa exige as duas condições (conjunção). Com OU, qualquer idade passaria, pois toda idade é ≥ 30 ou ≤ 45.'},
    {t:'choice', q:'Linha 1 (Karly Dillon: F, 40 anos, 5 compras, ticket R$ 45): quais critérios REPROVAM a cliente?', o:['O total de compras (5 < 10) e o ticket médio (45 < 50)','A idade e o gênero','Só o gênero','Nenhum: ela é potencial'], a:0, why:'Gênero e idade (40) estão certos. Falham compras e ticket: a conjunção é F.'},
    {t:'choice', q:'Pela fórmula escrita (compra >= 10), um cliente com exatamente 10 compras, demais critérios atendidos, é potencial?', o:['Sim: >= inclui o 10 (o texto "acima de 10" divergiria: vale confirmar com o professor)','Não: 10 não é maior que 10, pela fórmula','Depende do gênero','Só se o ticket for 50'], a:0, why:'A fórmula usa >=, que inclui o valor 10. Já "acima de 10" seria > 10. Essa divergência do material deve ser esclarecida.'},
    {t:'choice', q:'Qual o resultado do código?', code:'clientes = [(40,5,45),(49,20,200),(47,12,34),(34,16,150),(48,4,23),(38,1,42.23),(42,29,45),(49,35,123),(46,23,95),(22,6,35),(54,15,60),(34,17,71)]\nprint(sum(1 for i, c, t in clientes if 30 <= i <= 45 and c >= 10 and t >= 50))', o:['2','4','6','12'], a:0, why:'Só os clientes 4 e 12 passam nos três critérios. (O gênero é sempre F ou M, então não altera a conta.)'},
    {t:'choice', q:'E se o programador escrevesse (i >= 30 or i <= 45), com or no lugar de and, na idade? Quantos clientes da base passariam?', o:['6','2','4','12'], a:0, why:'Toda idade é ≥ 30 ou ≤ 45, então a idade deixa de filtrar. Sobram só os critérios de compras ≥ 10 e ticket ≥ 50: clientes 2, 4, 8, 9, 11 e 12 = 6.'},
    POTEN_GEN, POTEN_GEN, POTEN_GEN, POTEN_GEN, POTEN_GEN, POTEN_GEN
    ]},
  { title:'Estudo de caso: cupons com P → R e ¬P → S', draw:9,
    lesson:`<p>Com os clientes potenciais definidos (P), marcamos o cupom:</p>
    <pre>P: o cliente tem potencial de compra
R: ganhar cupom de 10%        P → R   "se tem potencial, ganha 10%"
S: ganhar cupom de 5%         ¬P → S  "se é falso que tem potencial, ganha 5%"

Em programação (implicação = se... então):
if potencial:  cupom = 10
else:          cupom = 5</pre>
    <pre>Tabela 4 corrigida (pela fórmula)
Ella Nelson   P = V → cupom_10 = V, cupom_5 = F
Teagan Rios   P = V → cupom_10 = V, cupom_5 = F
os outros 10  P = F → cupom_10 = F, cupom_5 = V   (Jin Fuller e Phelan Blair incluídos)</pre>
    <div class="note"><b>Detalhe importante:</b> as colunas cupom_10 e cupom_5 da Tabela 4 guardam <b>se o cupom é concedido</b> (R e S), não o valor da implicação. Pela convenção do condicional, P → R vale V também quando P é F (antecedente falso); mas o cliente não ganha o cupom de 10%, e a coluna mostra F.<br>
    Com P = V só vale o cupom de 10%; com P = F só o de 5%: <b>cada cliente recebe exatamente um cupom</b>.<br>
    <b>Consequência do erro da Tabela 3:</b> como Jin Fuller e Phelan Blair não são potenciais, eles ganham o cupom de 5% (e não o de 10% que o material mostra).</div>`,
    ch:[
    {t:'choice', q:'Qual fórmula traduz "Se o cliente tem potencial de compra, então ganha um cupom de 10% de desconto"?', o:['P → R','R → P','P ∧ R','¬P → R'], a:0, why:'O antecedente (condição) é P e o consequente (resultado) é R: P → R.'},
    {t:'choice', q:'Qual fórmula traduz "Se é falso que o cliente tem potencial de compra, então ganha um cupom de 5%"?', o:['¬P → S','P → S','¬P ∧ S','P → ¬S'], a:0, why:'"É falso que tem potencial" é ¬P, e o resultado é S: ¬P → S.'},
    {t:'tabx', q:'Complete a tabela-verdade de ¬P e de ¬P → S (ordem VV, VF, FV, FF para P e S).', vars:['P','S'], cols:[['¬P','¬P',e=>!e.P],['¬P → S','¬P → S',e=>imp(!e.P,e.S)]], vf:true, hint:'¬P → S só é F quando ¬P é V e S é F.', why:'A implicação só falha na linha P = F, S = F (¬P verdadeiro e cupom de 5% não concedido).'},
    {t:'num', q:'Com a Tabela 3 corrigida (2 potenciais entre 12 clientes), quantos clientes ganham o cupom de 10%?', ans:2, hint:'É o mesmo número de clientes potenciais.', why:'P → R aciona o cupom de 10% apenas para P = V: 2 clientes.'},
    {t:'num', q:'E quantos ganham o cupom de 5% (¬P → S)?', ans:10, hint:'Todos os que NÃO são potenciais.', why:'12 − 2 = 10 clientes têm ¬P = V e ganham 5%.'},
    {t:'choice', q:'Linha 1 (Karly Dillon, P = F): por que ela ganha o cupom de 5%?', o:['Porque ¬P é verdadeiro, então a regra ¬P → S aciona S','Porque P é verdadeiro','Porque ela é do sexo feminino','Porque tem 40 anos'], a:0, why:'P = F, então ¬P = V: a condição de ¬P → S é satisfeita e S acontece.'},
    {t:'choice', q:'Por que a coluna cupom_10 mostra F para clientes não potenciais, se P → R vale V quando P é F?', o:['A coluna registra se o cupom é concedido (R), não o valor lógico da implicação','Porque a implicação vale F quando P é F','Porque o material errou a tabela-verdade do condicional','Porque R é sempre falso'], a:0, why:'A tabela mostra o resultado da regra aplicada (o cupom dado ou não). A implicação P → R é V quando P é F, mas nada é concedido.'},
    {t:'choice', q:'Um cliente pode receber os dois cupons (10% e 5%) pelas regras P → R e ¬P → S?', o:['Não: P e ¬P nunca são verdadeiros juntos, então só uma regra é acionada','Sim: sempre recebe os dois','Sim, se tiver idade acima de 45','Só se S for verdadeiro'], a:0, why:'Com P = V só P → R é acionada; com P = F só ¬P → S. Cada cliente recebe exatamente um cupom.'},
    {t:'choice', q:'Qual o resultado do código?', code:'potencial = False\nif potencial:\n    cupom = 10\nelse:\n    cupom = 5\nprint(cupom)', o:['5','10','False','Erro'], a:0, why:'potencial é False, então o else (que representa ¬P) executa e cupom = 5.'},
    CUPPS_GEN, CUPPS_GEN, CUPPS_GEN, CUPPS_GEN
    ]},
  { title:'Arena: aplicações da tabela verdade', open:true, draw:12, ch:[ PRECVAL_GEN, PRECVAL_GEN, PRECFIRST_GEN, PARENS_GEN, PARENS_GEN, RESOLVE_GEN, IMOVEL_GEN, IMOVEL_GEN, IMOVELCNT_GEN, PYPREC_GEN, COMB_GEN, COMB_GEN, COMB_GEN, POTEN_GEN, POTEN_GEN, POTEN_GEN, CUPPS_GEN, CUPPS_GEN, TABX_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 4: precedência, a busca de imóveis, a regra dos combustíveis, clientes potenciais e cupons.</p>
    <div class="note">Lembrete: ¬ → ∧/∨ → → → ↔. Em código, use parênteses ao misturar <code>and</code> e <code>or</code>.</div>`},
  { title:'Estudo de caso: candidatos qualificados', grp:'Fechamento da Unidade 4 (Aula 5 + exercícios da faculdade)', open:true, draw:9,
    lesson:`<p><b>Ponto de Chegada (resumo):</b> a tabela-verdade lista todas as combinações de valores das proposições. ¬ inverte; A ∧ B só é V se os dois são V; A ∨ B só é F se os dois são F; A → B só é F em V → F; A ↔ B é V quando A e B têm o mesmo valor. ¬(A ∧ B) ⇔ ¬A ∨ ¬B e ¬(A ∨ B) ⇔ ¬A ∧ ¬B (De Morgan). Tautologia = sempre V. Precedência: ¬, ∧, ∨, →, ↔.</p>
    <p><b>Estudo de caso (empresa de TI):</b> A = sabe programar, B = sabe se comunicar. Qualificado: Q = (A ∧ B) ∨ (¬A ∧ B).</p>
    <pre>A B | A∧B | ¬A | ¬A∧B | (A∧B) ∨ (¬A∧B)
V V |  V   |  F |   F   |        V
V F |  F   |  F |   F   |        F
F V |  F   |  V |   V   |        V
F F |  F   |  V |   F   |        F</pre>
    <div class="note"><b>Descoberta:</b> a coluna final é <b>igual à coluna de B</b>. Então Q ⇔ B: o candidato é qualificado se e somente se sabe se comunicar; programar não faz diferença. (Algebricamente: B ∧ (A ∨ ¬A) = B ∧ V = B.)<br>
    <b>Reflita (respostas):</b> parênteses mudam a ordem: A ∨ B ∧ C é lido diferente de (A ∨ B) ∧ C; tautologia é uma fórmula sempre V (A ∨ ¬A, "chove ou não chove"); A ↔ B é V só quando A e B têm o mesmo valor (VV e FF).<br>
    <b>Detalhe do material:</b> o texto final fala em candidatos com habilidades em "programação e/ou comunicação", mas pela fórmula só a comunicação importa.</div>`,
    ch:[
    {t:'tabx', q:'Etapas 1 a 3 do estudo de caso: complete ¬A, A ∧ B, ¬A ∧ B e Q = (A ∧ B) ∨ (¬A ∧ B) (ordem VV, VF, FV, FF).', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['¬A','¬A',e=>!e.A],['¬A ∧ B','¬A ∧ B',e=>!e.A&&e.B],['Q','(A ∧ B) ∨ (¬A ∧ B)',e=>(e.A&&e.B)||(!e.A&&e.B)]], vf:true, hint:'Q junta as colunas A ∧ B e ¬A ∧ B com OU.', why:'Q = V nas linhas VV e FV, exatamente onde B = V.'},
    {t:'choice', q:'Q = (A ∧ B) ∨ (¬A ∧ B) é equivalente a qual fórmula mais simples?', o:['B','A','A ∧ B','A ∨ B'], a:0, why:'A coluna final (V F V F) é igual à coluna de B: a habilidade de programação (A) não altera o resultado.'},
    {t:'choice', q:'Um candidato que NÃO sabe programar, mas sabe se comunicar (A = F, B = V). Ele é qualificado?', o:['Sim: ¬A ∧ B = V','Não: falta programação','Depende da empresa','Só se souber programar'], a:0, why:'A segunda parte da expressão, ¬A ∧ B, é verdadeira. A regra da empresa aceita esse caso.'},
    {t:'choice', q:'Qual é a tabela-verdade do bicondicional A ↔ B (VV, VF, FV, FF)?', o:['V F F V','V F V F','V V V F','F V V F'], a:0, why:'O bicondicional só é V quando A e B têm o mesmo valor.'},
    {t:'choice', q:'Segundo o material, o que é uma tautologia?', o:['Uma fórmula sempre verdadeira, como A ∨ ¬A','Uma fórmula sempre falsa','Uma fórmula que depende dos valores','Qualquer fórmula com ∨'], a:0, why:'Em uma tabela-verdade, todas as linhas da tautologia têm resultado V.'},
    {t:'choice', q:'O que expressa ¬(A ∧ B), a "negação AND" (NAND)?', o:['É verdadeira quando pelo menos uma das proposições é falsa','É verdadeira só quando as duas são verdadeiras','É sempre falsa','É verdadeira só quando as duas são falsas'], a:0, why:'¬(A ∧ B) ⇔ ¬A ∨ ¬B (De Morgan). Só é F quando A e B são V.'},
    QUAL_GEN, QUAL_GEN, QUAL_GEN, QUAL_GEN
    ]},
  { title:'Aula Atividade: Unidade 4 (exercícios 1 a 8)', draw:12,
    lesson:`<p>Exercícios da faculdade (Aula Atividade, Tabela Verdade), tabelas para preencher aqui no jogo.</p>
    <div class="note"><b>Respostas-chave:</b><br>
    • <b>Ex. 6:</b> A ↔ ((S ∧ C) ∨ (H ∧ C)). O acesso é liberado em 3 situações: SCH = VVV, VVF e FVV. Equivale a <b>C ∧ (S ∨ H)</b>: sem código correto nunca se entra. Possível risco: com o código vazado, qualquer um entra assim que o sensor detecta movimento, mesmo fora do horário comercial; e a regra não usa autenticação adicional.<br>
    • <b>Ex. 7:</b> A ∨ ¬A é tautologia; A ∧ ¬A é contradição; (A → B) ∨ (B → A) é tautologia.<br>
    • <b>Ex. 8:</b> L = (A ∧ B) ∨ C e L = C ∨ (A ∧ B) são equivalentes (comutatividade do ∨): o circuito pode ter as entradas ligadas em qualquer ordem, e o projetista pode reorganizar ou simplificar sem alterar o comportamento.<br>
    • O cabeçalho da atividade menciona "unidade 1 do livro didático", mas as questões são da Unidade 4.</div>`,
    ch:[
    {t:'tabx', q:'Exercício 1: complete A ∧ B, A ∨ B, A → B e A ↔ B (ordem VV, VF, FV, FF).', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['A ∨ B','A ∨ B',e=>e.A||e.B],['A → B','A → B',e=>imp(e.A,e.B)],['A ↔ B','A ↔ B',e=>e.A===e.B]], vf:true, hint:'→ só é F em V → F; ↔ é V quando são iguais.', why:'∧: V F F F. ∨: V V V F. →: V F V V. ↔: V F F V.'},
    {t:'tabx', q:'Exercício 2: ¬A ∧ (B ∨ ¬C). Complete ¬A, ¬C, B ∨ ¬C e a fórmula final (8 linhas).', vars:['A','B','C'], cols:[['¬A','¬A',e=>!e.A],['¬C','¬C',e=>!e.C],['B ∨ ¬C','B ∨ ¬C',e=>e.B||!e.C],['¬A ∧ (B ∨ ¬C)','¬A ∧ (B ∨ ¬C)',e=>!e.A&&(e.B||!e.C)]], vf:true, hint:'A fórmula final só pode ser V se A = F.', why:'A fórmula é V nas linhas FVV, FVF e FFF.'},
    {t:'tabx', q:'Exercício 3: (A ∧ B) → (C ∨ ¬A). Complete A ∧ B, ¬A, C ∨ ¬A e a fórmula final.', vars:['A','B','C'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['¬A','¬A',e=>!e.A],['C ∨ ¬A','C ∨ ¬A',e=>e.C||!e.A],['(A ∧ B) → (C ∨ ¬A)','(A ∧ B) → (C ∨ ¬A)',e=>imp(e.A&&e.B,e.C||!e.A)]], vf:true, hint:'Só é F quando A ∧ B é V e C ∨ ¬A é F.', why:'É F somente na linha A = V, B = V, C = F.'},
    {t:'tabx', q:'Exercício 4: ¬(A ∧ B) e ¬A ∨ ¬B. Complete A ∧ B, ¬(A ∧ B), ¬A, ¬B e ¬A ∨ ¬B.', vars:['A','B'], cols:[['A ∧ B','A ∧ B',e=>e.A&&e.B],['¬(A ∧ B)','¬(A ∧ B)',e=>!(e.A&&e.B)],['¬A','¬A',e=>!e.A],['¬B','¬B',e=>!e.B],['¬A ∨ ¬B','¬A ∨ ¬B',e=>!e.A||!e.B]], vf:true, hint:'Compare ¬(A ∧ B) com ¬A ∨ ¬B no fim.', why:'As duas colunas são iguais (F V V V): são equivalentes (Lei de De Morgan).'},
    {t:'tabx', q:'Exercício 5: argumento P → Q, Q → R, P, logo R. Complete P → Q, Q → R, a conjunção das premissas com P e a fórmula final.', vars:['P','Q','R'], cols:[['P → Q','P → Q',e=>imp(e.P,e.Q)],['Q → R','Q → R',e=>imp(e.Q,e.R)],['(P→Q)∧(Q→R)∧P','(P → Q) ∧ (Q → R) ∧ P',e=>imp(e.P,e.Q)&&imp(e.Q,e.R)&&e.P],['[...] → R','((P → Q) ∧ (Q → R) ∧ P) → R',e=>imp(imp(e.P,e.Q)&&imp(e.Q,e.R)&&e.P,e.R)]], vf:true, hint:'A última coluna será V em todas as linhas?', why:'A última coluna é V nas 8 linhas: é tautologia, então o argumento é válido (silogismo hipotético + modus ponens).'},
    {t:'choice', q:'Exercício 5: o argumento (P → Q, Q → R, P, logo R) é válido?', o:['Sim: a condicional final é uma tautologia','Não: há linha com premissas V e R falso','Só se Q for falso','Não dá para decidir'], a:0, why:'Em toda linha em que as premissas são V, R também é V. A fórmula [(P→Q)∧(Q→R)∧P]→R é V nas 8 linhas.'},
    {t:'tabx', q:'Exercício 6: complete S ∧ C, H ∧ C e (S ∧ C) ∨ (H ∧ C), que é a coluna A (ordem S, C, H; V primeiro).', vars:['S','C','H'], cols:[['S ∧ C','S ∧ C',e=>e.S&&e.C],['H ∧ C','H ∧ C',e=>e.H&&e.C],['A','(S ∧ C) ∨ (H ∧ C)',e=>(e.S&&e.C)||(e.H&&e.C)]], vf:true, hint:'Sem C verdadeiro, as duas conjunções são F.', why:'A é V em SCH = VVV, VVF e FVV: 3 situações.'},
    {t:'num', q:'Exercício 6c: em quantas das 8 situações o acesso é liberado?', ans:3, hint:'Precisa de C verdadeiro e (S ou H).', why:'VVV, VVF e FVV: 3 situações.'},
    {t:'choice', q:'Exercício 6: (S ∧ C) ∨ (H ∧ C) é equivalente a...', o:['C ∧ (S ∨ H)','C ∨ (S ∧ H)','S ∧ H','C ∧ S ∧ H'], a:0, why:'Fatorando C (distributividade): (S ∧ C) ∨ (H ∧ C) ⇔ C ∧ (S ∨ H).'},
    {t:'choice', q:'Exercício 7: classifique A ∨ ¬A, A ∧ ¬A e (A → B) ∨ (B → A), nessa ordem.', o:['Tautologia, contradição, tautologia','Tautologia, contradição, contingência','Contingência, contradição, tautologia','Tautologia, tautologia, contradição'], a:0, why:'A ∨ ¬A é sempre V; A ∧ ¬A é sempre F; em (A → B) ∨ (B → A) um dos dois condicionais é sempre V.'},
    {t:'tabx', q:'Exercício 8b: complete (A ∧ B) ∨ C, C ∨ (A ∧ B) e a coluna de equivalência (8 linhas).', vars:['A','B','C'], cols:[['(A ∧ B) ∨ C','(A ∧ B) ∨ C',e=>(e.A&&e.B)||e.C],['C ∨ (A ∧ B)','C ∨ (A ∧ B)',e=>e.C||(e.A&&e.B)],['⇔','(A ∧ B) ∨ C ↔ C ∨ (A ∧ B)',e=>((e.A&&e.B)||e.C)===(e.C||(e.A&&e.B))]], vf:true, hint:'As duas colunas são iguais?', why:'A coluna ⇔ é V nas 8 linhas: equivalentes (comutatividade do ∨).'},
    {t:'choice', q:'Exercício 8a: qual fórmula representa "A e B ligados OU C ligado"?', o:['L = (A ∧ B) ∨ C','L = (A ∨ B) ∧ C','L = A ∧ B ∧ C','L = A → (B ∨ C)'], a:0, why:'"A e B" é a conjunção; "OU C" é a disjunção com C.'},
    {t:'choice', q:'Exercício 8c: por que essa equivalência importa no projeto de circuitos?', o:['Dois desenhos diferentes produzem a mesma saída, então dá para escolher o mais simples ou barato','Porque a ordem das ligações muda a lâmpada','Porque a tabela deixa de ser necessária','Porque o circuito deixa de usar portas'], a:0, why:'Fórmulas equivalentes geram o mesmo comportamento: o projetista pode reorganizar ou simplificar o circuito sem mudar o resultado.'},
    SECACC_GEN, SECACC_GEN
    ]},
  { title:'Aula prática: analisando proposições', draw:8,
    lesson:`<p><b>Roteiro de aula prática:</b> construir tabelas-verdade de ¬P, P → Q e (P ∧ Q) ∨ (¬P), classificá-las e analisar a implicação.</p>
    <pre>P Q | ¬P | P→Q | (P∧Q) ∨ ¬P
V V |  F |  V   |     V
V F |  F |  F   |     F
F V |  V |  V   |     V
F F |  V |  V   |     V</pre>
    <div class="note"><b>Respostas:</b> as três são <b>contingências</b> (têm V e F). Tautologia: sempre V. P → Q é falsa só com P = V e Q = F. A fórmula (P ∧ Q) ∨ ¬P tem a mesma coluna que <b>P → Q</b> (V F V V): é equivalente a ela.</div>`,
    ch:[
    {t:'tabx', q:'Complete ¬P, P → Q e (P ∧ Q) ∨ ¬P (ordem VV, VF, FV, FF).', vars:['P','Q'], cols:[['¬P','¬P',e=>!e.P],['P → Q','P → Q',e=>imp(e.P,e.Q)],['(P ∧ Q) ∨ ¬P','(P ∧ Q) ∨ ¬P',e=>(e.P&&e.Q)||!e.P]], vf:true, hint:'A terceira coluna é igual a uma das anteriores.', why:'(P ∧ Q) ∨ ¬P tem a coluna V F V V, igual à de P → Q.'},
    {t:'choice', q:'Classifique ¬P, P → Q e (P ∧ Q) ∨ ¬P.', o:['As três são contingências','As três são tautologias','¬P é contradição','P → Q é tautologia'], a:0, why:'Nenhuma tem só V ou só F: todas são contingências.'},
    {t:'choice', q:'Em quais condições P → Q é falsa?', o:['P verdadeiro e Q falso','P falso e Q verdadeiro','P e Q falsos','P e Q verdadeiros'], a:0, why:'O condicional só falha em V → F.'},
    {t:'choice', q:'Qual a principal característica de uma tautologia?', o:['É verdadeira em todas as linhas da tabela-verdade','É falsa em todas as linhas','Só aparece com OU','Tem uma única linha'], a:0, why:'Tautologia = sempre V, independentemente dos valores das proposições.'},
    {t:'choice', q:'Qual é o comportamento lógico de (P ∧ Q) ∨ ¬P?', o:['É uma contingência equivalente a P → Q','É uma tautologia','É uma contradição','É equivalente a P ∧ Q'], a:0, why:'Os resultados V F V V coincidem com P → Q, e a fórmula não é sempre V nem sempre F.'},
    TVAL_GEN, CLS3_GEN, CLS3_GEN
    ]},
  { title:'Arena: fechamento da Unidade 4', open:true, draw:12, ch:[ TVAL_GEN, TVAL_GEN, CLS3_GEN, CLS3_GEN, EQ3_GEN, EQCOL_GEN, PRECVAL_GEN, PARENS_GEN, COND_VAL_GEN, COMB_GEN, POTEN_GEN, QUAL_GEN, QUAL_GEN, SECACC_GEN, SECACC_GEN, TABX_GEN, TABX2_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de toda a Unidade 4: tabelas-verdade, tautologia, equivalências, precedência, condicional, candidatos e controle de acesso.</p>`},
  { title:'Oficina de lógica: situações novas', grp:'Oficina de problemas (treino extra, sempre liberada)', open:true, draw:10, ch:LOGIC_POOL,
    lesson:`<p>Aqui <b>nada repete os exemplos das aulas</b>. São situações novas de lógica: tradução para símbolos, negação, equivalências, argumentos válidos e falácias, tabelas com 3 variáveis e lógica em código.</p>
    <div class="note">Cada vez que você joga, <b>10 desafios são sorteados</b> de um banco maior, e os valores lógicos das perguntas mudam. Jogue várias vezes: não dá para decorar, só dá para entender.</div>
    <p><b>Dicas de ouro:</b> a contrapositiva (~Q → ~P) é equivalente a P → Q; a recíproca (Q → P) <b>não</b> é. Para negar "todos", basta um contraexemplo. Em código, <code>and</code> é resolvido antes de <code>or</code>.</p>`},
  { title:'Oficina de contagem: números sorteados', open:true, ch:COUNT_GENS,
    lesson:`<p>Problemas de contagem com <b>contextos e números novos a cada jogada</b>: pódios, playlists, códigos de acesso, anagramas, torneios, redes de computadores...</p>
    <pre>Ordem importa, alguns elementos   → A(n,k)  = n!/(n−k)!
Ordem importa, todos os elementos → P(n)    = n!
Ordem NÃO importa                 → C(n,k)  = n!/(k!(n−k)!)
Pode repetir, ordem importa       → AR(n,p) = n^p
Etapas em sequência               → multiplique as possibilidades</pre>
    <div class="note">Leia o enunciado e pergunte: <b>trocar a ordem muda a resposta?</b> Essa pergunta decide a técnica.</div>`},
  { title:'Qual técnica usar? Cenários novos', open:true, draw:8, ch:TECH_CH.concat([COUNT_GENS[8], COUNT_GENS[8], COUNT_GENS[7]]),
    lesson:`<p>Em prova, o difícil é <b>escolher a técnica</b>, não fazer a conta. Aqui você lê cenários novos e decide: combinação, arranjo, permutação ou arranjo com repetição. Alguns desafios pedem também o cálculo.</p>
    <div class="note"><b>Roteiro:</b> 1) A ordem importa? Não → combinação. 2) Sim: usamos todos os elementos? Sim → permutação; não → arranjo. 3) Pode repetir? Então é arranjo com repetição (n^p).</div>`},
  { title:'Arena: desafio misto', open:true, draw:12, ch:LOGIC_POOL.concat(COUNT_GENS, TECH_CH),
    lesson:`<p>A arena sorteia <b>12 desafios</b> misturando <b>lógica e contagem</b> de todo o banco de problemas. Cada partida é diferente das anteriores.</p>
    <div class="note">Meta: terminar com 3 estrelas (sem perder vidas) em 3 partidas seguidas. Aí você domina o assunto, não só os exemplos.</div>`}
]},
{ id:'alg', icon:'🧩', name:'Algoritmos e Programação em C', open:true, desc:'Algoritmos, linguagem natural, fluxogramas, variáveis, tipos, printf e scanf na linguagem C.', missions:[
  { title:'O que é um algoritmo', grp:'Definição e representação de algoritmos (Unidade 1 / Aula 1)', open:true,
    lesson:`<p>Um <b>algoritmo</b> é uma <b>sequência lógica e finita de passos (instruções)</b> para resolver um problema. Criar o algoritmo é um passo crucial antes de escrever o programa: depois ele é traduzido para uma linguagem de programação.</p>
    <p><b>Exemplo (bolo de chocolate):</b> 1) bata 4 claras em neve; 2) adicione açúcar, farinha, gemas, fermento e chocolate; 3) bata por 3 minutos; 4) unte a assadeira e despeje a mistura; 5) asse por 20 minutos. Existem várias receitas (várias formas de resolver), mas há uma <b>ordem lógica</b>: assar só depois de despejar a mistura na forma.</p>
    <pre>ENTRADA          PROCESSAMENTO              SAÍDA
dados usados     passos para chegar         resultado esperado
(ingredientes)   ao resultado (receita)     (o bolo pronto)</pre>`,
    ch:[
    {t:'order', q:'Ordene o algoritmo do bolo de chocolate.', l:['Bater 4 claras em neve','Adicionar açúcar, farinha, gemas, fermento e chocolate','Bater por 3 minutos','Untar a assadeira e despejar a mistura','Colocar o bolo para assar por 20 minutos'], why:'O passo 5 (assar) só pode vir depois do passo 4 (despejar a mistura na forma untada).'},
    {t:'choice', q:'Como se define um algoritmo?', o:['Uma sequência lógica e finita de passos para resolver um problema','Um programa já escrito em C','Um desenho com símbolos','Qualquer lista de ideias'], a:0, why:'Algoritmo = sequência lógica e finita de instruções que resolve um problema. A linguagem de programação vem depois.'},
    {t:'choice', q:'No algoritmo da receita de bolo, os ingredientes são...', o:['A entrada','O processamento','A saída','O fluxograma'], a:0, why:'Entrada = dados usados pelo algoritmo. Processamento = os passos. Saída = o resultado (bolo pronto).'},
    {t:'choice', q:'No algoritmo da receita de bolo, "bater, untar, despejar e assar" são...', o:['O processamento','A entrada','A saída','A atribuição'], a:0, why:'São as etapas e procedimentos que transformam a entrada no resultado final.'},
    {t:'choice', q:'O bolo pronto para ser servido é...', o:['A saída','A entrada','O processamento','Uma variável'], a:0, why:'A saída é o resultado que o algoritmo busca alcançar.'},
    {t:'choice', q:'Existe uma única forma correta de escrever um algoritmo para um problema?', o:['Não: há várias formas, desde que haja ordem lógica e o objetivo seja atingido','Sim, só uma','Sim, a mais curta','Não, e a ordem dos passos não importa'], a:0, why:'Como existem várias receitas para o mesmo bolo, há vários algoritmos para o mesmo problema. Mas a ordem lógica importa.'},
    {t:'choice', q:'Por que o algoritmo é importante para o desenvolvimento de software?', o:['Porque depois de elaborado ele pode ser traduzido para uma linguagem de programação específica','Porque substitui o computador','Porque dispensa testes','Porque só serve para receitas'], a:0, why:'Elaborar o algoritmo antes ajuda a resolver o problema; só depois ele é codificado.'}
    ]},
  { title:'Linguagem natural', open:true,
    lesson:`<p>A <b>linguagem natural</b> é a comunicação humana (fala, escrita...). Para escrever algoritmos, descrevemos os passos em português, o mais próximo possível da linguagem do dia a dia.</p>
    <pre>1. Início
2. Entrar com o primeiro valor (nota do 1º bimestre)
3. Entrar com o segundo valor (nota do 2º bimestre)
4. Somar o primeiro valor com o segundo
5. Dividir a soma por dois (média)
6. Armazenar o valor encontrado
7. Mostrar na tela o resultado da média
8. Se a média for maior ou igual a seis
9.    O aluno é considerado aprovado
10. Senão, está reprovado
11. Fim</pre>
    <div class="note"><b>Vantagem:</b> não é preciso aprender nada novo (o português já é conhecido). <b>Desvantagem:</b> abre espaço para <b>ambiguidades</b> e interpretações diferentes, o que dificulta a passagem para o programa.</div>`,
    ch:[
    {t:'order', q:'Ordene o algoritmo da média escrito em linguagem natural.', l:['Início','Entrar com o primeiro valor (nota do 1º bimestre)','Entrar com o segundo valor (nota do 2º bimestre)','Somar o primeiro valor com o segundo','Dividir a soma por dois (média)','Armazenar o valor encontrado','Mostrar na tela o resultado da média','Se a média for maior ou igual a seis: aprovado; senão: reprovado','Fim'], why:'Primeiro as entradas, depois o processamento (soma e divisão), depois a saída (mostrar) e a decisão. O fim vem por último.'},
    {t:'choice', q:'Qual é a grande vantagem de representar algoritmos em linguagem natural?', o:['Não é preciso aprender nenhum conceito novo','É sempre exata, sem ambiguidade','Já é um programa pronto','Não precisa de ordem'], a:0, why:'A língua portuguesa já é conhecida. Mas ela permite ambiguidades.'},
    {t:'choice', q:'Qual é a principal desvantagem da linguagem natural?', o:['Permite ambiguidades e interpretações diferentes','Exige símbolos especiais','Só funciona em inglês','Não permite decisões'], a:0, why:'A ambiguidade dificulta a transição do algoritmo para o programa.'},
    {t:'num', q:'No algoritmo da média, as notas são 8 e 4. Qual é a média?', ans:6, hint:'(8 + 4) / 2.', why:'(8 + 4) / 2 = 6.'},
    APROV_GEN, APROV_GEN, APROV_GEN, APROV_GEN
    ]},
  { title:'Variáveis e atribuição', open:true,
    lesson:`<p><b>Variável</b>: elemento que pode variar (mudar de valor), usado para identificar uma informação. <b>Atribuição (←)</b>: dá um valor a uma variável.</p>
    <pre>valor1 ← 6        o número 6 é atribuído a valor1
nome   ← "joao"   o texto joao é atribuído a nome
soma   ← valor1 + 2   calcula e guarda (soma passa a valer 8)</pre>
    <p>Em C, a atribuição usa <code>=</code> (ex.: <code>valor1 = 6;</code>). Execute as atribuições de cima para baixo: cada nova atribuição substitui o valor anterior.</p>`,
    ch:[
    {t:'choice', q:'O que significa valor1 ← 6?', o:['O número 6 é atribuído à variável valor1','valor1 é comparado com 6','6 é apagado','valor1 vira texto'], a:0, why:'A seta ← indica atribuição: o valor da direita vai para a variável da esquerda.'},
    {t:'choice', q:'O que é uma variável?', o:['Um elemento que pode ter o valor alterado, usado para guardar uma informação','Um símbolo de fluxograma','Um erro do programa','Uma biblioteca'], a:0, why:'Variável varia: guarda informações que podem mudar durante o algoritmo.'},
    {t:'choice', q:'Em nome ← "joao", qual é a variável?', o:['nome','joao','←','Nenhuma'], a:0, why:'A variável é nome; "joao" é o valor atribuído.'},
    ATRIB_GEN, ATRIB_GEN, ATRIB_GEN, ATRIB_GEN
    ]},
  { title:'Fluxogramas: símbolos e leitura', open:true,
    lesson:`<p>O <b>diagrama de blocos (fluxograma)</b> usa símbolos gráficos para mostrar a sequência lógica do algoritmo. Os símbolos são padronizados pela ANSI.</p>
    <table class="tt"><tr><th>Símbolo</th><th>Descrição</th></tr>
    <tr><td>Terminal</td><td>Início ou fim do fluxograma</td></tr><tr><td>Entrada manual</td><td>Entrada de dados, geralmente pelo teclado</td></tr>
    <tr><td>Processamento</td><td>Ações de processamento (ex.: uma soma)</td></tr><tr><td>Exibição</td><td>Mostra resultado ou informação, geralmente na tela</td></tr>
    <tr><td>Decisão/Condicional</td><td>Desvios condicionais (Sim/Não) e laços condicionais</td></tr></table>
    <p><b>Figura 1 (média de duas notas):</b> 1 Início · 2 Declarar variáveis (processamento) · 3 "Digite o valor de nota1" (exibição) · 4 Ler nota1 (entrada manual) · 5 "Digite o valor de nota2" (exibição) · 6 Ler nota2 (entrada) · 7 soma = nota1 + nota2 · 8 media = soma / 2 · 9 Exibir media · 10 Decisão: media &gt;= 6? · 11 Aprovado (Sim) ou Reprovado (Não) · 12 Fim.</p>
    <div class="note"><b>Dicas:</b> comece de cima para baixo e da esquerda para a direita; evite cruzar linhas; mantenha um fluxo lógico. <b>Vantagem:</b> gráficos são mais fáceis de entender e reduzem a ambiguidade. <b>Desvantagem:</b> é preciso aprender a simbologia e o resultado traz poucos detalhes.</div>`,
    ch:[
    {t:'order', q:'Ordene os passos do fluxograma da Figura 1 (média de duas notas).', l:['Início','Declarar variáveis: nota1, nota2, soma, media','Digite o valor de nota1 (exibição)','Ler o valor de nota1 (entrada manual)','Digite o valor de nota2 (exibição)','Ler o valor de nota2 (entrada manual)','soma = nota1 + nota2','media = soma / 2','Exibir media','Decisão: media >= 6?','Aprovado ou Reprovado','Fim'], why:'Primeiro as entradas, depois o cálculo, a exibição da média, a decisão e o fim.'},
    {t:'choice', q:'Na Figura 1, o passo "Digite o valor de nota1" usa qual símbolo?', o:['Exibição','Entrada manual','Decisão','Terminal'], a:0, why:'Ele mostra na tela o que o usuário deve fazer. A leitura da nota (passo seguinte) é a entrada manual.'},
    {t:'choice', q:'Na Figura 1, o passo "Ler o valor de nota1" usa qual símbolo?', o:['Entrada manual','Exibição','Processamento','Decisão'], a:0, why:'A entrada manual libera o usuário para digitar o valor.'},
    {t:'choice', q:'O losango (Decisão) da Figura 1 testa...', o:['media >= 6, com caminhos Sim e Não','soma = nota1 + nota2','O início do programa','A leitura de nota2'], a:0, why:'O losango desvia o fluxo: Sim leva a Aprovado e Não leva a Reprovado.'},
    {t:'choice', q:'Qual é uma boa prática ao desenhar um fluxograma?', o:['Começar de cima para baixo e da esquerda para a direita, sem cruzar linhas','Começar de baixo para cima','Cruzar as linhas para economizar espaço','Usar qualquer forma para qualquer passo'], a:0, why:'Seguir um sentido de leitura e evitar cruzamentos deixa o diagrama claro.'},
    {t:'choice', q:'Qual é uma desvantagem do fluxograma?', o:['É preciso aprender a simbologia e o algoritmo traz poucos detalhes','Tem muita ambiguidade','Não mostra decisões','Só funciona em C'], a:0, why:'O ponto forte é a clareza visual; o fraco é a simbologia e o pouco detalhe.'},
    FLUX_GEN, FLUX_GEN, FLUX_GEN, FLUXSIT_GEN, FLUXSIT_GEN, FLUXSIT_GEN
    ]},
  { title:'Estudo de caso: cadastro e positivo ou negativo', open:true,
    lesson:`<p><b>Desafio:</b> escrever algoritmos (linguagem natural e/ou fluxograma) para (1) registrar nome, endereço, cidade e estado de um aluno e exibir o resultado e (2) verificar se um número é positivo ou negativo.</p>
    <pre>Cadastro:                          Positivo ou negativo:
1. Declarar nome, endereco,        1. Declarar a variável num
   cidade e estado                 2. Pedir ao usuário um número
2. Ler os quatro dados             3. Atribuir o valor a num
3. Armazenar cada um na            4. Verificar se num >= 0
   variável correspondente         5. Se for verdade: positivo
4. Exibir os valores               6. Se for falso: negativo</pre>
    <div class="note"><b>Detalhe do material:</b> o algoritmo classifica o <b>zero</b> como positivo (num >= 0). Na matemática, o zero não é positivo nem negativo. Para o algoritmo ficar rigoroso, pode-se testar três casos: num &gt; 0 (positivo), num &lt; 0 (negativo) e, senão, zero. O material também diz que não há uma única resposta correta: vários caminhos levam ao mesmo resultado.</div>`,
    ch:[
    {t:'order', q:'Ordene o algoritmo de cadastro do aluno.', l:['Declarar as variáveis nome, endereco, cidade e estado','Ler o nome, endereço, cidade e estado do aluno','Armazenar cada informação lida em sua variável','Exibir os valores de nome, endereco, cidade e estado'], why:'Declarar, ler, armazenar e só então exibir.'},
    {t:'order', q:'Ordene o algoritmo para verificar se um número é positivo ou negativo.', l:['Declarar uma variável num','Pedir para o usuário inserir um número','Atribuir o valor informado à variável num','Verificar se num é maior ou igual a zero','Se for verdade, o número é positivo; se for falso, é negativo'], why:'A decisão vem depois de ler e guardar o número.'},
    {t:'choice', q:'Em um fluxograma do cadastro, qual símbolo usar para ler o nome digitado pelo usuário?', o:['Entrada manual','Exibição','Decisão','Terminal'], a:0, why:'Leitura de dados pelo teclado é entrada manual.'},
    {t:'choice', q:'No algoritmo de positivo/negativo, qual símbolo representa "num >= 0?" com saídas Sim e Não?', o:['Decisão (losango)','Processamento','Exibição','Terminal'], a:0, why:'Testes com dois caminhos são decisões.'},
    {t:'choice', q:'Pela regra do material (num >= 0), qual é a saída para num = 0?', o:['positivo','negativo','nenhum dos dois','erro'], a:0, why:'0 >= 0 é verdadeiro, então o algoritmo diz "positivo". Matematicamente o zero é neutro: por isso vale tratar esse caso à parte.'},
    {t:'choice', q:'Para tratar o zero corretamente, qual teste é melhor?', o:['num > 0 → positivo; num < 0 → negativo; senão → zero','num >= 0 → negativo','num == 0 → positivo','Não precisa testar'], a:0, why:'Três casos exigem três ramos: maior que zero, menor que zero e o restante (zero).'},
    POSNEG_GEN, POSNEG_GEN, POSNEG_GEN, FLUXSIT_GEN
    ]},
  { title:'Arena: algoritmos e fluxogramas', open:true, draw:12, ch:[ FLUX_GEN, FLUX_GEN, FLUXSIT_GEN, FLUXSIT_GEN, FLUXSIT_GEN, ATRIB_GEN, ATRIB_GEN, POSNEG_GEN, POSNEG_GEN, APROV_GEN, APROV_GEN, APROV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 1: símbolos de fluxograma, atribuições, a média e o positivo/negativo.</p>`},

  { title:'Programa de computador: passo a passo', grp:'Linguagem C: estrutura e entrada/saída (Unidade 1 / Aula 2)', open:true,
    lesson:`<p>A <b>linguagem de programação</b> é o meio de comunicar ideias ao computador. As primeiras foram a linguagem de máquina e o Assembly (década de 1940). Cada linguagem tem uma <b>sintaxe</b>: a forma correta de escrever o código. Um <b>programa</b> é um conjunto de instruções ordenadas para resolver um problema.</p>
    <pre>Para criar um programa:                 Sequência de um programa:
1. Definir e analisar o problema        1. Definição de bibliotecas
2. Definir os dados de entrada          2. Início do programa
3. Definir o processamento              3. Variáveis e atribuições
4. Definir os dados de saída            4. Leitura dos dados
5. Criar um algoritmo ou fluxograma     5. Formato de escrita
6. Testar com simulações                6. Demais instruções e funções
                                        7. Fim do programa</pre>`,
    ch:[
    {t:'order', q:'Ordene os passos para criar um programa de computador.', l:['Definir e analisar o problema','Definir os dados de entrada','Definir o processamento','Definir os dados de saída','Criar um algoritmo ou diagrama de fluxo','Testar o algoritmo com simulações'], why:'Entender o problema, definir entrada, processamento e saída, desenhar o algoritmo e testar.'},
    {t:'order', q:'Ordene a sequência de instruções de um programa.', l:['Definição de bibliotecas','Início do programa','Definição das variáveis e atribuições','Instrução de leitura dos dados','Instrução do formato de escrita','Demais instruções e funções','Fim do programa'], why:'Bibliotecas primeiro, depois o programa em si: variáveis, leitura, escrita e demais instruções.'},
    {t:'choice', q:'O que é a sintaxe de uma linguagem de programação?', o:['A forma como o programa deve ser escrito (codificado)','O resultado do programa','O nome das variáveis','O computador usado'], a:0, why:'Sintaxe é a descrição precisa dos programas gramaticalmente corretos na linguagem.'},
    {t:'choice', q:'O que é um programa de computador?', o:['Um conjunto de instruções ordenadas para resolver um problema específico','Uma planilha','Um desenho','Um sistema operacional'], a:0, why:'Você fornece comandos e o computador executa tarefas de acordo com as instruções.'},
    {t:'choice', q:'Qual é a função do processamento em um programa?', o:['Transformar os dados de entrada em informações de saída','Coletar os dados do teclado','Mostrar o resultado no monitor','Definir as bibliotecas'], a:0, why:'Entrada coleta, processamento transforma, saída apresenta.'},
    {t:'choice', q:'Qual é o último passo da criação de um programa, segundo o material?', o:['Testar o algoritmo realizando simulações','Definir o problema','Escolher bibliotecas','Apagar variáveis'], a:0, why:'Depois de criar o algoritmo, ele é testado com simulações.'}
    ]},
  { title:'Estrutura básica de um programa em C', open:true,
    lesson:`<p>A linguagem C foi criada por <b>Dennis Ritchie em 1972</b> e padronizada pela ANSI.</p>
    <pre>#include &lt;stdio.h&gt;        // biblioteca de entrada e saída
int main(){                // função principal
  printf("Hello World!");  // mostra na tela
  return 0;                // fim, sem erros
}</pre>
    <ul><li><b>Bibliotecas</b> (#include): <code>stdio.h</code> (printf, scanf), <code>stdlib.h</code> (memória, conversões), <code>string.h</code> (textos), <code>time.h</code> (data e hora), <code>math.h</code> (matemática).</li><li><b>main()</b>: tudo do programa fica dentro das chaves <code>{ }</code>. <code>{</code> abre e <code>}</code> fecha.</li><li><b>int main</b> retorna um inteiro; <code>return 0;</code> avisa ao sistema que terminou <b>sem erros</b>. Valor diferente de 0 indica erro.</li><li>Cada instrução termina com <b>;</b> (ponto e vírgula).</li></ul>`,
    ch:[
    {t:'choice', q:'Qual biblioteca contém printf e scanf?', o:['stdio.h','stdlib.h','math.h','time.h'], a:0, why:'stdio = standard input/output (entrada e saída padrão).'},
    {t:'choice', q:'Qual biblioteca você incluiria para usar funções matemáticas?', o:['math.h','string.h','time.h','stdio.h'], a:0, why:'math.h reúne as operações matemáticas.'},
    {t:'choice', q:'Qual biblioteca manipula textos (strings)?', o:['string.h','time.h','math.h','stdlib.h'], a:0, why:'string.h é para manipulação de strings.'},
    {t:'choice', q:'Qual biblioteca trata de horas e datas?', o:['time.h','math.h','stdio.h','string.h'], a:0, why:'time.h é para manipulação de horas e datas.'},
    {t:'choice', q:'O que significa "return 0;" no final da main?', o:['O programa terminou sem erros','O programa deu erro','A variável zerou','O programa nunca termina'], a:0, why:'0 é o padrão para informar ao sistema operacional que tudo ocorreu bem.'},
    {t:'choice', q:'O que as chaves { } delimitam na função main?', o:['O início e o término da função, onde fica toda a sequência de instruções','Apenas comentários','Só as variáveis','Somente o return'], a:0, why:'A chave aberta indica o início e a fechada o término da função.'},
    {t:'choice', q:'Qual é a saída deste programa?', code:'#include <stdio.h>\nint main(){\n  printf("Hello World!");\n  return 0;\n}', o:['Hello World!','printf','Hello World!; return 0','Nada, dá erro'], a:0, why:'O printf escreve o texto entre aspas na tela.'},
    {t:'bug', q:'Um destes comandos tem erro de sintaxe. Qual?', code:['#include <stdio.h>','int main(){','printf("Hello World!")','return 0;','}'], a:2, why:'Faltou o ponto e vírgula no fim do printf. Em C, cada instrução termina com ;.'},
    {t:'choice', q:'Quem criou a linguagem C e quando?', o:['Dennis Ritchie, em 1972','Bill Gates, em 1990','Linus Torvalds, em 1991','Guido van Rossum, em 1989'], a:0, why:'C foi criada por Dennis Ritchie em 1972 e depois padronizada pela ANSI.'}
    ]},
  { title:'Variáveis e tipos em C', open:true,
    lesson:`<p><b>Variáveis</b> são áreas reservadas na memória para guardar dados, cada uma com um nome único.</p>
    <pre>int num;            // inteiro (negativo ou positivo)
int num2 = 5;       // declarada e atribuída ao mesmo tempo
float num3;         // real (decimais)
char caractere;     // um caractere
num = 10;
num3 = 2.5;
caractere = 'a';    // caractere entre ASPAS SIMPLES</pre>
    <p><b>Tipos:</b> <code>int</code> (inteiros), <code>float</code> (ponto flutuante; para mais precisão há <code>double</code> e <code>long double</code>), <code>char</code> (caractere, número ou símbolo, entre aspas simples). Declarar é criar a variável; atribuir é dar um valor (<code>=</code>).</p>`,
    ch:[
    {t:'choice', q:'Qual declaração e atribuição ao mesmo tempo está correta?', o:['int num2 = 5;','int = num2 5;','num2 int = 5','5 = int num2;'], a:0, why:'Tipo, nome, = e valor, com ponto e vírgula.'},
    {t:'choice', q:'Como se atribui o caractere a à variável caractere?', o:['caractere = \'a\';','caractere = "a";','caractere = a;','caractere == \'a\';'], a:0, why:'O char usa aspas simples.'},
    {t:'bug', q:'Qual linha tem um erro de sintaxe em C?', code:['int num = 10;','float num3 = 2.5;','char caractere = "a";','return 0;'], a:2, why:'char usa aspas simples (\'a\'). Aspas duplas são para textos (strings).'},
    {t:'choice', q:'Depois de "int num; num = 10;", qual é o valor de num?', o:['10','0','Indefinido','2.5'], a:0, why:'A atribuição num = 10 guarda o valor 10.'},
    {t:'choice', q:'Qual tipo guarda valores com casas decimais?', o:['float','int','char','void'], a:0, why:'float guarda números em ponto flutuante (frações).'},
    {t:'choice', q:'O que é uma variável em C?', o:['Uma área reservada na memória, com nome único, para guardar dados','Uma biblioteca','Um erro','Um comentário'], a:0, why:'Variáveis guardam dados na memória e são identificadas pelo nome.'},
    TIPO_GEN, TIPO_GEN, TIPO_GEN, TIPO_GEN
    ]},
  { title:'printf e scanf: entrada e saída', open:true,
    lesson:`<p><b>printf()</b> (saída) exibe informações. <b>scanf()</b> (entrada) lê o que o usuário digita. Ambas estão em <code>stdio.h</code>.</p>
    <pre>printf("texto e/ou códigos de controle", lista de argumentos);
scanf("códigos de controle", lista de argumentos);

valor1 = 10;
printf("O valor encontrado foi %d", valor1);   // O valor encontrado foi 10
scanf("%d", &amp;var);                              // lê um inteiro para var</pre>
    <table class="tt"><tr><th>Código</th><th>Exibe/lê</th></tr><tr><td>%d</td><td>inteiro</td></tr><tr><td>%f</td><td>ponto flutuante (decimal)</td></tr><tr><td>%c</td><td>caractere</td></tr><tr><td>%s</td><td>sequência de caracteres (string)</td></tr><tr><td>%e</td><td>notação científica</td></tr></table>
    <ul><li><b>\\n</b> pula linha; <b>%.2f</b> mostra o número com 2 casas decimais.</li><li>O <b>&amp;</b> no scanf indica o <b>endereço</b> da variável, onde o valor será guardado.</li></ul>
    <div class="note"><b>Erros do material:</b> o texto cita "tabela X" (é a Tabela 1); no Quadro 3, <code>system("pause")</code> precisa de <code>#include &lt;stdlib.h&gt;</code> (e só funciona no Windows); o exercício escreve "print()" onde deveria ser printf(); e o printf escreve o ponto decimal (2.45), não a vírgula.</div>`,
    ch:[
    {t:'choice', q:'Qual linha lê um inteiro e guarda na variável var?', o:['scanf("%d", &var);','scanf("%d", var);','scanf(var, "%d");','printf("%d", &var);'], a:0, why:'scanf precisa do endereço da variável: &var.'},
    {t:'bug', q:'Qual linha deste trecho está errada?', code:['int num;','printf("Digite um número: ");','scanf("%d", num);','printf("Você digitou: %d", num);'], a:2, why:'Faltou o & no scanf: o correto é scanf("%d", &num).'},
    {t:'choice', q:'Para que serve o operador & no scanf?', o:['Indicar o endereço da variável onde o valor será guardado','Somar valores','Comparar variáveis','Fechar o programa'], a:0, why:'O scanf precisa saber em que posição da memória gravar o valor lido.'},
    {t:'choice', q:'O que o código "\\n" faz em um printf?', o:['Pula uma linha','Apaga a tela','Encerra o programa','Mostra a letra n'], a:0, why:'\\n é a quebra de linha.'},
    {t:'choice', q:'O que %.2f faz no printf?', o:['Exibe o número decimal com duas casas após o ponto','Exibe dois números','Arredonda para inteiro','Lê um caractere'], a:0, why:'%.2f formata o float com duas casas decimais.'},
    {t:'choice', q:'Qual é o resultado de "valor1 = 10; printf("O valor encontrado foi %d", valor1);"?', o:['O valor encontrado foi 10','O valor encontrado foi %d','valor1','Erro'], a:0, why:'O %d é substituído pelo valor da variável.'},
    {t:'choice', q:'No Quadro 3, a instrução system("pause") serve para...', o:['Pausar a execução para o resultado ser visualizado (e exige stdlib.h)','Terminar o programa','Ler um número','Zerar variáveis'], a:0, why:'Ela segura a tela. O material omite o #include <stdlib.h> que ela exige.'},
    CTRL_GEN, CTRL_GEN, CTRL_GEN, PRINTF_GEN, PRINTF_GEN, PRINTF_GEN, PRINTF_GEN
    ]},
  { title:'Estudo de caso: média de dois valores em C', open:true,
    lesson:`<p><b>Tarefa:</b> escrever em C um programa que calcule a média de dois valores digitados e mostre o resultado com duas casas decimais.</p>
    <ol><li>Entrada: dois números em ponto flutuante: <code>float num1, num2;</code></li><li>Processamento: <code>media = (num1 + num2)/2;</code> (variável float para o resultado)</li><li>Saída: <code>printf("Media = %.2f", media);</code></li><li>Inclua <code>stdio.h</code>.</li></ol>
    <pre>#include &lt;stdio.h&gt;
int main(){
  float num1, num2, media;
  printf("Digite o primeiro numero: ");
  scanf("%f", &amp;num1);
  printf("Digite o segundo numero: ");
  scanf("%f", &amp;num2);
  media = (num1 + num2)/2;
  printf("Media = %.2f", media);
  return 0;
}</pre>
    <div class="note">Os <b>parênteses</b> importam: sem eles, num1 + num2/2 divide só o segundo número. E se as variáveis fossem <code>int</code>, a divisão seria inteira (7/2 dá 3).</div>`,
    ch:[
    {t:'order', q:'Ordene as linhas do programa da média.', l:['#include <stdio.h>','int main(){','float num1, num2, media;','printf("Digite o primeiro numero: ");','scanf("%f", &num1);','printf("Digite o segundo numero: ");','scanf("%f", &num2);','media = (num1 + num2)/2;','printf("Media = %.2f", media);','return 0;','}'], why:'Biblioteca, main, variáveis, leitura dos dois valores, cálculo, exibição e fim.'},
    {t:'choice', q:'Por que a média usa (num1 + num2)/2, com parênteses?', o:['Para somar primeiro e só depois dividir por 2','Para deixar o código mais bonito','Porque o C exige','Para o resultado ser inteiro'], a:0, why:'Sem parênteses a divisão tem precedência: num1 + (num2/2).'},
    {t:'choice', q:'Qual tipo é adequado para num1, num2 e media?', o:['float','int','char','void'], a:0, why:'As notas e a média podem ter casas decimais.'},
    {t:'choice', q:'Qual código de controle lê um float no scanf?', o:['%f','%d','%c','%s'], a:0, why:'%f lê/exibe ponto flutuante.'},
    {t:'choice', q:'Com int a = 7; printf("%d", a/2);, qual é a saída?', o:['3','3.5','4','3.50'], a:0, why:'Divisão entre inteiros em C descarta a parte fracionária: 7/2 = 3.'},
    MEDIAC_GEN, MEDIAC_GEN, MEDIAC_GEN, MEDIAC_GEN
    ]},
  { title:'Arena: linguagem C', open:true, draw:12, ch:[ TIPO_GEN, TIPO_GEN, TIPO_GEN, CTRL_GEN, CTRL_GEN, PRINTF_GEN, PRINTF_GEN, PRINTF_GEN, MEDIAC_GEN, MEDIAC_GEN, MEDIAC_GEN, ATRIB_GEN, APROV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 2: tipos de variáveis, códigos de controle, printf e a média em C.</p>`},
  { title:'Variáveis, tipos e nomes', grp:'Variáveis e constantes (Unidade 1 / Aula 3)', open:true,
    lesson:`<p>Na área do círculo A = π · r², o raio <b>r varia</b> (muda de círculo para círculo), mas o π (≈ 3,14) é sempre o mesmo: é <b>constante</b>. Programas lidam com os dois tipos de valor.</p>
    <p>Uma <b>variável</b> é uma localização temporária na memória onde um valor é guardado e usado pelo programa. Cada localização tem um <b>endereço de memória</b>. As constantes também ficam na memória, mas o valor nunca muda.</p>
    <table class="tt"><tr><th>Tipo</th><th>Guarda</th><th>Exemplos</th></tr><tr><td>int</td><td>inteiros (negativos, positivos ou zero)</td><td>idade, quantidade, código</td></tr><tr><td>float / double</td><td>reais, com casas decimais</td><td>peso, altura, dinheiro</td></tr><tr><td>char</td><td>um caractere (entre aspas simples)</td><td>'F', 'M'</td></tr><tr><td>bool</td><td>verdadeiro ou falso (exige #include &lt;stdbool.h&gt;)</td><td>confirma = false</td></tr></table>
    <pre>#include &lt;stdbool.h&gt;
int main(){
  int idade, num2;          // várias do mesmo tipo, separadas por vírgula
  float salario = 7500;     // declara e já atribui
  double qtd_atomos;
  bool confirma = false;
  char genero = 'M';
  return 0;
}</pre>
    <p><b>Sintaxe:</b> <code>&lt;tipo&gt; &lt;nome_da_variável&gt;</code>. <b>Regras do nome:</b> começar com letra; depois letras ou números; sem símbolos (exceto _); sem espaços; sem acentos. C diferencia maiúsculas de minúsculas: <code>valor</code> e <code>Valor</code> são variáveis diferentes.</p>
    <div class="note"><b>Detalhes do material:</b> no Quadro 1 o <code>'M'</code> aparece com aspas curvas (‘M’), que não funcionam em C: use aspas retas. E, na prática, a linguagem C também aceita nomes começando com _ (underline).</div>`,
    ch:[
    {t:'choice', q:'O que é uma variável?', o:['Uma localização temporária na memória onde um valor pode ser armazenado e usado pelo programa','Um valor que nunca muda','Uma biblioteca do C','Um comentário do código'], a:0, why:'Variável = espaço de memória, identificado por um endereço, para guardar um valor que pode mudar.'},
    {t:'choice', q:'Na área do círculo (A = π · r²), o que é variável e o que é constante?', o:['O raio varia; o π é constante','O π varia; o raio é constante','Os dois variam','Os dois são constantes'], a:0, why:'O raio muda de círculo para círculo; o valor de π (≈ 3,14) é sempre o mesmo.'},
    {t:'choice', q:'Qual é a sintaxe para criar uma variável em C?', o:['<tipo> <nome_da_variável>','<nome_da_variável> <tipo>','var <nome>','<tipo> = <nome>'], a:0, why:'Primeiro o tipo, depois o nome. Exemplo: int idade;'},
    {t:'choice', q:'Qual biblioteca é necessária para usar o tipo bool em C?', o:['stdbool.h','stdio.h','math.h','string.h'], a:0, why:'O tipo bool exige #include <stdbool.h>.'},
    {t:'choice', q:'As variáveis valor e Valor (com V maiúsculo) em C são...', o:['Diferentes: C diferencia maiúsculas de minúsculas','A mesma variável','Um erro de compilação','Constantes'], a:0, why:'A maioria das linguagens, inclusive C, é sensível a maiúsculas e minúsculas.'},
    {t:'choice', q:'Como declarar duas variáveis inteiras na mesma linha?', o:['int idade, num2;','int idade; num2;','int idade num2;','int idade + num2;'], a:0, why:'Variáveis do mesmo tipo podem ser declaradas na mesma linha, separadas por vírgula.'},
    {t:'bug', q:'Qual linha tem um erro de sintaxe em C?', code:['int idade, num2;','float salario = 7500;','bool confirma = false;','char genero = "M";'], a:3, why:'char usa aspas simples: \'M\'. Aspas duplas são para textos.'},
    {t:'choice', q:'Na declaração "float salario = 7500;", o que acontece?', o:['A variável é criada e já recebe o valor inicial','A variável é criada sem valor','Dá erro: float não aceita inteiro','Cria uma constante'], a:0, why:'Ao criar a variável, o programador pode atribuir um valor imediatamente ou deixá-la sem valor inicial.'},
    NOME_GEN, NOME_GEN, NOME_GEN, NOME_GEN, TIPO2_GEN, TIPO2_GEN, TIPO2_GEN, TIPO2_GEN
    ]},
  { title:'Tamanho na memória, modificadores e endereços', open:true,
    lesson:`<p>O espaço reservado depende do <b>tipo</b>. Um <code>int</code> ocupa <b>4 bytes = 32 bits</b>. Cada bit guarda 0 ou 1, então há 2³² = 4.294.967.296 combinações. Como o int guarda negativos e positivos, divide-se por dois: de <b>−2.147.483.648</b> a <b>2.147.483.647</b>. Por isso 10 trilhões não cabe em um int.</p>
    <p><b>Modificadores:</b> <code>unsigned</code> (só a parte positiva), <code>short</code> (reduz o espaço) e <code>long</code> (aumenta a capacidade).</p>
    <pre>Tipo          Bytes   Faixa de valores
int             4     −2.147.483.648 até 2.147.483.647
float           4     ±3,4 × 10^38
double          8     ±1,7 × 10^308
char            1     −128 até 127
unsigned int    4     0 até 4.294.967.295
short int       2     −32.768 até 32.767
long double    16     ±3,4 × 10^4932</pre>
    <p>A memória é dividida em blocos de <b>1 byte (8 bits)</b>, cada um com um <b>endereço único</b>, como as casas de uma rua (endereços repetidos gerariam problemas). O operador <b>&amp;</b> dá acesso ao endereço de uma variável. Na Figura 1, a variável A (int) ocupa os endereços #10 a #13 (4 bytes) e B ocupa um byte.</p>
    <div class="note"><b>Erros do material (corrigidos):</b><br>• Tabela 1, <b>int</b>: "−2.147.423.648 até 2.147.423.648" tem erro de digitação. O correto é −2.147.483.648 até 2.147.483.647 (como diz o próprio texto).<br>• Tabela 1, <b>unsigned int</b>: o máximo é 4.294.967.<b>295</b> (e não 296): 2³² é a <i>quantidade</i> de valores, e o primeiro é o zero.<br>• As faixas de float, double e long double perderam o "× 10" (aparecem como 3,4³⁸ etc.): o certo é 3,4 × 10³⁸, 1,7 × 10³⁰⁸ e 3,4 × 10⁴⁹³². O tamanho do long double (16 bytes) varia conforme o computador.<br>• O texto descreve a Figura 1 com A em #10 a #14 e B em #15 e #16, mas a imagem mostra A em #10 a #13 e B só em #15.</div>`,
    ch:[
    {t:'num', q:'Quantos bits tem uma variável int de 4 bytes?', ans:32, hint:'1 byte = 8 bits.', why:'4 bytes × 8 bits = 32 bits.'},
    {t:'choice', q:'Qual é a faixa de valores de um int de 4 bytes?', o:['−2.147.483.648 até 2.147.483.647','0 até 4.294.967.295','−32.768 até 32.767','−128 até 127'], a:0, why:'2³² = 4.294.967.296 combinações, divididas entre negativos e positivos (o zero entra no lado positivo).'},
    {t:'choice', q:'Por que não dá para guardar 10 trilhões em um int?', o:['Porque o int tem 4 bytes e só chega a cerca de 2,1 bilhões','Porque int não aceita números grandes por regra do compilador','Porque 10 trilhões é decimal','Porque só unsigned aceita'], a:0, why:'O tamanho do tipo limita o valor máximo que cabe no espaço reservado.'},
    {t:'choice', q:'O que faz o modificador unsigned?', o:['Armazena apenas a parte positiva do número (começa em zero)','Reduz o espaço na memória','Aumenta a capacidade padrão','Transforma em texto'], a:0, why:'unsigned elimina os negativos, dobrando o limite positivo.'},
    {t:'choice', q:'O que faz o modificador short?', o:['Reduz o espaço reservado na memória','Aumenta o espaço','Só aceita positivos','Cria constante'], a:0, why:'short int ocupa 2 bytes (−32.768 até 32.767). O long aumenta a capacidade.'},
    {t:'choice', q:'Para que serve o operador & com uma variável?', o:['Obter o endereço de memória da variável','Somar duas variáveis','Declarar constante','Comparar valores'], a:0, why:'O & dá acesso direto ao endereço da variável (e é usado no scanf).'},
    {t:'choice', q:'Por que cada posição de memória tem um endereço único?', o:['Como as casas de uma rua: endereços repetidos gerariam problemas para localizar o dado','Para economizar espaço','Porque o programador escolhe','Porque o compilador sorteia'], a:0, why:'A analogia é com endereços residenciais: cada bloco precisa de uma identificação exclusiva.'},
    {t:'choice', q:'Na Figura 1 do material, quantos bytes ocupa a variável A (int)?', o:['4 bytes (#10 a #13)','1 byte','8 bytes','2 bytes'], a:0, why:'Um int reserva 4 bytes: quatro posições consecutivas na memória.'},
    BYTES_GEN, BYTES_GEN, BYTES_GEN, BYTES_GEN, VALORES_GEN, VALORES_GEN
    ]},
  { title:'Leitura e escrita com variáveis (Quadro 2)', open:true,
    lesson:`<p>O <code>scanf("especificador", &amp;variavel)</code> lê o que o usuário digita e guarda no <b>endereço</b> da variável. Na Figura 2, <code>scanf("%d", &amp;A)</code> guarda o 20 digitado nos 4 bytes de A (a partir de #10).</p>
    <pre> 1 #include &lt;stdio.h&gt;
 2 int main(){
 3   char caractere;
 4   float valor1, valor2;        // mesmo tipo: na mesma linha, com vírgula
 5
 6   printf("\\n Digite um caractere qualquer:");
 7   scanf("%c", &amp;caractere);
 8   printf("\\n Digite o primeiro valor:");
 9   scanf("%f", &amp;valor1);
10   printf("\\n Digite o segundo valor:");
11   scanf("%f", &amp;valor2);
12
13   printf("Variável 1 = %c\\n", caractere);
14   printf("Variavel 2 = %.2f\\n", valor1);
15   printf("Variavel 3 = %.2f\\n", valor2);
16   return 0;
17 }</pre>
    <div class="note"><b>Erro do material:</b> o texto diz que os valores são guardados nas linhas "7, 9 e 10", mas a terceira leitura (scanf do valor2) está na linha <b>11</b>: são as linhas 7, 9 e 11.</div>`,
    ch:[
    {t:'choice', q:'No Quadro 2, quais linhas contêm os comandos scanf?', o:['7, 9 e 11','7, 9 e 10','6, 8 e 10','13, 14 e 15'], a:0, why:'As linhas 6, 8 e 10 são printf (pedem o dado); as 7, 9 e 11 são scanf (leem o dado).'},
    {t:'choice', q:'Qual especificador lê o caractere no Quadro 2?', o:['%c','%f','%d','%s'], a:0, why:'%c lê/exibe um caractere; %f lê os valores float.'},
    {t:'choice', q:'Por que valor1 e valor2 são declaradas na mesma linha?', o:['Porque são do mesmo tipo (float) e podem ser separadas por vírgula','Porque são constantes','Porque o C exige','Porque são caracteres'], a:0, why:'Variáveis do mesmo tipo podem ser declaradas juntas.'},
    {t:'choice', q:'Na Figura 2, onde fica guardado o 20 digitado em scanf("%d", &A)?', o:['No endereço de memória da variável A, ocupando 4 bytes','Na variável B','Na tela','Em um arquivo'], a:0, why:'O & informa o endereço de A; o int reserva 4 bytes.'},
    {t:'bug', q:'Qual linha deste trecho está errada?', code:['float valor1;','printf("Digite o primeiro valor:");','scanf("%f", valor1);','printf("%.2f", valor1);'], a:2, why:'Faltou o &: o correto é scanf("%f", &valor1).'},
    Q2_GEN, Q2_GEN, Q2_GEN, Q2_GEN
    ]},
  { title:'Constantes: #define e const', open:true,
    lesson:`<p>Constante é um valor que <b>não muda</b> durante o programa. Em C há duas formas:</p>
    <pre>#define pi 3.14            // 1ª: diretiva, logo após as bibliotecas
                           //     SEM ponto e vírgula; não usa memória; não aceita &amp;
const float g = 9.8;       // 2ª: como uma variável, com const antes do tipo
                           //     usa memória (int = 4 bytes, char = 1...)</pre>
    <p>Com <code>const</code>, tentar alterar o valor (por exemplo <code>x = 7;</code> depois de <code>const int x = 5;</code>) faz o compilador <b>emitir erro e não gerar o executável</b>. As regras de nome são as mesmas das variáveis. A impressão é igual à de variáveis: <code>printf("\\n pi = %f", pi);</code>.</p>
    <pre>#include &lt;stdio.h&gt;
#define pi 3.14
int main(){
  const float g = 9.8;
  printf("\\n pi = %f", pi);
  printf("\\n g = %f", g);
  return 0;
}</pre>
    <div class="note"><b>Erros do material (Quadro 3 e sintaxe):</b> a linha <code>#include&lt;s tdio.h&gt;</code> tem um espaço no meio (é stdio.h) e os printf usam aspas curvas (“ ”), que o C não aceita. A sintaxe "const &lt;tipo&gt; &lt;nome&gt;;" omitiu o valor: uma constante precisa ser inicializada na declaração (<code>const float g = 9.8;</code>).</div>`,
    ch:[
    {t:'choice', q:'Qual é a forma correta de definir uma constante com #define?', o:['#define pi 3.14','#define pi = 3.14;','#define pi 3.14;','define pi 3.14'], a:0, why:'Não há ponto e vírgula nem sinal de igual no #define.'},
    {t:'choice', q:'Por que não se usa o operador & com uma constante criada por #define?', o:['Porque ela não ocupa espaço na memória: é só um rótulo associado a um valor','Porque é muito grande','Porque é decimal','Porque o & só funciona com char'], a:0, why:'A diretiva #define não aloca memória, então não existe endereço para obter.'},
    {t:'choice', q:'Qual constante ocupa espaço na memória?', o:['A criada com const (const float g = 9.8;)','A criada com #define','As duas','Nenhuma'], a:0, why:'const segue os mesmos princípios das variáveis: float ocupa 4 bytes, int 4, char 1.'},
    {t:'choice', q:'Qual é a diferença fundamental entre variável e constante?', o:['O valor da constante nunca pode ser alterado','A constante não tem nome','A variável não ocupa memória','A constante só guarda texto'], a:0, why:'Variável pode mudar; constante não.'},
    {t:'bug', q:'Qual linha está errada?', code:['#include <stdio.h>','#define pi 3.14;','int main(){','return 0;'], a:1, why:'O #define não leva ponto e vírgula no final.'},
    {t:'choice', q:'O que o compilador faz se o código altera uma constante criada com const?', o:['Emite erro e não gera o arquivo executável','Altera o valor normalmente','Ignora a linha','Apaga a constante'], a:0, why:'O valor de uma constante nunca pode ser modificado.'},
    {t:'choice', q:'Como imprimir uma constante com printf?', o:['Igual a uma variável: printf("%f", g);','Só com #include especial','Não é possível imprimir','Com scanf'], a:0, why:'Nada difere da impressão de variáveis.'},
    {t:'choice', q:'Onde se coloca a diretiva #define?', o:['Logo após a inclusão das bibliotecas','Dentro do printf','No fim do programa','Dentro do scanf'], a:0, why:'O #define vem depois dos #include, antes da main.'},
    CONST_GEN, CONST_GEN, CONST_GEN, CONST_GEN
    ]},
  { title:'Estudo de caso: preço final do televisor', open:true,
    lesson:`<p><b>Desafio:</b> loja de eletrodomésticos. Preço de venda de um televisor: R$ 1500,00; imposto de 10%; desconto padrão de 5%. Variáveis guardam o que muda (preço de venda, imposto, desconto, preço final); constantes guardam as taxas.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
  // Variáveis
  float precoVenda, valorImposto, valorDesconto, precoFinal;
  // Constantes
  const float taxaImposto = 0.1;
  const float descontoPadrao = 0.05;
  // Entrada
  printf("Informe o preço de venda do produto: ");
  scanf("%f", &amp;precoVenda);
  // Processamento
  valorImposto = precoVenda * taxaImposto;
  valorDesconto = precoVenda * descontoPadrao;
  precoFinal = precoVenda + valorImposto - valorDesconto;
  // Saída
  printf("O preço final do televisor é: R$ %.2f", precoFinal);
  return 0;
}</pre>
    <p><b>Conta:</b> imposto = 1500 × 0,1 = 150; desconto = 1500 × 0,05 = 75; preço final = 1500 + 150 − 75 = <b>1575,00</b>.</p>
    <div class="note">O imposto e o desconto são calculados sobre o <b>preço de venda</b> (e não um sobre o resultado do outro). Ao digitar o preço no programa, use <b>ponto</b> (1500.00): o scanf do C não entende vírgula como separador decimal.</div>`,
    ch:[
    {t:'num', q:'Preço de venda R$ 1500, imposto de 10% e desconto de 5%. Qual o preço final (em reais)?', ans:1575, hint:'1500 + 150 − 75.', why:'precoFinal = 1500 + 150 − 75 = 1575.'},
    {t:'order', q:'Ordene as etapas do programa do televisor.', l:['Declarar as variáveis (precoVenda, valorImposto, valorDesconto, precoFinal)','Declarar as constantes (taxaImposto e descontoPadrao)','Ler o preço de venda com scanf','Calcular valorImposto e valorDesconto','Calcular precoFinal = precoVenda + valorImposto - valorDesconto','Exibir o preço final com printf'], why:'Declarações, entrada, processamento e saída.'},
    {t:'choice', q:'Por que taxaImposto e descontoPadrao foram criadas como constantes?', o:['Porque são taxas fixas, que não mudam durante o programa','Porque são inteiras','Porque o scanf exige','Porque ocupam menos memória'], a:0, why:'Valores fixos são constantes; o que muda de produto para produto (o preço) é variável.'},
    {t:'choice', q:'Qual tipo é adequado para precoVenda?', o:['float','int','char','bool'], a:0, why:'Dinheiro tem casas decimais: float (ou double).'},
    {t:'choice', q:'Por que o %.2f é usado no printf final?', o:['Para mostrar o preço com duas casas decimais','Para ler um inteiro','Para mostrar um caractere','Para pular linha'], a:0, why:'%.2f formata o float com duas casas decimais.'},
    {t:'choice', q:'Qual linha calcula o valor do imposto?', o:['valorImposto = precoVenda * taxaImposto;','valorImposto = precoVenda + taxaImposto;','valorImposto = taxaImposto;','precoFinal = valorImposto;'], a:0, why:'Imposto = preço × taxa.'},
    PRECO_GEN, PRECO_GEN, PRECO_GEN, PRECO_GEN
    ]},
  { title:'Arena: variáveis e constantes', open:true, draw:12, ch:[ NOME_GEN, NOME_GEN, TIPO2_GEN, TIPO2_GEN, BYTES_GEN, BYTES_GEN, VALORES_GEN, Q2_GEN, Q2_GEN, CONST_GEN, CONST_GEN, PRECO_GEN, PRECO_GEN, PRINTF_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 3: nomes e tipos de variáveis, bytes, leitura e escrita, constantes e o preço final.</p>`},
  { title:'Operadores aritméticos e módulo', grp:'Operadores e expressões (Unidade 1 / Aula 4)', open:true,
    lesson:`<p>Os operadores aritméticos fazem as contas do programa:</p>
    <table class="tt"><tr><th>Operador</th><th>Descrição</th><th>Exemplo</th><th>Resultado</th></tr><tr><td>+</td><td>Soma</td><td>8 + 4</td><td>12</td></tr><tr><td>-</td><td>Subtração</td><td>8 - 4</td><td>4</td></tr><tr><td>*</td><td>Multiplicação</td><td>8 * 4</td><td>32</td></tr><tr><td>/</td><td>Divisão</td><td>8 / 4</td><td>2</td></tr><tr><td>=</td><td>Atribuição</td><td>x = 8</td><td>x vale 8</td></tr><tr><td>%</td><td>Módulo (resto)</td><td>8 % 4</td><td>0</td></tr></table>
    <p><b>Precedência:</b> 1) parênteses; 2) potenciação e radiciação; 3) multiplicação, divisão e módulo; 4) adição e subtração.</p>
    <p><b>Módulo (%):</b> resto da divisão inteira. 43 / 3 dá 14 (parte inteira), com resto 1; portanto <code>43 % 3</code> é <b>1</b>.</p>
    <p><b>Unários e binários:</b> operadores binários usam dois componentes (a + b); unários usam um só (como ++ e --).</p>
    <div class="note"><b>Detalhes do material:</b> o texto cita "Tabela 1.1", mas a tabela é a Tabela 2. Em C <b>não existe operador</b> de potência nem de raiz: usa-se <code>pow(x, y)</code> e <code>sqrt(x)</code> da biblioteca <code>math.h</code>. E, entre dois <code>int</code>, a divisão é <b>inteira</b>: 7 / 2 dá 3.</div>`,
    ch:[
    {t:'order', q:'Ordene a precedência dos operadores aritméticos (do que é resolvido primeiro ao último).', l:['Parênteses','Potenciação e radiciação','Multiplicação, divisão e módulo','Adição e subtração'], why:'Parênteses primeiro; depois potência/raiz; depois * / %; por fim + e −.'},
    {t:'choice', q:'O que o operador % calcula?', o:['O resto da divisão inteira','A porcentagem','A divisão decimal','A potência'], a:0, why:'% é o módulo: o resto da divisão. 43 % 3 = 1.'},
    {t:'choice', q:'Qual é o resultado de 43 % 3?', o:['1','14','2','0'], a:0, why:'43 / 3 = 14 com resto 1 (14 × 3 = 42).'},
    {t:'choice', q:'Qual operador é unário?', o:['++ (incremento)','+ (soma)','* (multiplicação)','% (módulo)'], a:0, why:'Unário usa um só componente (x++). + * % são binários.'},
    {t:'choice', q:'Em C, existe um operador de potência (como x ** 2)?', o:['Não: usa-se a função pow() da biblioteca math.h','Sim, o ^','Sim, o **','Sim, o %'], a:0, why:'O C não tem operador de potência. O ^ é outro operador (XOR bit a bit).'},
    {t:'choice', q:'Com int a = 7; printf("%d", a / 2); qual é a saída?', o:['3','3.5','4','3.50'], a:0, why:'Divisão entre inteiros descarta a parte decimal.'},
    MOD_GEN, MOD_GEN, MOD_GEN, PRECARIT_GEN, PRECARIT_GEN, PRECARIT_GEN
    ]},
  { title:'Incremento e decremento (++ e --)', open:true,
    lesson:`<p><b>++</b> aumenta 1 do valor da variável e <b>--</b> diminui 1. Dependendo de onde o operador fica, muda <b>quando</b> a alteração vale:</p>
    <ul><li><b>Pré</b> (<code>++x</code>, <code>--x</code>): <b>altera primeiro</b> e depois usa o valor na expressão.</li><li><b>Pós</b> (<code>x++</code>, <code>x--</code>): <b>usa o valor atual</b> na expressão e depois altera.</li></ul>
    <pre>x = 10; y = x++;   → y = 10, x = 11
x = 10; y = x--;   → y = 10, x = 9
x = 10; y = ++x;   → y = 11, x = 11
x = 10; y = --x;   → y = 9,  x = 9</pre>
    <p>Sempre, ao final, x muda em 1. A diferença está só no valor que vai para y.</p>`,
    ch:[
    {t:'choice', q:'No pós-incremento (y = x++), o que acontece primeiro?', o:['y recebe o valor atual de x, e depois x aumenta 1','x aumenta 1 e depois y recebe','y recebe x + 2','Nada'], a:0, why:'Pós: usa o valor e depois altera.'},
    {t:'choice', q:'No pré-incremento (y = ++x), o que acontece primeiro?', o:['x aumenta 1 e depois y recebe o novo valor','y recebe o valor antigo','x diminui 1','Nada'], a:0, why:'Pré: altera primeiro e depois usa.'},
    {t:'choice', q:'Com x = 10; y = x++; qual o valor final de x?', o:['11','10','12','9'], a:0, why:'Ao final do comando, x sempre foi incrementado: 11 (e y vale 10).'},
    {t:'choice', q:'Com x = 10; y = --x; qual o valor de y?', o:['9','10','11','8'], a:0, why:'Pré-decremento: x vira 9 primeiro e y recebe 9.'},
    INCDEC_GEN, INCDEC_GEN, INCDEC_GEN, INCDEC_GEN, INCDEC_GEN
    ]},
  { title:'Operadores relacionais', open:true,
    lesson:`<p>Os operadores relacionais <b>comparam</b> valores e formam expressões booleanas (verdadeiro ou falso). Em C o resultado é <b>1 (verdadeiro)</b> ou <b>0 (falso)</b>.</p>
    <table class="tt"><tr><th>Operador</th><th>Descrição</th><th>Exemplo</th></tr><tr><td>==</td><td>Igual a</td><td>x == y</td></tr><tr><td>!=</td><td>Diferente de</td><td>x != y</td></tr><tr><td>&gt;</td><td>Maior que</td><td>x &gt; y</td></tr><tr><td>&lt;</td><td>Menor que</td><td>x &lt; y</td></tr><tr><td>&gt;=</td><td>Maior ou igual a</td><td>x &gt;= y</td></tr><tr><td>&lt;=</td><td>Menor ou igual a</td><td>x &lt;= y</td></tr></table>
    <pre>printf("\\n n1 e n2 sao iguais? %d", n1==n2);
printf("\\n n1 e maior que n2? %d", n1&gt;n2);
printf("\\n n1 e menor ou igual a n2? %d", n1&lt;=n2);</pre>
    <p>Atenção: <code>==</code> <b>compara</b>; <code>=</code> <b>atribui</b>.</p>
    <div class="note"><b>Detalhes do material:</b> o texto fala em aprovar quando a média for "superior a seis", mas na aula anterior era "maior ou igual a seis" (média 6 aprova?). Defina com o professor. No Quadro 2 as aspas do printf/scanf estão curvas (“ ”) e o texto escreve "prinft()": o certo é printf() com aspas retas.</div>`,
    ch:[
    {t:'choice', q:'Qual é o resultado de uma comparação verdadeira em C?', o:['1','0','true','-1'], a:0, why:'Em C, verdadeiro é 1 e falso é 0.'},
    {t:'choice', q:'Qual operador compara se dois valores são iguais?', o:['==','=','!=','=>'], a:0, why:'== compara; = atribui.'},
    {t:'choice', q:'O que significa x != y?', o:['x é diferente de y','x é igual a y','x é maior que y','x recebe y'], a:0, why:'!= significa "diferente de".'},
    {t:'choice', q:'Se n1 = 3 e n2 = 7 no Quadro 2, quais valores os três printf mostram (iguais, maior que, menor ou igual)?', o:['0, 0 e 1','1, 0 e 1','0, 1 e 0','1, 1 e 1'], a:0, why:'3 == 7 é 0; 3 > 7 é 0; 3 <= 7 é 1.'},
    {t:'choice', q:'Se n1 = 5 e n2 = 5, quais valores os três printf mostram?', o:['1, 0 e 1','0, 0 e 1','1, 1 e 1','0, 1 e 0'], a:0, why:'5 == 5 é 1; 5 > 5 é 0; 5 <= 5 é 1.'},
    {t:'bug', q:'Qual linha NÃO compara x com 5 (em vez disso, atribui)?', code:['int x = 5;','printf("%d", x == 5);','printf("%d", x = 5);','printf("%d", x != 5);'], a:2, why:'x = 5 atribui (e resulta em 5), não compara. Para comparar use ==.'},
    REL_GEN, REL_GEN, REL_GEN, REL_GEN, REL_GEN
    ]},
  { title:'Operadores lógicos', open:true,
    lesson:`<p>Os operadores lógicos vêm da lógica matemática e booleana (a mesma das tabelas-verdade) e combinam condições:</p>
    <table class="tt"><tr><th>Operador</th><th>Descrição</th><th>Exemplo</th></tr><tr><td>!</td><td>Negação (NOT)</td><td>!(x == y)</td></tr><tr><td>&amp;&amp;</td><td>Conjunção (AND)</td><td>(x &gt; y) &amp;&amp; (a == b)</td></tr><tr><td>||</td><td>Disjunção (OR)</td><td>(x &gt; y) || (a == b)</td></tr></table>
    <ul><li><b>!</b> inverte o resultado (¬).</li><li><b>&amp;&amp;</b> exige que <b>todas</b> as condições sejam verdadeiras (∧).</li><li><b>||</b> basta <b>uma</b> verdadeira (∨).</li></ul>
    <pre>int a=5, b=10, c=5;
(a==b)&amp;&amp;(a==c)      → 0   (a==b é falso)
(a==b)||(a==c)      → 1   (a==c é verdadeiro)
!((a==b)||(a==c))   → 0   (nega o 1)</pre>
    <div class="note"><b>Detalhe do Quadro 3:</b> o texto impresso diz <code>!(a==b)||(a==c)</code>, mas a expressão calculada é <code>!((a==b)||(a==c))</code> (negação do OR inteiro, que dá 0). Sem o parêntese externo, !(a==b)||(a==c) daria 1.</div>`,
    ch:[
    {t:'choice', q:'O que o operador && exige?', o:['Que todas as condições sejam verdadeiras','Que uma condição seja verdadeira','Inverter o resultado','Comparar igualdade'], a:0, why:'&& é a conjunção (E): todas as condições.'},
    {t:'choice', q:'O que o operador || exige?', o:['Basta uma condição verdadeira','Todas verdadeiras','Todas falsas','Nenhuma'], a:0, why:'|| é a disjunção (OU): basta uma.'},
    {t:'choice', q:'O que o operador ! faz?', o:['Inverte o resultado da expressão','Soma valores','Compara igualdade','Encerra o programa'], a:0, why:'! é a negação (NOT).'},
    {t:'choice', q:'Com a=5, b=10 e c=5, qual o valor de (a==b)&&(a==c)?', o:['0','1','5','10'], a:0, why:'a==b é falso (0), então o && resulta em 0.'},
    {t:'choice', q:'Com a=5, b=10 e c=5, qual o valor de (a==b)||(a==c)?', o:['1','0','5','10'], a:0, why:'a==c é verdadeiro (1), então o || resulta em 1.'},
    {t:'choice', q:'Com a=5, b=10 e c=5, qual o valor de !((a==b)||(a==c))?', o:['0','1','5','10'], a:0, why:'O OR dá 1 e a negação inverte para 0.'},
    {t:'choice', q:'Qual é o equivalente de && na lógica proposicional?', o:['A conjunção (∧)','A disjunção (∨)','A negação (¬)','O condicional (→)'], a:0, why:'&& = E = ∧. || = OU = ∨. ! = NÃO = ¬.'},
    LOGC_GEN, LOGC_GEN, LOGC_GEN, LOGC_GEN, LOGC_GEN
    ]},
  { title:'Precedência entre operadores', open:true,
    lesson:`<p>Em uma expressão com vários grupos de operadores, o C resolve nesta ordem (material):</p>
    <ol><li>Parênteses, para forçar uma avaliação.</li><li>Operadores unários (++, --).</li><li>Multiplicação, divisão e módulo.</li><li>Adição e subtração.</li><li>Operadores relacionais (&lt;, &gt;, &lt;=, &gt;=, ==, !=).</li><li>Operadores lógicos (&amp;&amp;, ||, !).</li></ol>
    <p><b>Resumo prático:</b> primeiro a aritmética, depois as comparações, por último os lógicos. Exemplo: <code>a + b &gt; c &amp;&amp; a &lt; b</code> equivale a <code>((a + b) &gt; c) &amp;&amp; (a &lt; b)</code>.</p>
    <div class="note"><b>Detalhes (no C real):</b> o <b>!</b> é unário e é resolvido cedo (junto com ++ e --); e o <b>&amp;&amp;</b> tem precedência sobre o <b>||</b>; entre os relacionais, &lt; &gt; &lt;= &gt;= vêm antes de == e !=. Na dúvida, use parênteses.</div>`,
    ch:[
    {t:'order', q:'Ordene a precedência geral (do primeiro grupo resolvido ao último), como no material.', l:['Parênteses','Operadores unários (++ e --)','Multiplicação, divisão e módulo','Adição e subtração','Operadores relacionais','Operadores lógicos (&&, || e !)'], why:'Parênteses; unários; * / %; + -; relacionais; lógicos.'},
    {t:'choice', q:'Com a = 2 e b = 3, qual o valor de a + b * 2 == 8?', o:['1','0','8','2'], a:0, why:'b * 2 = 6; a + 6 = 8; 8 == 8 é verdadeiro (1).'},
    {t:'choice', q:'Em a + b > c && a < b, qual operação é feita por último?', o:['O &&','O +','O >','O <'], a:0, why:'Aritmética, depois relacionais, por último o lógico &&.'},
    {t:'choice', q:'Por que usar parênteses mesmo quando a precedência já resolveria?', o:['Deixam a ordem clara e evitam erros de leitura','Porque o C exige','Porque aceleram o programa','Porque mudam o tipo'], a:0, why:'Parênteses tornam a intenção explícita.'},
    MIX_GEN, MIX_GEN, MIX_GEN, MIX_GEN, MIX_GEN
    ]},
  { title:'Estudo de caso: média de produtos vendidos', open:true,
    lesson:`<p><b>Desafio:</b> calcular a média anual de produtos vendidos (tv, notebook e smartphone) em 2020, 2021 e 2022 e descobrir qual ano teve a maior média.</p>
    <pre>int tv_2020, tv_2021, tv_2022;
int noteb_2020, noteb_2021, noteb_2022;
int smart_2020, smart_2021, smart_2022;
float media_2020 = 0, media_2021 = 0, media_2022 = 0;

media_2020 = (tv_2020 + noteb_2020 + smart_2020) / 3;

printf("2020 obteve a maior media? %d",
       ((media_2020 &gt; media_2021) &amp;&amp; (media_2020 &gt; media_2022)));</pre>
    <p>A soma fica entre <b>parênteses</b>, porque a divisão tem precedência sobre a adição. O teste lógico usa <b>&amp;&amp;</b>: o ano só tem a maior média se for maior que os dois outros.</p>
    <div class="note"><b>Cuidado (armadilha do material):</b> as vendas são <code>int</code>, então <code>(tv + noteb + smart) / 3</code> é uma divisão <b>inteira</b>: a parte decimal se perde <b>antes</b> de guardar no float media. Por exemplo, soma 61: 61 / 3 = 20 (e não 20,33). Para a média exata use <code>/ 3.0</code> ou um <i>cast</i>: <code>(float)(soma) / 3</code>.</div>`,
    ch:[
    {t:'choice', q:'Por que a soma está entre parênteses em (tv_2020 + noteb_2020 + smart_2020) / 3?', o:['Porque a divisão tem precedência sobre a adição: sem parênteses só smart seria dividido por 3','Porque o C exige','Para o resultado ser float','Para usar scanf'], a:0, why:'Sem parênteses: tv + noteb + (smart / 3).'},
    {t:'num', q:'Com tv_2020 = 100, noteb_2020 = 60 e smart_2020 = 80, qual a média (a soma 240 é divisível por 3)?', ans:80, hint:'(100 + 60 + 80) / 3.', why:'240 / 3 = 80.'},
    {t:'choice', q:'Com int e soma 61, qual valor fica em media (float) após media = 61 / 3;?', o:['20.0 (divisão inteira: 61 / 3 = 20)','20.33','20.5','21'], a:0, why:'int / int descarta a parte decimal antes da atribuição. Para obter 20.33 use 61 / 3.0.'},
    {t:'choice', q:'Como obter a média decimal exata a partir de somas inteiras?', o:['Dividir por 3.0 (ou converter com (float))','Trocar o 3 por 2','Usar %d no printf','Trocar o float por int'], a:0, why:'Basta um dos lados ser decimal para a divisão ser decimal.'},
    {t:'choice', q:'Qual expressão verifica se 2020 obteve a maior média?', o:['(media_2020 > media_2021) && (media_2020 > media_2022)','(media_2020 > media_2021) || (media_2020 > media_2022)','media_2020 == media_2021','!(media_2020 > media_2021)'], a:0, why:'Precisa ser maior que as duas outras ao mesmo tempo: &&.'},
    {t:'choice', q:'Qual código de controle mostra o resultado 0 ou 1 do teste lógico?', o:['%d','%f','%c','%s'], a:0, why:'O resultado é um inteiro (0 ou 1): %d.'},
    MEDIAINT_GEN, MEDIAINT_GEN, MEDIAINT_GEN, MAIOR_GEN, MAIOR_GEN, MAIOR_GEN
    ]},
  { title:'Arena: operadores e expressões', open:true, draw:12, ch:[ MOD_GEN, MOD_GEN, PRECARIT_GEN, PRECARIT_GEN, INCDEC_GEN, INCDEC_GEN, REL_GEN, REL_GEN, LOGC_GEN, LOGC_GEN, MIX_GEN, MIX_GEN, MEDIAINT_GEN, MAIOR_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> da Aula 4: módulo, ++ e --, relacionais, lógicos, precedência e a média de produtos.</p>`},
  { title:'Revisão: fundamentos de algoritmos', grp:'Fechamento da Unidade 1 (Aula 5)', open:true,
    lesson:`<p><b>Competência da unidade:</b> compreender os fundamentos de algoritmos para usá-los na linguagem C.</p>
    <ul><li><b>Algoritmo:</b> instruções em sequência que resolvem um problema passo a passo. Representações: linguagem natural e fluxograma.</li>
    <li><b>Estrutura em C:</b> baseada em <b>funções</b> (blocos de código que fazem uma tarefa). A função <code>main</code> é o ponto de entrada.</li>
    <li><b>Variáveis</b> guardam valores que mudam; <b>constantes</b> guardam valores fixos.</li>
    <li><b>Tipos:</b> inteiros, ponto flutuante, caracteres... cada um com um tamanho que limita a faixa de valores.</li>
    <li><b>Operadores:</b> aritméticos (contas), relacionais (comparações) e lógicos (combinar ou inverter condições).</li></ul>
    <div class="note"><b>Reflita (respostas):</b><br>
    • Há outras formas de representar algoritmos além de fluxograma e linguagem natural: por exemplo o <b>pseudocódigo</b> (como o Portugol) e a própria linguagem de programação.<br>
    • O fluxograma é importante porque mostra a sequência e os desvios de forma visual, reduz ambiguidades e ajuda a achar erros antes de programar.<br>
    • A precedência importa porque define a ordem das operações: sem entendê-la, o programa calcula um resultado diferente do esperado.</div>`,
    ch:[
    {t:'choice', q:'Qual é o ponto de entrada de qualquer programa em C?', o:['A função main','A biblioteca stdio.h','A primeira variável','O comando return'], a:0, why:'A execução começa pela função main.'},
    {t:'choice', q:'A estrutura de programação em C é baseada em...', o:['Funções, blocos de código que realizam tarefas específicas','Planilhas','Apenas variáveis globais','Fluxogramas'], a:0, why:'Funções são os blocos de um programa em C; main é a principal.'},
    {t:'choice', q:'Qual opção é uma OUTRA forma de representar algoritmos, além de linguagem natural e fluxograma?', o:['Pseudocódigo (por exemplo, Portugol)','Planta baixa','Planilha de gastos','Diagrama de rede elétrica'], a:0, why:'O pseudocódigo descreve o algoritmo com uma linguagem próxima da programação.'},
    {t:'choice', q:'Por que o fluxograma ajuda no estudo de programação?', o:['Mostra visualmente a sequência e as decisões, reduzindo ambiguidades','Dispensa testar o programa','Executa o código','Substitui a linguagem C'], a:0, why:'É uma representação gráfica: facilita entender e revisar a lógica antes de codar.'},
    {t:'choice', q:'Por que a precedência de operadores é importante?', o:['Define a ordem das operações e, portanto, o resultado da expressão','Define o tipo das variáveis','Escolhe a biblioteca','Só afeta comentários'], a:0, why:'2 + 3 * 4 é 14 e (2 + 3) * 4 é 20.'},
    {t:'choice', q:'Qual par está correto?', o:['Variável: valor que muda; constante: valor fixo','Variável: valor fixo; constante: valor que muda','Os dois mudam','Nenhum usa memória'], a:0, why:'Constantes não podem ser alteradas durante a execução.'},
    {t:'choice', q:'Quais operadores combinam ou invertem condições para tomar decisões?', o:['Lógicos (&&, ||, !)','Aritméticos (+, -, *, /)','De atribuição (=)','De incremento (++)'], a:0, why:'Os lógicos combinam (&&, ||) e invertem (!) condições.'},
    FLUXSIT_GEN, TIPO2_GEN, PRECARIT_GEN
    ]},
  { title:'Estudo de caso: caixa da pizzaria', open:true,
    lesson:`<p><b>Problema:</b> a pizzaria quer automatizar o caixa. O programa recebe o <b>valor da conta</b>, a <b>quantidade de pessoas</b> e o <b>percentual de desconto</b>, calcula a conta com desconto e quanto cada pessoa paga.</p>
    <pre> 1 #include&lt;stdio.h&gt;
 2 int main(){
 3   float valor_bruto=0;
 4   float valor_liquido=0;
 5   float desconto=0;
 6   int qtd_pessoas=0;
 7   printf("\\n Digite o valor total da conta: ");
 8   scanf("%f",&amp;valor_bruto);
 9   printf("\\n Digite a quantidade de pessoas: ");
10   scanf("%d",&amp;qtd_pessoas);
11   printf("\\n Digite o desconto (em porcentagem): ");
12   scanf("%f",&amp;desconto);
13   valor_liquido = valor_bruto - (valor_bruto * desconto/100);
14   printf("\\n Valor da conta com desconto = %f",valor_liquido);
15   printf("\\n Valor a ser pago por pessoa = ");
16   printf("%f", valor_liquido/qtd_pessoas);
17   return 0;
18 }</pre>
    <p><b>Linha 13:</b> regra de três: o desconto em reais é <code>valor_bruto * desconto/100</code>, e ele é subtraído da conta. <b>Linha 16:</b> a divisão é feita dentro do printf, sem guardar o valor.</p>
    <p>Exemplo: conta de 200, desconto de 10% e 4 pessoas: 200 − 20 = <b>180</b>, e 180 / 4 = <b>45</b> por pessoa.</p>
    <div class="note"><b>Erros e cuidados no material (ajustados acima):</b><br>
    • O último printf aparece como <code>"\\%f"</code>; a barra antes do % não é uma sequência válida: use <code>"%f"</code>.<br>
    • O código não tinha <code>return 0;</code> no fim da main.<br>
    • O texto diz que o valor por pessoa está na linha 15; o cálculo está na <b>16</b>.<br>
    • A explicação "subtraindo o valor bruto do produto e do desconto" está confusa: o certo é <b>subtrair do valor bruto o produto</b> valor_bruto × desconto/100.<br>
    • <code>%f</code> mostra 6 casas; para dinheiro use <code>%.2f</code>. E o programa não trata 0 pessoas (divisão por zero): isso se resolve com condicionais, na próxima unidade.</div>`,
    ch:[
    {t:'order', q:'Ordene as etapas do programa da pizzaria, como no código.', l:['Declarar e zerar as variáveis','Ler o valor total da conta (valor_bruto)','Ler a quantidade de pessoas (qtd_pessoas)','Ler o percentual de desconto','Calcular valor_liquido com o desconto','Mostrar o valor da conta com desconto','Mostrar o valor por pessoa'], why:'Declaração, entrada (conta, pessoas, desconto), processamento e saída.'},
    {t:'choice', q:'Qual expressão calcula o valor da conta com desconto (percentual)?', o:['valor_bruto - (valor_bruto * desconto/100)','valor_bruto - desconto','valor_bruto * desconto/100','(valor_bruto - desconto)/100'], a:0, why:'Primeiro o desconto em reais (bruto × desconto/100), depois subtrai do valor bruto.'},
    {t:'choice', q:'Por que se divide o desconto por 100?', o:['Porque ele é digitado em porcentagem (10 significa 10/100 = 0,1)','Para arredondar','Para contar as pessoas','Porque o scanf exige'], a:0, why:'Percentual vira decimal ao dividir por 100.'},
    {t:'choice', q:'Qual é a entrada, o processamento e a saída desse programa?', o:['Entrada: conta, pessoas e desconto; processamento: cálculos; saída: valores impressos','Entrada: valores impressos; saída: conta','Entrada: biblioteca; saída: main','Tudo é processamento'], a:0, why:'Os três componentes de qualquer algoritmo.'},
    {t:'bug', q:'Qual linha tem um erro?', code:['int qtd_pessoas=0;','float desconto=0;','scanf("%f",&qtd_pessoas);','scanf("%f",&desconto);'], a:2, why:'qtd_pessoas é int: o especificador correto é %d.'},
    {t:'choice', q:'O que o programa faz com o valor por pessoa na linha 16?', o:['Calcula dentro do printf e mostra, sem guardar em variável','Guarda em uma constante','Lê com scanf','Não calcula'], a:0, why:'Esse recurso serve quando não é preciso armazenar o valor.'},
    {t:'choice', q:'Digitando 0 em quantidade de pessoas, qual é o problema?', o:['Há uma divisão por zero: o programa precisaria validar a entrada','O desconto dobra','O scanf apaga a conta','Nenhum problema'], a:0, why:'Dividir por zero não faz sentido; a validação usa condicionais (próxima unidade).'},
    PIZZA_GEN, PIZZA_GEN, PIZZA_GEN, PIZZA_GEN, PIZZAOUT_GEN, PIZZAOUT_GEN
    ]},
  { title:'Chefão da Unidade 1: algoritmos e C', open:true, draw:15, ch:[ FLUX_GEN, FLUXSIT_GEN, ATRIB_GEN, APROV_GEN, TIPO2_GEN, NOME_GEN, BYTES_GEN, CTRL_GEN, PRINTF_GEN, CONST_GEN, MOD_GEN, PRECARIT_GEN, INCDEC_GEN, REL_GEN, LOGC_GEN, MIX_GEN, MEDIAINT_GEN, PIZZA_GEN, PIZZAOUT_GEN ],
    lesson:`<p>O chefão sorteia <b>15 desafios</b> de toda a Unidade 1: algoritmos, fluxogramas, variáveis, tipos, entrada e saída, constantes, operadores e a pizzaria.</p>
    <div class="note">Revise antes: pós e pré incremento, divisão inteira, %d/%f/%c, e a ordem aritméticos → relacionais → lógicos.</div>`},
  { title:'if: a decisão simples', grp:'Estrutura de decisão condicional (Unidade 2 / Aula 1)', open:true,
    lesson:`<p>A instrução <b>if</b> ("se") toma uma decisão: cria um <b>desvio</b> no programa conforme uma condição seja verdadeira ou falsa. Em C, as <b>chaves { }</b> delimitam o bloco de comandos.</p>
    <pre>Fluxograma:  Início → [Condição] ── V ──→ Comando 1 ──┐
                          └──── F ───────────────────→ Fim

if (condição de teste) {
    // conjunto de comandos
}</pre>
    <pre>#include &lt;stdio.h&gt;
int main(){
  float idade;
  printf("Digite sua idade: \\n");
  scanf("%f", &amp;idade);
  if (idade &gt;= 18) {
    printf("Voce ja pode tirar a carteira de habilitacao.");
  }
  return 0;
}</pre>
    <p>Na condicional <b>simples</b> não há "senão": se a condição for falsa, <b>nada</b> é mostrado.</p>
    <div class="note"><b>Cuidados:</b> no material, os textos do Quadro 1 estão com aspas curvas (“ ”), que o C não compila: use aspas retas ("). Não coloque <code>;</code> logo depois do <code>if (...)</code>: isso encerra o if antes do bloco, e o bloco roda sempre. A idade poderia ser <code>int</code> (o material usa float).</div>`,
    ch:[
    {t:'choice', q:'Para que serve a instrução if?', o:['Tomar uma decisão e desviar o fluxo conforme uma condição','Repetir um bloco várias vezes','Declarar variáveis','Incluir bibliotecas'], a:0, why:'if avalia uma condição (verdadeira ou falsa) e decide se um bloco é executado.'},
    {t:'choice', q:'No if simples, o que acontece se a condição for falsa?', o:['O bloco é pulado e o programa segue','O programa para com erro','O bloco é executado mesmo assim','Aparece "falso" na tela'], a:0, why:'Sem else, nada é executado no caso falso.'},
    {t:'choice', q:'O que delimita o bloco de comandos do if em C?', o:['As chaves { }','Os parênteses ( )','Os colchetes [ ]','As aspas'], a:0, why:'A condição vai entre parênteses; o bloco, entre chaves.'},
    {t:'bug', q:'Qual linha faz o bloco rodar SEMPRE, mesmo com idade 10?', code:['int idade = 10;','if (idade >= 18);','{','  printf("Pode dirigir");','}'], a:1, why:'O ; depois do if (...) encerra o comando if. O bloco seguinte fica "solto" e sempre é executado.'},
    {t:'bug', q:'Qual linha tem um erro de lógica (atribui em vez de comparar)?', code:['int x = 5;','if (x = 10) {','  printf("x vale 10");','}'], a:1, why:'x = 10 atribui 10 (verdadeiro). Para comparar use x == 10.'},
    {t:'order', q:'Ordene o programa que verifica a habilitação.', l:['#include <stdio.h>','int main(){','float idade;','scanf("%f", &idade);','if (idade >= 18) {','printf("Pode tirar a habilitacao");','}','return 0;'], why:'Biblioteca, main, variável, leitura, condição com bloco e retorno.'},
    IF_GEN, IF_GEN, IF_GEN, IF_GEN
    ]},
  { title:'if-else: a decisão composta', open:true,
    lesson:`<p>O <b>else</b> ("caso contrário") completa o if: um bloco para o verdadeiro e outro para o falso. Sempre <b>um e apenas um</b> dos dois é executado.</p>
    <pre>if (condição de teste) {
    /* comandos se VERDADEIRA */
} else {
    /* comandos se FALSA */
}</pre>
    <pre>int num;
printf("Digite um numero: ");
scanf("%d", &amp;num);
if (num &gt; 0) {
    printf("O numero e positivo");
} else {
    printf("O numero e negativo");
}</pre>
    <div class="note"><b>Atenção (Quadro 2):</b> com <code>num &gt; 0</code>, o <b>zero</b> cai no else e é chamado de "negativo", o que está errado. Na aula de algoritmos o teste era <code>num &gt;= 0</code>, que chamava o zero de positivo. O correto é tratar três casos: <code>if (num &gt; 0) ... else if (num &lt; 0) ... else</code> (zero). A Tabela 4 também aparece com o título "Instrução IF", mas mostra o <b>if-else</b>.</div>`,
    ch:[
    {t:'choice', q:'O que significa o else?', o:['Caso contrário: executa quando a condição do if é falsa','Executa sempre','Repete o if','Encerra o programa'], a:0, why:'else cobre o caso em que a condição é falsa.'},
    {t:'choice', q:'Em um if-else, quantos blocos são executados a cada passagem?', o:['Exatamente um','Nenhum ou os dois','Sempre os dois','Depende do compilador'], a:0, why:'Ou o bloco do if, ou o do else.'},
    {t:'choice', q:'No Quadro 2, qual mensagem aparece para num = 0?', o:['O numero e negativo','O numero e positivo','Nada','As duas'], a:0, why:'0 > 0 é falso, então vai para o else. É um erro do exemplo: o zero não é negativo.'},
    {t:'choice', q:'Qual versão trata o zero corretamente?', o:['if (num > 0) ... else if (num < 0) ... else ...','if (num >= 0) ... else ...','if (num > 0) ... else ...','if (num == 0) ... '], a:0, why:'São três casos: maior que zero, menor que zero e o restante (zero).'},
    {t:'bug', q:'Qual linha está errada?', code:['if (nota >= 6) {','  printf("Aprovado");','} else (nota < 6) {','  printf("Reprovado");','}'], a:2, why:'O else não recebe condição. Escreva apenas "} else {" (ou use "else if (condição)").'},
    IFELSE_GEN, IFELSE_GEN, IFELSE_GEN, IFELSE_GEN, IFELSE_GEN
    ]},
  { title:'if-else-if: condições encadeadas', open:true,
    lesson:`<p>A estrutura <b>encadeada</b> (if-else-if) testa várias condições:</p>
    <ul><li>As condições são avaliadas <b>de cima para baixo</b>.</li><li>Na primeira verdadeira, o comando dela é executado.</li><li>O restante <b>não</b> é testado.</li><li>Se nenhuma for verdadeira, vale o último <b>else</b>.</li></ul>
    <pre>int num = 10;
if (num &lt; 100)
    printf("Menor que 100");
else if (num &lt; 1000)
    printf("Menor que 1000");
else if (num &lt; 10000)
    printf("Menor que 10000");
else
    printf("Maior ou igual a 10000");</pre>
    <p><b>IFs aninhados</b> são ifs dentro de outros ifs ou elses. Cada <code>else</code> pertence ao <code>if</code> mais próximo ainda sem else no seu nível: use chaves para deixar claro.</p>
    <div class="note"><b>Dica:</b> a <b>ordem</b> importa. Se a condição mais ampla vier primeiro (nota &gt;= 5 antes de nota &gt;= 9), as de baixo nunca são alcançadas.</div>`,
    ch:[
    {t:'order', q:'Ordene como o if-else-if é avaliado.', l:['Testar a primeira condição','Se for falsa, testar a próxima','Ao achar uma verdadeira, executar o comando dela','Ignorar as condições restantes','Continuar o programa depois da estrutura'], why:'De cima para baixo, até a primeira verdadeira; o resto é pulado.'},
    {t:'choice', q:'Quando o último else é executado?', o:['Quando nenhuma condição anterior é verdadeira','Sempre','Quando a primeira é verdadeira','Nunca'], a:0, why:'O else final é o "caso contrário" de todas as condições.'},
    {t:'choice', q:'No Quadro 3, com num = 10, quantas mensagens aparecem?', o:['Apenas uma: "Menor que 100"','Três: todas as condições verdadeiras','Nenhuma','Duas'], a:0, why:'10 também é menor que 1000, mas a estrutura para na primeira condição verdadeira.'},
    {t:'choice', q:'A qual if um else se associa?', o:['Ao if mais próximo, no mesmo nível, que ainda não tem else','Ao primeiro if do programa','A qualquer if','Ao último printf'], a:0, why:'Use chaves para evitar confusão em ifs aninhados.'},
    {t:'choice', q:'Qual é a saída?', code:'int x = 5, y = -1;\nif (x > 0) {\n  if (y > 0)\n    printf("1");\n  else\n    printf("2");\n} else {\n  printf("3");\n}', o:['2','1','3','Nada'], a:0, why:'x > 0 é verdadeiro; dentro, y > 0 é falso, então o else interno imprime 2.'},
    CHAIN_GEN, CHAIN_GEN, CHAIN_GEN, NOTA_GEN, NOTA_GEN, NOTA_GEN
    ]},
  { title:'switch-case: escolha entre casos', open:true,
    lesson:`<p>O <b>switch</b> compara o valor de uma expressão com uma lista de <b>constantes inteiras ou caracteres</b> (os <code>case</code>) e executa o comando do caso encontrado.</p>
    <pre>switch (variável) {
    case constante1:
        // comandos
        break;
    case constante2:
        // comandos
        break;
    default:
        // quando nenhum case combina
}</pre>
    <ul><li>Se nenhum valor combinar, executa o <b>default</b>.</li><li>Os comandos são executados <b>até o break</b>.</li></ul>
    <div class="note"><b>Erros do material (corrigidos):</b><br>
    • Sem <code>break</code>, o programa <b>não</b> "continua verificando" o próximo caso: ele <b>executa</b> os comandos dos casos seguintes, sem testá-los, até achar um break ou o fim do switch (isso se chama <i>fall-through</i>).<br>
    • O <code>break</code> não interrompe um "ciclo de repetição": o switch não é um laço; ele apenas sai do switch.<br>
    • No fluxograma da Tabela 6, a saída do "Caso N" deveria ser o "Comando N" (aparece "Comando 1").</div>`,
    ch:[
    {t:'choice', q:'Quais tipos de constantes o switch compara?', o:['Inteiras ou caracteres','Apenas decimais (float)','Textos longos','Intervalos como x > 10'], a:0, why:'case usa constantes inteiras ou de caractere. Faixas de valores pedem if.'},
    {t:'choice', q:'Quando o default é executado?', o:['Quando nenhum case combina','Sempre antes dos cases','Só quando há break','Quando o primeiro case combina'], a:0, why:'default é o caso alternativo.'},
    {t:'choice', q:'O que acontece se um case combinar e não tiver break?', o:['A execução continua nos comandos dos casos seguintes, sem testá-los','O programa testa o próximo case e só executa se combinar','O programa encerra','Dá erro de compilação'], a:0, why:'É o fall-through: só o break (ou o fim do switch) interrompe.'},
    {t:'choice', q:'O que o break faz dentro de um switch?', o:['Sai do switch','Reinicia o switch','Encerra o programa','Pula para o default'], a:0, why:'break interrompe o switch e continua depois dele.'},
    {t:'choice', q:'Qual situação pede if-else em vez de switch?', o:['Testar faixas, como salário entre 1.320 e 2.571,29','Escolher entre as opções de um menu a, b ou c','Mostrar o nome do dia pelo número de 1 a 7','Escolher uma operação pelo caractere + - * /'], a:0, why:'switch compara valores exatos; intervalos precisam de condições com if.'},
    {t:'bug', q:'Falta algo: qual linha faz a opção 1 também executar a opção 2?', code:['case 1:','  printf("A");','case 2:','  printf("B");','  break;'], a:2, why:'Antes do "case 2:" faltou o break do case 1; sem ele, a execução cai no próximo case.'},
    SWITCH_GEN, SWITCH_GEN, SWITCH_GEN, SWITCH_GEN, SWITCH_GEN
    ]},
  { title:'Estudo de caso: desconto com switch', open:true,
    lesson:`<p><b>Programa:</b> lê o valor da compra e uma letra que escolhe o desconto. Versão <b>corrigida</b> do Quadro 4:</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    char opcao;
    float valor, total;
    printf("\\n Digite o valor da compra \\n");
    scanf("%f", &amp;valor);
    printf("\\ta - 10%% de desconto\\n");
    printf("\\tb - 15%% de desconto\\n");
    printf("\\n Digite sua opcao:");
    scanf(" %c", &amp;opcao);          // corrigido
    switch (opcao) {
        case 'a':
            total = valor - (valor * 0.10);
            printf("\\nValor final da compra: R$ %.2f\\n", total);
            break;
        case 'b':
            total = valor - (valor * 0.15);   // corrigido
            printf("\\nValor final da compra: R$ %.2f\\n", total);
            break;
        default:
            printf("opcao invalida\\n");
    }
    return 0;
}</pre>
    <div class="note"><b>Erros do Quadro 4:</b><br>
    • O menu oferece <b>15%</b> na opção b, mas o código calcula <b>20%</b> (<code>valor*0.20</code>).<br>
    • <code>scanf("%s", &amp;opcao)</code> está errado: %s lê um <b>texto</b> e grava mais bytes do que cabem em um <code>char</code>. Use <code>scanf(" %c", &amp;opcao)</code> (o espaço ignora o Enter que ficou no teclado).<br>
    • <code>%%</code> serve para mostrar o símbolo % no printf. E 'A' maiúsculo não combina com 'a'.</div>`,
    ch:[
    {t:'choice', q:'No código impresso no material, quanto paga quem escolhe b em uma compra de R$ 100?', o:['R$ 80,00 (o código aplica 20%, apesar do menu dizer 15%)','R$ 85,00','R$ 90,00','R$ 100,00'], a:0, why:'O código usa valor * 0.20. O menu promete 15%: é uma inconsistência do material.'},
    {t:'choice', q:'Qual é a leitura correta de um único caractere?', o:['scanf(" %c", &opcao);','scanf("%s", &opcao);','scanf("%d", &opcao);','scanf("%c", opcao);'], a:0, why:'%c lê um caractere, com & para o endereço; o espaço antes ignora o Enter pendente.'},
    {t:'choice', q:'Para que serve %% dentro do printf?', o:['Mostrar o símbolo % na tela','Calcular o resto','Pular linha','Ler uma porcentagem'], a:0, why:'Como % inicia um código de controle, usa-se %% para imprimir o próprio %.'},
    {t:'bug', q:'Qual linha não combina com o menu (b - 15% de desconto)?', code:["case 'b':",'  total = valor - (valor*0.20);','  printf("R$ %.2f", total);','  break;'], a:1, why:'Deveria ser valor*0.15.'},
    DESC_GEN, DESC_GEN, DESC_GEN, DESC_GEN, DESC_GEN
    ]},
  { title:'Estudo de caso: salário líquido (INSS e IR)', open:true,
    lesson:`<p><b>Desafio:</b> calcular o salário líquido com INSS e Imposto de Renda. Para simplificar, o material aplica a porcentagem <b>no salário inteiro</b> (cálculo "direto"; no cálculo oficial, cada faixa tem a sua parte). Exemplo: R$ 1.500 está entre 1.320 e 2.571,29: INSS = 9% = 135.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    double salario, inss, ir, sal_liquido;
    printf("Digite seu salario bruto: ");
    scanf("%lf", &amp;salario);

    if (salario &lt;= 1320)         inss = salario * 0.075;
    else if (salario &lt;= 2571.29) inss = salario * 0.09;
    else if (salario &lt;= 3856.94) inss = salario * 0.12;
    else if (salario &lt;= 7507.49) inss = salario * 0.14;
    else                         inss = 1051.04;

    if (salario &lt;= 1903.98)      ir = 0;
    else if (salario &lt;= 2826.65) ir = salario * 0.075;
    else if (salario &lt;= 3751.05) ir = salario * 0.15;
    else if (salario &lt;= 4664.68) ir = salario * 0.225;
    else                         ir = salario * 0.275;

    sal_liquido = salario - inss - ir;
    printf("INSS: %.2f\\nIR: %.2f\\nLiquido: %.2f\\n", inss, ir, sal_liquido);
    return 0;
}</pre>
    <div class="note"><b>Erros do Quadro 5 (testados no compilador):</b><br>
    • Declara <code>salário</code> (com acento) e usa <code>salario</code>: <b>não compila</b>.<br>
    • <code>inss = 1051,04;</code> usa vírgula: guarda <b>1051</b>. Em C o decimal é com ponto.<br>
    • Com <code>float</code> e faixas "de ... até ...", há salários que <b>não caem em faixa nenhuma</b>: R$ 2.571,29 recebe o teto (1051) em vez de 9%; R$ 3.856,95 também; e para 1.903,99, 2.826,66, 3.751,05, 4.664,68 e 4.664,69 o IR fica <b>sem valor</b> (lixo da memória). A correção usa <code>double</code>, só o limite superior (<code>&lt;=</code>) e um <code>else</code> final.<br>
    • O título diz "usando switch-case", mas o código usa if-else-if (switch não testa faixas).</div>`,
    ch:[
    {t:'choice', q:'Por que o código do material não compila?', o:['Declara "salário" e usa "salario" (nomes diferentes, e variável não pode ter acento pelas regras da aula)','Falta o switch','O float não existe','Tem ifs demais'], a:0, why:'O compilador avisa que salario não foi declarada.'},
    {t:'choice', q:'O que acontece com inss = 1051,04; ?', o:['inss recebe 1051: a vírgula não é separador decimal em C','inss recebe 1051.04','Erro de compilação','inss recebe 4'], a:0, why:'Em C o separador decimal é o ponto. Com vírgula, a atribuição usa só o 1051.'},
    {t:'choice', q:'Por que usar um else final no cálculo do IR?', o:['Para nenhum salário ficar sem valor de ir','Para o programa ficar mais lento','Porque o switch exige','Para ler o teclado'], a:0, why:'Se nenhuma condição combinar e não houver else, a variável fica sem valor.'},
    {t:'choice', q:'Salário de R$ 1.500 no cálculo direto: qual o INSS?', o:['R$ 135,00 (9%)','R$ 112,50 (7,5%)','R$ 180,00 (12%)','R$ 1.051,04'], a:0, why:'1.500 está entre 1.320 e 2.571,29: 9% de 1.500 = 135.'},
    {t:'choice', q:'Salário de R$ 1.500: qual o salário líquido?', o:['R$ 1.365,00','R$ 1.500,00','R$ 1.252,50','R$ 1.387,50'], a:0, why:'INSS = 135; IR = 0 (até 1.903,98). 1.500 − 135 = 1.365.'},
    {t:'order', q:'Ordene as etapas do programa de salário líquido.', l:['Declarar as variáveis','Ler o salário bruto','Calcular o INSS pela faixa','Calcular o IR pela faixa','Subtrair INSS e IR do salário','Mostrar os resultados'], why:'Entrada, processamento (duas cadeias de if e a subtração) e saída.'},
    INSS_GEN, INSS_GEN, INSS_GEN, SAL_GEN, SAL_GEN, SAL_GEN
    ]},
  { title:'Arena: decisões em C', open:true, draw:12, ch:[ IF_GEN, IF_GEN, IFELSE_GEN, IFELSE_GEN, CHAIN_GEN, CHAIN_GEN, NOTA_GEN, SWITCH_GEN, SWITCH_GEN, SWITCH_GEN, DESC_GEN, DESC_GEN, INSS_GEN, SAL_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de decisão condicional: if, if-else, if-else-if, switch e os cálculos de desconto e salário.</p>
    <div class="note">Lembrete: no if-else-if vale a primeira condição verdadeira; no switch, sem break a execução continua.</div>`},
  { title:'while: teste no início', grp:'Estruturas de repetição (Unidade 2 / Aula 2)', open:true,
    lesson:`<p>Um <b>laço de repetição</b> executa um bloco várias vezes <b>enquanto</b> a condição for verdadeira, e para quando ela deixa de ser. Há dois tipos de while: com <b>teste no início</b> (while) e com <b>teste no fim</b> (do...while).</p>
    <p>No <b>while</b> ("enquanto"), a condição é verificada <b>antes</b> de qualquer repetição: se já começar falsa, o bloco não roda nenhuma vez.</p>
    <pre>Início → [Condição] ── V ──→ Comandos ──┐
              ↑                         │
              └─────────────────────────┘
              └── F ──→ Fim

while (condição) {
    // comando 1
    // comando 2
}</pre>
    <p><b>Loop infinito:</b> o laço que nunca termina. Para evitar, é preciso uma <b>condição de parada</b>, usando:</p>
    <ul><li><b>Contador:</b> variável que controla o número de repetições.</li><li><b>Incremento / decremento:</b> aumentar ou diminuir o contador.</li><li><b>Acumulador:</b> soma os valores a cada volta, gerando um total.</li></ul>`,
    ch:[
    {t:'choice', q:'Quando o while testa a condição?', o:['Antes de cada repetição, inclusive a primeira','Só depois do bloco','Uma única vez, no fim do programa','Nunca'], a:0, why:'while é teste no início.'},
    {t:'choice', q:'O que é um loop infinito?', o:['Um laço que se repete sem fim porque a condição de parada não é atingida','Um laço que roda uma vez','Um erro de ponto e vírgula apenas','Um if dentro de outro'], a:0, why:'Sem mudança que torne a condição falsa, o laço não termina.'},
    {t:'choice', q:'Qual recurso soma as entradas a cada volta, gerando um total?', o:['Acumulador','Contador','Constante','Biblioteca'], a:0, why:'Acumulador: soma = soma + valor.'},
    {t:'choice', q:'Para que serve o contador?', o:['Controlar quantas vezes o laço se repete','Somar os valores digitados','Mostrar mensagens','Declarar o tipo'], a:0, why:'O contador é atualizado (incremento/decremento) a cada volta.'},
    {t:'order', q:'Ordene o funcionamento de um while.', l:['Testar a condição','Se for verdadeira, executar os comandos do bloco','Atualizar o contador (dentro do bloco)','Voltar a testar a condição','Quando for falsa, sair do laço'], why:'Testa, executa, atualiza, testa de novo e sai quando falsa.'},
    WHILE_GEN, WHILE_GEN, CONTA_GEN, CONTA_GEN, ACUM_GEN, ACUM_GEN, INF_GEN, INF_GEN, INF_GEN
    ]},
  { title:'Estudo de caso: tabuada com while', open:true,
    lesson:`<p><b>Problema:</b> mostrar a tabuada de um número. A variável <code>multiplicador</code> multiplica o número <b>e</b> serve de contador: é incrementada a cada volta; quando chega a 11 a condição fica falsa e o laço termina.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int multiplicador = 0, resultado, num;
    printf("Tabuada de qual numero: ");
    scanf("%d", &amp;num);
    while (multiplicador &lt;= 10) {
        resultado = num * multiplicador;
        printf("%d x %d = %d\\n", num, multiplicador, resultado);
        multiplicador = multiplicador + 1;
    }
    return 0;
}</pre>
    <div class="note"><b>Ajuste no código do material:</b> no Quadro 1 o <code>printf("%d", resultado)</code> não tem espaço nem quebra de linha, então para num = 5 aparece <code>05101520253035404550</code>, tudo grudado. Use <code>\\n</code> como acima. As aspas curvas (“ ”) do quadro também não compilam.</div>`,
    ch:[
    {t:'order', q:'Ordene as linhas do programa da tabuada.', l:['int multiplicador = 0, resultado, num;','scanf("%d", &num);','while (multiplicador <= 10) {','resultado = num * multiplicador;','printf("%d\\n", resultado);','multiplicador = multiplicador + 1;','}','return 0;'], why:'Declarar, ler, abrir o laço, calcular, mostrar, incrementar, fechar.'},
    {t:'num', q:'Com while (multiplicador <= 10) começando em 0, quantas linhas de resultado a tabuada mostra?', ans:11, hint:'Conte de 0 até 10.', why:'0, 1, ..., 10: são 11 repetições.'},
    {t:'num', q:'Qual é o valor de multiplicador quando o laço termina?', ans:11, hint:'É o primeiro valor que torna a condição falsa.', why:'11 <= 10 é falso: o laço encerra.'},
    {t:'bug', q:'Qual alteração causaria loop infinito? A linha errada é:', code:['while (multiplicador <= 10) {','  resultado = num * multiplicador;','  printf("%d\\n", resultado);','  multiplicador = multiplicador;','}'], a:3, why:'Sem o + 1 o contador não muda e a condição continua verdadeira.'},
    {t:'choice', q:'Por que o Quadro 1 mostra os resultados grudados?', o:['O printf("%d") não tem espaço nem \\n','O while está errado','O scanf usa %d','A multiplicação é inteira'], a:0, why:'O printf escreve só o número, sem separador.'},
    TAB_GEN, TAB_GEN, TAB_GEN, ACUM_GEN
    ]},
  { title:'do...while: teste no fim', open:true,
    lesson:`<p>No <b>do...while</b> a condição é avaliada <b>no final</b> do ciclo: o bloco <b>sempre executa pelo menos uma vez</b>.</p>
    <pre>Início → Comandos → [Condição] ── V ──┐
            ↑                         │
            └─────────────────────────┘
                     └── F ──→ Fim

do {
    // comandos
} while (condição);        // atenção ao ponto e vírgula</pre>
    <p><b>Quadro 2 (metragem de um terreno):</b> o usuário calcula quantos terrenos quiser sem reabrir o programa.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    float metragem1 = 0, metragem2 = 0, resultado = 0;
    int resp;
    do {
        printf("Calculo de metros quadrados\\n\\n");
        printf("Digite a 1a metragem do terreno:");
        scanf("%f", &amp;metragem1);
        printf("\\nDigite a 2a metragem do terreno:");
        scanf("%f", &amp;metragem2);
        resultado = metragem1 * metragem2;
        printf("\\n\\nTerreno tem = %.2f m2 \\n", resultado);
        printf("Digite 1 para continuar ou 2 para sair\\n");
        scanf("%d", &amp;resp);
    } while (resp == 1);
    return 0;
}</pre>
    <div class="note"><b>Erros do material:</b> a <b>Tabela 2</b> repete o fluxograma do while (condição antes dos comandos). No do...while os comandos vêm <b>antes</b> do losango, como no desenho acima. Os Quadros 2, 3 e 4 estão com o título "estrutura condicional composta", mas são exemplos de <b>repetição</b>. E <code>while (resp == 1)</code> é a condição para <b>continuar</b>: qualquer outro número sai.</div>`,
    ch:[
    {t:'choice', q:'Quantas vezes, no mínimo, o bloco de um do...while é executado?', o:['Uma','Zero','Duas','Dez'], a:0, why:'O teste fica no final.'},
    {t:'choice', q:'No fluxograma correto do do...while, o que vem primeiro?', o:['Os comandos a serem repetidos; depois a condição','A condição; depois os comandos','O fim','Dois losangos'], a:0, why:'Executa e só então testa. A Tabela 2 do material desenha o contrário.'},
    {t:'bug', q:'Qual linha tem um erro de sintaxe?', code:['do {','  printf("Oi");','  i++;','} while (i < 3)'], a:3, why:'Depois do while (condição) de um do...while vai ponto e vírgula.'},
    {t:'choice', q:'No Quadro 2, o que acontece se o usuário digitar 2?', o:['A condição resp == 1 fica falsa e o laço termina','O cálculo se repete','O programa dá erro','Volta ao início'], a:0, why:'Só repete quando resp é igual a 1.'},
    {t:'choice', q:'No Quadro 2, e se o usuário digitar 7?', o:['O programa sai, pois 7 == 1 é falso','O cálculo se repete','Mostra "opção inválida"','Loop infinito'], a:0, why:'Qualquer valor diferente de 1 encerra.'},
    {t:'num', q:'Terreno com metragens 12 e 25: quantos m² o programa calcula?', ans:300, hint:'Multiplique as duas metragens.', why:'12 × 25 = 300 m².'},
    {t:'choice', q:'Em qual situação o do...while é mais indicado?', o:['Menus e leituras que precisam acontecer pelo menos uma vez','Quando o bloco pode não rodar nenhuma vez','Para testar uma única condição sem repetir','Para declarar variáveis'], a:0, why:'Primeiro mostra o menu, depois decide se repete.'},
    DOWHILE_GEN, DOWHILE_GEN, DOWHILE_GEN, DOWHILE_GEN, DOWHILE_GEN
    ]},
  { title:'Aplicação: menu de conta bancária', open:true,
    lesson:`<p>Um menu de banco repete as opções até o usuário escolher sair. O <b>do...while</b> garante que o menu apareça ao menos uma vez; o <b>switch</b> executa a operação; <code>soma</code> é o <b>acumulador</b> (o saldo).</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    float soma = 0, valor;
    int opcao;
    do {
        printf("\\n Digite uma Operacao");
        printf("\\n 1. Deposito");
        printf("\\n 2. Saque");
        printf("\\n 3. Saldo");
        printf("\\n 4. Sair");
        printf("\\n Qual opcao? ");
        scanf("%d", &amp;opcao);
        switch (opcao) {
            case 1:
                printf("\\n Valor do deposito? ");
                scanf("%f", &amp;valor);
                soma = soma + valor;
                break;
            case 2:
                printf("\\n Valor do saque? ");
                scanf("%f", &amp;valor);
                soma = soma - valor;
                break;
            case 3:
                printf("\\n Saldo atual = R$ %.2f \\n", soma);
                break;
            default:
                if (opcao != 4) {
                    printf("\\n Opcao Invalida! \\n");
                }
        }
    } while (opcao != 4);
    printf("Fim das operacoes. \\n\\n");
    return 0;
}</pre>
    <div class="note"><b>Erro do Quadro 3:</b> inclui só <code>stdlib.h</code>, mas usa printf e scanf: falta <code>#include &lt;stdio.h&gt;</code> (nos compiladores atuais isso é erro). Para pensar: o programa deixa sacar mais do que o saldo; um <code>if (valor &lt;= soma)</code> resolveria.</div>`,
    ch:[
    {t:'choice', q:'Por que o menu usa do...while?', o:['Para o menu aparecer pelo menos uma vez e repetir até escolher sair','Porque o switch exige','Para não precisar de variáveis','Para rodar uma única vez'], a:0, why:'O menu precisa ser mostrado antes de saber a opção.'},
    {t:'choice', q:'Qual variável funciona como acumulador do saldo?', o:['soma','opcao','valor','main'], a:0, why:'soma recebe soma + valor ou soma - valor.'},
    {t:'choice', q:'Qual opção encerra o laço?', o:['4, pois a condição é opcao != 4','3','0','Qualquer opção inválida'], a:0, why:'Quando opcao vale 4, a condição fica falsa.'},
    {t:'choice', q:'O que acontece ao digitar 9?', o:['Mostra "Opcao Invalida!" e o menu se repete','O programa sai','Faz um saque','Erro de compilação'], a:0, why:'Cai no default; 9 != 4, então o menu continua.'},
    {t:'choice', q:'Qual biblioteca falta no Quadro 3?', o:['stdio.h','math.h','time.h','string.h'], a:0, why:'printf e scanf são de stdio.h.'},
    {t:'bug', q:'Para impedir saque maior que o saldo, qual linha está sem essa proteção?', code:['case 2:','  scanf("%f", &valor);','  soma = soma - valor;','  break;'], a:2, why:'O correto seria testar antes: if (valor <= soma) soma = soma - valor;'},
    BANCO_GEN, BANCO_GEN, BANCO_GEN, BANCO_GEN
    ]},
  { title:'Aplicação: Collatz e atribuição composta', open:true,
    lesson:`<p><b>Conjectura de Collatz:</b> dado um número natural n, se for <b>par</b>, n = n / 2; se for <b>ímpar</b>, n = 3n + 1. A conjectura afirma que a sequência sempre chega a 1.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int num, i;
    printf("\\n\\nDigite um numero:\\n");
    scanf("%d", &amp;num);
    i = 0;
    while (num &gt; 1) {
        if (num % 2 == 0)
            num /= 2;
        else
            num = 3 * num + 1;
        printf("\\n%d\\n", num);
        i++;
    }
    printf("Passos: %d\\n", i);
    return 0;
}</pre>
    <p><b>Atribuição composta:</b> atualiza a variável a partir do próprio valor. O operador fica à esquerda do <code>=</code>, <b>sem espaço</b>.</p>
    <pre>num /= 2;     equivale a   num = num / 2;
y *= x + 1;   equivale a   y = y * (x + 1);
também: +=  -=  %=</pre>
    <div class="note"><b>Observações sobre o material:</b> falta <code>#include &lt;stdio.h&gt;</code> no Quadro 4; o contador <code>i</code> é calculado mas nunca mostrado (acima ele aparece como "Passos"). E Collatz é uma <b>conjectura</b>: foi testada para números enormes, mas ainda <b>não foi provada</b> que vale para todos.</div>`,
    ch:[
    {t:'choice', q:'Na sequência de Collatz, o que se faz com um número ímpar?', o:['Multiplica por 3 e soma 1','Divide por 2','Soma 3','Subtrai 1'], a:0, why:'Ímpar: 3n + 1. Par: n / 2.'},
    {t:'choice', q:'num /= 2; equivale a...', o:['num = num / 2;','num = 2 / num;','num / 2;','num == num / 2;'], a:0, why:'Atribuição composta usa o próprio valor da esquerda.'},
    {t:'choice', q:'y *= x + 1; equivale a...', o:['y = y * (x + 1);','y = y * x + 1;','y = x + 1;','y = (y + 1) * x;'], a:0, why:'A expressão da direita é calculada inteira antes.'},
    {t:'bug', q:'Qual linha tem erro na atribuição composta?', code:['int n = 8;','n / = 2;','printf("%d", n);'], a:1, why:'Não pode haver espaço entre o operador e o =: n /= 2;'},
    {t:'choice', q:'Por que se chama "conjectura" de Collatz?', o:['Porque ainda não há prova de que vale para todos os números','Porque é sempre falsa','Porque só vale para pares','Porque é uma biblioteca do C'], a:0, why:'Uma conjectura é uma afirmação não demonstrada.'},
    COLLATZ_GEN, COLLATZ_GEN, PASSOS_GEN, PASSOS_GEN, COMP_GEN, COMP_GEN, COMP_GEN
    ]},
  { title:'Estudo de caso: média das avaliações', open:true,
    lesson:`<p><b>Desafio:</b> ler notas até um comando de saída e calcular a média do aluno. Versão <b>corrigida</b>:</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int cont = 0;
    float nota, soma = 0, media;
    char letra;
    do {
        printf("Digite uma nota para avaliacao: \\n");
        scanf("%f", &amp;nota);
        cont++;                      // contador
        soma = soma + nota;          // acumulador
        printf("Digite qualquer letra para continuar ou 's' para encerrar: \\n");
        scanf(" %c", &amp;letra);
    } while (letra != 's' &amp;&amp; letra != 'S');
    media = soma / cont;
    printf("Quantidade de avaliacoes = %d\\n", cont);
    printf("Media = %.2f\\n", media);
    return 0;
}</pre>
    <p><b>Desafio extra (pesos diferentes):</b> acumule nota × peso e some os pesos.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    float nota, peso, soma = 0, somaPesos = 0;
    char letra;
    do {
        printf("Nota: ");
        scanf("%f", &amp;nota);
        printf("Peso: ");
        scanf("%f", &amp;peso);
        soma = soma + nota * peso;
        somaPesos = somaPesos + peso;
        printf("Letra para continuar ou 's' para encerrar: \\n");
        scanf(" %c", &amp;letra);
    } while (letra != 's' &amp;&amp; letra != 'S');
    if (somaPesos &gt; 0)
        printf("Media ponderada = %.2f\\n", soma / somaPesos);
    return 0;
}</pre>
    <div class="note"><b>Erros do Quadro 5 (testados no compilador):</b><br>
    • <code>fflush(stdin)</code> não é garantido em C. Onde ele não limpa o teclado, o <code>getchar()</code> lê o Enter e o laço repete sem nova nota: <b>a mesma nota é contada duas vezes</b> (digitando 8 e depois s, o resultado foi 2 avaliações e soma 16). Use <code>scanf(" %c", &amp;letra)</code>.<br>
    • <code>media = soma / cont</code> com inteiros <b>corta as casas decimais</b>, e a média <b>nunca é mostrada</b>.<br>
    • Falta <code>stdio.h</code>; <code>string.h</code> não é usada; <code>system("PAUSE")</code> só funciona no Windows.</div>`,
    ch:[
    {t:'choice', q:'No programa, qual variável é o contador e qual é o acumulador?', o:['cont é o contador; soma é o acumulador','soma é o contador; cont é o acumulador','letra é o contador; nota é o acumulador','media é o contador'], a:0, why:'cont++ conta as notas; soma = soma + nota acumula.'},
    {t:'choice', q:'Por que o código do material pode contar a mesma nota duas vezes?', o:['O Enter que sobra no teclado é lido pelo getchar() e o laço repete sem nova nota','Porque usa float','Porque o do...while roda duas vezes sempre','Porque soma começa em 0'], a:0, why:'fflush(stdin) não é garantido; sem limpar, o getchar lê o \\n.'},
    {t:'choice', q:'Com int soma = 15 e cont = 2, quanto vale media = soma / cont?', o:['7.0 (divisão inteira)','7.5','8.0','15.0'], a:0, why:'int / int dá 7; só depois é guardado no float.'},
    {t:'choice', q:'O que falta no Quadro 5 para cumprir o pedido?', o:['Mostrar a média com printf','Declarar a variável media','Um switch','Um segundo main'], a:0, why:'A média é calculada, mas não aparece.'},
    {t:'choice', q:'Qual condição encerra o laço na versão corrigida?', o:["Digitar 's' ou 'S'",'Digitar qualquer letra','Nota zero','Dez notas'], a:0, why:"while (letra != 's' && letra != 'S')."},
    {t:'order', q:'Ordene o corpo do laço da média.', l:['Pedir e ler a nota','Incrementar o contador','Somar a nota no acumulador','Perguntar se quer continuar','Ler a letra','Testar a condição do while'], why:'Lê, conta, acumula, pergunta, lê a letra e testa.'},
    MEDIAREP_GEN, MEDIAREP_GEN, MEDIAREP_GEN, PESO_GEN, PESO_GEN, PESO_GEN
    ]},
  { title:'Arena: repetição em C', open:true, draw:12, ch:[ WHILE_GEN, WHILE_GEN, CONTA_GEN, CONTA_GEN, ACUM_GEN, DOWHILE_GEN, DOWHILE_GEN, INF_GEN, INF_GEN, TAB_GEN, COLLATZ_GEN, PASSOS_GEN, COMP_GEN, COMP_GEN, BANCO_GEN, MEDIAREP_GEN, PESO_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de repetição: while, do...while, contadores e acumuladores, loop infinito, menu, Collatz e médias.</p>
    <div class="note">Lembrete: while testa antes (pode rodar zero vezes); do...while testa depois (roda ao menos uma).</div>`},
  { title:'for: repetição determinística', grp:'Estruturas determinísticas: laço for (Unidade 2 / Aula 3)', open:true,
    lesson:`<p>O <b>for</b> ("para") repete uma instrução um número <b>pré-definido</b> de vezes: por isso é chamado de laço <b>determinístico</b>.</p>
    <pre>Inicializa a variável de controle
          ↓
     [Condição] ── V ──→ Comandos → Incrementa ──┐
          ↑                                      │
          └──────────────────────────────────────┘
          └── F ──→ Fim

for (inicialização; condição; incremento) {
    // comandos
}</pre>
    <ul><li><b>Inicialização:</b> executada <b>uma única vez</b>, antes do laço.</li><li><b>Condição:</b> se verdadeira, o laço continua; se falsa, encerra.</li><li><b>Incremento:</b> executado <b>depois dos comandos</b>, a cada volta.</li></ul>
    <pre>for (int i = 1; i &lt;= 5; i++)      equivale a      int i = 1;
    printf("%d ", i);                              while (i &lt;= 5) {
                                                       printf("%d ", i);
Saída: 1 2 3 4 5                                       i++;
                                                   }</pre>
    <div class="note"><b>Atenção:</b> a Tabela 1 escreve <code>For</code> com F maiúsculo. C diferencia maiúsculas: o comando é <code>for</code>.</div>`,
    ch:[
    {t:'choice', q:'Por que o for é chamado de laço determinístico?', o:['Porque é usado quando o número de repetições pode ser determinado','Porque nunca termina','Porque testa só no fim','Porque não usa variável'], a:0, why:'No for controlamos de forma explícita quantas vezes o bloco se repete.'},
    {t:'choice', q:'Quantas vezes a inicialização do for é executada?', o:['Uma única vez, antes do laço','A cada volta','Nunca','Só no final'], a:0, why:'Ela prepara a variável de controle uma vez.'},
    {t:'choice', q:'Quando o incremento é executado?', o:['Depois dos comandos, a cada volta','Antes da primeira condição','Só uma vez no início','Antes dos comandos da primeira volta'], a:0, why:'Condição → comandos → incremento → condição.'},
    {t:'choice', q:'Como as três expressões do for são separadas?', o:['Por ponto e vírgula','Por vírgula','Por dois pontos','Por espaço'], a:0, why:'for (inicialização; condição; incremento).'},
    {t:'order', q:'Ordene a execução de um for.', l:['Inicialização','Testar a condição','Executar os comandos','Executar o incremento','Testar a condição novamente','Condição falsa: sair do laço'], why:'A inicialização acontece uma vez; depois o ciclo é condição, comandos e incremento.'},
    {t:'bug', q:'Qual linha impede o programa de compilar?', code:['int soma = 0;','For (int i = 0; i < 5; i++)','  soma += i;'], a:1, why:'O comando é for, em minúsculas.'},
    FOR_GEN, FOR_GEN, FOR_GEN, FORN_GEN, FORN_GEN, FORACC_GEN, FORACC_GEN
    ]},
  { title:'Estudo de caso: tabuada com for', open:true,
    lesson:`<p>O mesmo problema da aula anterior, agora com o controle todo na linha do <b>for</b>. Versão <b>corrigida</b>:</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int multiplicador, resultado, num;
    printf("Tabuada de qual numero: ");
    scanf("%d", &amp;num);
    for (multiplicador = 0; multiplicador &lt;= 10; multiplicador++) {
        resultado = num * multiplicador;
        printf("%d x %d = %d\\n", num, multiplicador, resultado);
    }
    return 0;
}</pre>
    <div class="note"><b>Erro grave do Quadro 1:</b> <code>for(multiplicador=10; multiplicador&lt;10; ...)</code> começa em 10 e testa 10 &lt; 10, que já é <b>falso</b>: o laço <b>nunca executa</b> e nada aparece na tela. O correto é começar em 0 (ou 1) e usar <code>&lt;= 10</code>. O texto também diz que o fluxo se repete "até que ela seja verdadeira": é até a condição ficar <b>falsa</b>. E o <code>printf("%d")</code> sem espaço grudaria os números.</div>`,
    ch:[
    {t:'choice', q:'O que o código do Quadro 1, exatamente como está impresso, mostra para num = 5?', o:['Nada: a condição 10 < 10 já é falsa','A tabuada de 0 a 10','Só 50','Loop infinito'], a:0, why:'O laço não executa nenhuma vez.'},
    {t:'bug', q:'Qual linha faz o laço nunca executar?', code:['int m, r, num = 5;','for (m = 10; m < 10; m++) {','  r = num * m;','  printf("%d\\n", r);','}'], a:1, why:'Começando em 10, a condição m < 10 é falsa de início. Use m = 0; m <= 10.'},
    {t:'num', q:'Com for (multiplicador = 0; multiplicador <= 10; multiplicador++), quantas linhas a tabuada mostra?', ans:11, hint:'De 0 até 10.', why:'0, 1, ..., 10: 11 voltas.'},
    {t:'choice', q:'Qual while é equivalente a for (i = 0; i < 3; i++) corpo;?', o:['i = 0; while (i < 3) { corpo; i++; }','while (i = 0; i < 3) { corpo; }','i = 0; do { corpo; } while (i = 3);','i = 0; while (i < 3) { corpo; }'], a:0, why:'Inicialização antes, condição no while e incremento no fim do bloco. A última opção nunca incrementa.'},
    {t:'order', q:'Ordene as linhas do programa da tabuada com for.', l:['int multiplicador, resultado, num;','scanf("%d", &num);','for (multiplicador = 0; multiplicador <= 10; multiplicador++) {','resultado = num * multiplicador;','printf("%d\\n", resultado);','}','return 0;'], why:'Declarar, ler, abrir o laço, calcular, mostrar, fechar.'},
    FOR_GEN, FOR_GEN, FORN_GEN, FORN_GEN
    ]},
  { title:'for aninhado: um laço dentro do outro', open:true,
    lesson:`<p>Para imprimir a tabuada de 1 a 5, repetir o mesmo bloco cinco vezes seria <b>repetir código</b> (má prática). Colocamos um for <b>dentro de outro</b>:</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int multi, num;
    for (num = 1; num &lt;= 5; num++) {          // externo: qual tabuada
        for (multi = 1; multi &lt;= 10; multi++) { // interno: calcula a linha
            printf("%d ", num * multi);
        }
        printf("\\n");                          // pula a linha
    }
    return 0;
}</pre>
    <pre>1 2 3 4 5 6 7 8 9 10
2 4 6 8 10 12 14 16 18 20
3 6 9 12 15 18 21 24 27 30
4 8 12 16 20 24 28 32 36 40
5 10 15 20 25 30 35 40 45 50</pre>
    <p>A <b>cada volta do externo</b>, o interno roda <b>inteiro</b>. O <code>printf("\\n")</code> fica dentro do externo e fora do interno. Aninhamento é muito usado com <b>matrizes</b>.</p>`,
    ch:[
    {t:'choice', q:'No Quadro 2, o que o for externo controla?', o:['A variável num: qual tabuada (1 a 5)','A multiplicação dentro da linha','A quebra de linha apenas','O número digitado'], a:0, why:'num vai de 1 a 5; multi percorre cada linha.'},
    {t:'num', q:'Quantas vezes o printf de num*multi é executado no Quadro 2?', ans:50, hint:'5 voltas externas × 10 internas.', why:'5 × 10 = 50.'},
    {t:'num', q:'E quantas vezes o printf("\\n") é executado no Quadro 2?', ans:5, hint:'Uma vez por volta do laço externo.', why:'Está no laço externo: 5 vezes.'},
    {t:'choice', q:'O que acontece se o printf("\\n") ficar dentro do for interno?', o:['Cada número sai em uma linha própria','Nada muda','Os números ficam todos em uma linha','Erro de compilação'], a:0, why:'A quebra aconteceria a cada número, e não ao fim da tabuada.'},
    {t:'choice', q:'Para imprimir a tabuada de 1 a 10, o que mudar?', o:['A condição do for externo para num <= 10','Copiar o laço mais cinco vezes','A condição do interno para multi <= 1','Remover o laço externo'], a:0, why:'Esse é o ganho do aninhamento: basta alterar o limite.'},
    NEST_GEN, NEST_GEN, NEST_GEN, NESTOUT_GEN, NESTOUT_GEN, NESTOUT_GEN
    ]},
  { title:'for com duas variáveis, decremento e vírgula', open:true,
    lesson:`<p>O for aceita <b>mais de uma variável</b> (separadas por vírgula) e <b>decremento</b>. Neste programa x vai de 10 a 0 enquanto y vai de 0 a 10:</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    for (int x = 10, y = 0; x &gt;= 0 &amp;&amp; y &lt;= 10; x--, y++) {
        printf("x = %d, y = %d\\n", x, y);
    }
    return 0;
}</pre>
    <p>Variáveis declaradas na inicialização <b>só existem dentro do for</b>. No incremento pode haver qualquer operação aritmética (não só ++ e --).</p>
    <div class="note"><b>Erro importante do Quadro 3:</b> a condição impressa é <code>x &gt;= 0, y &lt;= 10</code> (com <b>vírgula</b>). O texto diz que as duas precisam ser verdadeiras, mas isso é <b>falso</b>: com vírgula, o C avalia as duas e usa <b>somente a última</b>. Para exigir as duas, use <code>&amp;&amp;</code>. No exemplo o resultado coincide por sorte, porque as duas ficam falsas na mesma volta. Teste com <code>x &gt;= 5, y &lt;= 10</code>: o laço continua até x chegar a 0. Falta também <code>#include &lt;stdio.h&gt;</code>.</div>`,
    ch:[
    {t:'choice', q:'Na condição de um for, x >= 0, y <= 10 (com vírgula) significa...', o:['Só a última expressão (y <= 10) decide se o laço continua','As duas precisam ser verdadeiras','Basta uma ser verdadeira','Erro de compilação'], a:0, why:'O operador vírgula descarta o resultado da primeira. Use && para exigir as duas.'},
    {t:'choice', q:'Como escrever "as duas condições verdadeiras ao mesmo tempo"?', o:['x >= 0 && y <= 10','x >= 0, y <= 10','x >= 0; y <= 10','x >= 0 || y <= 10'], a:0, why:'&& é a conjunção. || bastaria uma.'},
    {t:'choice', q:'Uma variável declarada em for (int i = 0; ...) existe...', o:['Somente dentro do for','Em todo o programa','Depois do for também','Só na biblioteca'], a:0, why:'O escopo dela é o próprio laço.'},
    {t:'choice', q:'No Quadro 3 corrigido, qual é a primeira linha impressa?', o:['x = 10, y = 0','x = 0, y = 10','x = 9, y = 1','x = 10, y = 10'], a:0, why:'Antes do primeiro incremento, x = 10 e y = 0.'},
    {t:'num', q:'Quantas linhas o Quadro 3 corrigido imprime?', ans:11, hint:'y vai de 0 a 10.', why:'11 pares, de (10, 0) até (0, 10).'},
    {t:'bug', q:'Qual linha tem o erro de lógica?', code:['int n = 0;','for (int x = 10, y = 0; x >= 5, y <= 10; x--, y++)','  n++;'], a:1, why:'A intenção de parar em x < 5 falha: a vírgula ignora x >= 5. Use &&.'},
    VIRG_GEN, VIRG_GEN, VIRG_GEN, VIRG_GEN, FOR_GEN, FOR_GEN
    ]},
  { title:'Fatorial com for', open:true,
    lesson:`<p>O <b>fatorial</b> de n é n × (n−1) × ... × 1. Exemplo: 5! = 5×4×3×2×1 = <b>120</b>. E 0! = 1.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int n;
    unsigned long long fatorial = 1;   // começa em 1 (trata 0! = 1)
    printf("Digite um numero inteiro positivo: ");
    scanf("%d", &amp;n);
    if (n &lt; 0) {
        printf("O fatorial nao esta definido para numeros negativos.\\n");
    } else {
        for (int i = 1; i &lt;= n; i++) {
            fatorial *= i;
        }
        printf("O fatorial de %d e %llu\\n", n, fatorial);
    }
    return 0;
}</pre>
    <p><code>fatorial</code> é um <b>acumulador de produto</b>. Se n = 0 o for não executa e o valor continua 1. O <code>%llu</code> mostra um unsigned long long.</p>
    <div class="note"><b>Observações sobre o Quadro 4:</b> falta <code>#include &lt;stdio.h&gt;</code>; o título fala em "estrutura condicional composta" (é um exemplo de for); e mesmo o <code>unsigned long long</code> tem limite: cabe até <b>20!</b>. A partir de 21 o resultado sai <b>errado</b> sem nenhum aviso.</div>`,
    ch:[
    {t:'num', q:'Quanto é 5! ?', ans:120, hint:'5 × 4 × 3 × 2 × 1.', why:'5! = 120.'},
    {t:'choice', q:'Por que fatorial é inicializada com 1?', o:['Porque é um produto (0 zeraria tudo) e assim 0! já vale 1','Porque o for começa em 0','Porque o scanf exige','Para pular a primeira volta'], a:0, why:'Qualquer coisa multiplicada por 0 daria 0.'},
    {t:'choice', q:'O que acontece quando o usuário digita 0?', o:['O for não executa e o programa mostra 1','O programa mostra 0','Mostra a mensagem de número negativo','Loop infinito'], a:0, why:'1 <= 0 é falso; fatorial continua 1.'},
    {t:'choice', q:'Qual código de controle mostra um unsigned long long?', o:['%llu','%d','%f','%c'], a:0, why:'%llu = unsigned long long.'},
    {t:'choice', q:'O que acontece ao calcular 21! nesse programa?', o:['O número não cabe no tipo e o resultado sai errado','O programa calcula corretamente','O compilador impede','Mostra "infinito"'], a:0, why:'O maior fatorial que cabe em 64 bits sem sinal é 20!.'},
    {t:'bug', q:'Qual linha faz o resultado ser sempre 0?', code:['unsigned long long fatorial = 1;','for (int i = 0; i <= n; i++) {','  fatorial *= i;','}'], a:1, why:'Começando em i = 0, a primeira multiplicação é por zero.'},
    FAT_GEN, FAT_GEN, FAT_GEN, FAT_GEN, FORACC_GEN
    ]},
  { title:'Estudo de caso: triângulo de asteriscos', open:true,
    lesson:`<p><b>Desafio:</b> o aluno informa o número de linhas e o programa desenha um triângulo.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int linhas, espacos, asteriscos;
    printf("Digite o numero de linhas do triangulo: ");
    scanf("%d", &amp;linhas);
    for (int i = 1; i &lt;= linhas; i++) {
        for (espacos = 1; espacos &lt;= linhas - i; espacos++) {
            printf(" ");
        }
        for (asteriscos = 1; asteriscos &lt;= 2 * i - 1; asteriscos++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}</pre>
    <pre>linhas = 4      i   espaços (linhas−i)   asteriscos (2·i−1)
   *            1          3                    1
  ***           2          2                    3
 *****          3          1                    5
*******         4          0                    7</pre>
    <p>O laço externo cuida das <b>linhas</b>; o 1º interno imprime os <b>espaços</b> e o 2º, os <b>asteriscos</b>.</p>`,
    ch:[
    {t:'choice', q:'Quantos laços for internos o programa usa, e para quê?', o:['Dois: um para os espaços e outro para os asteriscos','Um só, para tudo','Três: linhas, colunas e cor','Nenhum'], a:0, why:'Primeiro os espaços, depois os asteriscos, e então a quebra de linha.'},
    {t:'choice', q:'O que acontece se os laços internos trocarem de ordem (asteriscos antes dos espaços)?', o:['Os asteriscos ficam alinhados à esquerda, com espaços sobrando depois','O triângulo fica igual','Dá erro de compilação','Nada é impresso'], a:0, why:'Os espaços precisam vir antes para empurrar os asteriscos para o centro.'},
    {t:'order', q:'Ordene o que acontece em cada linha do triângulo.', l:['O for externo define o número da linha (i)','Imprimir linhas - i espaços','Imprimir 2 * i - 1 asteriscos','Pular a linha com \\n','Incrementar i'], why:'Espaços, asteriscos, quebra de linha e próxima volta.'},
    {t:'bug', q:'Qual linha faz o desenho sair torto, com um asterisco par em cada linha?', code:['for (espacos = 1; espacos <= linhas - i; espacos++)','  printf(" ");','for (asteriscos = 1; asteriscos <= 2 * i; asteriscos++)','  printf("*");'], a:2, why:'O correto é 2 * i - 1 (1, 3, 5, 7...).'},
    TRIOUT_GEN, TRIOUT_GEN, TRIOUT_GEN, TRIN_GEN, TRIN_GEN, TRIN_GEN
    ]},
  { title:'Arena: laço for', open:true, draw:12, ch:[ FOR_GEN, FOR_GEN, FORN_GEN, FORN_GEN, FORACC_GEN, NEST_GEN, NEST_GEN, NESTOUT_GEN, VIRG_GEN, VIRG_GEN, FAT_GEN, TRIOUT_GEN, TRIN_GEN, WHILE_GEN, DOWHILE_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> do laço for: contagens, aninhados, vírgula, fatorial e triângulo, com uma revisão de while.</p>
    <div class="note">Lembrete: inicialização (1 vez) → condição → comandos → incremento → condição...</div>`},
  { title:'break: interromper o laço', grp:'Controle de repetição: break, continue e goto (Unidade 2 / Aula 4)', open:true,
    lesson:`<p>O <b>break</b> encerra imediatamente um laço (<code>for</code>, <code>while</code>, <code>do-while</code>) ou um <code>switch</code>. Só pode ser usado dentro dessas construções.</p>
    <ul><li><b>Em um laço:</b> a repetição para na hora e o programa continua na instrução <b>depois do laço</b>.</li><li><b>No switch:</b> sai do bloco; sem break, a execução continua nos cases seguintes.</li></ul>
    <p><b>Jogo do número secreto:</b> <code>while (1)</code> é um laço infinito de propósito; o <code>break</code> sai quando o usuário acerta.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int numero_secreto = 7;
    int tentativa;
    printf("Adivinhe o numero secreto!\\n");
    while (1) {                       // laco infinito
        printf("Insira um numero: ");
        if (scanf("%d", &amp;tentativa) != 1)
            break;                    // sai se nao for um numero
        if (tentativa == numero_secreto) {
            printf("Parabens! Voce adivinhou o numero secreto.\\n");
            break;                    // sai do laco ao acertar
        } else {
            printf("Tente novamente!\\n");
        }
    }
    return 0;
}</pre>
    <div class="note"><b>Detalhes:</b> em laços aninhados, o break sai <b>somente do laço onde está</b>. A linha com <code>scanf(...) != 1</code> é um reforço: sem ela, digitar uma letra deixaria o laço girando sem parar.</div>`,
    ch:[
    {t:'choice', q:'O que o break faz dentro de um laço?', o:['Encerra o laço e segue para a instrução depois dele','Pula só para a próxima volta','Encerra o programa','Reinicia o laço'], a:0, why:'break interrompe o laço imediatamente.'},
    {t:'choice', q:'Onde o break pode ser usado?', o:['Dentro de for, while, do-while ou switch','Em qualquer linha do programa','Somente dentro de if fora de laço','Somente na main'], a:0, why:'Ele precisa de um laço ou switch para sair.'},
    {t:'choice', q:'Por que o jogo usa while (1)?', o:['Para repetir sem limite até o break, quando o usuário acertar','Para repetir uma única vez','Porque 1 é o número secreto','Para dar erro'], a:0, why:'1 é sempre verdadeiro; a saída fica por conta do break.'},
    {t:'choice', q:'Em dois laços aninhados, um break no interno...', o:['Sai apenas do laço interno','Sai dos dois laços','Encerra o programa','Não faz nada'], a:0, why:'O break vale para o laço (ou switch) mais interno que o contém.'},
    {t:'bug', q:'Qual linha faz o jogo nunca terminar, mesmo acertando?', code:['while (1) {','  scanf("%d", &t);','  if (t == 7) printf("Acertou");','}'], a:2, why:'Falta o break depois da mensagem: if (t == 7) { printf("Acertou"); break; }'},
    BRK_GEN, BRK_GEN, BRK_GEN, NESTB_GEN, NESTB_GEN, ADIV_GEN, ADIV_GEN
    ]},
  { title:'continue: pular para a próxima volta', open:true,
    lesson:`<p>O <b>continue</b> pula o <b>restante das instruções da volta atual</b> e vai para a <b>próxima iteração</b>. O laço <b>não</b> é encerrado.</p>
    <table class="tt"><tr><th></th><th>break</th><th>continue</th></tr><tr><td>O que faz</td><td>encerra o laço</td><td>pula o resto da volta</td></tr><tr><td>O laço continua?</td><td>não</td><td>sim</td></tr><tr><td>Uso típico</td><td>achou o que queria</td><td>filtrar valores</td></tr></table>
    <p><b>Quadro 2:</b> mostrar só os ímpares de 1 a 20.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    for (int i = 1; i &lt;= 20; i++) {
        if (i % 2 == 0) {
            continue;          // pula os pares
        }
        printf("%d ", i);
    }
    return 0;
}</pre>
    <pre>Saída: 1 3 5 7 9 11 13 15 17 19</pre>
    <div class="note"><b>Armadilha no while:</b> no <code>for</code>, o continue ainda executa o incremento. No <code>while</code>, se o <code>i++</code> estiver <b>depois</b> do continue, ele é pulado e o laço pode ficar <b>infinito</b>.</div>`,
    ch:[
    {t:'choice', q:'Qual é a diferença entre break e continue?', o:['break encerra o laço; continue pula para a próxima volta','São iguais','continue encerra o laço; break pula','Os dois encerram o programa'], a:0, why:'Só o break termina a repetição.'},
    {t:'choice', q:'O que o Quadro 2 mostra?', o:['Os números ímpares de 1 a 19','Os pares de 2 a 20','Todos de 1 a 20','Só o número 1'], a:0, why:'Quando i é par, o continue pula o printf.'},
    {t:'num', q:'Quantos números o Quadro 2 imprime?', ans:10, hint:'Ímpares entre 1 e 20.', why:'1, 3, 5, ..., 19: dez números.'},
    {t:'choice', q:'Em um for, depois de um continue, o que é executado primeiro?', o:['O incremento, e depois o teste da condição','A inicialização','O restante do bloco','Nada: o laço acaba'], a:0, why:'O continue salta para o fim da volta: incremento e novo teste.'},
    {t:'bug', q:'Qual linha cria o risco de loop infinito?', code:['int i = 0;','while (i < 10) {','  if (i == 3) continue;','  i++;','}'], a:2, why:'Quando i = 3, o continue pula o i++ e i nunca mais muda.'},
    CONT_GEN, CONT_GEN, CONT_GEN, CWHILE_GEN, CWHILE_GEN, CWHILE_GEN
    ]},
  { title:'break e continue juntos', open:true,
    lesson:`<p>Em um mesmo laço é comum usar os dois: o <b>continue</b> filtra o que não interessa e o <b>break</b> encerra quando o objetivo foi alcançado.</p>
    <pre>for (int i = 1; i &lt;= 12; i++) {
    if (i % 3 == 0)
        continue;        // ignora múltiplos de 3
    if (i &gt; 7)
        break;           // para depois do 7
    printf("%d ", i);    // 1 2 4 5 7
}</pre>
    <p><b>Como resolver:</b> faça o teste de mesa, uma volta de cada vez, e leia as instruções <b>na ordem</b>: o que vem antes do continue ou do break ainda é executado.</p>`,
    ch:[
    {t:'choice', q:'No exemplo da lição, por que o 8 não é impresso?', o:['Porque 8 > 7 dispara o break antes do printf','Porque 8 é múltiplo de 3','Porque o for para no 7 pela condição','Porque o continue pula o 8'], a:0, why:'8 % 3 != 0, então chega ao teste i > 7 e o break encerra.'},
    {t:'choice', q:'Instruções que estão ANTES de um break, na mesma volta, são executadas?', o:['Sim, elas já rodaram quando o break é alcançado','Não, nunca','Só se houver continue','Só no while'], a:0, why:'O código roda de cima para baixo até encontrar o break.'},
    BC_GEN, BC_GEN, BC_GEN, BCSOMA_GEN, BCSOMA_GEN, BCSOMA_GEN, BRK_GEN, CONT_GEN
    ]},
  { title:'goto e rótulos', open:true,
    lesson:`<p>O <b>goto</b> faz um <b>desvio não estruturado</b>: salta para um ponto marcado por um <b>rótulo</b>.</p>
    <pre>goto meu_rotulo;     // salta (termina com ;)
// ...
meu_rotulo:          // o rótulo (com dois pontos)</pre>
    <ul><li>É <b>desencorajado</b> na maioria dos casos: pode causar código confuso, loops infinitos e saídas inesperadas.</li><li>Prefira <code>if</code>, <code>else</code>, <code>while</code>, <code>for</code> e funções.</li></ul>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int numero;
    printf("Insira um numero positivo: ");
    scanf("%d", &amp;numero);
    if (numero &lt;= 0) {
        goto erro;
    }
    printf("Numero valido: %d\\n", numero);
    return 0;
erro:
    printf("Erro: Numero invalido.\\n");
    return 1;
}</pre>
    <pre>A mesma lógica, mais clara, com if-else:
if (numero &gt; 0)  printf("Numero valido: %d\\n", numero);
else             printf("Erro: Numero invalido.\\n");</pre>
    <div class="note"><b>Erros e ajustes do material:</b><br>
    • O texto diz que o goto é seguido por um rótulo "seguido por dois pontos": o correto é <code>goto rotulo;</code> (ponto e vírgula). Os dois pontos ficam <b>onde o rótulo é definido</b>.<br>
    • Ele não é limitado ao "mesmo bloco": pode saltar para qualquer rótulo <b>da mesma função</b>, e não para fora dela.<br>
    • No Quadro 3 o caminho de erro termina com <code>return 0</code>, que indica sucesso. Em caso de erro, use um valor diferente de 0 (acima, <code>return 1</code>).</div>`,
    ch:[
    {t:'choice', q:'Qual é a sintaxe correta?', o:['goto fim;  ...  fim:','goto fim:  ...  fim;','go to (fim);','goto = fim;'], a:0, why:'O comando termina com ; e o rótulo é definido com dois pontos.'},
    {t:'choice', q:'Até onde um goto pode saltar?', o:['Para um rótulo dentro da mesma função','Para qualquer arquivo','Para outra função','Só para a linha seguinte'], a:0, why:'O rótulo precisa estar na mesma função.'},
    {t:'choice', q:'Por que o uso de goto é desencorajado?', o:['Torna o fluxo difícil de entender e manter','É proibido pelo compilador','Só funciona no Windows','Não permite rótulos'], a:0, why:'Desvios livres geram código confuso; estruturas como if e for são mais claras.'},
    {t:'choice', q:'O que substitui melhor o goto do Quadro 3?', o:['Um if-else','Um switch sem case','Um laço infinito','Uma constante'], a:0, why:'São só dois caminhos: if-else resolve.'},
    {t:'choice', q:'Por que return 1 é melhor no caminho de erro?', o:['0 indica sucesso; um valor diferente de 0 avisa que houve erro','1 deixa o programa mais rápido','O C exige 1 depois de goto','Porque numero vale 1'], a:0, why:'Convenção: main retorna 0 quando tudo deu certo.'},
    {t:'bug', q:'Qual linha tem erro de sintaxe?', code:['if (n <= 0) {','  goto erro:','}','erro: printf("Erro");'], a:1, why:'Depois de goto erro vai ponto e vírgula, não dois pontos.'},
    GOTO_GEN, GOTO_GEN, GOTO_GEN, GOLOOP_GEN, GOLOOP_GEN, GOLOOP_GEN
    ]},
  { title:'Estudo de caso: matrículas por disciplina', open:true,
    lesson:`<p><b>Desafio:</b> o administrador informa o número de disciplinas e os alunos de cada uma. Número inválido é ignorado (<code>continue</code>); ao atingir o limite, a contagem para (<code>break</code>). Versão <b>corrigida</b>:</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int total_disciplinas, limite_alunos = 100, total_alunos = 0, contadas = 0;
    printf("Sistema de contagem de alunos matriculados!\\n");
    printf("Insira o numero de disciplinas disponiveis: ");
    scanf("%d", &amp;total_disciplinas);

    for (int i = 1; i &lt;= total_disciplinas; i++) {
        int alunos_matriculados;
        printf("Insira o numero de alunos matriculados na disciplina %d: ", i);
        if (scanf("%d", &amp;alunos_matriculados) != 1)
            break;
        if (alunos_matriculados &lt; 0) {
            printf("Numero de alunos invalido. Tente novamente.\\n");
            i--;                // volta para a mesma disciplina
            continue;
        }
        total_alunos += alunos_matriculados;
        contadas++;
        if (total_alunos &gt;= limite_alunos) {
            printf("Limite de alunos atingido. Encerrando contagem de disciplinas.\\n");
            break;
        }
    }
    printf("Total de disciplinas contadas: %d\\n", contadas);
    printf("Total de alunos matriculados: %d\\n", total_alunos);
    return 0;
}</pre>
    <p><b>O truque do <code>i--</code>:</b> o continue vai para o <code>i++</code>; como antes fizemos <code>i--</code>, o i fica igual e a mesma disciplina é perguntada de novo.</p>
    <div class="note"><b>Erros do Quadro 4:</b><br>
    • Falta <code>#include &lt;stdio.h&gt;</code> (o programa não compila) e <code>string.h</code> não é usada.<br>
    • O final mostra <code>total_disciplinas</code> (o número informado) como "disciplinas contadas". Informando 5 disciplinas e digitando 60 e 50, aparece <b>5</b>, mas só <b>2</b> foram contadas. Use um contador (<code>contadas</code>).<br>
    • O limite é verificado <b>depois</b> de somar, então o total pode passar de 100 (no exemplo, 110). Se o limite não puder ser ultrapassado, teste antes de somar.</div>`,
    ch:[
    {t:'choice', q:'Para que serve o continue neste programa?', o:['Ignorar um número inválido e perguntar de novo','Encerrar quando chega ao limite','Somar os alunos','Mostrar o total'], a:0, why:'Número negativo: avisa, faz i-- e continue.'},
    {t:'choice', q:'Para que serve o break?', o:['Parar a contagem quando o limite de alunos é atingido','Pular um número negativo','Reiniciar o programa','Ler o próximo número'], a:0, why:'Atingiu 100 ou mais: sai do for.'},
    {t:'choice', q:'Por que se faz i-- antes do continue?', o:['Para o i++ do for devolver o mesmo número de disciplina','Para pular duas disciplinas','Para encerrar o laço','Para diminuir os alunos'], a:0, why:'i-- seguido de i++ mantém o valor.'},
    {t:'choice', q:'No código do material, 5 disciplinas e entradas 60 e 50 mostram quantas "disciplinas contadas"?', o:['5 (errado: só 2 foram contadas)','2','1','0'], a:0, why:'Ele imprime total_disciplinas, não um contador.'},
    {t:'num', q:'Com as entradas 60 e 50 (limite 100), qual é o total de alunos somados?', ans:110, hint:'A soma é feita antes de testar o limite.', why:'60 + 50 = 110: passa de 100 e dispara o break.'},
    {t:'order', q:'Ordene o que o laço faz para um número válido que atinge o limite.', l:['Ler o número de alunos','Testar se é negativo (não é)','Somar ao total e contar a disciplina','Testar se o total atingiu o limite','Executar o break'], why:'Leitura, validação, soma, teste do limite e saída.'},
    MATR_GEN, MATR_GEN, MATR_GEN, MATR_GEN, MATR_GEN
    ]},
  { title:'Arena: controle de repetição', open:true, draw:12, ch:[ BRK_GEN, BRK_GEN, CONT_GEN, CONT_GEN, BC_GEN, BC_GEN, BCSOMA_GEN, NESTB_GEN, CWHILE_GEN, ADIV_GEN, GOTO_GEN, GOLOOP_GEN, MATR_GEN, MATR_GEN, FORN_GEN, WHILE_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de controle de repetição: break, continue, goto e as matrículas, com revisão de for e while.</p>
    <div class="note">Lembrete: break encerra o laço; continue pula só a volta atual.</div>`},
  { title:'Revisão: decisão e repetição', grp:'Fechamento da Unidade 2 (Aula 5)', open:true, draw:12,
    lesson:`<p><b>Competência da unidade:</b> conhecer os elementos do desenvolvimento de algoritmos e programação estruturada, com condicionais e laços em C.</p>
    <table class="tt"><tr><th>Comando</th><th>Para que serve</th></tr>
    <tr><td>if / else</td><td>decidir entre caminhos por uma condição</td></tr><tr><td>switch-case</td><td>escolher entre valores exatos</td></tr>
    <tr><td>while</td><td>repetir enquanto a condição for verdadeira (testa antes)</td></tr><tr><td>do-while</td><td>repetir testando depois: roda ao menos uma vez</td></tr>
    <tr><td>for</td><td>repetições contadas: início, condição e atualização juntos</td></tr>
    <tr><td>break</td><td>interromper o laço</td></tr><tr><td>continue</td><td>pular para a próxima volta</td></tr><tr><td>goto</td><td>saltar para um rótulo (usar com cautela)</td></tr></table>
    <div class="note"><b>Reflita (respostas):</b><br>
    • O <b>for</b> é chamado de determinístico porque o número de repetições costuma ser definido e controlado na própria instrução (início, condição e atualização). No <b>while</b> e no <b>do-while</b> a parada depende de uma condição que pode mudar de forma imprevisível, como a resposta do usuário.<br>
    • Uso indevido de <b>break/continue/goto</b> cria várias saídas e saltos, dificulta ler, testar e manter o código e pode gerar loops infinitos. Para usar bem: laços curtos, um motivo claro para cada break ou continue, comentários quando necessário, preferir condições estruturadas, evitar goto e testar os casos de saída.</div>`,
    ch:[
    {t:'choice', q:'Qual estrutura é mais indicada quando se sabe o número de repetições?', o:['for','do-while','switch','goto'], a:0, why:'O for concentra início, condição e atualização.'},
    {t:'choice', q:'Qual laço garante pelo menos uma execução do bloco?', o:['do-while','while','for com condição falsa','if'], a:0, why:'O teste é feito no final.'},
    {t:'choice', q:'Qual estrutura escolhe entre valores exatos de uma variável?', o:['switch-case','while','for','continue'], a:0, why:'switch compara com constantes.'},
    {t:'choice', q:'Qual comando interrompe um laço antes da hora?', o:['break','continue','default','return 0 dentro do printf'], a:0, why:'break sai do laço; continue só pula a volta.'},
    {t:'choice', q:'Qual é um risco do uso indevido de goto?', o:['Código difícil de entender, com saídas inesperadas e loops infinitos','Programa mais lento sempre','Impede o uso de if','Apaga variáveis'], a:0, why:'Saltos livres quebram a estrutura do código.'},
    {t:'choice', q:'Programa que pede a senha até o usuário acertar: qual laço faz mais sentido?', o:['do-while, pois é preciso pedir ao menos uma vez','for de 0 a 0','switch','nenhum laço'], a:0, why:'Primeiro lê, depois testa se repete.'},
    IF_GEN, CHAIN_GEN, SWITCH_GEN, WHILE_GEN, DOWHILE_GEN, FOR_GEN, BRK_GEN, CONT_GEN
    ]},
  { title:'Estudo de caso: sequência de Fibonacci', open:true,
    lesson:`<p><b>Problema:</b> prever o crescimento de uma população de coelhos exibindo os <b>n</b> primeiros termos de Fibonacci: cada termo é a <b>soma dos dois anteriores</b>.</p>
    <pre>N = 5 -&gt; 0 1 1 2 3
N = 8 -&gt; 0 1 1 2 3 5 8 13</pre>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int n;
    int primeiro = 0, segundo = 1, proximo;
    printf("Digite o numero de termos: ");
    scanf("%d", &amp;n);
    printf("Sequencia de Fibonacci ate o termo %d:\\n", n);
    for (int i = 0; i &lt; n; i++) {
        if (i &lt;= 1) {
            proximo = i;                     // os dois primeiros: 0 e 1
        } else {
            proximo = primeiro + segundo;    // soma dos dois anteriores
            primeiro = segundo;              // "anda" uma casa
            segundo = proximo;
        }
        printf("%d ", proximo);
    }
    return 0;
}</pre>
    <pre>Teste de mesa (n = 5)
i  proximo  primeiro  segundo
0     0        0         1
1     1        0         1
2     1        1         1
3     2        1         2
4     3        2         3</pre>
    <div class="note"><b>O código do material está correto</b> para os exemplos. Cuidados: com <code>int</code>, ele vale até <b>n = 47</b>; a partir de 48 o número não cabe e sai errado (testado: apareceu um valor negativo). Para n zero ou negativo, nada é listado: uma validação com if ajudaria. E Fibonacci é um <b>modelo idealizado</b> de crescimento (sem mortes nem limites).</div>`,
    ch:[
    {t:'choice', q:'Como se obtém cada termo a partir do terceiro?', o:['Somando os dois termos anteriores','Dobrando o anterior','Somando 2 ao anterior','Multiplicando os dois anteriores'], a:0, why:'F(n) = F(n−1) + F(n−2).'},
    {t:'choice', q:'Para que serve o if (i <= 1) proximo = i;?', o:['Gerar os dois primeiros termos, 0 e 1','Encerrar o laço','Validar o n','Somar os anteriores'], a:0, why:'Antes de haver dois anteriores, os termos são o próprio i.'},
    {t:'choice', q:'Por que se fazem primeiro = segundo e segundo = proximo?', o:['Para guardar os dois últimos termos para a próxima volta','Para zerar as variáveis','Para imprimir duas vezes','Para parar o for'], a:0, why:'A janela de dois valores avança uma posição.'},
    {t:'choice', q:'O que acontece se a ordem for trocada para segundo = proximo; primeiro = segundo; ?', o:['primeiro recebe o valor novo, o anterior se perde e a sequência sai errada','Nada muda','Erro de compilação','O laço termina antes'], a:0, why:'Atribuindo segundo antes, primeiro copia o valor novo. A ordem correta é primeiro = segundo; e depois segundo = proximo;'},
    {t:'choice', q:'Por que o for é adequado aqui?', o:['Porque se sabe a quantidade de repetições: n termos','Porque o número de voltas é desconhecido','Porque precisa testar no fim','Porque não usa contador'], a:0, why:'São exatamente n voltas.'},
    {t:'num', q:'Qual é o último número exibido para N = 8?', ans:13, hint:'0 1 1 2 3 5 8 ...', why:'0 1 1 2 3 5 8 13.'},
    {t:'order', q:'Ordene as instruções do else, para calcular o próximo termo.', l:['proximo = primeiro + segundo;','primeiro = segundo;','segundo = proximo;'], why:'Calcula, depois avança os dois valores guardados.'},
    FIB_GEN, FIB_GEN, FIB_GEN, FIBT_GEN, FIBT_GEN, FIBV_GEN, FIBV_GEN, FIBS_GEN
    ]},
  { title:'Chefão da Unidade 2: decisão e repetição', open:true, draw:15, ch:[ IF_GEN, IFELSE_GEN, CHAIN_GEN, NOTA_GEN, SWITCH_GEN, DESC_GEN, INSS_GEN, WHILE_GEN, CONTA_GEN, DOWHILE_GEN, INF_GEN, FOR_GEN, FORN_GEN, NEST_GEN, VIRG_GEN, FAT_GEN, TRIOUT_GEN, BRK_GEN, CONT_GEN, BCSOMA_GEN, GOTO_GEN, MATR_GEN, FIB_GEN, FIBV_GEN ],
    lesson:`<p>O chefão sorteia <b>15 desafios</b> de toda a Unidade 2: if, switch, while, do-while, for, break, continue, goto e Fibonacci.</p>
    <div class="note">Revise antes: switch sem break, condição com vírgula no for, divisão entre inteiros e o que vem antes ou depois do break.</div>`},
  { title:'Variáveis compostas e vetores', grp:'Vetores e strings (Unidade 3 / Aula 1)', open:true,
    lesson:`<p>E se você precisasse guardar 15 temperaturas? Criar 15 variáveis é trabalhoso e ruim. A solução são as <b>variáveis compostas</b> (estruturas de dados <b>homogêneas</b>): vários valores, do <b>mesmo tipo</b>, sob <b>um único nome</b>.</p>
    <pre>Variável primitiva  = CASA:   um endereço, um valor      casa1 [ 8 ]
Variável composta   = PRÉDIO: um endereço, vários apartamentos, cada um com um número (o índice)
                              predio1 [ 10 ][ 2 ][ 7 ]</pre>
    <ul><li><b>Homogênea:</b> todos os valores do mesmo tipo (heterogêneas misturam tipos).</li><li><b>Unidimensional:</b> como uma tabela de uma coluna e N linhas. É o <b>vetor</b> (array).</li></ul>
    <pre>&lt;tipo&gt; &lt;nome_do_vetor&gt;[tamanho];

int idade[3];                       // 3 posições, índices 0, 1 e 2
float altura[3] = {1, 1.5, 1.7};    // declarado e inicializado
idade[0] = 10;                      // o índice serve para escrever
printf("%.1f", altura[1]);          // e para ler</pre>
    <ul><li>O <b>índice começa em 0</b>: um vetor de N posições tem índices de <b>0 até N − 1</b>.</li><li>O vetor é <b>estático</b>: o tamanho é definido na criação e não muda. Um int ocupa 4 bytes, então int v[3] ocupa 12.</li><li>Sem valores iniciais, o vetor contém <b>lixo</b> (valores que sobraram na memória).</li><li>Para ler do teclado: <code>scanf("%d", &amp;idade[1]);</code> (o índice diz em qual posição guardar).</li></ul>
    <div class="note"><b>Erros do material:</b><br>
    • <b>Quadro 1:</b> <code>altura</code> é <code>float</code>, mas o printf usa <code>%d</code>. Com isso o resultado sai errado (testado: 0, 0 e 1073741824). Use <code>%f</code> ou <code>%.1f</code>.<br>
    • O texto diz que casa2 armazena <b>−1.5</b>, mas a Figura 1 mostra <b>1.5</b>.<br>
    • Complemento: em uma inicialização <b>parcial</b> (<code>int v[5] = {7, 3};</code>), as posições sem valor ficam com <b>0</b>; o "lixo" só aparece quando não há inicialização nenhuma.</div>`,
    ch:[
    {t:'choice', q:'Por que usar um vetor em vez de 15 variáveis separadas?', o:['Guarda vários valores do mesmo tipo sob um único nome, com código mais curto','Porque ocupa menos que um int','Porque dispensa o tipo','Porque o índice começa em 1'], a:0, why:'Uma estrutura homogênea agrupa os valores e permite percorrê-los com um laço.'},
    {t:'choice', q:'Na analogia, a casa e o prédio representam...', o:['Casa: variável primitiva. Prédio: variável composta, com índices','Casa: vetor. Prédio: int','Os dois são variáveis primitivas','Casa: string. Prédio: constante'], a:0, why:'O prédio tem um endereço e vários apartamentos identificados por números (índices).'},
    {t:'choice', q:'O que é uma estrutura de dados homogênea?', o:['Guarda valores do mesmo tipo primitivo','Guarda valores de tipos diferentes','Guarda só caracteres','Não usa memória'], a:0, why:'Heterogêneas misturam tipos.'},
    {t:'choice', q:'Em int idade[3], quais são os índices válidos?', o:['0, 1 e 2','1, 2 e 3','0, 1, 2 e 3','Qualquer inteiro'], a:0, why:'N posições: índices de 0 até N − 1.'},
    {t:'choice', q:'O que acontece com os valores de int v[4]; se nada for atribuído?', o:['Contêm lixo: valores que sobraram na memória','Valem 0 sempre','Valem 1','O programa não compila'], a:0, why:'O compilador só reserva o espaço, sem colocar valores.'},
    {t:'choice', q:'Qual linha lê um valor do teclado e guarda na 2ª posição do vetor idade?', o:['scanf("%d", &idade[1]);','scanf("%d", &idade[2]);','scanf("%d", idade);','scanf("%d", &idade);'], a:0, why:'O índice da 2ª posição é 1 (começa em 0).'},
    {t:'choice', q:'Qual é o resultado do Quadro 1 como está impresso (printf com %d para float)?', o:['Valores errados: o %d não serve para float','1, 1.5 e 1.7','Erro de compilação','Nada'], a:0, why:'Código de controle incompatível: o correto é %f.'},
    {t:'bug', q:'Qual linha mostra corretamente o segundo elemento do vetor float altura?', code:['float altura[3] = {1, 1.5, 1.7};','printf("%d", altura[1]);','printf("%.1f", altura[1]);','printf("%.1f", altura[2]);'], a:2, why:'Float usa %f (ou %.1f), e o segundo elemento é altura[1].'},
    IDX_GEN, IDX_GEN, IDX_GEN, IDXTAM_GEN, IDXTAM_GEN, INIT_GEN, INIT_GEN
    ]},
  { title:'Vetores e laços de repetição', open:true,
    lesson:`<p>O índice combina perfeitamente com o <b>for</b>: a variável do laço percorre as posições de 0 até N − 1.</p>
    <pre>int v[5], soma = 0;
for (int i = 0; i &lt; 5; i++) {      // ler
    printf("Valor %d: ", i + 1);
    scanf("%d", &amp;v[i]);
}
for (int i = 0; i &lt; 5; i++) {      // somar
    soma += v[i];                   // acumulador
}
printf("Soma = %d\\n", soma);</pre>
    <p><b>Padrões:</b> <b>somar</b> (acumulador), <b>maior</b> (começa em v[0] e compara) e <b>contar</b> (conta os elementos que passam em um teste).</p>
    <div class="note"><b>Cuidado:</b> <code>for (i = 0; i &lt;= 5; i++)</code> em um vetor de 5 posições usa o índice 5, que <b>não existe</b>. C não avisa: lê ou escreve fora do vetor, causando resultados errados.</div>`,
    ch:[
    {t:'choice', q:'Qual condição percorre todas as posições de um vetor de 5 elementos?', o:['i < 5, começando em 0','i <= 5, começando em 0','i < 5, começando em 1','i <= 4, começando em 1'], a:0, why:'Índices 0, 1, 2, 3 e 4.'},
    {t:'choice', q:'O que acontece ao acessar v[5] em int v[5]?', o:['Acessa fora do vetor: valor imprevisível e risco de erro, sem aviso do C','Retorna 0','O compilador impede sempre','Acessa o primeiro elemento'], a:0, why:'C não verifica os limites do vetor.'},
    {t:'choice', q:'Como começar o cálculo do maior valor do vetor?', o:['maior = v[0]; e comparar a partir do índice 1','maior = 0; sempre','maior = v[5];','maior = -1; sempre'], a:0, why:'Começar pelo primeiro elemento funciona mesmo com valores negativos.'},
    {t:'bug', q:'Qual linha lê além do vetor de 5 posições?', code:['int v[5];','for (int i = 0; i <= 5; i++) {','  scanf("%d", &v[i]);','}'], a:1, why:'i <= 5 inclui o índice 5, que não existe. Use i < 5.'},
    SOMAV_GEN, SOMAV_GEN, SOMAV_GEN, SOMAV_GEN, IDX_GEN, IDXTAM_GEN
    ]},
  { title:'Strings: vetores de caracteres', open:true,
    lesson:`<p>Uma palavra é uma sequência de caracteres: um <b>vetor de char</b>, chamado <b>string</b>.</p>
    <pre>char nome[16];
char sobrenome[31] = "Alberto Gomes";
char frase[101] = {"Disciplina de Algoritmos"};
char curto[16] = {'J', 'o', 'a', 'o'};</pre>
    <p>A <b>última posição</b> é reservada para o <b>'\\0'</b> (caractere nulo), que marca o fim da string. Por isso <code>char nome[16]</code> comporta <b>15 caracteres</b> (índices 0 a 14). Uma palavra de L letras precisa de <b>L + 1</b> posições.</p>
    <pre>"Ola" em char s[9]:   s[0]='O'  s[1]='l'  s[2]='a'  s[3]='\\0' ...</pre>
    <p><b>Leitura e impressão:</b></p>
    <pre>scanf("%s", nome);                 // sem &amp; (o nome do vetor já é um endereço)
printf("Nome: %s", nome);
fgets(frase, 101, stdin);          // lê a linha inteira, com espaços</pre>
    <ul><li><b>scanf("%s")</b> para no primeiro espaço: só palavras simples.</li><li><b>fgets(destino, tamanho, stdin)</b> lê a linha inteira. Ele guarda também o <b>Enter (\\n)</b> no final.</li></ul>
    <div class="note"><b>Cuidados (além do material):</b> o <code>scanf("%s")</code> sem limite pode gravar <b>além</b> do vetor se o usuário digitar demais: prefira <code>scanf("%15s", nome)</code>. E <code>fflush(stdin)</code> <b>não</b> é garantido pelo padrão C, apesar de o material usá-lo para "limpar" o teclado; as aspas curvas nas inicializações também não compilam (use aspas retas).</div>`,
    ch:[
    {t:'choice', q:'O que é uma string em C?', o:['Um vetor de caracteres terminado por \'\\0\'','Um tipo primitivo chamado string','Um vetor de float','Uma constante'], a:0, why:'Não existe tipo string: é um vetor de char com o \'\\0\' no final.'},
    {t:'choice', q:'Para que serve o caractere \'\\0\'?', o:['Marcar o fim da string','Pular linha','Representar o número zero na tela','Separar palavras'], a:0, why:'O compilador reserva a última posição para ele.'},
    {t:'choice', q:'Por que o scanf("%s", nome) não leva o &?', o:['O nome do vetor já representa o endereço dele','Porque é um float','Porque o & é proibido','Porque nome é constante'], a:0, why:'Em vetores, o nome já é um endereço.'},
    {t:'choice', q:'Qual função lê uma frase com espaços?', o:['fgets','scanf com %s','printf','strlen'], a:0, why:'scanf("%s") para no primeiro espaço.'},
    {t:'choice', q:'O que o fgets guarda no final da string lida?', o:['A quebra de linha (Enter) digitada','Nada além do texto','Um espaço','O número de caracteres'], a:0, why:'O \\n fica guardado, antes do \'\\0\'.'},
    {t:'choice', q:'Por que fflush(stdin) deve ser evitado?', o:['O padrão C não garante o seu efeito sobre a entrada','Porque apaga o programa','Porque só funciona em Python','Porque é lento'], a:0, why:'É comportamento indefinido; funciona só em alguns compiladores.'},
    {t:'bug', q:'Qual declaração NÃO tem espaço para o \'\\0\' da palavra "casa"?', code:['char a[5] = "casa";','char b[10] = "casa";','char c[4] = "casa";','char d[] = "casa";'], a:2, why:'"casa" tem 4 letras e precisa de 5 posições.'},
    STR_GEN, STR_GEN, STR_GEN, STR_GEN, STRIN_GEN, STRIN_GEN, STRIN_GEN
    ]},
  { title:'Estudo de caso: CPF sem pontos e traço', open:true,
    lesson:`<p><b>Problema:</b> o usuário digita o CPF no formato <code>NNN.NNN.NNN-NN</code> e o programa remove os pontos e o traço, deixando só os 11 dígitos, para facilitar a busca e a indexação. Versão <b>corrigida</b>:</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    char cpf1[15];        // 14 caracteres + '\\0'
    char cpf2[12] = "";   // 11 digitos + '\\0'
    int i, n = 0;

    printf("Digite seu CPF na forma NNN.NNN.NNN-NN: \\n");
    scanf("%14s", cpf1);

    for (i = 0; cpf1[i] != '\\0' &amp;&amp; n &lt; 11; i++) {
        if (cpf1[i] == '.' || cpf1[i] == '-') {
            continue;                 // ignora pontos e traços
        }
        cpf2[n] = cpf1[i];            // guarda só os dígitos
        n++;
    }
    cpf2[n] = '\\0';

    printf("\\nCPF sem formatacao = %s\\n", cpf2);
    return 0;
}</pre>
    <p>Duas variáveis de posição: <b>i</b> percorre o texto original e <b>n</b> controla onde gravar no novo vetor (só avança quando um dígito é guardado).</p>
    <div class="note"><b>Erros do Quadro 2 (testados no compilador):</b><br>
    • <code>char cpf2[11]</code> comporta os 11 dígitos, mas <b>não sobra espaço para o '\\0'</b>. Ao imprimir, o printf não encontra o fim e continua lendo a memória: com 123.456.789-09, saiu <code>12345678909123.456.789-09</code>. O correto é <code>cpf2[12]</code>.<br>
    • O laço usa <code>i &lt; 14</code> fixo: com um texto mais curto, lê lixo. O melhor teste é <code>cpf1[i] != '\\0'</code>.<br>
    • <code>scanf("%s")</code> sem limite pode estourar <code>cpf1</code> se digitarem mais de 14 caracteres. O texto também chama o resultado de "CPF formatado", mas ele é o CPF <b>sem</b> formatação.</div>`,
    ch:[
    {t:'num', q:'Quantos elementos precisa ter o vetor para guardar o CPF formatado (14 caracteres) como string?', ans:15, hint:'14 caracteres + o \'\\0\'.', why:'14 + 1 = 15.'},
    {t:'num', q:'Quantos elementos precisa ter o vetor para guardar o CPF só com dígitos (11) como string?', ans:12, hint:'11 dígitos + o \'\\0\'.', why:'11 + 1 = 12. No material, cpf2[11] ficou curto.'},
    {t:'choice', q:'O que o código do material (cpf2[11]) pode mostrar no printf final?', o:['Os 11 dígitos seguidos de outros caracteres da memória, pois falta o \'\\0\'','Exatamente os 11 dígitos','Erro de compilação','Nada'], a:0, why:'Sem o \'\\0\', o %s continua lendo até achar um zero na memória.'},
    {t:'choice', q:'Para que serve a variável n no programa?', o:['Marcar a posição onde o próximo dígito será gravado em cpf2','Contar os pontos','Guardar o tamanho de cpf1','Controlar o for'], a:0, why:'Só avança quando um dígito é guardado.'},
    {t:'choice', q:'O que o continue faz dentro do for?', o:['Pula a gravação quando o caractere é ponto ou traço','Encerra o laço','Reinicia o programa','Grava o ponto duas vezes'], a:0, why:'Vai direto para o próximo i.'},
    {t:'bug', q:'Qual linha impede o CPF de ser impresso corretamente?', code:['char cpf1[15];','char cpf2[11] = "";','int i, n = 0;','scanf("%s", cpf1);'], a:1, why:'cpf2 precisa de 12 posições: 11 dígitos e o \'\\0\'.'},
    {t:'order', q:'Ordene o que acontece para cada caractere de cpf1.', l:['Ler cpf1[i]','Se for ponto ou traço, ir para o próximo (continue)','Copiar o dígito para cpf2[n]','Incrementar n','Incrementar i'], why:'Testa, copia, avança n e avança i.'},
    REMOVE_GEN, REMOVE_GEN, REMOVE_GEN, REMOVE_GEN
    ]},
  { title:'Arena: vetores e strings', open:true, draw:12, ch:[ IDX_GEN, IDX_GEN, IDXTAM_GEN, IDXTAM_GEN, INIT_GEN, SOMAV_GEN, SOMAV_GEN, STR_GEN, STR_GEN, STRIN_GEN, REMOVE_GEN, REMOVE_GEN, FOR_GEN, FIBV_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de vetores e strings: índices, tamanhos, percursos com for, o '\\0', scanf contra fgets e a limpeza do CPF.</p>
    <div class="note">Lembrete: índices vão de 0 a N − 1, e toda string precisa de uma posição extra para o '\\0'.</div>`},
  { title:'Matrizes: definição e declaração', grp:'Matrizes (Unidade 3 / Aula 2)', open:true,
    lesson:`<p>Uma tabela com linhas e colunas, como as temperaturas mínimas e máximas de 5 dias, é uma <b>matriz</b>: uma variável composta <b>bidimensional</b>. Se um vetor é um conjunto de variáveis, a matriz é um <b>conjunto de vetores</b>: cada linha é um vetor de n números, e a matriz é um vetor de m vetores-linha (<b>m × n</b>: m linhas, n colunas).</p>
    <pre>        coluna 0   coluna 1   coluna 2
linha 0   M[0][0]    M[0][1]    M[0][2]
linha 1   M[1][0]    M[1][1]    M[1][2]
linha 2   M[2][0]    M[2][1]    M[2][2]</pre>
    <pre>&lt;tipo&gt; &lt;nome&gt;[linhas][colunas];

int coordenadas[3][2];                      // 3 linhas, 2 colunas
float temperaturas[5][2];                   // a Tabela 1: 5 dias, mín. e máx.
int valores[3][2] = {{2, 3}, {5, 7}, {9, 11}};   // uma chave por linha

matriz[M][N] = valor;     // M = linha, N = coluna (ambos começam em 0)</pre>
    <p>O total de elementos é <b>linhas × colunas</b> (uma matriz 3×2 guarda 6 valores).</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    float notas[3][2];          // 3 alunos (linhas), 2 bimestres (colunas)
    notas[0][0] = 9.5;  notas[0][1] = 10;     // aluno 1
    notas[1][0] = 4.5;  notas[1][1] = 6.2;    // aluno 2
    notas[2][0] = 7;    notas[2][1] = 8.5;    // aluno 3
    printf("%.1f", notas[2][1]);              // 8.5
    return 0;
}</pre>
    <div class="note"><b>Erros do material (corrigidos):</b><br>
    • <b>Quadro 1:</b> <code>notas[2][1] = 8,5;</code> usa vírgula decimal. Em C isso vira o operador vírgula: a nota guardada é <b>8</b> (testado: 8.0), e o 5 é descartado. Use <code>8.5</code>.<br>
    • <b>Tabela 2:</b> a 3ª linha, 2ª coluna aparece como <code>M[0][0]</code>; deveria ser <code>M[2][1]</code>. E a última posição de uma matriz m × n é <code>M[m−1][n−1]</code> (não M[m][n]).<br>
    • O texto cita as notas do 1º aluno nas "linhas 4 e 5", mas no código estão nas linhas 5 e 6. No exemplo do scanf a matriz se chama <code>nota</code> em vez de <code>notas</code>.</div>`,
    ch:[
    {t:'choice', q:'O que é uma matriz?', o:['Uma variável composta bidimensional: um conjunto de vetores-linha','Um vetor de strings sempre','Uma constante','Um laço de repetição'], a:0, why:'Cada linha é um vetor; a matriz é um vetor de vetores.'},
    {t:'choice', q:'Em float temperaturas[5][2], o que representam o 5 e o 2?', o:['5 linhas e 2 colunas','2 linhas e 5 colunas','O valor dos elementos','Os índices máximos'], a:0, why:'Primeiro as linhas, depois as colunas.'},
    {t:'choice', q:'Qual é o primeiro elemento de uma matriz?', o:['m[0][0]','m[1][1]','m[0][1]','m[1][0]'], a:0, why:'Linhas e colunas começam em 0.'},
    {t:'choice', q:'Qual é o último elemento de uma matriz com 3 linhas e 4 colunas?', o:['m[2][3]','m[3][4]','m[3][3]','m[2][4]'], a:0, why:'Índices vão de 0 a 2 (linhas) e de 0 a 3 (colunas).'},
    {t:'num', q:'Quantos valores guarda int valores[3][2]?', ans:6, hint:'Linhas × colunas.', why:'3 × 2 = 6.'},
    {t:'choice', q:'Em int v[3][2] = {{2, 3}, {5, 7}, {9, 11}};, o que representa cada par de chaves interno?', o:['Uma linha da matriz','Uma coluna da matriz','Um índice','Um comentário'], a:0, why:'{2, 3} é a linha 0, {5, 7} a linha 1 e {9, 11} a linha 2.'},
    {t:'choice', q:'No código do Quadro 1, qual valor fica em notas[2][1] depois de notas[2][1] = 8,5; ?', o:['8 (a vírgula funciona como operador e o 5 é descartado)','8.5','5','13.5'], a:0, why:'O C não usa vírgula decimal.'},
    {t:'bug', q:'Qual linha guarda um valor diferente do pretendido (8.5)?', code:['float notas[3][2];','notas[2][0] = 7;','notas[2][1] = 8,5;','notas[0][0] = 9.5;'], a:2, why:'O decimal em C é com ponto: 8.5.'},
    MIDX_GEN, MIDX_GEN, MIDX_GEN, MSIZE_GEN, MSIZE_GEN, MSIZE_GEN, DEF_GEN
    ]},
  { title:'Matrizes e for aninhado', open:true,
    lesson:`<p>Para percorrer uma matriz usamos <b>dois for aninhados</b>: o de fora escolhe a <b>linha</b> (i) e o de dentro percorre as <b>colunas</b> (j).</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    float notas[3][2];
    for (int i = 0; i &lt; 3; i++) {              // linhas: alunos
        for (int j = 0; j &lt; 2; j++) {          // colunas: notas
            printf("digite a nota %d do aluno %d: ", j + 1, i + 1);
            scanf("%f", &amp;notas[i][j]);
        }
    }
    for (int i = 0; i &lt; 3; i++) {
        for (int j = 0; j &lt; 2; j++) {
            printf("%.1f ", notas[i][j]);
        }
        printf("\\n");                            // pula linha a cada aluno
    }
    return 0;
}</pre>
    <p><b>Padrões:</b> soma de uma <b>linha</b> (fixa i, varia j), soma de uma <b>coluna</b> (fixa j, varia i) e soma de <b>todos</b> os elementos (dois laços).</p>
    <div class="note"><b>Erro do Quadro 2:</b> falta o <b>ponto e vírgula</b> depois de <code>scanf("%f", &amp;notas[i][j])</code>: o programa não compila. As aspas curvas (“ ”) também não funcionam em C.</div>`,
    ch:[
    {t:'choice', q:'Por que se usam dois for para percorrer uma matriz?', o:['Um percorre as linhas e o outro, as colunas de cada linha','Um para ler e outro para escrever','Um para float e outro para int','Porque o C exige'], a:0, why:'Para cada linha (i), o laço interno visita todas as colunas (j).'},
    {t:'num', q:'Quantas vezes o scanf do Quadro 2 é executado (3 alunos × 2 notas)?', ans:6, hint:'Voltas de fora × voltas de dentro.', why:'3 × 2 = 6.'},
    {t:'choice', q:'Para somar apenas a linha 1 de uma matriz, qual índice fica fixo?', o:['O primeiro (linha): m[1][j]','O segundo (coluna): m[i][1]','Nenhum','Os dois'], a:0, why:'Linha fixa e coluna variando.'},
    {t:'choice', q:'Para somar a coluna 2, qual índice fica fixo?', o:['O segundo (coluna): m[i][2]','O primeiro (linha): m[2][j]','Nenhum','Os dois'], a:0, why:'Coluna fixa e linha variando.'},
    {t:'bug', q:'Qual linha não compila?', code:['for (int i = 0; i < 3; i++) {','  for (int j = 0; j < 2; j++) {','    scanf("%f", &notas[i][j])','  }','}'], a:2, why:'Falta o ponto e vírgula no fim do scanf.'},
    {t:'bug', q:'Qual linha lê além da matriz 3×2?', code:['float notas[3][2];','for (int i = 0; i < 3; i++)','  for (int j = 0; j <= 2; j++)','    scanf("%f", &notas[i][j]);'], a:2, why:'j <= 2 usa a coluna 2, que não existe (colunas 0 e 1).'},
    MSUM_GEN, MSUM_GEN, MSUM_GEN, MOUT_GEN, MOUT_GEN, MOUT_GEN, NEST_GEN
    ]},
  { title:'Diagonais de uma matriz', open:true,
    lesson:`<p>Em uma matriz <b>quadrada</b> (mesmo número de linhas e colunas):</p>
    <ul><li><b>Diagonal principal:</b> linha = coluna: <code>m[0][0], m[1][1], m[2][2]</code>.</li><li><b>Diagonal secundária:</b> a linha aumenta e a coluna diminui: <code>m[0][2], m[1][1], m[2][0]</code>.</li></ul>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int matriz[3][3];
    int i, j, sDiagPrinc = 0, sDiagSec = 0;
    for (i = 0; i &lt; 3; i++)
        for (j = 0; j &lt; 3; j++)
            scanf("%d", &amp;matriz[i][j]);
    for (i = 0, j = 2; i &lt; 3 &amp;&amp; j &gt;= 0; i++, j--) {
        sDiagPrinc += matriz[i][i];
        sDiagSec += matriz[i][j];
    }
    printf("Principal: %d\\n", sDiagPrinc);
    printf("Secundaria: %d\\n", sDiagSec);
    return 0;
}</pre>
    <pre>1 2 3
4 5 6      principal: 1 + 5 + 9 = 15      secundária: 3 + 5 + 7 = 15
7 8 9</pre>
    <p>Um único for com <b>duas variáveis de controle</b> (i sobe, j desce) resolve as duas somas.</p>
    <div class="note"><b>Cuidado no Quadro 3:</b> a condição <code>i &lt; 3, j &gt;= 0</code> usa <b>vírgula</b> (como na aula do for): só a última parte, <code>j &gt;= 0</code>, vale. Aqui o resultado coincide, mas o correto é <code>&amp;&amp;</code>. O compilador chega a avisar sobre isso.</div>`,
    ch:[
    {t:'choice', q:'Quais elementos formam a diagonal principal de uma matriz 3×3?', o:['m[0][0], m[1][1], m[2][2]','m[0][2], m[1][1], m[2][0]','m[0][0], m[0][1], m[0][2]','m[0][0], m[1][0], m[2][0]'], a:0, why:'Índice de linha igual ao de coluna.'},
    {t:'choice', q:'Quais elementos formam a diagonal secundária de uma matriz 3×3?', o:['m[0][2], m[1][1], m[2][0]','m[0][0], m[1][1], m[2][2]','m[2][2], m[1][1], m[0][1]','m[0][1], m[1][2], m[2][0]'], a:0, why:'A linha cresce e a coluna diminui.'},
    {t:'choice', q:'Na lição, por que o for tem i e j juntos (i++, j--)?', o:['Porque na secundária a linha aumenta enquanto a coluna diminui','Porque o C exige duas variáveis','Para ler duas matrizes','Para evitar o scanf'], a:0, why:'As duas variáveis andam em sentidos opostos.'},
    {t:'choice', q:'Para as diagonais, a matriz precisa ser...', o:['Quadrada (linhas = colunas)','Retangular 2×3','De floats','Com mais de 10 elementos'], a:0, why:'As diagonais completas existem em matrizes quadradas.'},
    {t:'bug', q:'Qual condição do for tem o erro de lógica da vírgula?', code:['int s = 0;','for (int i = 0, j = 2; i < 3, j >= 0; i++, j--)','  s += m[i][j];'], a:1, why:'Com vírgula, só j >= 0 conta. Use i < 3 && j >= 0.'},
    MSUM_GEN, MSUM_GEN, MSUM_GEN, MIDX_GEN
    ]},
  { title:'Multiplicação de matrizes', open:true,
    lesson:`<p>Só é possível multiplicar <b>A (m×n)</b> por <b>B (p×q)</b> se <b>n = p</b> (colunas de A = linhas de B). O resultado é <b>m×q</b>, e cada elemento é:</p>
    <pre>c[i][j] = a[i][0]·b[0][j] + a[i][1]·b[1][j] + ... (soma sobre k)

A = 1 2      B = 5 6      c[0][0] = 1·5 + 2·7 = 19
    3 4          7 8      c[0][1] = 1·6 + 2·8 = 22
                          c[1][0] = 3·5 + 4·7 = 43     c[1][1] = 3·6 + 4·8 = 50</pre>
    <p>São <b>três for aninhados</b>: i (linhas de A), j (colunas de B) e k (a soma). A variável <code>soma</code> é zerada para cada elemento.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int m, n, p, q, i, j, k, soma = 0;
    scanf("%d %d", &amp;m, &amp;n);
    scanf("%d %d", &amp;p, &amp;q);
    if (n != p) {
        printf("Multiplicacao impossivel.\\n");
        return 0;
    }
    int matriz1[m][n], matriz2[p][q], resultado[m][q];
    for (i = 0; i &lt; m; i++)
        for (j = 0; j &lt; n; j++)
            scanf("%d", &amp;matriz1[i][j]);
    for (i = 0; i &lt; p; i++)
        for (j = 0; j &lt; q; j++)
            scanf("%d", &amp;matriz2[i][j]);
    for (i = 0; i &lt; m; i++) {
        for (j = 0; j &lt; q; j++) {
            for (k = 0; k &lt; p; k++)
                soma += matriz1[i][k] * matriz2[k][j];
            resultado[i][j] = soma;
            soma = 0;
        }
    }
    for (i = 0; i &lt; m; i++) {
        for (j = 0; j &lt; q; j++)
            printf("%d\\t", resultado[i][j]);
        printf("\\n");
    }
    return 0;
}</pre>
    <div class="note"><b>O Quadro 4 funciona</b> (testado com uma 2×3 por uma 3×2, resultado 58, 64, 139, 154). Observações: os vetores com tamanho variável (<code>int matriz1[m][n]</code>) não são aceitos por todos os compiladores, e o programa não valida dimensões zero ou negativas.</div>`,
    ch:[
    {t:'choice', q:'Qual é a condição para multiplicar A (m×n) por B (p×q)?', o:['n = p (colunas de A iguais às linhas de B)','m = p','m = q','n = q'], a:0, why:'Cada linha de A é combinada com uma coluna de B.'},
    {t:'choice', q:'Qual é a dimensão do produto de A (m×n) por B (n×q)?', o:['m × q','n × n','m × n','q × m'], a:0, why:'Linhas de A e colunas de B.'},
    {t:'num', q:'No exemplo A = [[1,2],[3,4]] e B = [[5,6],[7,8]], quanto vale c[1][0]?', ans:43, hint:'Linha 1 de A com coluna 0 de B: 3·5 + 4·7.', why:'3×5 + 4×7 = 15 + 28 = 43.'},
    {t:'choice', q:'Por que soma = 0 é feito depois de cada resultado[i][j]?', o:['Para o próximo elemento começar a soma do zero','Para economizar memória','Para ler a próxima matriz','O C exige'], a:0, why:'Sem zerar, as somas se acumulariam entre elementos.'},
    {t:'choice', q:'Quantos for aninhados fazem o cálculo do produto?', o:['Três: i, j e k','Um','Dois: i e j apenas','Quatro'], a:0, why:'i e j escolhem o elemento; k percorre a soma.'},
    {t:'bug', q:'Qual linha impede o cálculo de ser acumulado corretamente?', code:['for (k = 0; k < p; k++)','  soma += matriz1[i][k] * matriz2[k][j];','resultado[i][j] = soma;','/* soma nunca volta a zero */'], a:3, why:'É preciso soma = 0; antes de calcular o próximo elemento.'},
    MULT_GEN, MULT_GEN, MULT_GEN, MULT_GEN, DIM_GEN, DIM_GEN, DIM_GEN
    ]},
  { title:'Estudo de caso: notas por aluno e #define', open:true,
    lesson:`<p><b>Problema:</b> guardar as notas de alunos por disciplina (<b>linha = aluno</b>, <b>coluna = disciplina</b>) e calcular a média de cada aluno e a média geral.</p>
    <pre>#include &lt;stdio.h&gt;
#define NUM_ALUNOS 3
#define NUM_DISCIPLINAS 3

int main(){
    float notas[NUM_ALUNOS][NUM_DISCIPLINAS] = {{7.5, 8.0, 9.0}, {6.5, 7.0, 8.0}, {8.0, 7.5, 8.5}};
    float mediasAluno[NUM_ALUNOS];
    float mediaGeral, soma = 0;

    for (int i = 0; i &lt; NUM_ALUNOS; i++) {          // média de cada aluno
        float somaAluno = 0;
        for (int j = 0; j &lt; NUM_DISCIPLINAS; j++) {
            somaAluno += notas[i][j];
        }
        mediasAluno[i] = somaAluno / NUM_DISCIPLINAS;
    }
    for (int i = 0; i &lt; NUM_ALUNOS; i++) {          // média geral
        soma += mediasAluno[i];
    }
    mediaGeral = soma / NUM_ALUNOS;

    for (int i = 0; i &lt; NUM_ALUNOS; i++) {
        printf("Media do aluno %d: %.2f\\n", i + 1, mediasAluno[i]);
    }
    printf("Media geral: %.2f\\n", mediaGeral);
    return 0;
}</pre>
    <pre>Media do aluno 1: 8.17
Media do aluno 2: 7.17
Media do aluno 3: 8.00
Media geral: 7.78</pre>
    <p><b>#define:</b> diretiva do <b>pré-processador</b> (não é função da linguagem): antes de compilar, cada ocorrência do nome é trocada pelo valor. Não leva <code>;</code> nem <code>=</code>. Vantagem: mudar o tamanho em <b>um só lugar</b>.</p>
    <div class="note"><b>Observações sobre o Quadro 5:</b> o código funciona, mas há duas variáveis chamadas <code>soma</code>: a de fora e a de dentro do primeiro laço (<code>soma</code> "esconde" a outra). Ficou mais claro acima, com <code>somaAluno</code>. Os comentários dizem "média de cada aluno em cada disciplina", mas o que se calcula é a média de cada <b>aluno</b> (linha). Desafio: calcular também a média de cada <b>disciplina</b> (coluna).</div>`,
    ch:[
    {t:'choice', q:'No programa, o que representa cada linha da matriz notas?', o:['Um aluno','Uma disciplina','Uma média','Um bimestre fixo'], a:0, why:'Linha = aluno; coluna = disciplina.'},
    {t:'num', q:'Quantos elementos tem notas[NUM_ALUNOS][NUM_DISCIPLINAS] com 3 e 3?', ans:9, hint:'Linhas × colunas.', why:'3 × 3 = 9 notas.'},
    {t:'choice', q:'Para que serve a diretiva #define NUM_ALUNOS 3?', o:['Trocar o nome NUM_ALUNOS por 3 antes da compilação, deixando o tamanho em um só lugar','Criar uma função','Ler um valor do teclado','Criar uma variável float'], a:0, why:'É uma constante simbólica tratada pelo pré-processador.'},
    {t:'choice', q:'Por que o somaAluno é zerado dentro do laço externo?', o:['Para cada aluno começar uma soma nova','Para o programa rodar mais rápido','Para ler a próxima nota','Para trocar de matriz'], a:0, why:'A soma de um aluno não pode se misturar com a do outro.'},
    {t:'choice', q:'Qual a soma das notas do aluno 2 (6.5, 7.0 e 8.0), antes da divisão?', o:['21,5','20,5','22,5','7,17'], a:0, why:'6,5 + 7,0 + 8,0 = 21,5; dividido por 3 dá 7,17.'},
    {t:'choice', q:'Qual alteração calcula a média de uma DISCIPLINA (coluna j)?', o:['Somar notas[i][j] variando i e dividir por NUM_ALUNOS','Somar notas[i][j] variando j e dividir por NUM_DISCIPLINAS','Somar a diagonal','Somar todos e dividir por 1'], a:0, why:'Coluna fixa e linhas variando; divide-se pelo número de alunos.'},
    {t:'choice', q:'Qual é o problema de dois "soma" com o mesmo nome em blocos diferentes?', o:['O de dentro esconde o de fora, o que confunde a leitura','O compilador recusa','O valor sai sempre zero','Nenhum, é obrigatório'], a:0, why:'Funciona, mas é fonte de erros. Prefira nomes diferentes.'},
    MEDIA2_GEN, MEDIA2_GEN, MEDIA2_GEN, DEF_GEN, DEF_GEN, MSUM_GEN
    ]},
  { title:'Arena: matrizes', open:true, draw:12, ch:[ MIDX_GEN, MIDX_GEN, MSIZE_GEN, MSIZE_GEN, MSUM_GEN, MSUM_GEN, MSUM_GEN, MOUT_GEN, MULT_GEN, DIM_GEN, DIM_GEN, MEDIA2_GEN, DEF_GEN, NEST_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de matrizes: índices, tamanhos, somas, diagonais, impressão, multiplicação e médias.</p>
    <div class="note">Lembrete: m[linha][coluna], tudo começa em 0; o produto A×B exige colunas de A = linhas de B.</div>`},
  { title:'Structs: o que são e como declarar', grp:'Structs (Unidade 3 / Aula 3)', open:true,
    lesson:`<p>Vetores e matrizes guardam vários valores do <b>mesmo tipo</b> (estruturas <b>homogêneas</b>). Uma <b>struct</b> (registro) agrupa valores de <b>tipos diferentes</b> (estrutura <b>heterogênea</b>): é como um <b>formulário de cadastro</b> com vários campos.</p>
    <pre>struct nome {
    tipo campo1;
    tipo campo2;
};                      // o ; depois da chave é obrigatório</pre>
    <pre>struct Cadastro {
    char cpf[12];       // 11 dígitos + o \\0
    char nome[30];
    int idade;
    char rua[50];
    int numero;
};</pre>
    <p>A struct é declarada <b>antes do main</b> e passa a funcionar como um <b>novo tipo</b>. Só a declaração não guarda nada: você precisa criar uma <b>variável</b> desse tipo.</p>
    <pre>struct Cadastro cliente1;                  // dentro do main

struct Cadastro { ... } cliente1, cliente2;  // ou junto com a definição</pre>
    <p>Os campos de uma mesma struct não podem ter nomes repetidos, mas structs diferentes podem ter campos com o mesmo nome.</p>
    <div class="note"><b>Erros do material:</b><br>
    • <code>char cpf[11]</code> é pequeno: um CPF tem 11 dígitos e a string ainda precisa do <code>\\0</code> no fim. Use <code>cpf[12]</code>.<br>
    • O texto declara <code>cliente1</code> e depois fala da variável "pessoa1". É a mesma ideia, só o nome está trocado.</div>`,
    ch:[
    {t:'choice', q:'Qual é a diferença entre um vetor e uma struct?', o:['O vetor guarda valores do mesmo tipo; a struct pode agrupar tipos diferentes','A struct só guarda números','O vetor tem campos com nomes diferentes','Não há diferença'], a:0, why:'Vetor é homogêneo; struct é heterogênea.'},
    {t:'choice', q:'Qual situação pede uma struct?', o:['Guardar nome, idade e altura de um paciente juntos','Guardar 30 temperaturas inteiras','Repetir uma mensagem 10 vezes','Somar dois números'], a:0, why:'São informações de tipos diferentes sobre a mesma coisa.'},
    {t:'choice', q:'Depois de definir struct Carro { ... }; como se declara uma variável desse tipo (sem typedef)?', o:['struct Carro meuCarro;','Carro struct meuCarro;','meuCarro = struct Carro;','struct meuCarro;'], a:0, why:'Sem typedef, a palavra struct vem antes do nome do tipo.'},
    {t:'choice', q:'Em struct Pet { char nome[20]; int idade; } a, b; o que são a e b?', o:['Duas variáveis do tipo struct Pet','Dois campos da struct','Dois tipos novos','Dois vetores de char'], a:0, why:'Nomes entre a } e o ; são variáveis.'},
    {t:'bug', q:'Qual linha impede o programa de compilar?', code:['struct Pet {','    char nome[20];','    int idade;','}','int main() { return 0; }'], a:3, why:'Falta o ponto e vírgula depois da chave da struct: };'},
    {t:'bug', q:'Qual campo é pequeno demais para o que quer guardar?', code:['struct Pessoa {','    char cpf[11];      // 11 digitos','    char nome[30];','    int idade;','};'], a:1, why:'Falta lugar para o \\0. Precisa ser cpf[12].'},
    SSTR_GEN, SSTR_GEN, SSTR_GEN
    ]},
  { title:'Structs: acessando os campos com o ponto', open:true,
    lesson:`<p>Para ler ou alterar um campo, use o operador <b>ponto</b>: <code>variavel.campo</code>.</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;

struct Aluno {
    int numMat;
    char nome[30];
    char sexo;
    int idade;
};

int main(){
    struct Aluno aluno1;

    aluno1.numMat = 1000;
    strcpy(aluno1.nome, "Joao");     // texto se copia com strcpy
    aluno1.sexo = 'M';               // um caractere: aspas simples
    aluno1.idade = 19;

    printf("Matricula: %d\\n", aluno1.numMat);
    printf("Nome: %s\\n", aluno1.nome);
    printf("Sexo: %c\\n", aluno1.sexo);
    printf("Idade: %d\\n", aluno1.idade);
    return 0;
}</pre>
    <p><b>Lendo do teclado</b>, campo por campo:</p>
    <pre>scanf("%d", &amp;aluno1.numMat);          // número: usa &amp;
fgets(aluno1.nome, 30, stdin);        // texto: vetor de char, sem &amp;</pre>
    <p><b>Inicializando na declaração</b>, na ordem dos campos:</p>
    <pre>struct Aluno aluno2 = {2000, "Maria", 'F', 18};
struct Aluno aluno3 = {3000, "Pedro"};    // sexo e idade ficam zerados</pre>
    <div class="note"><b>Erros do material:</b><br>
    • <code>fgets(aluno1.numMat, 30, stdin)</code> está errado e não compila no gcc atual: <code>numMat</code> é um número. O certo é ler <code>aluno1.nome</code> com fgets.<br>
    • As aspas curvas (“ ” ‘ ’) copiadas do texto não funcionam em C: use <code>" "</code> e <code>' '</code>.<br>
    • A biblioteca é <code>string.h</code> (o texto escreve "strings.h").<br>
    • <code>sexo</code> é um <code>char</code>: quando omitido, vale <code>'\\0'</code> (caractere nulo), e não uma string vazia.</div>`,
    ch:[
    {t:'choice', q:'Qual operador acessa um campo de uma variável struct?', o:['O ponto (.)','A vírgula (,)','Os dois pontos (:)','A cerquilha (#)'], a:0, why:'variavel.campo.'},
    {t:'choice', q:'Por que se usa strcpy(aluno1.nome, "Joao") e não aluno1.nome = "Joao"?', o:['Porque nome é um vetor de char: o texto precisa ser copiado, não atribuído com =','Porque = só funciona com números pares','Porque strcpy é mais bonito, mas = também compila','Porque nome é um int'], a:0, why:'Não se atribui a um vetor inteiro com =.'},
    {t:'choice', q:'Qual código de controle mostra o campo sexo (um char)?', o:['%c','%s','%d','%f'], a:0, why:'%c é um único caractere; %s é uma string.'},
    {t:'choice', q:'Qual linha lê corretamente o número de matrícula?', o:['scanf("%d", &aluno1.numMat);','scanf("%d", aluno1.numMat);','fgets(aluno1.numMat, 30, stdin);','scanf("%d", &numMat.aluno1);'], a:0, why:'Número: scanf com & antes de variavel.campo.'},
    {t:'bug', q:'Qual linha não compila?', code:['struct Aluno a;','a.numMat = 10;','a.nome = "Lia";','a.sexo = \'F\';'], a:2, why:'nome é vetor de char: use strcpy(a.nome, "Lia");'},
    {t:'bug', q:'Qual linha acessa o campo do jeito errado?', code:['struct Aluno a;','strcpy(a.nome, "Rui");','idade.a = 22;','a.sexo = \'M\';'], a:2, why:'Primeiro a variável, depois o campo: a.idade = 22;'},
    SGET_GEN, SGET_GEN, SGET_GEN, SINIT_GEN, SINIT_GEN, SINIT_GEN, SOUT_GEN, SOUT_GEN
    ]},
  { title:'Vetor de structs e typedef', open:true,
    lesson:`<p>Para cinco alunos você poderia criar <code>a1, a2, a3, a4, a5</code>, mas o melhor é um <b>vetor de structs</b>: cada posição é um registro completo.</p>
    <pre>struct Aluno alunos[5];

alunos[0].idade = 20;     // primeiro o índice [ ], depois o ponto
alunos[1].idade = 18;</pre>
    <p><b>typedef</b> dá um <b>apelido</b> a um tipo. Com structs, ele evita repetir a palavra <code>struct</code>:</p>
    <pre>#include &lt;stdio.h&gt;

typedef struct {
    char nome[20];
    int idade;
} Aluno;                      // Aluno é o nome do tipo

int main(){
    Aluno turma[3] = {{"Ana", 20}, {"Bia", 17}, {"Caio", 22}};
    int maiores = 0;

    for (int i = 0; i &lt; 3; i++) {
        printf("%s tem %d anos\\n", turma[i].nome, turma[i].idade);
        if (turma[i].idade &gt;= 18) {
            maiores++;
        }
    }
    printf("Maiores de idade: %d\\n", maiores);
    return 0;
}</pre>
    <p>typedef não cria um tipo novo: só um <b>nome novo</b>, que deixa o código mais curto.</p>
    <div class="note">Na sintaxe <code>typedef tipo_existente novo_nome</code> mostrada no material falta o <code>;</code> no final: <code>typedef int Idade;</code></div>`,
    ch:[
    {t:'choice', q:'O que é cada posição de struct Aluno alunos[5];?', o:['Um registro completo, com todos os campos de Aluno','Um único campo','Um char','Uma função'], a:0, why:'É um vetor em que cada elemento é uma struct.'},
    {t:'choice', q:'Para que serve o typedef em uma struct?', o:['Dar um nome ao tipo e dispensar a palavra struct nas declarações','Criar um laço','Guardar o dado no disco','Converter int em float'], a:0, why:'É um apelido para o tipo.'},
    {t:'choice', q:'Em typedef struct { int ano; } Carro; o que é Carro?', o:['O nome do tipo','Uma variável','Um campo','Uma biblioteca'], a:0, why:'Com typedef, o nome depois da } é o tipo, não uma variável.'},
    {t:'order', q:'Monte um programa que cria o tipo Aluno e guarda a idade do segundo aluno:', l:['typedef struct {','    int idade;','} Aluno;','int main() {','    Aluno turma[3];','    turma[1].idade = 20;','}'], why:'Primeiro o tipo, depois o vetor e por fim o acesso: índice e ponto.'},
    {t:'bug', q:'Qual linha erra a ordem do índice e do ponto?', code:['Aluno turma[3];','turma[0].idade = 19;','turma.idade[1] = 21;','turma[2].idade = 18;'], a:2, why:'O certo é turma[1].idade.'},
    SACC_GEN, SACC_GEN, SACC_GEN, SVET_GEN, SVET_GEN, SVET_GEN, SVET_GEN
    ]},
  { title:'Estudo de caso: a biblioteca', open:true,
    lesson:`<p><b>Problema:</b> guardar livros (título, autor, ISBN, ano, estoque), buscar por autor, ver a disponibilidade e <b>atualizar o estoque</b>. Solução: um <b>vetor de structs</b> percorrido com for, comparando textos com <code>strcmp</code> (devolve <b>0 quando são iguais</b>).</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#define NUM_LIVROS 3

typedef struct {
    char titulo[100];
    char autor[50];
    char ISBN[14];          // 13 dígitos + \\0
    int anoPublicacao;
    int estoque;
} Livro;

int main() {
    Livro livros[NUM_LIVROS] = {
        {"Memorias de um Futuro Esquecido", "Martelo de Assis", "1231231231239", 1899, 10},
        {"O Silencio dos Inocentes Gritando", "Franz Kafta", "4564564564569", 1915, 5},
        {"A Menina que Roubava Livros", "Dan Brownie", "7897897897899", 1949, 8}
    };

    char autor[50];
    printf("Autor: ");
    fgets(autor, 50, stdin);
    autor[strcspn(autor, "\\n")] = 0;          // tira o Enter do fim
    for (int i = 0; i &lt; NUM_LIVROS; i++) {
        if (strcmp(livros[i].autor, autor) == 0) {
            printf("%s (%d)\\n", livros[i].titulo, livros[i].anoPublicacao);
        }
    }

    char isbn[14];
    printf("ISBN: ");
    fgets(isbn, 14, stdin);
    isbn[strcspn(isbn, "\\n")] = 0;
    int achou = -1;
    for (int i = 0; i &lt; NUM_LIVROS; i++) {
        if (strcmp(livros[i].ISBN, isbn) == 0) {
            achou = i;
            break;
        }
    }

    if (achou == -1) {
        printf("Livro nao encontrado\\n");
    } else {
        int mudanca;
        printf("Estoque atual: %d\\n", livros[achou].estoque);
        printf("Quantos entram (+) ou saem (-)? ");
        scanf("%d", &amp;mudanca);
        if (livros[achou].estoque + mudanca &lt; 0) {
            printf("Estoque insuficiente\\n");
        } else {
            livros[achou].estoque += mudanca;
            printf("Novo estoque: %d\\n", livros[achou].estoque);
        }
    }
    return 0;
}</pre>
    <div class="note"><b>Erros no código do Quadro 2 (testados no gcc):</b><br>
    • <b>A busca por ISBN nunca encontra o livro.</b> <code>fgets(ISBNProcurado, 13, stdin)</code> lê só <b>12</b> caracteres, e o ISBN tem 13.<br>
    • <code>char ISBN[13]</code> não tem lugar para o <code>\\0</code>: o compilador avisa. Precisa ser <code>[14]</code>.<br>
    • <code>fflush(stdin)</code> não é definido pelo padrão do C (só funciona em alguns compiladores); aqui nem é necessário.<br>
    • O enunciado pede atualizar o estoque, mas o código não faz isso; e não avisa quando o livro não existe. A versão acima resolve os dois.</div>`,
    ch:[
    {t:'choice', q:'O que strcmp(a, b) devolve quando os dois textos são iguais?', o:['0','1','-1','O tamanho do texto'], a:0, why:'0 significa "nenhuma diferença".'},
    {t:'choice', q:'Para que serve autor[strcspn(autor, "\\n")] = 0; ?', o:['Remover o Enter que o fgets guarda no fim do texto','Apagar o autor','Contar os livros','Converter para maiúsculas'], a:0, why:'Com o \\n no fim, o strcmp não encontraria o autor.'},
    {t:'choice', q:'No Quadro 2 do material, por que a busca por ISBN falha?', o:['fgets com tamanho 13 lê só 12 dos 13 dígitos','Porque o for começa em 0','Porque ISBN está em maiúsculas','Porque falta o typedef'], a:0, why:'Um lugar é reservado para o \\0: seria preciso tamanho 14.'},
    {t:'choice', q:'Qual estrutura de dados representa o acervo da biblioteca?', o:['Um vetor de structs Livro','Uma matriz de int','Uma única variável char','Um vetor de float'], a:0, why:'Cada livro é um registro; o acervo é o vetor deles.'},
    {t:'choice', q:'Na versão corrigida, para que serve achou = -1 antes da busca?', o:['Marcar que nenhum livro foi encontrado ainda','Contar o estoque','Escolher o último livro','Encerrar o programa'], a:0, why:'-1 não é um índice válido, então serve de aviso.'},
    {t:'bug', q:'Qual linha corta o ISBN digitado?', code:['char isbn[14];','printf("ISBN: ");','fgets(isbn, 13, stdin);','isbn[strcspn(isbn, "\\n")] = 0;'], a:2, why:'Para ler 13 dígitos, o tamanho informado precisa ser 14.'},
    {t:'bug', q:'Qual linha compara os textos de forma errada?', code:['for (int i = 0; i < 3; i++) {','    if (livros[i].autor == autor) {','        printf("%s", livros[i].titulo);','    }','}'], a:1, why:'== não compara o conteúdo de strings: use strcmp(...) == 0.'},
    SFG_GEN, SFG_GEN, SFG_GEN, SEST_GEN, SEST_GEN, SEST_GEN, SSTR_GEN
    ]},
  { title:'Arena: structs', open:true, draw:12, ch:[ SGET_GEN, SGET_GEN, SINIT_GEN, SINIT_GEN, SVET_GEN, SVET_GEN, SVET_GEN, SACC_GEN, SOUT_GEN, SSTR_GEN, SFG_GEN, SEST_GEN, SEST_GEN, SACC_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de structs: campos, inicialização, vetor de structs, tamanhos de texto e estoque.</p>
    <div class="note">Lembrete: variavel.campo; em vetor, vetor[i].campo; texto de N letras precisa de N + 1 posições.</div>`},
  { title:'Ponteiros: endereço, & e *', grp:'Ponteiros (Unidade 3 / Aula 4)', open:true,
    lesson:`<p>Cada variável mora em um <b>endereço</b> da memória. Um <b>ponteiro</b> é uma variável que guarda <b>um endereço</b> (em vez de um número comum).</p>
    <pre>tipo *nome;                      // declara um ponteiro

int ano = 2018;
int *ponteiro_para_ano = &amp;ano;   // &amp; = "endereço de"</pre>
    <pre>endereço   variável            conteúdo   (endereços fictícios)
  #11      ponteiro_para_ano     #13  ──┐
  #13      ano                   2018  ◄┘</pre>
    <p>Os dois símbolos:</p>
    <ul><li><code>&amp;ano</code>: o <b>endereço</b> de ano.</li><li><code>*ponteiro_para_ano</code>: o <b>conteúdo</b> que está no endereço guardado (aqui, 2018).</li></ul>
    <p>O <code>*</code> tem dois usos: na <b>declaração</b> avisa que é um ponteiro; <b>depois</b>, busca o conteúdo apontado.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int ano = 2018;
    int *p = &amp;ano;

    printf("Conteudo pelo ponteiro: %d\\n", *p);        // 2018
    *p = 2026;                                         // muda ano!
    printf("ano agora: %d\\n", ano);                    // 2026
    printf("Endereco guardado em p: %p\\n", (void *) p);
    printf("Endereco do proprio p: %p\\n", (void *) &amp;p);
    return 0;
}</pre>
    <div class="note"><b>Cuidados com o material:</b><br>
    • "O que for atribuído a ano será refletido no ponteiro": o ponteiro <b>não muda</b>, ele continua guardando o mesmo endereço. Quem mostra o valor novo é <code>*p</code>.<br>
    • O texto diz que também dá para usar <code>%x</code> para imprimir endereço. Não use: o formato correto é <b>%p</b>.</div>`,
    ch:[
    {t:'choice', q:'O que um ponteiro armazena?', o:['O endereço de memória de uma variável','Sempre o dobro de um número','Um texto','O nome de uma função de biblioteca'], a:0, why:'Ponteiro = variável que guarda endereço.'},
    {t:'choice', q:'Em int x = 5; int *p = &x; o que significa &x?', o:['O endereço de x','O valor de x','x multiplicado por p','O conteúdo apontado por x'], a:0, why:'& é o operador "endereço de".'},
    {t:'choice', q:'Em int x = 5; int *p = &x; quanto vale *p?', o:['5','O endereço de x','0','O endereço de p'], a:0, why:'*p busca o conteúdo no endereço guardado em p.'},
    {t:'choice', q:'Como se declara um ponteiro para float?', o:['float *preco;','float &preco;','*float preco;','pointer float preco;'], a:0, why:'tipo *nome;'},
    {t:'choice', q:'Qual formato mostra um endereço de memória no printf?', o:['%p','%d','%s','%c'], a:0, why:'%p é o formato de ponteiro.'},
    {t:'bug', q:'Qual linha tenta guardar um número comum em um ponteiro?', code:['int idade = 20;','int *p;','p = idade;','printf("%d", idade);'], a:2, why:'Falta o &: p = &idade;'},
    {t:'order', q:'Ordene para alterar x de 3 para 10 usando um ponteiro:', l:['int x = 3;','int *p;','p = &x;','*p = 10;','printf("%d", x);'], why:'Declarar, apontar e só então escrever em *p.'},
    PREF_GEN, PREF_GEN, PREF_GEN, PREF_GEN
    ]},
  { title:'Ponteiros: NULL e operações', open:true,
    lesson:`<p><b>NULL</b> é o "zero" dos ponteiros: indica que ele <b>não aponta para lugar nenhum</b>. Teste antes de usar o conteúdo.</p>
    <pre>#include &lt;stdio.h&gt;
int main(){
    int *p = NULL;
    if (p == NULL) {
        printf("p nao aponta para nada\\n");
    }

    int x = 5;
    p = &amp;x;
    (*p)++;              // x vira 6
    *p = (*p) * 10;      // x vira 60
    printf("%d\\n", x);
    return 0;
}</pre>
    <h4>Não confunda</h4>
    <ul><li><code>p++</code>: o ponteiro <b>anda para o próximo elemento</b>.</li><li><code>(*p)++</code>: soma 1 ao <b>conteúdo</b> apontado.</li></ul>
    <p>Ponteiros podem ser <b>comparados</b>: <code>==</code> e <code>!=</code> dizem se apontam para o mesmo lugar; <code>&lt;</code> e <code>&gt;</code> só fazem sentido dentro do <b>mesmo vetor</b>.</p>
    <div class="note"><b>Erro importante do material:</b> <code>p++</code> não soma "1 ao endereço". Ele avança <b>um elemento</b>: num <code>int</code> de 4 bytes, o endereço aumenta 4; num <code>double</code>, 8.<br>
    Também existe uma terceira operação não citada: <b>subtrair dois ponteiros</b> do mesmo vetor, que dá a quantidade de elementos entre eles.</div>`,
    ch:[
    {t:'choice', q:'O que significa um ponteiro valer NULL?', o:['Ele não aponta para nenhum endereço válido','Ele guarda o número 100','Ele aponta para o início do programa','Ele é uma string vazia'], a:0, why:'NULL indica "sem destino".'},
    {t:'choice', q:'Por que testar if (p != NULL) antes de usar *p?', o:['Acessar o conteúdo de um ponteiro NULL derruba o programa','Para o printf ficar mais rápido','Porque *p só funciona em if','Para converter em int'], a:0, why:'Não há nada para ler no endereço NULL.'},
    {t:'choice', q:'Qual a diferença entre p++ e (*p)++?', o:['p++ move o ponteiro; (*p)++ aumenta o valor apontado','São iguais','p++ aumenta o valor; (*p)++ move o ponteiro','(*p)++ apaga o ponteiro'], a:0, why:'Os parênteses fazem o ++ agir no conteúdo.'},
    {t:'bug', q:'Qual linha derruba o programa?', code:['int *p = NULL;','int x = 4;','printf("%d", *p);','p = &x;'], a:2, why:'p ainda é NULL: não pode ler *p.'},
    {t:'bug', q:'A intenção é somar 1 a x. Qual linha está errada?', code:['int x = 7;','int *p = &x;','p++;','printf("%d", x);'], a:2, why:'p++ move o ponteiro. Use (*p)++;'},
    POPS_GEN, POPS_GEN, POPS_GEN, PEND_GEN, PEND_GEN, PCMP_GEN, PCMP_GEN
    ]},
  { title:'Ponteiros e vetores: aritmética', open:true,
    lesson:`<p>O nome de um vetor, usado numa expressão, vale o <b>endereço do primeiro elemento</b>. Por isso <code>p = vet;</code> funciona (é o mesmo que <code>p = &amp;vet[0];</code>).</p>
    <pre>endereço (fictício)   variável   conteúdo
      1004              ptr        1006
      1006             vet[0]       'a'
      1007             vet[1]       'b'
      1008             vet[2]       'c'</pre>
    <p><code>*(p + i)</code> é o mesmo que <code>vet[i]</code>. Atenção: <code>*p + i</code> é outra coisa (primeiro elemento mais i).</p>
    <p><b>Desafio da unidade:</b> somar 10 a cada posição usando o ponteiro.</p>
    <pre>#include &lt;stdio.h&gt;
int main() {
    int vetor[5] = {1, 2, 3, 4, 5};
    int *ponteiro = vetor;

    for (int i = 0; i &lt; 5; i++) {
        *(ponteiro + i) += 10;
    }

    for (int i = 0; i &lt; 5; i++) {
        printf("%d ", vetor[i]);
    }
    printf("\\n");
    return 0;
}</pre>
    <p>Saída: <code>11 12 13 14 15</code></p>
    <div class="note"><b>Erros do Quadro 2:</b> falta fechar as aspas em <code>printf("\\n Vet[%d] = %c, i, vet[i]);</code> (não compila). O título diz "ponteiro para struct", mas o exemplo é de <b>vetor</b>. Na figura, a variável deveria se chamar <code>ptr</code> (e não <code>*ptr</code>, que vale 'a').<br>
    E "a variável vetor é um ponteiro" é uma simplificação: você <b>não pode</b> fazer <code>vet++</code>.</div>`,
    ch:[
    {t:'choice', q:'Depois de int v[4]; int *p = v; para onde p aponta?', o:['Para v[0]','Para v[4]','Para o último elemento','Para nenhum lugar'], a:0, why:'O nome do vetor vale o endereço do primeiro elemento.'},
    {t:'choice', q:'Qual expressão é igual a vet[i]?', o:['*(vet + i)','*vet + i','vet + i','&vet[i]'], a:0, why:'Anda i posições e busca o conteúdo.'},
    {t:'bug', q:'Qual linha não compila?', code:['int v[3] = {1, 2, 3};','int *p = v;','v++;','p++;'], a:2, why:'O nome do vetor não pode mudar de lugar. O ponteiro p pode.'},
    {t:'bug', q:'Qual linha do material não compila?', code:['ptr = vet;','for (i = 0; i < 5; i++) {','    printf("\\n Vet[%d] = %c, i, vet[i]);','    ptr++;','}'], a:2, why:'Faltam as aspas depois do %c.'},
    {t:'num', q:'No desafio, qual é o valor de vetor[3] ao final?', ans:14, hint:'vetor[3] começa valendo 4.', why:'4 + 10 = 14.'},
    PARIT_GEN, PARIT_GEN, PARIT_GEN, PARIT_GEN, PEXP_GEN, PEXP_GEN, PLOOP_GEN, PLOOP_GEN
    ]},
  { title:'Ponteiro para struct e matriz na memória', open:true,
    lesson:`<p>Com ponteiro para struct, o acesso ao campo usa a <b>seta</b> <code>-&gt;</code>. <code>p-&gt;mat</code> é o mesmo que <code>(*p).mat</code>.</p>
    <pre>#include &lt;stdio.h&gt;
struct aluno {
    int mat;
    float nota;
};

int main(){
    struct aluno joao;
    struct aluno *ptr;

    joao.mat = 1000;        // variável: usa ponto
    joao.nota = 8.5;
    ptr = &amp;joao;

    printf("%d\\n", ptr-&gt;mat);     // ponteiro: usa seta
    printf("%.1f\\n", ptr-&gt;nota);
    return 0;
}</pre>
    <p><b>Matrizes</b> parecem tabelas, mas na memória ficam <b>em fila</b>: toda a linha 0, depois a linha 1, e assim por diante.</p>
    <pre>m[0][0] m[0][1] m[0][2] | m[1][0] m[1][1] m[1][2] | ...
posição de m[i][j] = i × colunas + j</pre>
    <div class="note"><b>Erros do Quadro 1:</b> o material usa aspas curvas (<code>“%d”</code>), que não compilam. E o comentário diz "impressão do atributo <b>nome</b>", mas o que é impresso é a <b>matrícula</b> (<code>mat</code>).</div>`,
    ch:[
    {t:'choice', q:'Se ptr é um ponteiro para struct, como acessar o campo nota?', o:['ptr->nota','ptr.nota','ptr*nota','&ptr.nota'], a:0, why:'Ponteiro usa seta; variável usa ponto.'},
    {t:'choice', q:'ptr->mat é o mesmo que...', o:['(*ptr).mat','*ptr.mat','ptr.*mat','&ptr->mat'], a:0, why:'Primeiro pega a struct apontada, depois o campo.'},
    {t:'choice', q:'Como uma matriz é guardada na memória em C?', o:['Em sequência, uma linha depois da outra','Em formato de quadrado','Uma coluna depois da outra','Em lugares aleatórios'], a:0, why:'É uma fila única, linha por linha.'},
    {t:'bug', q:'Qual linha usa o operador errado?', code:['struct aluno joao;','struct aluno *ptr = &joao;','joao->mat = 10;','ptr->nota = 8.5;'], a:2, why:'joao é variável, não ponteiro: joao.mat.'},
    PSTR_GEN, PSTR_GEN, PSTR_GEN, PMPOS_GEN, PMPOS_GEN, PMPOS_GEN
    ]},
  { title:'Arena: ponteiros', open:true, draw:12, ch:[ PREF_GEN, PREF_GEN, POPS_GEN, POPS_GEN, PARIT_GEN, PARIT_GEN, PEXP_GEN, PLOOP_GEN, PEND_GEN, PCMP_GEN, PSTR_GEN, PSTR_GEN, PMPOS_GEN, PLOOP_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de ponteiros: &amp; e *, operações, aritmética, vetores, structs e matrizes na memória.</p>
    <div class="note">Lembrete: &amp; pega o endereço; * pega o conteúdo; ponteiro de struct usa -&gt;.</div>`},
  { title:'Estudo de caso: turmas e notas', grp:'Fechamento da Unidade 3', open:true,
    lesson:`<p><b>Problema:</b> uma escola quer cadastrar alunos em turmas, lançar notas, calcular a média da turma e gerar o relatório, usando um <b>menu</b> (do-while + switch).</p>
    <p>A versão abaixo junta a unidade inteira: <b>struct</b>, <b>vetor</b> e <b>ponteiro</b>. A turma guarda <b>ponteiros</b> para os alunos: assim, uma nota lançada depois também aparece na turma.</p>
    <pre>#include &lt;stdio.h&gt;
#define NUM_ALUNOS 5
#define NUM_TURMAS 2
#define MAX 30

struct Aluno {
    char nome[50];
    int matricula;
    float notas[2];
};

struct Turma {
    int numero;
    struct Aluno *alunos[MAX];     // ponteiros, não cópias
    int total;
};

int main(){
    struct Aluno alunos[NUM_ALUNOS] = {
        {"Joao", 1001, {8.5, 7.0}}, {"Maria", 1002, {7.5, 8.0}},
        {"Pedro", 1003, {9.0, 9.5}}, {"Ana", 1004, {7.0, 7.5}},
        {"Carlos", 1005, {8.0, 8.5}}
    };
    struct Turma turmas[NUM_TURMAS] = {{5000, {NULL}, 0}, {6000, {NULL}, 0}};
    int op = 0, a, t;

    do {
        printf("\\n1-matricular 2-notas 3-media 4-relatorio 5-sair\\nOpcao: ");
        if (scanf("%d", &amp;op) != 1) break;

        if (op == 1 || op == 2) {
            printf("Aluno (0 a %d): ", NUM_ALUNOS - 1);
            if (scanf("%d", &amp;a) != 1 || a &lt; 0 || a &gt;= NUM_ALUNOS) { printf("Aluno invalido\\n"); continue; }
        }
        if (op == 1 || op == 3 || op == 4) {
            printf("Turma (0 a %d): ", NUM_TURMAS - 1);
            if (scanf("%d", &amp;t) != 1 || t &lt; 0 || t &gt;= NUM_TURMAS) { printf("Turma invalida\\n"); continue; }
        }

        switch (op) {
        case 1:
            if (turmas[t].total &lt; MAX) {
                turmas[t].alunos[turmas[t].total] = &amp;alunos[a];
                turmas[t].total++;
            }
            break;
        case 2:
            for (int i = 0; i &lt; 2; i++) {
                printf("Nota %d: ", i + 1);
                scanf("%f", &amp;alunos[a].notas[i]);
            }
            break;
        case 3: {
            if (turmas[t].total == 0) { printf("Turma vazia\\n"); break; }
            float soma = 0;
            for (int i = 0; i &lt; turmas[t].total; i++)
                for (int j = 0; j &lt; 2; j++)
                    soma += turmas[t].alunos[i]-&gt;notas[j];
            printf("Media: %.2f\\n", soma / (2 * turmas[t].total));
            break;
        }
        case 4:
            printf("Turma %d\\n", turmas[t].numero);
            for (int i = 0; i &lt; turmas[t].total; i++) {
                struct Aluno *p = turmas[t].alunos[i];
                printf("%s - %d - %.2f %.2f\\n", p-&gt;nome, p-&gt;matricula, p-&gt;notas[0], p-&gt;notas[1]);
            }
            break;
        case 5:
            printf("Programa encerrado\\n");
            break;
        default:
            printf("Opcao invalida\\n");
        }
    } while (op != 5);
    return 0;
}</pre>
    <div class="note"><b>Erros na solução do material (testados no gcc):</b><br>
    • <b>Média errada:</b> o laço usa <code>j &lt; 5</code>, mas há só <b>2 notas</b>. Com João e Maria na turma (média certa 7,75), o programa mostrou um número com 25 dígitos.<br>
    • <b>Notas não atualizam:</b> a turma guarda uma <b>cópia</b> do aluno; lançar notas depois não muda o relatório.<br>
    • Turma sem alunos divide por zero e mostra "nan".<br>
    • Não valida o número do aluno nem da turma (digitar 5000 acessa memória inválida).<br>
    • Opção inválida mostra "programa encerrado!", mas o programa continua.</div>`,
    ch:[
    {t:'choice', q:'No programa corrigido, por que a turma guarda ponteiros para os alunos?', o:['Para enxergar as notas atualizadas do aluno original','Para gastar mais memória','Porque struct não pode ficar em vetor','Para ordenar os nomes'], a:0, why:'Uma cópia ficaria com as notas antigas.'},
    {t:'choice', q:'Qual combinação de comandos forma o menu que se repete?', o:['do-while com switch','Só um if','Apenas for aninhado','goto sem condição'], a:0, why:'O do-while repete o menu; o switch escolhe a ação.'},
    {t:'choice', q:'No material, o que causa a média errada?', o:['O laço soma 5 notas, mas o vetor tem 2','A divisão por 2','O uso de float','O nome do aluno ter acento'], a:0, why:'j < 5 lê além do vetor notas[2].'},
    {t:'choice', q:'O que verificar antes de calcular a média da turma?', o:['Se a turma tem pelo menos um aluno','Se o número da turma é par','Se há 30 alunos','Se o nome é curto'], a:0, why:'Sem alunos haveria divisão por zero.'},
    {t:'bug', q:'Qual linha do material lê além do vetor de notas?', code:['float somaNotas = 0.0;','for (int j = 0; j < 5; j++) {','    somaNotas += turmas[t].alunos[i].notas[j];','}','mediaTurma += somaNotas / 2;'], a:1, why:'São 2 notas: j < 2.'},
    {t:'num', q:'João tem notas 8,5 e 7,0; Maria, 7,5 e 8,0. Qual é a soma das quatro notas?', ans:31, hint:'8,5 + 7 + 7,5 + 8.', why:'31 ÷ 4 = 7,75, a média da turma.'},
    PCOPIA_GEN, PCOPIA_GEN, PCOPIA_GEN, PMED_GEN, PMED_GEN
    ]},
  { title:'Arena: Unidade 3', open:true, draw:14, ch:[ MIDX_GEN, MSIZE_GEN, MSUM_GEN, MSUM_GEN, SGET_GEN, SVET_GEN, SVET_GEN, SFG_GEN, PREF_GEN, PARIT_GEN, PARIT_GEN, PSTR_GEN, PLOOP_GEN, PCOPIA_GEN, PMED_GEN, PMPOS_GEN ],
    lesson:`<p>Revisão da <b>Unidade 3</b>: sorteia <b>14 desafios</b> de matrizes, structs e ponteiros.</p>
    <p><b>Para refletir:</b> vetores e matrizes são ótimos para muitos dados <b>do mesmo tipo</b>; structs, para dados <b>diferentes sobre a mesma coisa</b>; ponteiros evitam cópias, mas exigem cuidado (iniciar, testar NULL e não passar do fim do vetor).</p>`},
  { title:'Funções: dividir para conquistar', grp:'Funções (Unidade 4 / Aula 1)', open:true,
    lesson:`<p>Você já usa funções desde o começo: <code>printf()</code>, <code>scanf()</code> e o próprio <code>main()</code>. Uma <b>função</b> é um bloco de código com <b>nome</b>, que faz <b>uma tarefa</b> e pode ser chamado quantas vezes quiser.</p>
    <p><b>Dividir para conquistar:</b></p>
    <ol><li><b>Dividir:</b> quebrar o problema em problemas menores.</li><li><b>Conquistar:</b> resolver cada um.</li><li><b>Combinar:</b> juntar as soluções.</li></ol>
    <pre>#include &lt;stdio.h&gt;
void linha(void) {
    printf("----------\\n");
}

int main() {
    linha();
    printf("Boletim\\n");
    linha();           // reaproveitando o mesmo bloco
    return 0;
}</pre>
    <p><b>Vantagens (modularização):</b> menos repetição, código mais legível, erro mais fácil de achar e correção em um só lugar.</p>
    <div class="note"><b>Erro do Quadro 1:</b> <code>printf("Hello World!", altura[0]);</code> não compila: <code>altura</code> nunca foi declarada e a mensagem não tem onde usá-la. O certo é <code>printf("Hello World!");</code></div>`,
    ch:[
    {t:'choice', q:'O que é uma função em C?', o:['Um bloco de código com nome, que executa uma tarefa e pode ser chamado várias vezes','Um tipo de variável que guarda texto','Um comentário no programa','Um arquivo de dados'], a:0, why:'É um pedaço de código reutilizável.'},
    {t:'order', q:'Ordene as etapas da técnica "dividir para conquistar":', l:['Dividir o problema em partes menores','Conquistar: resolver cada parte','Combinar as soluções'], why:'Dividir, conquistar e combinar.'},
    {t:'choice', q:'Qual é uma vantagem de usar funções?', o:['Corrigir uma tarefa em um só lugar, mesmo usada várias vezes','O programa deixa de precisar do main','Variáveis não precisam mais de tipo','O código nunca mais tem erros'], a:0, why:'Reutilização facilita a manutenção.'},
    {t:'choice', q:'Qual destas é uma função que você já usava antes de criar as suas?', o:['printf','int','return','float'], a:0, why:'printf é uma função da biblioteca stdio.h; int, return e float são palavras da linguagem.'},
    {t:'choice', q:'Por onde começa a execução de um programa em C?', o:['Pela função main','Pela primeira função escrita no arquivo','Pela última função','Pela maior função'], a:0, why:'O main é o ponto de partida, mesmo que venha por último.'},
    {t:'bug', q:'Qual linha do exemplo do material não compila?', code:['#include <stdio.h>','int main(){','printf("Hello World!",altura[0]);','return 0;','}'], a:2, why:'altura não foi declarada.'},
    FCNT_GEN, FCNT_GEN, FCNT_GEN, FOUT_GEN, FOUT_GEN
    ]},
  { title:'Funções: parâmetros e retorno', open:true,
    lesson:`<pre>tipo_de_retorno nome(parâmetros) {
    comandos;
    return valor;      // quando o tipo não é void
}</pre>
    <ul><li><b>Tipo de retorno:</b> o que a função devolve (int, float, char...). Se não devolve nada, é <b>void</b> e a função é chamada de <b>procedimento</b>.</li><li><b>Nome:</b> sem acentos nem espaços, como nas variáveis.</li><li><b>Parâmetros:</b> valores que a função recebe, cada um com seu tipo.</li><li><b>return:</b> devolve o valor e <b>encerra</b> a função.</li></ul>
    <pre>#include &lt;stdio.h&gt;
int somar(int x, int y) {
    int s = x + y;
    return s;
}

void mostrar(int valor) {                // procedimento
    printf("Resultado = %d\\n", valor);
}

int main() {
    int resultado = somar(4, 5);         // x recebe 4, y recebe 5
    mostrar(resultado);
    return 0;
}</pre>
    <p>A função deve ser escrita <b>antes</b> de ser usada (por isso costuma vir acima do main).</p>
    <div class="note"><b>Erros do material:</b><br>
    • "O uso do void pode ser omitido": <b>não</b>. Sem tipo de retorno o gcc atual recusa o programa.<br>
    • O código do Quadro 3 está sem <code>#include &lt;stdio.h&gt;</code>, e por isso não compila.<br>
    • "Não é possível ter mais de um retorno": uma função <b>pode ter vários</b> <code>return</code> (por exemplo, dentro de um if). O que não pode é devolver <b>dois valores</b> de uma vez.</div>`,
    ch:[
    {t:'choice', q:'Como se chama uma função que não devolve valor (void)?', o:['Procedimento','Constante','Ponteiro','Vetor'], a:0, why:'void = sem retorno = procedimento.'},
    {t:'choice', q:'O que faz a instrução return?', o:['Devolve um valor e encerra a função','Repete a função','Imprime na tela','Cria uma variável'], a:0, why:'Nada depois do return executado roda naquela chamada.'},
    {t:'choice', q:'Em int somar(int x, int y), chamada como somar(4, 5), o que são x e y?', o:['Parâmetros, que recebem 4 e 5','Nomes da função','Tipos de retorno','Bibliotecas'], a:0, why:'Os parâmetros recebem os valores na ordem da chamada.'},
    {t:'bug', q:'Qual linha não compila no gcc atual?', code:['#include <stdio.h>','saudar() {','    printf("oi");','}'], a:1, why:'Falta o tipo de retorno: void saudar(void).'},
    {t:'bug', q:'Qual linha está errada nesta função?', code:['void avisar(void) {','    printf("Atencao");','    return 1;','}'], a:2, why:'Uma função void não devolve valor.'},
    {t:'order', q:'Monte um programa que usa a função dobro:', l:['int dobro(int n) {','    return n * 2;','}','int main() {','    int r = dobro(8);','    return 0;'], why:'A função vem antes do main, que a chama.'},
    FASS_GEN, FASS_GEN, FRET_GEN, FRET_GEN, FRET_GEN, FORD_GEN, FORD_GEN, FCHAIN_GEN, FCHAIN_GEN, FEARLY_GEN, FEARLY_GEN
    ]},
  { title:'Funções que devolvem vetor', open:true,
    lesson:`<p>Não existe <code>int[10] calcular()</code>. Para "devolver um vetor", a função devolve um <b>ponteiro</b> (o endereço do primeiro elemento): <code>int *</code>.</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int *gerarRandomico(void) {
    static int r[10];                // continua existindo após o return
    for (int a = 0; a &lt; 10; ++a) {
        r[a] = rand() % 100;         // de 0 a 99
        printf("r[%d] = %d\\n", a, r[a]);
    }
    return r;
}

int main() {
    int *p = gerarRandomico();
    for (int i = 0; i &lt; 10; i++) {
        printf("p[%d] = %d\\n", i, *(p + i));
    }
    return 0;
}</pre>
    <p><b>Por que static?</b> Uma variável comum da função <b>deixa de existir</b> quando a função termina. A <code>static</code> vive até o fim do programa, então o endereço devolvido continua válido.</p>
    <p>As duas listas saem iguais porque <code>p</code> <b>aponta para o próprio vetor r</b>: não há cópia.</p>
    <div class="note"><b>Erros do material:</b><br>
    • O modelo de sintaxe devolve um vetor <b>comum</b> (sem static). Testei no gcc: o compilador avisa e o programa <b>trava</b> ao ler o vetor.<br>
    • "static significa que o vetor não será alterado entre chamadas": errado. Ele <b>é mantido</b>, mas pode ser alterado (e cada chamada o sobrescreve).<br>
    • O texto fala em <b>cinco</b> posições, mas o código usa <b>dez</b>; os números de linha citados não batem, e a Figura 3 se refere ao Quadro 4 (não 5).<br>
    • Sem <code>srand()</code>, o <code>rand()</code> gera <b>a mesma sequência</b> a cada execução.</div>`,
    ch:[
    {t:'choice', q:'Como uma função devolve um vetor em C?', o:['Devolvendo um ponteiro para o primeiro elemento','Escrevendo int[10] antes do nome','Usando vários return seguidos','Com printf'], a:0, why:'Devolve-se o endereço.'},
    {t:'choice', q:'Por que o vetor do exemplo é declarado static?', o:['Para continuar existindo depois que a função termina','Para não poder ser alterado nunca','Para ficar mais rápido','Para ser sorteado'], a:0, why:'Sem static, o endereço devolvido não vale mais.'},
    {t:'choice', q:'Depois de int *p = gerarRandomico(); o que p é?', o:['O endereço do vetor r da função','Uma cópia dos 10 números','O primeiro número sorteado','A quantidade de números'], a:0, why:'p aponta para r.'},
    {t:'choice', q:'O que faz rand() % 100?', o:['Gera um número de 0 a 99','Gera um número de 1 a 100','Calcula 100% de um número','Gera sempre 100'], a:0, why:'O resto da divisão por 100 vai de 0 a 99.'},
    {t:'bug', q:'Qual linha torna a função perigosa?', code:['int *criar(void) {','    int v[3] = {1, 2, 3};','    return v;','}'], a:1, why:'v é local e deixa de existir. Use static int v[3].'},
    FSTAT_GEN, FSTAT_GEN, FSTAT_GEN, FVEC_GEN, FVEC_GEN, FVEC_GEN
    ]},
  { title:'Estudo de caso: o guindaste', open:true,
    lesson:`<p><b>Problema:</b> calcular o peso de uma coluna de concreto (<b>P = V × R</b>, com R = 25) e escolher o guindaste.</p>
    <pre>Peso &lt;= 500            → G1
500 &lt; Peso &lt;= 1500     → G2
Peso &gt; 1500            → G3</pre>
    <pre>#include &lt;stdio.h&gt;

float calcularPeso(float base, float altura, float comprimento) {
    return base * altura * comprimento * 25;     // sem perder as casas
}

void escolherGuindaste(float peso) {
    if (peso &lt;= 500) {
        printf("Use o guindaste G1\\n");
    } else if (peso &lt;= 1500) {
        printf("Use o guindaste G2\\n");
    } else {
        printf("Use o guindaste G3\\n");
    }
}

int main() {
    float b, h, c;
    printf("Base, altura e comprimento (m): ");
    if (scanf("%f %f %f", &amp;b, &amp;h, &amp;c) != 3 || b &lt;= 0 || h &lt;= 0 || c &lt;= 0) {
        printf("Medidas invalidas\\n");
        return 1;
    }
    float peso = calcularPeso(b, h, c);
    printf("Peso: %.2f\\n", peso);
    escolherGuindaste(peso);
    return 0;
}</pre>
    <p>Repare na divisão do trabalho: uma função <b>calcula</b>, outra <b>decide e mostra</b>, e o main <b>organiza</b>.</p>
    <div class="note"><b>Erros do material:</b><br>
    • No Quadro 5, a função é <code>int</code> e <b>corta as casas decimais</b>, embora o próprio roteiro diga que o peso pode não ser inteiro. Testei com 1 × 1 × 20,02: o peso real é 500,5 (G2), mas o programa escolheu <b>G1</b>, um guindaste menor do que o necessário.<br>
    • As unidades não combinam: R = 25 <b>kN</b>/m³ dá o peso em <b>kN</b>, mas a tabela está em <b>kg</b>. Vale perguntar ao professor.</div>`,
    ch:[
    {t:'choice', q:'Qual é o erro mais perigoso da solução do material?', o:['A função devolve int e corta decimais, podendo escolher um guindaste menor','Usar if e else','Chamar a função de calcularPeso','Pedir três medidas'], a:0, why:'500,5 vira 500 e cai em G1.'},
    {t:'choice', q:'Qual deve ser o tipo de retorno de calcularPeso?', o:['float','int','char','void'], a:0, why:'O peso pode ter casas decimais.'},
    {t:'choice', q:'Um peso de exatamente 1500 usa qual guindaste?', o:['G2','G3','G1','Nenhum'], a:0, why:'A regra é 500 < peso <= 1500.'},
    {t:'choice', q:'Por que escolherGuindaste é void?', o:['Ela só mostra a mensagem, não devolve valor','Porque não tem parâmetros','Porque usa if','Porque o main é int'], a:0, why:'É um procedimento.'},
    {t:'bug', q:'Qual linha do material faz perder as casas decimais?', code:['int calcularPeso() {','    float b, h, c;','    scanf("%f %f %f", &b, &h, &c);','    return (int) (b * h * c * 25);','}'], a:3, why:'O (int) corta a parte decimal (e o tipo de retorno int também cortaria).'},
    FPESO_GEN, FPESO_GEN, FPESO_GEN, FGUIN_GEN, FGUIN_GEN, FGUIN_GEN
    ]},
  { title:'Arena: funções', open:true, draw:12, ch:[ FRET_GEN, FRET_GEN, FORD_GEN, FCHAIN_GEN, FCHAIN_GEN, FEARLY_GEN, FEARLY_GEN, FOUT_GEN, FCNT_GEN, FSTAT_GEN, FSTAT_GEN, FVEC_GEN, FASS_GEN, FGUIN_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de funções: parâmetros, retorno, procedimentos, chamadas dentro de chamadas, static e vetores.</p>
    <div class="note">Lembrete: os valores entram nos parâmetros na ordem da chamada, e o return encerra a função.</div>`},
  { title:'Escopo: variáveis locais e globais', grp:'Escopo e passagem por valor (Unidade 4 / Aula 2)', open:true,
    lesson:`<p><b>Escopo</b> é o <b>alcance</b> de uma variável: em que partes do código ela pode ser usada.</p>
    <ul><li><b>Local:</b> declarada <b>dentro</b> de uma função. Só existe ali; nasce na chamada e some no fim.</li><li><b>Global:</b> declarada <b>fora</b> de qualquer função (em geral logo após os #include). Todas as funções enxergam, e ela dura o programa inteiro.</li></ul>
    <pre>#include &lt;stdio.h&gt;
int contador = 10;           // global

int testar(void) {
    int x = 10;              // local de testar
    return x;
}

int dobrar(void) {
    return 2 * contador;     // lê a global
}

int main() {
    int x = 20;              // local do main: outro x
    printf("x no main = %d\\n", x);
    printf("x em testar = %d\\n", testar());
    printf("dobro da global = %d\\n", dobrar());
    printf("global continua = %d\\n", contador);
    return 0;
}</pre>
    <p>Saída: 20, 10, 20 e <b>10</b>. Dois <code>x</code> em funções diferentes são variáveis diferentes, com endereços diferentes.</p>
    <p><b>Use globais com moderação:</b> qualquer função pode alterá-las, o que torna os erros difíceis de achar. Prefira variáveis locais e parâmetros.</p>
    <div class="note"><b>Erros do material:</b><br>
    • No Quadro 2, a mensagem diz que x foi "alterado na função dobrar()". <b>Não foi:</b> ela só devolve <code>2 * x</code>. Testei: x continua 10.<br>
    • "Globais otimizam a memória": em geral é o contrário, porque ocupam memória durante todo o programa.</div>`,
    ch:[
    {t:'choice', q:'Onde se declara uma variável global?', o:['Fora de qualquer função','Dentro do main','Dentro de um for','Entre os parênteses da função'], a:0, why:'Fora das funções, ela fica visível para todas.'},
    {t:'choice', q:'Até quando existe uma variável local comum?', o:['Até o fim da função (ou bloco) em que foi criada','Até desligar o computador','Até o fim do programa, sempre','Só até a próxima linha'], a:0, why:'Ela é criada na chamada e destruída no fim.'},
    {t:'choice', q:'Duas funções têm uma variável chamada total. O que acontece?', o:['São duas variáveis independentes','O programa não compila','Elas compartilham o mesmo valor','A segunda apaga a primeira função'], a:0, why:'Cada função tem seu próprio escopo.'},
    {t:'choice', q:'No Quadro 2, depois de chamar dobrar(), quanto vale a global x = 10?', o:['10','20','0','Valor aleatório'], a:0, why:'A função devolve o dobro, mas não grava em x.'},
    {t:'bug', q:'Qual linha usa uma variável fora do escopo?', code:['void preparar(void) {','    int troco = 5;','}','int main() {','    printf("%d", troco);','}'], a:4, why:'troco só existe dentro de preparar.'},
    ELOC_GEN, ELOC_GEN, ELOC_GEN, EGLO_GEN, EGLO_GEN, EGLO_GEN
    ]},
  { title:'Global e local com o mesmo nome', open:true,
    lesson:`<p>Se uma função tem uma variável local com o <b>mesmo nome</b> de uma global, vale a <b>local</b>: ela <b>esconde</b> a global (não a substitui; a global continua intacta).</p>
    <p>Para alcançar a global nesse caso, o material mostra o <b>extern</b> dentro de um bloco <code>{ }</code>:</p>
    <pre>#include &lt;stdio.h&gt;
int x = 10;

int main() {
    int x = -1;
    int b;
    {
        extern int x;    // aqui dentro, x é a global
        b = x;
    }
    printf("x local = %d\\n", x);     // -1
    printf("x global = %d\\n", b);    // 10
    return 0;
}</pre>
    <p>Na prática, o melhor é <b>dar nomes diferentes</b> e evitar o problema.</p>
    <div class="note">O texto diz que a local "substitui o valor da global". O correto é <b>esconde</b>: o valor da global não muda.</div>`,
    ch:[
    {t:'choice', q:'Com int x = 10 global e int x = -1 no main, o que printf("%d", x) mostra no main?', o:['-1','10','9','Erro de compilação'], a:0, why:'A local tem prioridade.'},
    {t:'choice', q:'Para que serve extern int x; no exemplo?', o:['Usar a variável global x mesmo havendo uma local com o mesmo nome','Criar uma terceira variável x','Apagar a variável local','Transformar x em constante'], a:0, why:'extern se refere a uma variável definida em outro lugar.'},
    {t:'choice', q:'Qual é a forma mais simples de evitar essa confusão?', o:['Usar nomes diferentes para a global e a local','Declarar tudo global','Usar sempre extern','Não usar funções'], a:0, why:'Nomes claros evitam esconder variáveis.'},
    {t:'order', q:'Ordene para copiar a global x para b, estando no main com um x local:', l:['int x = -1;','int b;','{','    extern int x;','    b = x;','}'], why:'O bloco isola o trecho em que x significa a global.'},
    ESHA_GEN, ESHA_GEN, ESHA_GEN, ESHA_GEN, EEXT_GEN, EEXT_GEN
    ]},
  { title:'Passagem de parâmetros por valor', open:true,
    lesson:`<p>Na <b>passagem por valor</b>, a função recebe uma <b>cópia</b> do que foi enviado. Mudar a cópia <b>não muda o original</b>.</p>
    <pre>chamada:   testar( n1 , n2 );      n1 = 10, n2 = 20
                    │    │
                 cópia  cópia
                    ▼    ▼
função:    void testar(int n1, int n2)</pre>
    <pre>#include &lt;stdio.h&gt;
void testar(int n1, int n2) {
    n1 = -1;
    n2 = -2;
    printf("Dentro: %d e %d\\n", n1, n2);
}

int main() {
    int n1 = 10;
    int n2 = 20;
    printf("Antes: %d e %d\\n", n1, n2);
    testar(n1, n2);
    printf("Depois: %d e %d\\n", n1, n2);   // continuam 10 e 20
    return 0;
}</pre>
    <p>Quer que o resultado volte? Use o <b>return</b> e guarde-o: <code>x = aumentar(x);</code></p>
    <p>Se faltar um argumento na chamada, o programa <b>não compila</b>.</p>
    <div class="note"><b>Erro do Quadro 5:</b> declara <code>int re;</code> e depois usa <code>res</code>. Não compila. O certo é <code>int res;</code></div>`,
    ch:[
    {t:'choice', q:'Na passagem por valor, o que a função recebe?', o:['Uma cópia do valor','A própria variável original','O nome da variável','O endereço, sempre'], a:0, why:'Por isso o original não muda.'},
    {t:'choice', q:'Como fazer a variável x do main receber o resultado de dobrar(x)?', o:['x = dobrar(x);','dobrar(x);','dobrar = x;','int dobrar(x);'], a:0, why:'É preciso guardar o valor devolvido.'},
    {t:'choice', q:'O que acontece com int somar(int a, int b) chamada como somar(5)?', o:['Erro de compilação: falta um argumento','b vale 0 automaticamente','b vale 5','Roda e devolve 5'], a:0, why:'Todos os parâmetros precisam ser informados.'},
    {t:'bug', q:'Qual linha do Quadro 5 não compila?', code:['int main(){','    int re;','    res = somar(10, 15);','    printf("%d", res);','}'], a:2, why:'res não foi declarada: a declaração deveria ser int res;'},
    {t:'bug', q:'A intenção é dobrar o preço. Qual linha está errada?', code:['int preco = 8;','dobrar(preco);','printf("%d", preco);'], a:1, why:'O retorno foi perdido: preco = dobrar(preco);'},
    EVAL_GEN, EVAL_GEN, EVAL_GEN, EOUT_GEN, EOUT_GEN, ESWAP_GEN, ESWAP_GEN, EMIX_GEN
    ]},
  { title:'Estudo de caso: massa da reação', open:true,
    lesson:`<p><b>Problema:</b> na reação A + B → C, 1 mol de A tem 321,43 g e 1 mol de B, 150,72 g. Calcular a massa conforme as quantidades em <b>mol</b> e mostrar três combinações de referência.</p>
    <pre>massa = molA × 321,43 + molB × 150,72

1,2 A e 1,0 B → 536,44 g
1,4 A e 1,0 B → 600,72 g
1,0 A e 1,6 B → 562,58 g</pre>
    <pre>#include &lt;stdio.h&gt;

float calcularMassa(float molA, float molB) {
    const float massaA = 321.43;
    const float massaB = 150.72;
    return molA * massaA + molB * massaB;
}

void mostrarReferencia(float molA, float molB) {
    printf("%.1f A : %.1f B = %.2f g\\n", molA, molB, calcularMassa(molA, molB));
}

int main() {
    mostrarReferencia(1.2, 1.0);
    mostrarReferencia(1.4, 1.0);
    mostrarReferencia(1.0, 1.6);

    float a, b;
    printf("Quantidade de mol de A e de B: ");
    if (scanf("%f %f", &amp;a, &amp;b) != 2 || a &lt; 0 || b &lt; 0) {
        printf("Valores invalidos\\n");
        return 1;
    }
    printf("Massa final = %.2f g\\n", calcularMassa(a, b));
    return 0;
}</pre>
    <p>Repare: a conta aparece em <b>um lugar só</b>, e as referências a reaproveitam.</p>
    <div class="note"><b>Erros do Quadro 7:</b><br>
    • A 3ª referência mostra o rótulo <b>"1,6 : 1,0"</b>, mas calcula 1,0 de A e 1,6 de B. Quem ler acha que 1,6 A + 1,0 B dá 562,58, quando dá <b>665,01</b>.<br>
    • O programa pede as "<b>massas</b>", mas o que se digita é a quantidade em <b>mol</b>.<br>
    • O resultado é massa, então a unidade é <b>g</b>, não "g/mol".<br>
    • A tabela do enunciado está com o título "Regras para escolha do guindaste", copiado da aula anterior.</div>`,
    ch:[
    {t:'choice', q:'O que o usuário digita nesse programa?', o:['A quantidade em mol de A e de B','A massa final','O nome dos compostos','O preço dos reagentes'], a:0, why:'A massa é o que se calcula.'},
    {t:'choice', q:'Qual é a unidade do resultado?', o:['g (gramas)','g/mol','mol','kN'], a:0, why:'mol × g/mol = g.'},
    {t:'choice', q:'Qual combinação a 3ª referência do material realmente calcula?', o:['1,0 mol de A e 1,6 mol de B','1,6 mol de A e 1,0 mol de B','1,6 de cada','1,4 de A e 1,6 de B'], a:0, why:'A conta é 1*mA + 1.6*mB, apesar do rótulo invertido.'},
    {t:'choice', q:'Qual a vantagem de mostrarReferencia chamar calcularMassa?', o:['A fórmula fica em um só lugar','O programa deixa de precisar do main','Os valores passam a ser globais','Não é preciso declarar tipos'], a:0, why:'Reaproveitar evita erros de cópia.'},
    {t:'bug', q:'Qual linha do material tem o rótulo trocado?', code:['printf("\\n 1,2 : 1,0 = %f", 1.2*mA + 1*mB);','printf("\\n 1,4 : 1,0 = %f", 1.4*mA + 1*mB);','printf("\\n 1,6 : 1,0 = %f", 1*mA + 1.6*mB);'], a:2, why:'O rótulo certo é 1,0 : 1,6.'},
    EMASS_GEN, EMASS_GEN, EMASS_GEN, EVAL_GEN
    ]},
  { title:'Arena: escopo e parâmetros', open:true, draw:12, ch:[ ELOC_GEN, ELOC_GEN, EGLO_GEN, EGLO_GEN, ESHA_GEN, ESHA_GEN, EEXT_GEN, EVAL_GEN, EVAL_GEN, ESWAP_GEN, EMIX_GEN, EMIX_GEN, EOUT_GEN, EMASS_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de escopo (local, global, nomes repetidos) e passagem por valor.</p>
    <div class="note">Lembrete: a local esconde a global; o parâmetro é uma cópia.</div>`},
  { title:'Passagem por referência: * e &', grp:'Passagem por referência (Unidade 4 / Aula 3)', open:true,
    lesson:`<p>Na passagem <b>por valor</b>, a função recebe uma cópia. Na passagem <b>por referência</b>, ela recebe o <b>endereço</b> da variável e mexe no <b>original</b>.</p>
    <pre>definição:  void testar(int *n1, int *n2)     // * : recebe endereços
dentro:     *n1 = -1;                          // * : o conteúdo
chamada:    testar(&amp;n1, &amp;n2);                  // &amp; : envia endereços</pre>
    <pre>#include &lt;stdio.h&gt;
void testar(int *n1, int *n2) {
    *n1 = -1;
    *n2 = -2;
    printf("Dentro: %d e %d\\n", *n1, *n2);
}

int main() {
    int n1 = 10;
    int n2 = 20;
    printf("Antes: %d e %d\\n", n1, n2);
    testar(&amp;n1, &amp;n2);
    printf("Depois: %d e %d\\n", n1, n2);    // -1 e -2
    return 0;
}</pre>
    <p><b>Vantagens:</b> altera variáveis de quem chamou, permite "devolver" <b>vários resultados</b> e evita copiar muitos dados. <b>Risco:</b> a função pode estragar dados sem querer.</p>
    <div class="note">Detalhe que ajuda a entender: no fundo, o C copia o <b>endereço</b> (passa o ponteiro por valor). É como entregar uma cópia da <b>chave</b>: a chave é outra, mas abre a mesma casa.</div>`,
    ch:[
    {t:'choice', q:'O que a função recebe na passagem por referência?', o:['O endereço da variável original','Uma cópia do valor','O nome da variável como texto','Sempre o valor zero'], a:0, why:'Com o endereço, ela altera o original.'},
    {t:'choice', q:'Qual símbolo se usa na CHAMADA para enviar o endereço de x?', o:['&x','*x','x*','@x'], a:0, why:'& significa "endereço de".'},
    {t:'choice', q:'Dentro de void f(int *n), como somar 1 ao valor original?', o:['*n = *n + 1;','n = n + 1;','&n = &n + 1;','int n = n + 1;'], a:0, why:'*n é o conteúdo. n = n + 1 moveria o ponteiro.'},
    {t:'choice', q:'Qual é um risco da passagem por referência?', o:['A função pode modificar indevidamente os dados de quem chamou','O programa deixa de compilar','A função não pode usar printf','Só funciona com char'], a:0, why:'Ela tem acesso ao original.'},
    {t:'bug', q:'A intenção é zerar o placar. Qual linha está errada?', code:['void zerar(int *placar) {','    placar = 0;','}','// chamada: zerar(&pontos);'], a:1, why:'Isso muda o ponteiro. O certo é *placar = 0;'},
    {t:'bug', q:'Qual linha chama a função do jeito errado?', code:['void dobrar(int *n) { *n *= 2; }','int main() {','    int x = 4;','    dobrar(x);','}'], a:3, why:'Falta o &: dobrar(&x);'},
    {t:'order', q:'Monte uma função que troca dois valores:', l:['void trocar(int *x, int *y) {','    int t = *x;','    *x = *y;','    *y = t;','}'], why:'Guarda o primeiro, copia o segundo por cima e devolve o guardado.'},
    RSIM_GEN, RSIM_GEN, RMIX_GEN, RMIX_GEN, RSWAP_GEN, RSWAP_GEN, RDOIS_GEN, RDOIS_GEN, ROUT_GEN, ROUT_GEN
    ]},
  { title:'Passando vetores e matrizes para funções', open:true,
    lesson:`<p>Vetor passado a uma função vai <b>sempre por referência</b>: o que chega é o endereço do primeiro elemento. Por isso <b>não se usa &amp;</b> na chamada.</p>
    <pre>void f(int v[])     // as duas formas
void f(int *v)      // significam o mesmo
f(numeros);         // chamada: só o nome</pre>
    <pre>#include &lt;stdio.h&gt;
void inserir(int a[]) {
    for (int i = 0; i &lt; 3; i++) {
        printf("Digite o valor %d: ", i);
        scanf("%d", &amp;a[i]);              // preenche o vetor original
    }
}

void imprimirDobro(int b[]) {
    for (int i = 0; i &lt; 3; i++) {
        printf("\\ndobro de numeros[%d] = %d", i, 2 * b[i]);
    }
}

int main() {
    int numeros[3];
    inserir(numeros);
    imprimirDobro(numeros);
    return 0;
}</pre>
    <p><b>Matrizes:</b> é preciso informar ao menos o número de <b>colunas</b>: <code>int mat[3][3]</code> ou <code>int mat[][3]</code>.</p>
    <pre>#include &lt;stdio.h&gt;
int somar(int mat[][3], int linhas) {
    int s = 0;
    for (int i = 0; i &lt; linhas; i++)
        for (int j = 0; j &lt; 3; j++)
            s += mat[i][j];
    return s;
}

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d\\n", somar(m, 2));          // 21
    return 0;
}</pre>
    <p>A função não sabe o tamanho do vetor: <b>passe a quantidade</b> como outro parâmetro.</p>
    <div class="note"><b>Cuidado com o material:</b> <code>int mat[][3]</code> aceita matrizes com <b>quantidades de linhas</b> diferentes, não de qualquer tamanho (as colunas são fixas em 3). E no Quadro 2 a tela mostra <code>numeros[0] = 4</code>, mas o vetor guarda 2: o que aparece é o <b>dobro</b>.</div>`,
    ch:[
    {t:'choice', q:'Como um vetor é passado para uma função em C?', o:['Por referência: chega o endereço do primeiro elemento','Copiado elemento por elemento','Não é possível passar vetores','Apenas o primeiro número'], a:0, why:'Alterações na função afetam o vetor original.'},
    {t:'choice', q:'Em int mat[][3], o que é obrigatório informar?', o:['O número de colunas','O número de linhas','A soma dos elementos','O nome da matriz original'], a:0, why:'O C precisa das colunas para localizar cada linha.'},
    {t:'choice', q:'Por que se costuma passar também a quantidade de elementos (int n)?', o:['A função recebe só o endereço e não sabe onde o vetor termina','Para o vetor ser copiado','Porque o C proíbe for','Para economizar memória'], a:0, why:'Sem o tamanho, ela pode passar do fim.'},
    {t:'bug', q:'Qual linha chama a função incorretamente?', code:['void mostrar(int v[], int n);','int main() {','    int notas[3] = {7, 8, 9};','    mostrar(notas[], 3);','}'], a:3, why:'Na chamada vai só o nome: mostrar(notas, 3);'},
    {t:'bug', q:'Qual cabeçalho de matriz não compila?', code:['void a(int mat[3][3]);','void b(int mat[][3]);','void c(int mat[][]);'], a:2, why:'Sem o número de colunas o C não sabe onde começa cada linha.'},
    RVET_GEN, RVET_GEN, RVET_GEN, RSOMA_GEN, RSOMA_GEN, RMAT_GEN, RMAT_GEN, RMAT_GEN, RCALL_GEN, RCALL_GEN
    ]},
  { title:'Passando structs por referência', open:true,
    lesson:`<p>Uma struct passada normalmente é <b>copiada inteira</b>. Passando o <b>endereço</b>, a função altera a original e evita a cópia. Dentro da função, use a <b>seta</b> <code>-&gt;</code>.</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;      // necessário para strcpy

struct Pessoa {
    char nome[50];
    int idade;
};

void modificarPessoa(struct Pessoa *p) {
    p-&gt;idade = 30;
}

int main() {
    struct Pessoa pessoa1;
    strcpy(pessoa1.nome, "Joao");
    pessoa1.idade = 25;

    modificarPessoa(&amp;pessoa1);

    printf("Nome: %s\\n", pessoa1.nome);
    printf("Idade: %d\\n", pessoa1.idade);    // 30
    return 0;
}</pre>
    <div class="note"><b>Erro do Quadro 3:</b> falta <code>#include &lt;string.h&gt;</code>. Sem ele o gcc atual recusa o <code>strcpy</code> e o programa não compila.</div>`,
    ch:[
    {t:'choice', q:'Como passar a struct pessoa1 por referência?', o:['modificarPessoa(&pessoa1);','modificarPessoa(pessoa1);','modificarPessoa(*pessoa1);','modificarPessoa(pessoa1->);'], a:0, why:'Envia o endereço com &.'},
    {t:'choice', q:'Dentro de void f(struct Pessoa *p), como mudar a idade?', o:['p->idade = 30;','p.idade = 30;','*p.idade = 30;','Pessoa.idade = 30;'], a:0, why:'Ponteiro para struct usa seta.'},
    {t:'choice', q:'Qual biblioteca faltou no Quadro 3?', o:['string.h','math.h','stdlib.h','time.h'], a:0, why:'strcpy está em string.h.'},
    {t:'choice', q:'Que vantagem há em passar uma struct grande por referência?', o:['Evita copiar todos os campos a cada chamada','Os campos ficam globais','A struct vira um vetor','Não é preciso declará-la'], a:0, why:'Só o endereço é copiado.'},
    {t:'bug', q:'Qual linha usa o operador errado?', code:['void aniversario(struct Pessoa *p) {','    p.idade++;','}'], a:1, why:'p é ponteiro: p->idade++;'},
    RSTR_GEN, RSTR_GEN, RSTR_GEN, RSTR_GEN
    ]},
  { title:'Estudo de caso: o total da compra', open:true,
    lesson:`<p><b>Problema:</b> calcular o total de uma compra com preços e quantidades, usando uma função que devolve o resultado <b>por referência</b>.</p>
    <pre>#include &lt;stdio.h&gt;
#define MAX 50

void calcularPrecoTotal(float preco[], int qtd[], int n, float *total) {
    *total = 0;
    for (int i = 0; i &lt; n; i++) {
        *total += preco[i] * qtd[i];
    }
}

int main() {
    float preco[MAX], total;
    int qtd[MAX], n;

    printf("Numero de itens (1 a %d): ", MAX);
    if (scanf("%d", &amp;n) != 1 || n &lt; 1 || n &gt; MAX) {
        printf("Quantidade invalida\\n");
        return 1;
    }
    for (int i = 0; i &lt; n; i++) {
        printf("Preco do item %d (use ponto): ", i + 1);
        if (scanf("%f", &amp;preco[i]) != 1 || preco[i] &lt; 0) {
            printf("Preco invalido\\n");
            return 1;
        }
        printf("Quantidade do item %d: ", i + 1);
        if (scanf("%d", &amp;qtd[i]) != 1 || qtd[i] &lt; 0) {
            printf("Quantidade invalida\\n");
            return 1;
        }
    }

    calcularPrecoTotal(preco, qtd, n, &amp;total);
    printf("Total da compra: R$ %.2f\\n", total);
    return 0;
}</pre>
    <p>Os vetores vão <b>pelo nome</b> (já são referência); o total vai com <b>&amp;</b>, porque a função precisa escrever nele.</p>
    <div class="note"><b>Problemas no Quadro 4:</b><br>
    • Não confere o que é digitado. Testei digitando o preço com <b>vírgula</b> (10,50): o total saiu <b>negativo, na casa dos bilhões</b>.<br>
    • Aceita número de itens negativo, o que cria um vetor de tamanho inválido.<br>
    • O texto diz que os vetores são passados "para garantir a atualização": eles só são <b>lidos</b>. Quem é atualizado é <code>precoTotal</code>.</div>`,
    ch:[
    {t:'choice', q:'Qual variável a função calcularPrecoTotal realmente altera?', o:['total','preco','qtd','n'], a:0, why:'Os vetores são só lidos; o resultado vai para *total.'},
    {t:'choice', q:'Por que total é passado com & e os vetores não?', o:['O nome de um vetor já é um endereço; total é uma variável simples','Vetores são passados por valor','total é global','O & só serve para float'], a:0, why:'Variável simples precisa do & para ir por referência.'},
    {t:'choice', q:'No Quadro 4, o que acontece ao digitar o preço como 10,50?', o:['O total sai errado, pois o scanf para na vírgula','O programa converte para 10.50','O gcc não compila','O preço vira zero e há um aviso'], a:0, why:'O C usa ponto decimal; a vírgula bagunça as leituras seguintes.'},
    {t:'choice', q:'Para que serve *total = 0; no início da função?', o:['Começar a soma do zero antes de acumular','Apagar os preços','Encerrar a função','Criar um ponteiro novo'], a:0, why:'Sem zerar, somaria sobre lixo de memória.'},
    {t:'bug', q:'Qual linha da chamada está errada?', code:['float preco[3], total;','int qtd[3];','calcularPrecoTotal(preco, qtd, 3, total);'], a:2, why:'A função espera um endereço: &total.'},
    RTOT_GEN, RTOT_GEN, RTOT_GEN, RDOIS_GEN
    ]},
  { title:'Arena: passagem por referência', open:true, draw:12, ch:[ RSIM_GEN, RMIX_GEN, RMIX_GEN, RSWAP_GEN, RSWAP_GEN, RDOIS_GEN, RVET_GEN, RSOMA_GEN, RMAT_GEN, RSTR_GEN, RSTR_GEN, RTOT_GEN, ROUT_GEN, RCALL_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de passagem por referência: variáveis, vetores, matrizes e structs.</p>
    <div class="note">Lembrete: * na definição, &amp; na chamada; vetor e matriz vão só pelo nome.</div>`},
  { title:'Recursividade: caso base e chamadas', grp:'Recursividade (Unidade 4 / Aula 4)', open:true,
    lesson:`<p><b>Recursividade</b> é uma função <b>chamar a si mesma</b>. Cada chamada cria uma <b>instância</b> nova na memória, com as próprias variáveis.</p>
    <p>Toda função recursiva precisa de duas partes:</p>
    <ul><li><b>Caso base:</b> a situação mais simples, que responde sem chamar a si mesma.</li><li><b>Chamada recursiva:</b> chama a si mesma com um problema <b>menor</b>, que se aproxima do caso base.</li></ul>
    <pre>#include &lt;stdio.h&gt;
int somar(int valor) {
    if (valor &lt;= 0) {                        // caso base
        return 0;
    }
    return valor + somar(valor - 1);         // chamada recursiva
}

int main() {
    int n;
    printf("Digite um numero inteiro positivo: ");
    if (scanf("%d", &amp;n) != 1 || n &lt; 0 || n &gt; 10000) {
        printf("Numero invalido\\n");
        return 1;
    }
    printf("Resultado da soma = %d\\n", somar(n));
    return 0;
}</pre>
    <pre>somar(2)  = 2 + somar(1)          ida
  somar(1)  = 1 + somar(0)
    somar(0)  = 0                 caso base
  somar(1)  = 1 + 0 = 1           volta
somar(2)  = 2 + 1 = 3</pre>
    <p>Sem caso base alcançável, as chamadas não param e a memória estoura.</p>
    <div class="note"><b>Erros do material:</b><br>
    • No Quadro 1 o critério é <code>valor != 0</code>. Digitando <b>-1</b>, nunca se chega a zero: testei e o programa <b>travou</b> por estouro de memória.<br>
    • O modelo usa <code>void main()</code>; o correto em C é <code>int main()</code>.</div>`,
    ch:[
    {t:'choice', q:'O que torna uma função recursiva?', o:['Ela chama a si mesma','Ela tem um laço for','Ela não tem parâmetros','Ela é chamada pelo main duas vezes'], a:0, why:'Recursão é a função invocar ela própria.'},
    {t:'choice', q:'O que é o caso base?', o:['A situação mais simples, que encerra as chamadas','A primeira linha do main','O maior valor possível','A biblioteca usada'], a:0, why:'Sem ele, a recursão não termina.'},
    {t:'choice', q:'As variáveis de duas instâncias da mesma função são...', o:['Independentes, cada uma no seu espaço de memória','A mesma variável','Sempre globais','Apagadas antes de usar'], a:0, why:'Cada chamada tem as próprias cópias.'},
    {t:'choice', q:'No Quadro 1, o que acontece se o usuário digitar -1?', o:['As chamadas não param e o programa trava','Devolve 0','Devolve 1','O gcc não compila'], a:0, why:'-1, -2, -3... nunca chega a ser igual a 0.'},
    {t:'order', q:'Monte uma função recursiva que soma de 1 até n:', l:['int somar(int n) {','    if (n <= 0) {','        return 0;','    }','    return n + somar(n - 1);'], why:'Primeiro o caso base; depois a chamada com um valor menor.'},
    {t:'bug', q:'Qual linha faz a recursão não se aproximar do caso base?', code:['int somar(int n) {','    if (n <= 0) return 0;','    return n + somar(n);','}'], a:2, why:'Chama com o mesmo n para sempre. Use somar(n - 1).'},
    CSOMA_GEN, CSOMA_GEN, CSOMA_GEN, CCALL_GEN, CCALL_GEN, CINF_GEN, CINF_GEN
    ]},
  { title:'Fatorial passo a passo', open:true,
    lesson:`<p><b>Fatorial:</b> n! = n × (n−1) × ... × 2 × 1. Por definição, <b>0! = 1</b>. Exemplo: 5! = 120.</p>
    <p>Repare que 5! = 5 × 4!. O problema contém uma versão menor dele mesmo: ideal para recursão.</p>
    <pre>#include &lt;stdio.h&gt;
long long fatorial(int valor) {
    if (valor &lt;= 1) {                        // caso base
        return 1;
    }
    return valor * fatorial(valor - 1);
}

int main() {
    int n;
    printf("Digite um numero de 0 a 20: ");
    if (scanf("%d", &amp;n) != 1 || n &lt; 0 || n &gt; 20) {
        printf("Fora do limite\\n");
        return 1;
    }
    printf("Fatorial = %lld\\n", fatorial(n));
    return 0;
}</pre>
    <pre>fatorial(2) = 2 * fatorial(1)
              fatorial(1) = 1
fatorial(2) = 2 * 1 = 2</pre>
    <div class="note"><b>Erros do material:</b><br>
    • A Figura 3 mostra "<b>2*1 = 1</b>". O certo é <b>2</b>.<br>
    • Com <code>int</code>, o resultado fica <b>errado a partir de 13!</b>. Testei: o programa mostrou 1932053504, mas 13! = 6227020800. E 20! saiu <b>negativo</b>. <code>long long</code> vai até 20!.</div>`,
    ch:[
    {t:'num', q:'Quanto é 4! ?', ans:24, hint:'4 × 3 × 2 × 1.', why:'4 × 3 × 2 × 1 = 24.'},
    {t:'choice', q:'Quanto é 0! ?', o:['1','0','Não existe','10'], a:0, why:'É o caso base, por definição.'},
    {t:'choice', q:'A Figura 3 do material diz que 2 * 1 resulta em 1. Qual é o correto?', o:['2','1','3','0'], a:0, why:'É um erro de digitação da figura.'},
    {t:'choice', q:'Por que o programa com int mostra um valor errado para 13! ?', o:['O resultado é grande demais para um int','O caso base está errado','13 é ímpar','Falta um laço for'], a:0, why:'int guarda até cerca de 2,1 bilhões.'},
    {t:'order', q:'Ordene o que acontece ao calcular fatorial(2):', l:['fatorial(2) chama fatorial(1)','fatorial(1) é o caso base e devolve 1','fatorial(2) calcula 2 * 1','O main recebe 2'], why:'A ida abre as chamadas; a volta faz as contas.'},
    {t:'bug', q:'Qual linha está errada neste fatorial?', code:['int fatorial(int n) {','    if (n <= 1) return 0;','    return n * fatorial(n - 1);','}'], a:1, why:'O caso base deve devolver 1: com 0, tudo seria multiplicado por zero.'},
    CFAT_GEN, CFAT_GEN, CFAT_GEN, CPOT_GEN, CPOT_GEN, CPOT_GEN, CORD_GEN, CORD_GEN
    ]},
  { title:'Recursão ou repetição?', open:true,
    lesson:`<p>Quase tudo que se faz com recursão também se faz com um <b>laço</b>. A soma de antes, das duas formas:</p>
    <pre>#include &lt;stdio.h&gt;
int somaRecursiva(int n) {
    if (n &lt;= 0) return 0;
    return n + somaRecursiva(n - 1);
}

int somaLaco(int n) {
    int resultado = 0;                 // precisa começar em zero
    for (int i = 1; i &lt;= n; i++) {
        resultado += i;
    }
    return resultado;
}

int main() {
    printf("%d %d\\n", somaRecursiva(100), somaLaco(100));
    return 0;
}</pre>
    <ul><li><b>Laço:</b> gasta menos memória.</li><li><b>Recursão:</b> pode ficar mais clara quando o problema contém uma versão menor dele mesmo.</li></ul>
    <p><b>Receita:</b> se o caso é pequeno, resolva direto; senão, reduza para um caso menor, aplique o mesmo método e monte a resposta.</p>
    <div class="note">No trecho de <code>for</code> do material não aparece <code>resultado = 0</code>. Sem isso, a soma começa com lixo de memória.</div>`,
    ch:[
    {t:'choice', q:'Qual é a principal desvantagem da recursão em relação ao laço?', o:['Pode consumir mais memória','Não consegue somar','Não compila no gcc','Só funciona com char'], a:0, why:'Cada chamada pendente ocupa memória.'},
    {t:'choice', q:'Quando a recursão costuma ser uma boa escolha?', o:['Quando o problema contém uma versão menor dele mesmo','Sempre que houver um número','Quando não se sabe usar if','Para imprimir um texto fixo'], a:0, why:'Fatorial e percursos em árvore são exemplos.'},
    {t:'bug', q:'O que está faltando? Aponte a linha problemática.', code:['int resultado;','for (int i = 1; i <= 5; i++) {','    resultado += i;','}'], a:0, why:'resultado precisa começar em 0.'},
    {t:'num', q:'Quanto vale a soma 1 + 2 + ... + 100, calculada pelas duas funções?', ans:5050, hint:'n × (n + 1) / 2.', why:'100 × 101 / 2 = 5050.'},
    CDIG_GEN, CDIG_GEN, CDIG_GEN, CFIB_GEN, CFIB_GEN, CVET_GEN, CVET_GEN, CVET_GEN
    ]},
  { title:'Estudo de caso: raiz quadrada de Newton', open:true,
    lesson:`<p><b>Problema:</b> calcular a raiz quadrada por <b>aproximações sucessivas</b>.</p>
    <pre>próxima = (anterior² + n) / (2 × anterior)

n = 16, chute inicial n/2 = 8
8 → 5 → 4,1 → 4,0012 → 4,000000</pre>
    <p><b>Caso base:</b> parar quando duas aproximações seguidas diferem menos que <b>0,001</b>.</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

double calcularRaiz(double n, double raizAnt, int passos) {
    double raiz = (raizAnt * raizAnt + n) / (2 * raizAnt);
    if (fabs(raiz - raizAnt) &lt; 0.001 || passos &gt;= 1000) {
        return raiz;
    }
    return calcularRaiz(n, raiz, passos + 1);
}

int main() {
    double numero;
    printf("Digite um numero para calcular a raiz: ");
    if (scanf("%lf", &amp;numero) != 1 || numero &lt; 0) {
        printf("Informe um numero maior ou igual a zero\\n");
        return 1;
    }
    double raiz = 0;
    if (numero &gt; 0) {                        // zero evita divisao por zero
        raiz = calcularRaiz(numero, numero / 2, 0);
    }
    printf("Raiz quadrada: %.4f\\n", raiz);
    return 0;
}</pre>
    <p>No OnlineGDB funciona direto; em alguns terminais é preciso compilar com <code>-lm</code> para usar <code>math.h</code>.</p>
    <div class="note"><b>Problemas no Quadro 3 (testados no gcc):</b><br>
    • Digitando <b>0</b>, há divisão por zero e o programa <b>trava</b>.<br>
    • Digitando um <b>número negativo</b>, a conta nunca converge e o programa <b>trava</b>.<br>
    • Usa <code>void main()</code> em vez de <code>int main()</code>.</div>`,
    ch:[
    {t:'choice', q:'Qual é o critério de parada do cálculo da raiz?', o:['A diferença entre duas aproximações ser menor que 0,001','Fazer sempre 2 chamadas','A raiz ser um número inteiro','O usuário apertar Enter'], a:0, why:'É o caso base dessa recursão.'},
    {t:'choice', q:'Qual é o chute inicial usado?', o:['Metade do número informado','O próprio número ao quadrado','Sempre 1000','Zero'], a:0, why:'numero / 2.'},
    {t:'choice', q:'O que faz a função fabs?', o:['Devolve o valor absoluto (sem sinal)','Calcula a potência','Calcula o fatorial','Arredonda para inteiro'], a:0, why:'Assim a diferença é positiva, seja qual for a ordem.'},
    {t:'choice', q:'Que valores o programa precisa recusar ou tratar?', o:['Negativos e zero','Todos os números pares','Números maiores que 10','Números decimais'], a:0, why:'Negativo não tem raiz real; zero causa divisão por zero com o chute n/2.'},
    {t:'choice', q:'Um critério de parada MENOR (por exemplo 0,000001) torna o resultado...', o:['Mais preciso, com possivelmente mais chamadas','Menos preciso','Sempre inteiro','Negativo'], a:0, why:'Exige aproximações mais próximas entre si.'},
    {t:'bug', q:'Qual linha do material não trata o zero?', code:['float calcularRaiz(float n, float raizAnt) {','    float raiz = (pow(raizAnt, 2) + n) / (2 * raizAnt);','    if (fabs(raiz - raizAnt) < 0.001)','        return raiz;'], a:1, why:'Com raizAnt = 0, divide por zero.'},
    CNEW_GEN, CNEW_GEN, CNEW_GEN, CNEW_GEN
    ]},
  { title:'Arena: recursividade', open:true, draw:12, ch:[ CSOMA_GEN, CSOMA_GEN, CFAT_GEN, CFAT_GEN, CPOT_GEN, CDIG_GEN, CFIB_GEN, CVET_GEN, CCALL_GEN, CORD_GEN, CORD_GEN, CINF_GEN, CNEW_GEN, CDIG_GEN ],
    lesson:`<p>A arena sorteia <b>12 desafios</b> de recursividade: somas, fatorial, potência, dígitos, Fibonacci, vetores, ordem de execução e caso base.</p>
    <div class="note">Lembrete: ache o caso base primeiro; depois abra as chamadas e volte somando.</div>`},
  { title:'Revisão da Unidade 4', grp:'Fechamento da Unidade 4', open:true,
    lesson:`<p>Os quatro blocos da unidade:</p>
    <table>
    <tr><th>Tema</th><th>Ideia central</th></tr>
    <tr><td>Procedimento e função</td><td>Procedimento (<code>void</code>) só executa; função devolve um valor com <code>return</code>.</td></tr>
    <tr><td>Escopo</td><td>Local vale dentro do bloco; global vale no programa todo.</td></tr>
    <tr><td>Passagem de parâmetros</td><td>Por valor: cópia. Por referência: endereço, altera o original.</td></tr>
    <tr><td>Recursividade</td><td>Função que chama a si mesma até o caso base.</td></tr>
    </table>
    <p><b>Perguntas do "Reflita"</b>, em poucas palavras:</p>
    <ul>
    <li><b>Procedimento ou função?</b> Se quem chamou precisa de um resultado (ou saber se deu certo), use função; se é só uma ação, como mostrar um menu, procedimento basta.</li>
    <li><b>Valor ou referência?</b> Valor protege o original, mas copia os dados. Referência altera o original e evita copiar structs grandes.</li>
    <li><b>Quando a recursão vale a pena?</b> Quando o problema contém versões menores dele mesmo, como pastas dentro de pastas. Para somas simples, o laço gasta menos memória.</li>
    </ul>`,
    ch:[
    {t:'choice', q:'Qual declaração é de um procedimento?', o:['void mostrarMenu()','int somar(int a, int b)','float media(float a, float b)','char inicial(char nome[])'], a:0, why:'void não devolve valor.'},
    {t:'choice', q:'Uma variável declarada dentro de uma função pode ser usada...', o:['Somente dentro daquele bloco','Em qualquer arquivo','Em todas as funções','Apenas no main'], a:0, why:'Escopo local.'},
    {t:'choice', q:'Para uma função alterar o saldo de uma conta do main, ela deve receber...', o:['O endereço da conta','Uma cópia da conta','O nome do titular','Apenas o número da conta'], a:0, why:'Passagem por referência.'},
    {t:'choice', q:'O que impede uma recursão de continuar para sempre?', o:['Um caso base que é alcançado','O return 0 do main','Uma variável global','O comando printf'], a:0, why:'Sem caso base alcançável, a memória estoura.'},
    FRET_GEN, FCHAIN_GEN, ESHA_GEN, EMIX_GEN, RMIX_GEN, RSTR_GEN, CSOMA_GEN, CORD_GEN
    ]},
  { title:'Estudo de caso: sistema bancário', open:true,
    lesson:`<p><b>Problema:</b> duas contas, com <b>depósito</b>, <b>saque</b> e <b>transferência</b>, um menu e tratamento de erros. As funções recebem o <b>endereço</b> da conta para alterar o saldo original.</p>
    <p>A resolução abaixo já traz o tratamento de erros que o material deixa como desafio:</p>
    <pre>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

typedef struct {
    int numero;
    char titular[50];
    double saldo;
} Conta;

int realizarDeposito(Conta *conta, double valor) {
    if (!(valor &gt; 0 &amp;&amp; valor &lt;= 1000000)) {
        printf("Valor invalido.\\n");
        return 0;
    }
    conta-&gt;saldo += valor;
    return 1;
}

int realizarSaque(Conta *conta, double valor) {
    if (!(valor &gt; 0)) {
        printf("Valor invalido.\\n");
        return 0;
    }
    if (valor &gt; conta-&gt;saldo) {
        printf("Saldo insuficiente.\\n");
        return 0;
    }
    conta-&gt;saldo -= valor;
    return 1;
}

int realizarTransferencia(Conta *origem, Conta *destino, double valor) {
    if (origem == destino) {
        printf("Escolha contas diferentes.\\n");
        return 0;
    }
    if (!realizarSaque(origem, valor)) {
        printf("Transferencia cancelada.\\n");
        return 0;
    }
    destino-&gt;saldo += valor;
    return 1;
}

// repete a pergunta ate receber so um numero (use ponto nos centavos)
double lerNumero(const char *pergunta) {
    char linha[64], sobra;
    double n;
    while (1) {
        printf("%s", pergunta);
        if (fgets(linha, sizeof linha, stdin) == NULL) {
            exit(0);
        }
        if (sscanf(linha, "%lf %c", &amp;n, &amp;sobra) == 1) {
            return n;
        }
        printf("Digite apenas um numero.\\n");
    }
}

// devolve o indice da conta (0 ou 1), ou -1 se nao existir
int lerConta(const char *pergunta) {
    double n = lerNumero(pergunta);
    if (n == 1) return 0;
    if (n == 2) return 1;
    printf("Conta inexistente.\\n");
    return -1;
}

int main() {
    Conta contas[2] = {{1, "Cliente1", 1000}, {2, "Cliente2", 500}};
    int op, a, b;

    do {
        printf("\\nConta 1: R$ %.2f\\n", contas[0].saldo);
        printf("Conta 2: R$ %.2f\\n", contas[1].saldo);
        printf("1-Deposito 2-Saque 3-Transferencia 4-Sair\\n");
        op = (int) lerNumero("Opcao: ");

        switch (op) {
        case 1:
            a = lerConta("Conta: ");
            if (a &gt;= 0) realizarDeposito(&amp;contas[a], lerNumero("Valor: "));
            break;
        case 2:
            a = lerConta("Conta: ");
            if (a &gt;= 0) realizarSaque(&amp;contas[a], lerNumero("Valor: "));
            break;
        case 3:
            a = lerConta("Conta de origem: ");
            if (a &lt; 0) break;
            b = lerConta("Conta de destino: ");
            if (b &gt;= 0) realizarTransferencia(&amp;contas[a], &amp;contas[b], lerNumero("Valor: "));
            break;
        case 4:
            break;
        default:
            printf("Opcao invalida.\\n");
        }
    } while (op != 4);

    return 0;
}</pre>
    <div class="note"><b>Falhas da resolução do material (testadas no gcc):</b><br>
    • Depósito de <b>-5000</b> é aceito: a conta fica em -4000.<br>
    • Transferir <b>-800</b> tira dinheiro da conta de <b>destino</b>.<br>
    • Digitando o valor com <b>vírgula</b> (10,50), o programa entra em <b>repetição infinita</b>, depositando sem parar.<br>
    • Não confere o número da conta: com um número como 1000000, o programa <b>fecha com erro</b>.</div>`,
    ch:[
    {t:'choice', q:'Por que realizarSaque recebe Conta *conta?', o:['Para alterar o saldo da conta original','Para criar uma conta nova','Para economizar o printf','Porque saldo é global'], a:0, why:'Com uma cópia, o saldo do main não mudaria.'},
    {t:'choice', q:'Que vantagem há em realizarSaque devolver 1 ou 0?', o:['A transferência sabe se pode depositar no destino','O saldo fica inteiro','O menu fica menor','Evita usar struct'], a:0, why:'Se o saque falhar, nada é depositado.'},
    {t:'choice', q:'O que a resolução do material deixa acontecer?', o:['Depositar um valor negativo','Criar três contas','Sacar sem escolher conta','Mudar o nome do banco'], a:0, why:'Falta conferir se o valor é positivo.'},
    {t:'choice', q:'O enunciado numera as contas 1 e 2. Qual posição do vetor é a conta de número cc?', o:['contas[cc - 1]','contas[cc]','contas[cc + 1]','contas[0]'], a:0, why:'Índices começam em 0. Antes é preciso conferir se cc é 1 ou 2.'},
    {t:'order', q:'Monte a transferência segura:', l:['int transferir(Conta *o, Conta *d, int v) {','    if (!sacar(o, v)) {','        return 0;','    }','    depositar(d, v);','    return 1;'], why:'Só deposita depois que o saque deu certo.'},
    {t:'bug', q:'Qual linha permite sacar um valor negativo?', code:['int sacar(Conta *c, int v) {','    if (v > c->saldo) return 0;','    c->saldo -= v;','    return 1;','}'], a:1, why:'Falta recusar também v <= 0.'},
    BSEG_GEN, BSEG_GEN, BSEG_GEN, BOK_GEN, BOK_GEN, BMAT_GEN, BMAT_GEN
    ]},
  { title:'Chefão da Unidade 4: funções e recursão', open:true, draw:15, ch:[ FRET_GEN, FCHAIN_GEN, FSTAT_GEN, ELOC_GEN, EGLO_GEN, ESHA_GEN, EMIX_GEN, RSIM_GEN, RSWAP_GEN, RVET_GEN, RSTR_GEN, RDOIS_GEN, CSOMA_GEN, CFAT_GEN, CDIG_GEN, CORD_GEN, BSEG_GEN, BMAT_GEN ],
    lesson:`<p>O chefão sorteia <b>15 desafios</b> da unidade inteira: funções, escopo, passagem por valor e por referência, recursividade e o sistema bancário.</p>
    <div class="note">Antes de responder, pergunte: a função recebeu uma cópia ou o endereço?</div>`}
]},
{ id:'logic', icon:'🧠', name:'Lógica & Código', desc:'Variáveis, tipos, condições, loops e funções.', missions:[
  { title:'Variáveis e tipos',
    lesson:`<p>Uma <b>variável</b> é um nome que aponta para um valor na memória. Cada valor tem um <b>tipo</b>: número, texto (string), booleano...</p>
    <p>Em JavaScript: <code>const</code> não pode ser reatribuída; <code>let</code> pode. O operador <code>+</code> soma números, mas <b>concatena</b> se houver uma string (coerção de tipos).</p>`,
    ch:[
    {t:'choice', q:'O que o código abaixo imprime em JavaScript?', code:'console.log("5" + 3);', o:['8','53','Erro','NaN'], a:1, why:'Com uma string envolvida, o + vira concatenação: "5" + "3" = "53". Isso é coerção de tipo — fonte clássica de bugs.'},
    {t:'type', q:'Declare uma constante chamada idade com o valor 30 (JavaScript).', pre:'js> ', rx:['^const\\s+idade\\s*=\\s*30\\s*;?$'], ex:'const idade = 30;', hint:'const nome = valor;', why:'const garante que o nome não será reatribuído, deixando o código mais previsível.'},
    {t:'bug', q:'Clique na linha com o bug (Python).', code:['preco = 10','quantidade = 3','total = preco + quantidade','print(total)'], a:2, why:'O total deveria ser preco * quantidade (30). Somar dá 13. Bug de lógica: roda sem erro, por isso é o mais perigoso.'}
  ]},
  { title:'Condições, loops e funções',
    lesson:`<p><b>Condições</b> (<code>if/else</code>) escolhem caminhos. <b>Loops</b> (<code>for</code>, <code>while</code>) repetem. <b>Funções</b> agrupam lógica reutilizável: recebem parâmetros e devolvem um resultado.</p>
    <p>Todo loop precisa de uma <b>condição de parada</b>; sem ela, o programa trava (loop infinito).</p>`,
    ch:[
    {t:'order', q:'Monte um loop que imprime 0, 1 e 2 (JavaScript).', l:['for (let i = 0; i < 3; i++) {','  console.log(i);','}'], why:'for (início; condição; passo): começa em 0, roda enquanto i < 3, soma 1 a cada volta.'},
    {t:'choice', q:'Qual expressão significa "maior ou igual a 18"?', o:['idade > 18','idade >= 18','idade => 18','idade == 81'], a:1, why:'>= é o operador correto. => é a sintaxe de arrow function em JS, não comparação.'},
    {t:'choice', q:'O que acontece neste código?', code:'let i = 0;\nwhile (i < 3) {\n  console.log(i);\n}', o:['Imprime 0, 1, 2','Loop infinito: i nunca muda','Erro de sintaxe','Não imprime nada'], a:1, why:'Faltou i++ dentro do while. A condição i < 3 nunca fica falsa e o programa trava imprimindo 0 para sempre.'},
    {t:'type', q:'Em Python, escreva numa linha a função dobro(n) que retorna o dobro de n.', pre:'py> ', rx:['^def\\s+dobro\\(\\s*n\\s*\\)\\s*:\\s*return\\s+(n\\s*\\*\\s*2|2\\s*\\*\\s*n|n\\s*\\+\\s*n)$'], ex:'def dobro(n): return n * 2', hint:'def nome(param): return expressão', why:'Funções puras (mesma entrada, mesma saída, sem efeitos colaterais) são fáceis de testar.'}
  ]}
]},
{ id:'git', icon:'🌿', name:'Git & Repositórios', desc:'Versionamento, commits, branches e merge.', missions:[
  { title:'Primeiros commits',
    lesson:`<p>Git guarda o histórico do projeto em 4 áreas: <b>working directory</b> (seus arquivos) → <b>staging</b> (<code>git add</code>) → <b>repositório local</b> (<code>git commit</code>) → <b>remoto</b> (<code>git push</code>).</p>
    <p><b>Git</b> é a ferramenta. <b>GitHub/GitLab</b> são serviços que hospedam repositórios Git.</p>`,
    ch:[
    {t:'type', q:'Inicie um repositório Git na pasta atual.', pre:'$ ', rx:['^git\\s+init$'], ex:'git init', hint:'git + palavra em inglês para "iniciar"', why:'Cria a pasta oculta .git, onde todo o histórico fica guardado.'},
    {t:'order', q:'Ordene o fluxo para enviar uma alteração ao remoto.', l:['git add .','git commit -m "corrige login"','git push origin main'], why:'add coloca no staging, commit grava no histórico local, push envia ao remoto.'},
    {t:'choice', q:'Qual a diferença entre Git e GitHub?', o:['São a mesma coisa','Git é o sistema de versionamento; GitHub é uma plataforma que hospeda repositórios Git','Git só funciona com JavaScript','GitHub é o programa instalado no PC'], a:1, why:'Você pode usar Git sem GitHub (e hospedar no GitLab, Bitbucket ou no seu próprio servidor).'}
  ]},
  { title:'Branches e merge',
    lesson:`<p>Uma <b>branch</b> é uma linha paralela de desenvolvimento. Boas práticas: <code>main</code> sempre estável, uma branch por funcionalidade (<code>feature/login</code>), integração via <b>Pull Request</b> com revisão.</p>
    <p>Se duas pessoas alteram a mesma linha, ocorre <b>conflito de merge</b>: você decide o código final.</p>`,
    ch:[
    {t:'type', q:'Crie e entre numa branch chamada feature/login.', pre:'$ ', rx:['^git\\s+(checkout\\s+-b|switch\\s+-c)\\s+feature/login$'], ex:'git switch -c feature/login', hint:'git switch -c  (ou git checkout -b)', why:'-c / -b significam "create": cria a branch e já troca para ela.'},
    {t:'choice', q:'O merge acusou CONFLICT: duas pessoas editaram a mesma linha. O que fazer?', o:['Apagar o repositório e clonar de novo','Editar o arquivo, escolher o código final, git add e commit','git push --force','Ignorar o aviso'], a:1, why:'O Git marca o conflito com <<<<<<< e >>>>>>>. Você resolve manualmente, adiciona e conclui o merge.'},
    {t:'choice', q:'Por que evitar git push --force na main?', o:['É mais lento','Reescreve o histórico remoto e pode apagar commits dos colegas','Só funciona com SSH','Cria uma branch nova'], a:1, why:'Se precisar, use --force-with-lease, que falha se alguém tiver enviado algo novo.'},
    {t:'bug', q:'Qual arquivo NÃO deveria ser commitado?', code:['src/app.js','package.json','.env   (DB_PASSWORD=abc123)','README.md'], a:2, why:'.env contém segredos. Adicione ao .gitignore. Segredos no histórico ficam lá para sempre, mesmo apagados depois.'}
  ]}
]},
{ id:'front', icon:'🎨', name:'Frontend', desc:'HTML, CSS, JavaScript no navegador e DOM.', missions:[
  { title:'HTML e CSS',
    lesson:`<p><b>HTML</b> define a estrutura, <b>CSS</b> a aparência, <b>JavaScript</b> o comportamento. Use tags <b>semânticas</b> (<code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;button&gt;</code>): melhoram acessibilidade e SEO.</p>
    <p>Layout moderno: <b>Flexbox</b> (1 dimensão) e <b>Grid</b> (2 dimensões). Responsividade: unidades relativas e media queries.</p>`,
    ch:[
    {t:'choice', q:'Qual tag semântica usar para o menu principal do site?', o:['<div id="menu">','<nav>','<span>','<menu-box>'], a:1, why:'<nav> informa a leitores de tela e buscadores que ali está a navegação.'},
    {t:'type', q:'Faça a classe .box usar Flexbox. Digite a declaração CSS.', pre:'css> ', rx:['^display\\s*:\\s*flex\\s*;?$'], ex:'display: flex;', hint:'display: ...', why:'display:flex alinha filhos em linha; justify-content e align-items controlam o alinhamento.'},
    {t:'choice', q:'Qual unidade CSS é relativa à largura da tela?', o:['px','vw','pt','cm'], a:1, why:'1vw = 1% da largura da viewport. Ótima para tipografia e layouts fluidos.'}
  ]},
  { title:'JavaScript e DOM',
    lesson:`<p>O <b>DOM</b> é a árvore de objetos que representa a página. O JS lê e altera esse DOM e reage a eventos (clique, input...).</p>
    <p>Para falar com o backend: <code>fetch()</code> devolve uma Promise; use <code>await</code> para esperar a resposta.</p>`,
    ch:[
    {t:'order', q:'Monte a chamada à API.', l:["const res = await fetch('/api/users');","const users = await res.json();","console.log(users);"], why:'fetch retorna a resposta HTTP; res.json() também é assíncrono e converte o corpo em objeto.'},
    {t:'type', q:'Pegue o elemento com id "btn" usando document.getElementById.', pre:'js> ', rx:['^(const|let|var)\\s+\\w+\\s*=\\s*document\\.getElementById\\(\\s*[\'"]btn[\'"]\\s*\\)\\s*;?$','^document\\.getElementById\\(\\s*[\'"]btn[\'"]\\s*\\)\\s*;?$'], ex:"const btn = document.getElementById('btn');", hint:"document.getElementById('...')", why:'Também existe querySelector("#btn"), que aceita qualquer seletor CSS.'},
    {t:'choice', q:'O que é o DOM?', o:['Um banco de dados do navegador','Uma árvore de objetos que representa a página e pode ser alterada via JS','Um framework JS','Um arquivo CSS'], a:1, why:'Frameworks como React mantêm um DOM virtual para atualizar só o que mudou.'},
    {t:'bug', q:'Clique na linha com o bug.', code:["const btn = document.querySelector('#salvar');","btn.addEventListner('click', salvar);","function salvar() { alert('ok'); }"], a:1, why:'O nome certo é addEventListener. Erro de digitação: "addEventListner is not a function".'}
  ]}
]},
{ id:'back', icon:'⚙️', name:'Backend & APIs', desc:'HTTP, status codes, rotas e autenticação.', missions:[
  { title:'HTTP na prática',
    lesson:`<p>Toda comunicação web é <b>pedido → resposta</b>. Métodos: <code>GET</code> (ler), <code>POST</code> (criar), <code>PUT/PATCH</code> (atualizar), <code>DELETE</code> (remover).</p>
    <p>Status: <b>2xx</b> sucesso, <b>3xx</b> redirecionamento, <b>4xx</b> erro do cliente, <b>5xx</b> erro do servidor.</p>`,
    ch:[
    {t:'choice', q:'O recurso pedido não existe. Qual status retornar?', o:['200','301','404','500'], a:2, why:'404 Not Found. Não confunda com 500, que indica falha interna do servidor.'},
    {t:'choice', q:'Qual método HTTP usar para criar um usuário novo?', o:['GET','POST','DELETE','HEAD'], a:1, why:'POST cria e normalmente responde 201 Created. GET nunca deve alterar dados.'},
    {t:'choice', q:'Um bug no seu código lança exceção não tratada. Qual faixa de status o cliente recebe?', o:['2xx','3xx','4xx','5xx'], a:3, why:'5xx = culpa do servidor. 4xx = culpa de quem pediu (dados inválidos, sem permissão...).'}
  ]},
  { title:'Construindo uma API',
    lesson:`<p>Uma API expõe <b>rotas</b> que recebem requisições, validam dados, falam com o banco e devolvem JSON. Regra de ouro: <b>nunca confie no cliente</b>. Valide e autorize tudo no servidor.</p>
    <p>Autenticação (quem é você?) via sessão ou token <b>JWT</b>; autorização (o que pode fazer?) checada a cada requisição.</p>`,
    ch:[
    {t:'order', q:'Monte um servidor Express mínimo.', l:["const express = require('express');","const app = express();","app.get('/ping', (req, res) => res.send('pong'));","app.listen(3000);"], why:'Importa, cria a app, registra a rota e sobe o servidor na porta 3000.'},
    {t:'choice', q:'Em qual destes você NÃO deve confiar para decidir se alguém é admin?', o:['Token assinado e verificado no servidor','Um campo isAdmin enviado no corpo da requisição','Sessão guardada no servidor','Middleware de autenticação'], a:1, why:'O cliente controla o que envia. Qualquer um poderia mandar isAdmin:true. Permissões vêm do servidor.'},
    {t:'bug', q:'Qual linha tem o bug?', code:["app.get('/users/:id', async (req, res) => {","  const user = db.findUser(req.params.id);","  res.json(user);","});"], a:1, why:'findUser é assíncrono. Sem await, user é uma Promise e a resposta sai errada.'},
    {t:'type', q:'Instale o pacote express com o npm.', pre:'$ ', rx:['^npm\\s+(install|i)\\s+express$'], ex:'npm install express', hint:'npm install nome-do-pacote', why:'Registra a dependência no package.json e baixa em node_modules.'}
  ]}
]},
{ id:'db', icon:'🗄️', name:'Banco de Dados', desc:'SQL, índices, modelagem e transações.', missions:[
  { title:'SQL essencial',
    lesson:`<p>SQL consulta bancos relacionais. Comandos base: <code>SELECT</code> (ler), <code>INSERT</code> (criar), <code>UPDATE</code>, <code>DELETE</code>. O <code>WHERE</code> filtra as linhas afetadas.</p>
    <p>Um <b>índice</b> é como o índice de um livro: acelera buscas, mas deixa as escritas um pouco mais lentas e ocupa espaço.</p>`,
    ch:[
    {t:'type', q:'Liste todos os campos da tabela users onde a coluna age é maior que 18.', pre:'sql> ', rx:['^select\\s+\\*\\s+from\\s+users\\s+where\\s+age\\s*>\\s*18\\s*;?$'], ex:'SELECT * FROM users WHERE age > 18;', hint:'SELECT ... FROM ... WHERE ...', why:'Em produção prefira listar só as colunas necessárias em vez de *.'},
    {t:'choice', q:'Qual comando cria uma nova linha na tabela?', o:['SELECT','INSERT','JOIN','ALTER'], a:1, why:'INSERT INTO tabela (colunas) VALUES (...). ALTER muda a estrutura da tabela.'},
    {t:'bug', q:'Queria remover só o usuário 7. Onde está o desastre?', code:['BEGIN;','DELETE FROM users;  -- remover o usuário 7','COMMIT;'], a:1, why:'Sem WHERE, apaga TODAS as linhas. Dica: escreva primeiro o SELECT com o WHERE e confira antes de trocar por DELETE.'},
    {t:'choice', q:'Buscar por email numa tabela de 10 milhões de linhas está lento. Qual a solução?', o:['Mais RAM no cliente','Criar um índice na coluna email','Trocar para SELECT *','Reiniciar o banco'], a:1, why:'Sem índice, o banco lê a tabela inteira (full scan). Com índice, vai direto ao registro.'}
  ]},
  { title:'Modelagem e transações',
    lesson:`<p><b>Chave primária (PK)</b> identifica uma linha de forma única. <b>Chave estrangeira (FK)</b> liga uma tabela a outra (ex.: <code>pedidos.user_id → users.id</code>).</p>
    <p><b>Transações (ACID)</b>: Atomicidade, Consistência, Isolamento, Durabilidade. Ou tudo acontece, ou nada.</p>`,
    ch:[
    {t:'choice', q:'Para que serve uma chave estrangeira?', o:['Criptografar a tabela','Garantir que o valor referencie uma linha existente de outra tabela','Acelerar INSERTs','Gerar backups'], a:1, why:'Garante integridade referencial: não existe pedido de um usuário que não existe.'},
    {t:'choice', q:'Numa transferência bancária, o servidor cai depois de debitar A e antes de creditar B. O que protege o dinheiro?', o:['Cache','Transação com atomicidade (rollback)','Índice','Réplica de leitura'], a:1, why:'Atomicidade: se qualquer passo falha, o banco desfaz tudo (ROLLBACK).'},
    {t:'choice', q:'Quando um banco NoSQL (ex.: MongoDB) costuma fazer sentido?', o:['Dados com relações fortes e transações complexas','Dados de estrutura flexível ou variável e grande volume de escrita','Nunca','Só para imagens'], a:1, why:'Não é "melhor" nem "pior". É trade-off: flexibilidade e escala horizontal versus joins e consistência fortes.'},
    {t:'type', q:'Crie o índice idx_email na tabela users, coluna email.', pre:'sql> ', rx:['^create\\s+index\\s+idx_email\\s+on\\s+users\\s*\\(\\s*email\\s*\\)\\s*;?$'], ex:'CREATE INDEX idx_email ON users (email);', hint:'CREATE INDEX nome ON tabela (coluna);', why:'Para email único, use CREATE UNIQUE INDEX: acelera a busca e impede duplicatas.'}
  ]}
]},
{ id:'docker', icon:'🐳', name:'Docker & Containers', desc:'Imagens, containers, volumes e compose.', missions:[
  { title:'Imagem e Dockerfile',
    lesson:`<p><b>Imagem</b> = receita congelada (código + dependências + SO mínimo). <b>Container</b> = instância em execução dessa imagem. Resolve o clássico "na minha máquina funciona".</p>
    <p>O <b>Dockerfile</b> é executado camada a camada e cada camada é cacheada. Coloque primeiro o que muda menos (dependências), por último o que muda mais (seu código).</p>`,
    ch:[
    {t:'choice', q:'Qual a relação entre imagem e container?', o:['São sinônimos','Container é uma instância em execução de uma imagem','Imagem é um container parado que não pode ser copiado','Container é um tipo de banco de dados'], a:1, why:'Uma imagem pode gerar vários containers, assim como uma classe gera vários objetos.'},
    {t:'order', q:'Monte um Dockerfile eficiente para um app Node.', l:['FROM node:20-alpine','WORKDIR /app','COPY package*.json ./','RUN npm install','COPY . .','CMD ["node", "server.js"]'], why:'Copiar package.json antes do código aproveita o cache: se só o código mudou, o npm install não roda de novo.'},
    {t:'type', q:'Construa a imagem com a tag meuapp usando o Dockerfile da pasta atual.', pre:'$ ', rx:['^docker\\s+build\\s+(-t\\s+meuapp\\s+\\.|\\.\\s+-t\\s+meuapp)$'], ex:'docker build -t meuapp .', hint:'docker build -t <nome> <contexto>', why:'O ponto final é o "contexto de build": a pasta enviada ao daemon do Docker.'}
  ]},
  { title:'Rodando e orquestrando',
    lesson:`<p><code>docker run</code> cria e inicia um container. <code>-d</code> roda em background, <code>-p host:container</code> publica portas. O sistema de arquivos do container é <b>efêmero</b>: para persistir dados use <b>volumes</b>.</p>
    <p><b>Docker Compose</b> descreve vários serviços (app, banco, cache) num único <code>docker-compose.yml</code>.</p>`,
    ch:[
    {t:'type', q:'Rode o nginx em background, mapeando a porta 8080 do host para a 80 do container.', pre:'$ ', rx:['^docker\\s+run\\s+(-d\\s+-p\\s+8080:80|-p\\s+8080:80\\s+-d)\\s+nginx$'], ex:'docker run -d -p 8080:80 nginx', hint:'docker run -d -p HOST:CONTAINER imagem', why:'Agora http://localhost:8080 mostra a página do nginx.'},
    {t:'choice', q:'Seu container de banco reiniciou e todos os dados sumiram. Por quê?', o:['O Docker apaga dados todo dia','Os dados estavam no filesystem efêmero do container, sem volume','Faltou índice','A porta estava errada'], a:1, why:'Monte um volume (-v pgdata:/var/lib/postgresql/data) para que os dados sobrevivam ao container.'},
    {t:'bug', q:'Qual linha é um risco de segurança?', code:['services:','  db:','    image: postgres:16','    environment:','      POSTGRES_PASSWORD: 123456'], a:4, why:'Senha fraca e fixa no arquivo versionado. Use variáveis de ambiente (.env fora do git) ou Docker secrets.'},
    {t:'choice', q:'Para que serve docker compose up?', o:['Atualizar o Docker','Subir todos os serviços definidos no docker-compose.yml','Apagar imagens','Compilar o código'], a:1, why:'Um comando levanta app + banco + cache com a rede entre eles já configurada.'}
  ]}
]},
{ id:'sec', icon:'🔒', name:'Segurança & Dados', desc:'Injeção, senhas, XSS, segredos e LGPD.', missions:[
  { title:'Protegendo o backend',
    lesson:`<p><b>SQL Injection</b>: concatenar entrada do usuário em SQL permite ao atacante executar comandos. Defesa: <b>queries parametrizadas</b>.</p>
    <p><b>Senhas</b> nunca em texto puro: use hash lento com sal (bcrypt, argon2). <b>LGPD</b>: colete só o necessário, com finalidade clara e consentimento.</p>`,
    ch:[
    {t:'choice', q:'Como se defender de SQL Injection?', code:'db.query("SELECT * FROM users WHERE name = \'" + nome + "\'")', o:['Esconder o campo no formulário','Usar queries parametrizadas (prepared statements)','Deixar o nome em maiúsculas','Aumentar o tamanho do campo'], a:1, why:'Com parâmetros ($1, ?), o banco trata a entrada só como dado, nunca como código SQL.'},
    {t:'bug', q:'Onde está a falha grave?', code:["app.post('/signup', async (req, res) => {","  const { email, password } = req.body;","  await db.query('INSERT INTO users(email, password) VALUES($1,$2)', [email, password]);","  res.sendStatus(201);","});"], a:2, why:'A senha foi salva em texto puro. Um vazamento expõe todas as contas. Use bcrypt.hash(password, 12) antes de salvar.'},
    {t:'choice', q:'Qual a diferença entre hash e criptografia?', o:['Nenhuma','Hash é de mão única (não reversível); criptografia é reversível com a chave','Criptografia é mais fraca','Hash exige chave'], a:1, why:'Senhas usam hash porque o servidor nunca precisa saber a senha original, só comparar.'},
    {t:'choice', q:'Um app de lanterna pede acesso aos seus contatos. Qual princípio da LGPD está sendo violado?', o:['Livre acesso','Necessidade / minimização de dados','Portabilidade','Nenhum'], a:1, why:'Só se deve coletar o mínimo indispensável para a finalidade informada.'}
  ]},
  { title:'Frontend e segredos',
    lesson:`<p><b>XSS</b>: o atacante injeta JavaScript que roda no navegador da vítima. Evite <code>innerHTML</code> com dados do usuário; use <code>textContent</code>.</p>
    <p><b>Segredos</b> (chaves, tokens, senhas) ficam em variáveis de ambiente ou num cofre, <b>nunca</b> no código ou no git. Se vazar: revogue e gere outro.</p>`,
    ch:[
    {t:'bug', q:'Qual linha permite XSS?', code:["const nome = new URLSearchParams(location.search).get('nome');","document.getElementById('saudacao').innerHTML = nome;"], a:1, why:'Se nome for <img src=x onerror=...>, o script executa. Use textContent, que trata tudo como texto.'},
    {t:'choice', q:'Sua chave de API foi parar num commit de repositório público. Qual o PRIMEIRO passo?', o:['Apagar o commit e torcer','Revogar/rotacionar a chave imediatamente','Trocar o nome do repositório','Esperar para ver se alguém usa'], a:1, why:'Bots varrem o GitHub em segundos. Apagar o commit não adianta: considere a chave comprometida.'},
    {t:'type', q:'Adicione a linha .env ao arquivo .gitignore usando echo e >>.', pre:'$ ', rx:['^echo\\s+[\'"]?\\.env[\'"]?\\s*>>\\s*\\.gitignore$'], ex:'echo .env >> .gitignore', hint:'echo texto >> arquivo', why:'>> acrescenta ao fim do arquivo; > sobrescreve tudo. Cuidado!'},
    {t:'choice', q:'Qual a principal função do HTTPS?', o:['Deixar o site mais rápido','Criptografar o tráfego em trânsito e autenticar o servidor (TLS)','Impedir SQL Injection','Compactar imagens'], a:1, why:'HTTPS protege contra interceptação, mas não substitui validação de entrada no servidor.'}
  ]}
]},
{ id:'infra', icon:'☁️', name:'Infra, Buckets & Cloud', desc:'Object storage, permissões, CI/CD e escala.', missions:[
  { title:'Buckets e permissões',
    lesson:`<p>Um <b>bucket</b> (S3, GCS, R2...) é armazenamento de <b>objetos</b>: arquivos + metadados, acessados por URL/API. Ótimo para imagens, backups e sites estáticos.</p>
    <p>Maior causa de vazamentos em cloud: <b>bucket público por engano</b>. Princípio do <b>menor privilégio</b>: cada serviço recebe só a permissão de que precisa.</p>`,
    ch:[
    {t:'choice', q:'O que é um bucket de object storage?', o:['Um banco SQL','Um contêiner de objetos (arquivos + metadados) acessados via API/URL','Uma VM','Uma fila de mensagens'], a:1, why:'Escala quase infinito, é barato e durável, mas não serve para consultas relacionais.'},
    {t:'bug', q:'Este bucket guarda backups de clientes. Qual linha é o problema?', code:['{','  "Effect": "Allow",','  "Principal": "*",','  "Action": "s3:GetObject",','  "Resource": "arn:aws:s3:::backup-clientes/*"','}'], a:2, why:'Principal "*" libera leitura para QUALQUER pessoa na internet. Restrinja a uma role/identidade específica.'},
    {t:'choice', q:'Sua API só precisa LER imagens de um bucket. Qual permissão conceder?', o:['Administrador total','Somente leitura (s3:GetObject) naquele bucket','Escrita e leitura em todos os buckets','Nenhuma, deixar o bucket público'], a:1, why:'Menor privilégio: se a chave vazar, o estrago fica limitado.'},
    {t:'choice', q:'Como permitir que um usuário baixe UM arquivo privado por 10 minutos?', o:['Tornar o bucket público','Gerar uma presigned URL com expiração','Enviar a chave de administrador','Copiar o arquivo por email'], a:1, why:'A URL pré-assinada embute uma assinatura temporária, e o link expira sozinho.'}
  ]},
  { title:'CI/CD e escala',
    lesson:`<p><b>CI/CD</b>: a cada push, uma pipeline testa, constrói e implanta automaticamente. Menos erro humano, entregas rápidas.</p>
    <p><b>Escala</b>: vertical = máquina maior; horizontal = mais máquinas atrás de um <b>load balancer</b>. Backup saudável: regra <b>3-2-1</b>.</p>`,
    ch:[
    {t:'order', q:'Ordene a pipeline de entrega.', l:['Push no repositório','Pipeline roda os testes automatizados','Build da imagem Docker','Deploy em staging','Deploy em produção'], why:'Cada etapa barra código quebrado antes de chegar ao usuário.'},
    {t:'choice', q:'Para que serve um load balancer?', o:['Armazenar arquivos','Distribuir requisições entre várias instâncias e tirar do ar as que falham','Criptografar o banco','Compilar o código'], a:1, why:'Dá escala e alta disponibilidade: se uma instância cai, as outras seguem atendendo.'},
    {t:'choice', q:'O que diz a regra de backup 3-2-1?', o:['3 backups por dia, 2 meses, 1 servidor','3 cópias dos dados, em 2 tipos de mídia, 1 delas fora do local','3 senhas, 2 fatores, 1 cofre','Nada de importante'], a:1, why:'Protege contra falha de disco, ransomware e desastre no datacenter. E teste a restauração!'},
    {t:'choice', q:'Seu site travou no pico de acessos. Qual solução escala "horizontalmente"?', o:['Trocar a VM por uma com mais CPU','Adicionar mais instâncias atrás de um load balancer','Reiniciar o servidor','Apagar os logs'], a:1, why:'Horizontal = mais máquinas. Vertical = máquina maior (tem teto e é ponto único de falha).'}
  ]}
]}
];
if (typeof module !== 'undefined') module.exports = WORLDS;
