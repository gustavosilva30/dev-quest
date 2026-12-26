/* Explicações do professor: Unidades 1 a 3 (lógica, contagem, conjuntos, conectivos e inferência) */
Object.assign(PROF, {

'Proposições': `
<p>Lógica começa com uma pergunta simples: <b>essa frase pode ser julgada verdadeira ou falsa?</b> Se sim, é uma <b>proposição</b>.</p>
<h4>São proposições</h4><ul><li>"Brasília é a capital do Brasil." (V)</li><li>"2 + 2 = 5." (F, mas continua sendo proposição: pode ser julgada)</li></ul>
<h4>Não são proposições</h4><ul><li>Perguntas: "Que horas são?"</li><li>Ordens: "Estude lógica."</li><li>Exclamações: "Que dia lindo!"</li><li>Frases com variável solta: "x + 2 = 5" (depende de x).</li></ul>
<h4>Dica</h4><p>Tente responder "é verdade?" à frase. Se a pergunta faz sentido, é proposição. O resultado (V ou F) é o <b>valor lógico</b>.</p>`,

'Premissas, argumentos e silogismos': `
<p>Um <b>argumento</b> é um conjunto de afirmações em que algumas (as <b>premissas</b>) sustentam outra (a <b>conclusão</b>).</p>
<pre>Premissa 1: Todo programador usa lógica.
Premissa 2: Ana é programadora.
Conclusão:  Ana usa lógica.</pre>
<p>Esse formato, com duas premissas e uma conclusão, é um <b>silogismo</b>.</p>
<h4>Verdade x validade</h4><p>Validade é sobre a <b>forma</b>: se as premissas fossem verdadeiras, a conclusão teria de ser. Um argumento pode ser válido com premissa falsa, e pode ter todas as afirmações verdadeiras e ser inválido. Procure palavras indicadoras: "logo", "portanto", "pois".</p>`,

'Conectivos lógicos': `
<p>Conectivos são as "palavras de ligação" que formam proposições compostas:</p>
<table class="tt"><tr><th>Símbolo</th><th>Nome</th><th>Lê-se</th></tr><tr><td>¬</td><td>negação</td><td>não</td></tr><tr><td>∧</td><td>conjunção</td><td>e</td></tr><tr><td>∨</td><td>disjunção</td><td>ou</td></tr><tr><td>→</td><td>condicional</td><td>se...então</td></tr><tr><td>↔</td><td>bicondicional</td><td>se e somente se</td></tr></table>
<p><b>Memorize:</b> ∧ só é V se as duas são V; ∨ só é F se as duas são F; → só é F em V → F; ↔ é V quando os valores são iguais.</p>`,

'Inferência, dedução e falácias': `
<p><b>Inferir</b> é tirar uma conclusão a partir de premissas. <b>Deduzir</b> é fazer isso com garantia: a conclusão decorre necessariamente.</p>
<h4>Modelos válidos</h4><ul><li><b>Modus ponens:</b> se A → B e A, então B.</li><li><b>Modus tollens:</b> se A → B e ¬B, então ¬A.</li></ul>
<h4>Falácias (parecem válidas, não são)</h4><ul><li><b>Afirmar o consequente:</b> A → B, B, "logo A". Errado: B pode ter outra causa.</li><li><b>Negar o antecedente:</b> A → B, ¬A, "logo ¬B". Errado pelo mesmo motivo.</li></ul>
<p>Exemplo: "Se chove, a rua molha. A rua está molhada, logo choveu" é falácia (pode ter sido o caminhão-pipa).</p>`,

'Lógica dentro do código': `
<p>Todo programa decide com lógica. O <code>if</code> testa uma condição (uma proposição) e escolhe o caminho.</p>
<pre>if idade >= 18 and tem_documento:
    print("Entrada liberada")
else:
    print("Negada")</pre>
<ul><li><code>and</code> = ∧, <code>or</code> = ∨, <code>not</code> = ¬.</li><li><code>==</code> compara; <code>=</code> atribui.</li><li>O resultado de uma comparação é um booleano (True/False).</li></ul>`,

'Arranjos simples': `
<p><b>Arranjo</b> responde: "de quantas formas posso escolher <b>k</b> entre <b>n</b> itens, quando a <b>ordem importa</b>?" Exemplo: pódio com 3 colocados entre 8 corredores.</p>
<h4>Raciocínio</h4><p>1º lugar: 8 opções; 2º: 7; 3º: 6. Multiplica: 8 × 7 × 6 = 336.</p>
<h4>Fórmula</h4><pre>A(n, k) = n! / (n − k)!        Python: math.perm(n, k)</pre>
<p><b>Teste da ordem:</b> trocar dois itens de lugar gera outro resultado? Então é arranjo.</p>`,

'Arranjos com repetição': `
<p>Quando o mesmo item <b>pode se repetir</b>, cada posição tem sempre as mesmas n opções. Exemplo: senha de 4 dígitos (0 a 9): 10 × 10 × 10 × 10 = <b>10⁴ = 10.000</b>.</p>
<pre>n^k    (n opções, k posições, com repetição)</pre>
<p>Diferença para o arranjo simples: no simples as opções diminuem (7, 6, 5...); com repetição não diminuem.</p>`,

'Arranjos na startup: alocando equipes': `
<p>Aplicação prática: distribuir pessoas em funções diferentes. Se há 6 devs e 3 papéis distintos (líder, back, front), a <b>ordem importa</b>, pois cada papel é diferente: arranjo A(6,3) = 6 × 5 × 4 = 120.</p>
<p><b>Pergunta-chave:</b> trocar quem ocupa cada função muda a equipe? Se sim, arranjo. Se a equipe fosse só "3 pessoas, sem funções", seria combinação.</p>`,

'Permutações simples': `
<p><b>Permutação</b> é ordenar <b>todos</b> os itens. De quantas formas 4 pessoas podem formar uma fila? 4 × 3 × 2 × 1 = 4! = <b>24</b>.</p>
<pre>P(n) = n!        com 0! = 1     Python: math.factorial(n)</pre>
<p>É um arranjo especial em que k = n (usa todos os itens).</p>`,

'Permutações em ação': `
<p>Variações importantes:</p>
<ul><li><b>Itens repetidos:</b> anagramas de uma palavra com letras repetidas: divide-se por fatorial de cada repetição. "ARARA" (5 letras, 3 A e 2 R): 5!/(3!·2!) = 10.</li><li><b>Itens juntos:</b> trate o grupo como um único bloco, permute os blocos e depois permute dentro do bloco.</li></ul>
<p>Sempre pergunte: estou ordenando <b>todos</b> os itens? Então é permutação.</p>`,

'Combinações simples': `
<p><b>Combinação</b>: escolher <b>k</b> de <b>n</b> itens quando a <b>ordem NÃO importa</b> (comissão, time, mão de cartas).</p>
<pre>C(n, k) = n! / (k! · (n − k)!)        Python: math.comb(n, k)</pre>
<h4>Por que dividir por k!</h4><p>O arranjo conta cada grupo várias vezes (uma para cada ordem possível dos k escolhidos). Dividir por k! elimina essa repetição.</p>
<p>Exemplo: escolher 3 de 8 pessoas para um comitê: C(8,3) = 56.</p>`,

'Combinação, arranjo ou permutação?': `
<p>A decisão é sempre a mesma, em duas perguntas:</p>
<ol><li>Vou usar <b>todos</b> os itens, só reordenando? → <b>Permutação</b> (n!).</li><li>Se não, a <b>ordem importa</b>? Sim → <b>Arranjo</b>. Não → <b>Combinação</b>.</li></ol>
<table class="tt"><tr><th>Situação</th><th>Técnica</th></tr><tr><td>Pódio de 3 entre 10</td><td>Arranjo</td></tr><tr><td>Comissão de 3 entre 10</td><td>Combinação</td></tr><tr><td>Fila com 5 pessoas</td><td>Permutação</td></tr></table>`,

'Estudo de caso: torneio de xadrez': `
<p>Neste caso combinam-se várias ferramentas: quantos pares de jogadores podem se enfrentar (<b>combinação</b> de 2 em n), quantas partidas há num torneio eliminatório e quantas formas de ordenar os resultados.</p>
<ul><li>Todos contra todos com n jogadores: C(n,2) partidas.</li><li>Eliminatório simples: cada partida elimina 1 jogador, então são <b>n − 1</b> partidas.</li></ul>
<p>Leia cada pergunta e aplique o teste: ordem importa? usa todos?</p>`,

'Conjuntos e notação': `
<p>Um <b>conjunto</b> é uma coleção de elementos distintos, sem ordem. Escreve-se entre chaves: A = {1, 2, 3}.</p>
<h4>Notação</h4><ul><li>2 ∈ A: 2 <b>pertence</b> a A. 5 ∉ A: não pertence.</li><li>∅ ou { }: conjunto <b>vazio</b>.</li><li>|A| = 3: <b>cardinalidade</b> (número de elementos).</li></ul>
<p>Repetição não conta: {1, 1, 2} = {1, 2}. Ordem não importa: {1, 2} = {2, 1}. Em Python: <code>A = {1, 2, 3}</code> e <code>len(A)</code>.</p>`,

'União, interseção, diferença e Δ': `
<pre>A = {1, 2, 3}   B = {3, 4}
A ∪ B = {1, 2, 3, 4}   (está em A OU em B)
A ∩ B = {3}            (está em A E em B)
A − B = {1, 2}         (está em A e NÃO em B)
A Δ B = {1, 2, 4}      (em um só dos dois)</pre>
<p>Relação com a lógica: união = ∨, interseção = ∧, diferença = A ∧ ¬B. Em Python: <code>A | B</code>, <code>A &amp; B</code>, <code>A - B</code>, <code>A ^ B</code>.</p>
<p><b>Cuidado:</b> A − B não é igual a B − A.</p>`,

'Complemento, universo e leis': `
<p>O <b>complemento</b> só faz sentido dentro de um <b>universo</b> U (o conjunto de tudo que estamos considerando). Aᶜ = U − A.</p>
<pre>U = {1,2,3,4,5}   A = {1,2}   Aᶜ = {3,4,5}</pre>
<h4>Leis úteis</h4><ul><li>De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ e (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.</li><li>A ∪ Aᶜ = U e A ∩ Aᶜ = ∅.</li><li>(Aᶜ)ᶜ = A.</li></ul>
<p>São as mesmas leis da lógica, trocando ¬ por complemento, ∧ por ∩ e ∨ por ∪.</p>`,

'Conjuntos na prática: equipe de desenvolvedores': `
<p>Imagine A = devs que sabem Python e B = devs que sabem JavaScript. As operações respondem perguntas reais:</p>
<ul><li>Quem sabe <b>as duas</b>? A ∩ B.</li><li>Quem sabe <b>pelo menos uma</b>? A ∪ B.</li><li>Quem sabe Python mas <b>não</b> JS? A − B.</li><li>Quem sabe <b>só uma</b> das duas? A Δ B.</li></ul>
<p>Traduza cada pergunta em palavras (E, OU, NÃO) para a operação.</p>`,

'Descrevendo conjuntos e pertinência': `
<p>Há duas formas de descrever um conjunto:</p>
<ul><li><b>Por extensão:</b> listando: A = {2, 4, 6, 8}.</li><li><b>Por compreensão:</b> pela propriedade: A = {x | x é par e 0 &lt; x &lt; 10}. Lê-se "x tal que...".</li></ul>
<p>Para decidir se um elemento <b>pertence</b>, teste a propriedade: 6 ∈ A? 6 é par e está entre 0 e 10, logo sim.</p>
<p>Em Python, a compreensão é o <code>{x for x in range(1,10) if x % 2 == 0}</code>.</p>`,

'Conjuntos numéricos': `
<pre>ℕ naturais   {0, 1, 2, 3, ...}
ℤ inteiros   {..., −2, −1, 0, 1, 2, ...}
ℚ racionais  números que são fração a/b (0,5; 1/3; −2)
ℝ reais      racionais + irracionais (√2, π)
ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</pre>
<p>Cada conjunto contém o anterior. Um número pode estar em vários: 3 é natural, inteiro, racional e real. Já √2 é real, mas <b>não</b> racional. Dica: dinheiro com centavos é racional, e um saldo negativo já é inteiro (não natural).</p>`,

'Quantificadores: ∀ e ∃': `
<ul><li><b>∀</b> "para todo": a afirmação vale para <b>todos</b> os elementos. Basta um contraexemplo para ser falsa. Python: <code>all(...)</code>.</li><li><b>∃</b> "existe": vale para <b>pelo menos um</b>. Basta um exemplo para ser verdadeira. Python: <code>any(...)</code>.</li></ul>
<p>Exemplo em A = {2, 4, 7}: ∀x (x é par) é <b>falso</b> (7); ∃x (x é par) é <b>verdadeiro</b> (2).</p>
<h4>Negação</h4><p>¬∀ vira ∃¬ ("nem todo" = "existe um que não"), e ¬∃ vira ∀¬ ("nenhum" = "todo não").</p>`,

'Subconjuntos e o número 2ⁿ': `
<p>A ⊆ B quando <b>todo</b> elemento de A está em B. O vazio é subconjunto de todo conjunto, e todo conjunto é subconjunto de si mesmo.</p>
<h4>Quantos subconjuntos?</h4><p>Para cada elemento há 2 escolhas (entra ou não entra): <b>2ⁿ</b>. Com 3 elementos: 8 subconjuntos (∅, três de 1 elemento, três de 2 e o próprio conjunto). Subconjuntos <b>próprios</b>: 2ⁿ − 1 (tira o próprio conjunto).</p>
<p>É a mesma conta do número de linhas de uma tabela-verdade.</p>`,

'Operações e cardinalidade': `
<p>Para contar sem listar, use a <b>inclusão-exclusão</b>:</p>
<pre>|A ∪ B| = |A| + |B| − |A ∩ B|</pre>
<p>Por quê? Quem está nos dois conjuntos foi contado duas vezes, então subtrai-se uma vez.</p>
<p>Exemplo: 30 sabem Python, 20 sabem JS, 8 sabem os dois. Sabem ao menos uma: 30 + 20 − 8 = 42. Só Python: 30 − 8 = 22.</p>`,

'Problemas com dois conjuntos (Venn)': `
<p>Método para problemas de pesquisa ("quantos gostam de...?"):</p>
<ol><li>Desenhe dois círculos que se cruzam.</li><li>Comece pela <b>interseção</b> (quem está nos dois).</li><li>Subtraia a interseção de cada total para achar "só A" e "só B".</li><li>Fora dos círculos fica quem não está em nenhum.</li><li>Some todas as regiões: deve dar o total.</li></ol>`,

'Problemas com três conjuntos (Venn)': `
<p>Com A, B e C há <b>8 regiões</b> (incluindo "nenhum"). A ordem de preenchimento é a chave:</p>
<ol><li>Triplo: A ∩ B ∩ C.</li><li>Duplas: cada interseção de 2 menos o triplo.</li><li>Só um: o total do conjunto menos tudo o que já foi colocado nele.</li><li>Nenhum: total geral menos a união.</li></ol>
<pre>|A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|</pre>`,

'Caso: comandos de busca em dois bancos': `
<p>As operações de conjuntos aparecem no SQL: <code>UNION</code> (união, sem repetir), <code>INTERSECT</code> (interseção), <code>EXCEPT</code> (diferença) e <code>CROSS JOIN</code> (produto cartesiano).</p>
<p><code>UNION ALL</code> mantém repetidos (soma as quantidades). Para contar, aplique inclusão-exclusão: |A ∪ B| = |A| + |B| − |A ∩ B|.</p>`,

'Complemento e diferença simétrica': `
<p>A <b>diferença simétrica</b> A Δ B pega quem está em <b>exatamente um</b> dos conjuntos: (A − B) ∪ (B − A). É o "ou exclusivo" dos conjuntos.</p>
<pre>|A Δ B| = |A| + |B| − 2·|A ∩ B|</pre>
<p>Lembre: complemento depende do universo. Aᶜ = U − A, e |Aᶜ| = |U| − |A|.</p>`,

'Pares ordenados e produto cartesiano': `
<p>Um <b>par ordenado</b> (a, b) tem ordem: (1, 2) ≠ (2, 1).</p>
<p>O <b>produto cartesiano</b> A × B reúne todos os pares com a ∈ A e b ∈ B:</p>
<pre>A = {1, 2}  B = {x, y}
A × B = {(1,x), (1,y), (2,x), (2,y)}      |A × B| = |A| · |B|</pre>
<p>Em SQL é o <code>CROSS JOIN</code>; em Python, <code>itertools.product(A, B)</code>. A × B é diferente de B × A (a menos que A = B).</p>`,

'Diagramas de Venn interativos': `
<p>No diagrama, cada região tem um <b>código binário</b>: 1 = dentro do conjunto, 0 = fora, na ordem A, B (C). A região "110" está em A e B, mas fora de C.</p>
<p>Para sombrear uma expressão, descubra quais códigos a satisfazem: A ∩ B são os códigos com A = 1 e B = 1; A − B são os com A = 1 e B = 0; o complemento troca 1 por 0.</p>
<p>Clique nas regiões certas e depois em Verificar.</p>`,

'Códigos binários e tabelas-verdade de conjuntos': `
<p>Conjuntos e lógica são o mesmo assunto com roupas diferentes:</p>
<table class="tt"><tr><th>Conjuntos</th><th>Lógica</th></tr><tr><td>A ∪ B</td><td>A ∨ B</td></tr><tr><td>A ∩ B</td><td>A ∧ B</td></tr><tr><td>Aᶜ</td><td>¬A</td></tr><tr><td>A − B</td><td>A ∧ ¬B</td></tr><tr><td>A Δ B</td><td>A ⊕ B</td></tr></table>
<p>Cada linha da tabela-verdade corresponde a uma região do diagrama (1 = V = dentro).</p>`,

'Estudo de caso: conjuntos numéricos nas finanças da Maria': `
<p>Classifique cada valor financeiro pelo menor conjunto que o contém:</p>
<ul><li>Quantidade de parcelas (0, 1, 2...): <b>ℕ</b>.</li><li>Saldo com dívida (−350): <b>ℤ</b>.</li><li>Preço com centavos (19,90) ou taxa de 2,5%: <b>ℚ</b>.</li><li>Medidas como √2 ou π: <b>ℝ</b> (irracionais).</li></ul>
<p>Lembre: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. O valor pertence a todos os conjuntos "maiores" também.</p>`,

'Argumento ou não? Tipos de sentença': `
<p>Nem todo texto é argumento. Um argumento precisa ter <b>premissas e conclusão</b> ligadas (a conclusão é defendida pelas premissas).</p>
<ul><li><b>Argumento:</b> "Todo mamífero respira ar; baleias são mamíferos; logo, baleias respiram ar."</li><li><b>Não é:</b> descrição, pergunta, ordem, desejo ("Ontem choveu").</li></ul>
<p>Procure indicadores: logo, portanto, pois, já que. Sem uma conclusão apoiada em premissas, não há argumento.</p>`,

'Proposição, contexto e valoração': `
<p><b>Valoração</b> é atribuir V ou F a uma proposição. Atenção ao <b>contexto</b>: "Hoje é sexta" é V numa sexta e F em outro dia. Uma frase pode ser proposição, mas seu valor depende do momento ou de quem fala.</p>
<p>Frases com variável ("x é par") só viram proposição quando x recebe um valor ou é quantificada (∀x, ∃x).</p>`,

'Os três princípios da lógica': `
<ol><li><b>Identidade:</b> uma proposição é igual a si mesma (A = A).</li><li><b>Não contradição:</b> uma proposição não pode ser V e F ao mesmo tempo (¬(A ∧ ¬A)).</li><li><b>Terceiro excluído:</b> ou A é V ou ¬A é V; não existe um terceiro valor (A ∨ ¬A).</li></ol>
<p>São a base da lógica clássica e explicam por que só trabalhamos com V e F. Nas tabelas, o 2º é uma contradição (A ∧ ¬A) e o 3º é uma tautologia (A ∨ ¬A).</p>`,

'Proposições simples, compostas e Diagramas de Euler': `
<p><b>Simples:</b> não contém outra proposição ("Ana estuda"). <b>Composta:</b> contém conectivos ("Ana estuda e Bia trabalha").</p>
<p>Os <b>diagramas de Euler</b> representam afirmações com círculos:</p>
<ul><li>"Todo A é B": círculo A dentro de B.</li><li>"Nenhum A é B": círculos separados.</li><li>"Algum A é B": círculos que se cruzam.</li></ul>`,

'Silogismos em cadeia': `
<p>Quando a conclusão de um silogismo vira premissa do próximo, formamos uma <b>cadeia</b>:</p>
<pre>Todo A é B.   Todo B é C.   Logo, todo A é C.</pre>
<p>É o <b>silogismo hipotético</b> (A → B, B → C ⊢ A → C). Desenhe círculos dentro de círculos: se A está em B e B está em C, A está em C.</p>`,

'Estudo de caso: controle de acesso às salas': `
<p>Regras de acesso viram fórmulas. Primeiro dê <b>nomes</b> às proposições (cartão válido, nível de autorização...), depois traduza as regras:</p>
<ul><li>"E" exige tudo, "OU" aceita qualquer um.</li><li>"Se nível 2, então nível 1" é um condicional (C → B).</li></ul>
<p>Em seguida, teste os casos nas regras, procurando <b>inconsistências</b> (casos que violam uma das regras).</p>`,

'Conjunção, disjunção e negação': `
<ul><li><b>Conjunção (∧):</b> "A e B". Só é V se as duas são V.</li><li><b>Disjunção (∨):</b> "A ou B". Só é F se as duas são F. É o <b>ou inclusivo</b> (vale se as duas forem V).</li><li><b>Negação (¬):</b> inverte.</li></ul>
<h4>Traduzindo o português</h4><p>"mas", "porém", "além disso" costumam ser ∧. "Nem A nem B" é ¬A ∧ ¬B. "Não é verdade que A e B" é ¬(A ∧ B).</p>`,

'Negação e condicional (as 8 formas)': `
<p>O condicional "A → B" aparece escrito de várias formas em português. Todas significam A → B:</p>
<ul><li>Se A, então B.</li><li>A implica B.</li><li>B, se A.</li><li>A somente se B.</li><li>A é condição <b>suficiente</b> para B.</li><li>B é condição <b>necessária</b> para A.</li></ul>
<h4>Cuidado</h4><p>"B se A" tem o A como antecedente. "A somente se B" também: B é o consequente. A negação de A → B é <b>A ∧ ¬B</b> (a promessa foi quebrada).</p>`,

'Bicondicional e ou exclusivo': `
<ul><li><b>A ↔ B</b> ("A se e somente se B"): V quando A e B têm o <b>mesmo</b> valor. Equivale a (A → B) ∧ (B → A).</li><li><b>A ⊕ B</b> (ou exclusivo): V quando são <b>diferentes</b>. É a negação do bicondicional: A ⊕ B ⇔ ¬(A ↔ B).</li></ul>
<p>Exemplo: "A porta abre se e somente se a senha está correta". Em Python, ↔ é <code>a == b</code> e ⊕ é <code>a != b</code>.</p>`,

'Fórmulas bem-formuladas (fbf) e precedência': `
<p>Uma <b>fbf</b> é uma fórmula escrita segundo as regras da sintaxe. "A ∧ ∨ B" e "(A ∧ B" não são fbf, assim como "2 ++ 3" não é uma conta válida.</p>
<p>Ordem de resolução: parênteses, ¬, ∧/∨, →, ↔. Na dúvida, <b>use parênteses</b>: eles deixam a leitura clara e evitam erros.</p>
<p>Exercício mental: para ¬A ∨ B → C, resolve-se ¬A, depois ¬A ∨ B, depois o →.</p>`,

'Equivalências: De Morgan e outras': `
<p>Fórmulas <b>equivalentes</b> sempre têm o mesmo valor. As mais úteis:</p>
<pre>¬(A ∧ B) ⇔ ¬A ∨ ¬B        ¬(A ∨ B) ⇔ ¬A ∧ ¬B     (De Morgan)
A → B ⇔ ¬A ∨ B             A → B ⇔ ¬B → ¬A       (contrapositiva)
¬¬A ⇔ A                    A ↔ B ⇔ (A → B) ∧ (B → A)</pre>
<p><b>Armadilha:</b> a recíproca (B → A) e a inversa (¬A → ¬B) NÃO são equivalentes a A → B.</p>`,

'Estudo de caso: as férias de Carlos (disjunção)': `
<p>Carlos decide as férias com um "ou": viajar para a praia <b>ou</b> para a serra. O "ou" lógico é inclusivo: basta uma das opções para a afirmação ser verdadeira.</p>
<p>A afirmação só é falsa se <b>nenhuma</b> das opções acontecer. Se o texto quisesse dizer "uma só das duas", seria o ou exclusivo (⊕). Leia com atenção qual dos dois o enunciado usa.</p>`,

'O que são métodos dedutivos': `
<p>Um <b>método dedutivo</b> é um jeito sistemático de verificar se uma conclusão decorre das premissas, sem depender de intuição. Dois caminhos:</p>
<ul><li><b>Tabela-verdade:</b> testa todas as linhas.</li><li><b>Regras de inferência:</b> encadeia passos válidos (demonstração).</li></ul>
<p>Para argumentos pequenos a tabela é suficiente; para muitas proposições, as regras são mais curtas (2ⁿ cresce depressa).</p>`,

'Argumentos, validade e tautologias': `
<p>Um argumento com premissas P₁, P₂ e conclusão C é <b>válido</b> quando a fórmula <code>(P₁ ∧ P₂) → C</code> é uma <b>tautologia</b>.</p>
<p>Em palavras: em toda linha em que as premissas são V, a conclusão também é V. Linhas com alguma premissa F não importam. Se achar <b>uma</b> linha com premissas V e conclusão F, o argumento é inválido (essa linha é o <b>contraexemplo</b>).</p>`,

'Regras de inferência': `
<table class="tt"><tr><th>Regra</th><th>Premissas</th><th>Conclusão</th></tr>
<tr><td>Modus ponens</td><td>A → B; A</td><td>B</td></tr><tr><td>Modus tollens</td><td>A → B; ¬B</td><td>¬A</td></tr>
<tr><td>Silogismo hipotético</td><td>A → B; B → C</td><td>A → C</td></tr><tr><td>Conjunção</td><td>A; B</td><td>A ∧ B</td></tr>
<tr><td>Simplificação</td><td>A ∧ B</td><td>A</td></tr><tr><td>Adição</td><td>A</td><td>A ∨ B</td></tr></table>
<p>Cada regra é uma tautologia disfarçada: dá para provar qualquer uma na tabela-verdade.</p>`,

'Valoração de fbf e tabelas-verdade': `
<p><b>Valorar</b> uma fórmula é calcular seu valor dadas as valorações das letras. Substitua, resolva de dentro para fora e anote cada resultado parcial.</p>
<p>Ex.: (A → B) ∧ ¬C com A = V, B = F, C = V: A → B = F; ¬C = F; F ∧ F = <b>F</b>.</p>
<p>Fazendo isso para todas as linhas, você obtém a tabela-verdade completa.</p>`,

'Estudo de caso: avaliação automática de alunos': `
<p>Um sistema aprova ou reprova usando condições lógicas (nota mínima, frequência mínima). Traduza cada exigência em uma proposição e junte com ∧ (todas exigidas) ou ∨ (basta uma).</p>
<p>Cuidado com os limites: "nota de pelo menos 6" é ≥ 6 (6 passa); "nota maior que 6" é &gt; 6 (6 não passa).</p>`,

'Regras de equivalência': `
<p>Na <b>demonstração</b> você troca uma fórmula por outra equivalente. Essas trocas são as <b>regras de equivalência</b>: De Morgan, dupla negação, comutação, associação, distribuição, condicional (A → B ⇔ ¬A ∨ B) e contraposição.</p>
<p>Cada troca mantém o valor da fórmula, então a demonstração continua válida. Escreva, a cada linha, qual regra usou.</p>`,

'Regras de inferência (a tabela corrigida)': `
<p>As regras de inferência produzem <b>novas</b> fórmulas a partir de outras (diferente das equivalências, que trocam uma fórmula por outra igual). As principais: modus ponens, modus tollens, silogismo hipotético, silogismo disjuntivo (A ∨ B, ¬A ⊢ B), conjunção, simplificação e adição.</p>
<p>Esta lição traz a tabela do material com as correções indicadas; confira cada regra e faça as perguntas do jogo.</p>`,

'Sequências de demonstração': `
<p>Uma <b>demonstração</b> é uma lista numerada: premissas primeiro, depois cada linha nova com sua <b>justificativa</b> (as linhas usadas e a regra).</p>
<pre>1. A → B       premissa
2. B → C       premissa
3. A           premissa
4. B           (1, 3, modus ponens)
5. C           (2, 4, modus ponens)</pre>
<p>Regra do jogo: cada linha só pode usar linhas <b>anteriores</b>. Pense de trás para frente: o que preciso para chegar na conclusão?</p>`,

'Estudo de caso: tornassol e xadrez': `
<p>O estudo de caso aplica modus ponens e modus tollens a situações concretas. Exemplo: "Se o papel de tornassol fica vermelho, a substância é ácida." Se ficou vermelho, conclui-se ácida (ponens). Se a substância <b>não</b> é ácida, conclui-se que o papel <b>não</b> ficou vermelho (tollens).</p>
<p>Atenção às falácias: papel não ficou vermelho não permite concluir "não é ácida".</p>`,

'Estudo de caso: aprovação de empréstimos': `
<p>Um banco aprova com três critérios ligados por E: histórico de crédito bom <b>E</b> renda ≥ mínimo <b>E</b> idade ≥ 18. Basta um critério falso para rejeitar.</p>
<p>Cuidado com os limites: "renda mínima de 2.000" aceita exatamente 2.000 (≥). Para depurar um caso, liste cada critério como V ou F e aplique a conjunção.</p>
<pre>if bom_historico and renda >= minimo and idade >= 18:
    aprovar()</pre>`
});
