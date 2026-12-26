/* Explicações do professor (aula antes dos desafios), por título de missão. Aparecem no topo da lição. */
const TX = '<p><b>Como responder as tabelas aqui:</b> clique em cada <b>?</b> para alternar entre V e F; preencha todas as células e clique em "Verificar tabela". Resolva coluna por coluna, da esquerda para a direita: as colunas intermediárias alimentam as seguintes.</p>';
const PROF = {

'Tabela-verdade: estrutura e aplicações': `
<p>Imagine que você precisa testar um programa com <b>todas</b> as situações possíveis. A tabela-verdade faz isso na lógica: ela lista todas as combinações de V e F das proposições e mostra o resultado da fórmula em cada uma.</p>
<h4>Os nomes</h4><ul>
<li><b>Proposição</b> (A, B, P, Q): frase que é V ou F.</li>
<li><b>Linha</b>: uma combinação de valores. Com <b>n</b> proposições há <b>2ⁿ</b> linhas (2 → 4, 3 → 8, 4 → 16).</li>
<li><b>Coluna de resultado</b>: o valor da fórmula em cada linha.</li></ul>
<h4>Passo a passo</h4><ol>
<li>Conte as proposições (n) e calcule as 2ⁿ linhas.</li>
<li>Monte as colunas das proposições na ordem padrão: a 1ª coluna tem metade V e metade F; a última alterna V, F, V, F.</li>
<li>Resolva a fórmula e preencha a coluna de resultado.</li></ol>
<h4>Erro comum</h4><p>Esquecer uma linha ou trocar a ordem (por exemplo, começar por F). Sempre comece por tudo V.</p>${TX}`,

'Tabelas com proposições intermediárias': `
<p>Quando a fórmula é grande, não resolvemos tudo de uma vez: criamos <b>colunas intermediárias</b>, uma por operação. Elas são como "rascunhos" que você reaproveita.</p>
<h4>Exemplo resolvido</h4><p>Fórmula (A ∧ B) ∨ C. Coluna X = A ∧ B (V só quando A e B são V). Coluna final = X ∨ C (F só quando X e C são F).</p>
<h4>Regras</h4><ul><li>Resolva primeiro o que está <b>dentro dos parênteses</b>.</li><li>Cada coluna usa só colunas já preenchidas à sua esquerda.</li><li>As colunas intermediárias <b>não mudam o número de linhas</b>: continuam sendo 2ⁿ, onde n é o número de proposições de entrada.</li><li>Número de colunas = entradas + intermediárias + resultado.</li></ul>${TX}`,

'Tabelas-verdade e as leis de De Morgan': `
<p>As leis de De Morgan ensinam a <b>distribuir uma negação</b> sobre ∧ e ∨, trocando o conectivo:</p>
<pre>¬(A ∧ B)  ⇔  ¬A ∨ ¬B        ¬(A ∨ B)  ⇔  ¬A ∧ ¬B</pre>
<p>Em palavras: "não (A e B)" significa que pelo menos um é falso; "não (A ou B)" significa que os dois são falsos.</p>
<h4>Como a tabela prova</h4><p>Construímos as colunas das duas fórmulas. Se forem <b>idênticas em todas as linhas</b>, as fórmulas são equivalentes (⇔).</p>
<h4>Erro comum</h4><p>Negar cada parte e <b>esquecer de trocar</b> ∧ por ∨ (ou vice-versa). ¬(A ∧ B) NÃO é ¬A ∧ ¬B.</p>${TX}`,

'Estudo de caso: acesso ao escritório': `
<p>Neste caso uma política de segurança vira fórmula: entra quem tem <b>cartão válido (C)</b>, OU é da <b>segurança (S)</b>, OU é <b>gerente (M)</b>.</p>
<pre>E = C ∨ S ∨ M        ¬E = ¬C ∧ ¬S ∧ ¬M   (De Morgan)</pre>
<h4>Como pensar</h4><ul><li>"OU" significa que <b>uma condição basta</b>.</li><li>Para o acesso ser negado, <b>todas</b> as condições precisam ser falsas (por isso ¬E usa ∧).</li><li>Com 3 variáveis a tabela tem 8 linhas: em 7 o acesso é permitido e em apenas 1 é negado (0, 0, 0).</li></ul>${TX}`,

'Portas lógicas e o método da tabela-verdade': `
<p>Os circuitos dos computadores são feitos de <b>portas lógicas</b>: cada porta é um conectivo em forma de componente, com entradas e saídas 0 (desligado) ou 1 (ligado).</p>
<ul><li><b>AND</b>: saída 1 só se as duas entradas são 1.</li><li><b>OR</b>: saída 0 só se as duas entradas são 0.</li><li><b>NOT</b>: inverte a entrada.</li><li><b>NAND</b> = NOT AND: saída 0 só se as duas entradas são 1.</li><li><b>NOR</b> = NOT OR: saída 1 só se as duas entradas são 0.</li></ul>
<h4>O método (4 passos)</h4><ol><li>Identifique as proposições.</li><li>Calcule o número de linhas (2ⁿ).</li><li>Preencha as colunas das proposições na ordem padrão.</li><li>Resolva a fórmula por partes.</li></ol>
<p><b>Dica:</b> as linhas nunca são "inventadas": a ordem é sempre a mesma, para que qualquer pessoa confira sua tabela.</p>`,

'Conjunção, disjunção e negação em tabelas': `
<p>Três tabelas que você precisa saber de cor, pois todas as outras se constroem com elas:</p>
<pre>A B | A∧B | A∨B | ¬A
V V |  V  |  V  |  F
V F |  F  |  V  |  F
F V |  F  |  V  |  V
F F |  F  |  F  |  V</pre>
<ul><li><b>E (∧)</b>: exige que as duas sejam V ("quem só tem 1 não passa").</li><li><b>OU (∨)</b>: basta uma ("só falha se as duas falham").</li><li><b>NÃO (¬)</b>: troca V por F.</li></ul>
<h4>Truque</h4><p>Para ∧ procure o único V (linha VV). Para ∨ procure o único F (linha FF).</p>${TX}`,

'Tabela-verdade em algoritmos: o imposto': `
<p>Um programa decide com condições. Exemplo: "paga imposto quem ganha <b>mais de R$ 5.000</b> E tem <b>menos de 40 anos</b>". Chame A: salário &gt; 5000 e B: idade &lt; 40. A regra é A ∧ B.</p>
<h4>Cuidado com os limites</h4><ul><li>"Mais de 5.000" é <b>&gt;</b>: 5.000 exatos NÃO entra.</li><li>"Menos de 40" é <b>&lt;</b>: 40 anos exatos NÃO entra.</li><li>"Pelo menos 5.000" seria ≥ (entra).</li></ul>
<h4>Em código</h4><pre>if salario > 5000 and idade < 40:
    imposto = 0.10</pre>`,

'Estudo de caso: clientes da varejista': `
<p>Aqui a lógica vira consulta a uma base de clientes. Proposições: <b>p</b> = "o cliente é do sexo feminino" e <b>q</b> = "a idade está entre 20 e 30 anos".</p>
<ul><li><b>p ∧ q</b>: mulheres entre 20 e 30 (as duas condições).</li><li><b>p ∨ q</b>: mulheres, ou pessoas entre 20 e 30 (qualquer uma das duas, inclusive as duas).</li></ul>
<h4>Como avaliar uma linha</h4><ol><li>Valore p (V ou F) olhando o gênero.</li><li>Valore q olhando a idade.</li><li>Aplique ∧ ou ∨ conforme a tabela.</li></ol>
<p><b>Atenção:</b> esta lição traz linhas do material com erro de digitação; o jogo mostra a correção e o motivo.</p>`,

'O condicional e a sua tabela': `
<p>O condicional <b>"Se A, então B"</b> é a regra mais confusa da lógica, então vamos devagar.</p>
<h4>Nomes</h4><ul><li><b>A</b> = antecedente (a condição).</li><li><b>B</b> = consequente (o resultado prometido).</li></ul>
<h4>Pense como uma promessa</h4><p>"Se você passar de ano, eu te dou um presente."</p><ul>
<li>Passou e ganhou: promessa cumprida → <b>V</b>.</li><li>Passou e NÃO ganhou: promessa quebrada → <b>F</b> (o único caso falso).</li>
<li>Não passou (ganhando ou não): a promessa não foi testada, não pode ter sido quebrada → <b>V</b>.</li></ul>
<pre>A B | A→B
V V |  V
V F |  F   ← único F
F V |  V
F F |  V</pre>
<p><b>Em Python:</b> A → B é <code>(not a) or b</code>. ${''}</p>${TX}`,

'Tautologia, contradição e contingência': `
<p>Depois de montar a tabela, olhe <b>só a coluna final</b>:</p>
<ul><li><b>Tautologia</b>: tudo V. Exemplo: "chove ou não chove" (A ∨ ¬A).</li><li><b>Contradição</b>: tudo F. Exemplo: "chove e não chove" (A ∧ ¬A).</li><li><b>Contingência</b>: mistura de V e F. A maioria das fórmulas.</li></ul>
<h4>Mitos</h4><p>Tautologia não é "só com OU" nem contradição "só com E". A → A é tautologia; A ↔ ¬A é contradição. O que decide é a coluna final.</p>${TX}`,

'Equivalência por tabela-verdade': `
<p>Duas fórmulas são <b>equivalentes (⇔)</b> quando têm sempre o mesmo valor. Para testar:</p><ol><li>Monte a tabela das duas fórmulas.</li><li>Crie uma coluna "fórmula 1 ↔ fórmula 2".</li><li>Se essa coluna for toda V (tautologia), são equivalentes. Basta uma linha F para <b>não</b> serem.</li></ol>
<h4>Equivalências que você vai provar</h4><ul><li>Comutativa: A ∨ B ⇔ B ∨ A.</li><li>Associativa: (A ∨ B) ∨ C ⇔ A ∨ (B ∨ C).</li><li>Distributiva: A ∧ (B ∨ C) ⇔ (A ∧ B) ∨ (A ∧ C).</li><li>De Morgan.</li></ul>
<p>Com 3 proposições são <b>8 linhas</b>; use colunas intermediárias para não se perder.</p>${TX}`,

'Estudo de caso: o cupom do Dia da Mulher': `
<p>Uma loja dá cupom de 10% a quem é <b>do sexo feminino (A)</b> E fez compra <b>superior a R$ 50,00 (B)</b>. A proposição C ("ganha o cupom") é igual a A ∧ B.</p>
<h4>Como avaliar um cliente</h4><ol><li>A: o gênero é F?</li><li>B: valor &gt; 50? (R$ 50,00 exatos dá F)</li><li>C = A ∧ B.</li></ol>
<p>Depois, o condicional "(A ∧ B) → C" sai V em todas as linhas, porque C foi definida igual ao antecedente: o resultado nunca contraria a condição.</p>`,

'Precedência dos conectivos na prática': `
<p>Na matemática, 2 + 3 × 4 dá 14 (e não 20) porque a multiplicação tem <b>precedência</b>. Na lógica, os conectivos também têm uma ordem de resolução:</p>
<ol><li>Parênteses (do mais interno para o mais externo)</li><li>¬ (negação)</li><li>∧ e ∨</li><li>→</li><li>↔</li></ol>
<h4>Exemplo resolvido</h4><p>A ∧ B → C com A = V, B = V, C = F. Primeiro A ∧ B = V. Depois V → F = <b>F</b>. Já A ∧ (B → C): primeiro B → C = F, depois V ∧ F = F (aqui deu igual, mas com outros valores daria diferente).</p>
<h4>Dica do professor</h4><p>Sublinhe a operação que vem primeiro e escreva o resultado embaixo dela. Repita até sobrar um valor. E use <b>parênteses sempre que misturar ∧ com ∨</b>: no material eles têm o mesmo nível, mas em Python, Java e SQL o and/&&/AND vem antes do or/||/OR.</p>${TX}`,

'Algoritmos: a lógica por trás das buscas': `
<p>Um <b>algoritmo</b> é uma sequência de passos para resolver um problema. Quando ele precisa <b>decidir</b>, usa uma estrutura condicional ("se... então...") com uma expressão lógica.</p>
<h4>Exemplo: site de imóveis</h4><p>Cada clique do usuário vira uma condição:</p><ul><li><b>Dentro de um grupo</b> (ex.: 1 OU 2 quartos): usa-se <b>OU</b>, pois um imóvel só tem uma quantidade de quartos.</li><li><b>Entre grupos</b> (tipo, quartos, banheiros, vagas): usa-se <b>E</b>, porque o imóvel precisa satisfazer todos.</li></ul>
<h4>Contando resultados</h4><p>O número de combinações possíveis é o produto do número de opções de cada grupo (princípio multiplicativo).</p>
<pre>if tipo == "Apartamento" and quartos in (1, 2) and vagas in (0, 1):
    mostrar(imovel)</pre>`,

'Estudo de caso: combustíveis e a regra da Petrobras': `
<p>Temos uma base de postos e queremos checar a regra: <b>"se a cidade não for Brasília e o combustível for gasolina, então a bandeira é Petrobras"</b>.</p>
<h4>Passo 1: nomear as proposições</h4><pre>A: o município é Brasília
B: o combustível é gasolina
C: a bandeira é Petrobras</pre>
<h4>Passo 2: traduzir</h4><p>"não for Brasília" = ¬A; "e" = ∧; "então" = →. Resultado: <b>(¬A ∧ B) → C</b>.</p>
<h4>Passo 3: avaliar um registro</h4><p>Registro: Rio de Janeiro, Etanol. A = F, B = F, então ¬A ∧ B = V ∧ F = F. Antecedente falso, condicional <b>V</b> (a regra não se aplica).</p>
<h4>Passo 4: o código</h4><p>Em Python: <code>if A != "BRASILIA" and B == "GASOLINA":</code>. <b>!=</b> é "diferente" e <b>==</b> é "igual". Em C/Java, textos não se comparam com !=: use strcmp ou .equals.</p>`,

'Estudo de caso: clientes com potencial de compra': `
<p>A empresa quer marcar quem tem <b>potencial de compra</b>. A regra tem 4 condições ligadas por E:</p>
<pre>(feminino OU masculino) E (idade ≥ 30 E idade ≤ 45) E (compras ≥ 10) E (ticket médio ≥ 50)</pre>
<h4>Vocabulário</h4><ul><li><b>Ticket médio</b>: valor médio gasto por compra.</li><li><b>Total de compras</b>: quantas compras o cliente já fez.</li></ul>
<h4>Como avaliar um cliente</h4><ol><li>Gênero: F ou M já satisfaz (a disjunção é sempre V nesta base).</li><li>Idade: tem de estar entre 30 e 45 (as duas pontas).</li><li>Compras e ticket: compare com 10 e 50.</li><li>Se <b>qualquer</b> item for F, o cliente não é potencial.</li></ol>
<p>Dica: a conjunção é como uma "lista de verificação": um item errado reprova.</p>`,

'Estudo de caso: cupons com P → R e ¬P → S': `
<p>Agora que sabemos quem é potencial (P), definimos os cupons com <b>duas regras condicionais</b>:</p>
<pre>P → R   se tem potencial, ganha cupom de 10% (R)
¬P → S  se NÃO tem potencial, ganha cupom de 5% (S)</pre>
<h4>Por que cada cliente recebe um único cupom</h4><p>Quando P é V, só a 1ª regra é acionada; quando P é F, ¬P é V e só a 2ª regra é acionada. Em código, é um if/else.</p>
<p><b>Atenção:</b> a tabela do material mostra <b>se o cupom é concedido</b>, não o valor da implicação (que é V mesmo quando o antecedente é F).</p>`,

'Estudo de caso: candidatos qualificados': `
<p>Uma empresa de TI qualifica o candidato com <b>Q = (A ∧ B) ∨ (¬A ∧ B)</b>, onde A = sabe programar e B = sabe se comunicar.</p>
<h4>Lendo a fórmula em português</h4><p>"(sabe programar E se comunica) OU (NÃO sabe programar E se comunica)". Repare que, nos dois casos, o candidato <b>se comunica</b>.</p>
<h4>Simplificando</h4><p>A ∨ ¬A é sempre V, então Q = B ∧ (A ∨ ¬A) = B. A tabela confirma: a coluna final é igual à coluna B.</p>
<h4>Lição</h4><p>Uma fórmula pode ser mais complicada do que o necessário. A tabela-verdade revela a versão simples.</p>${TX}`,

'Aula Atividade: Unidade 4 (exercícios 1 a 8)': `
<p>Estes são os exercícios da faculdade. Antes de começar, revise o essencial:</p>
<ul><li>Linhas = 2ⁿ (3 proposições = 8 linhas, na ordem padrão que começa por VVV).</li><li>Resolva por colunas intermediárias.</li><li><b>Equivalência</b>: colunas iguais. <b>Argumento válido</b>: a fórmula (premissas) → conclusão é tautologia.</li><li><b>Acesso</b>: "A se e somente se (...)" quer dizer que A tem sempre o mesmo valor da expressão à direita.</li></ul>${TX}`,

'Aula prática: analisando proposições': `
<p>Roteiro prático: construir tabelas, classificar e interpretar. Três fórmulas: ¬P, P → Q e (P ∧ Q) ∨ ¬P.</p>
<ul><li>Use as linhas VV, VF, FV, FF.</li><li>Classifique pela coluna final: só V (tautologia), só F (contradição) ou misto (contingência).</li><li>Compare as colunas: duas colunas iguais indicam fórmulas equivalentes.</li></ul><p><b>Vai entregar este trabalho em Word?</b> Use o Laboratório: ele monta as tabelas, deixa você preencher e conferir, e gera o arquivo .doc.</p><p><button class="btn" onclick="openLab(true)">📝 Abrir o Laboratório e montar meu trabalho</button></p>${TX}`
};
