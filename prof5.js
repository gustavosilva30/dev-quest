/* Explicações do professor: Operadores e expressões em C (Unidade 1 / Aula 4) */
Object.assign(PROF, {

'Operadores aritméticos e módulo': `
<p>São as contas do programa: <b>+ − * /</b>, a atribuição <b>=</b> e o <b>módulo %</b> (resto da divisão).</p>
<h4>Módulo, passo a passo</h4><p>43 % 3: quantas vezes o 3 cabe no 43? 14 vezes (14 × 3 = 42). Sobra <b>1</b>. Esse resto é o resultado. Uso comum: saber se um número é par (n % 2 == 0).</p>
<h4>Divisão entre inteiros</h4><p>Se os dois são <b>int</b>, o C só guarda a parte inteira: 7 / 2 = <b>3</b>. Para ter 3.5, pelo menos um lado precisa ser decimal (7 / 2.0).</p>
<h4>Ordem das contas</h4><p>Parênteses → * / % → + −. Em 2 + 3 * 4 faz-se 3 * 4 primeiro: 14. Em empates (como * e %), resolve-se da esquerda para a direita.</p>`,

'Incremento e decremento (++ e --)': `
<p><b>x++</b> é atalho de "x = x + 1" e <b>x--</b> de "x = x − 1". A dúvida é só <b>quando</b> a mudança conta:</p>
<ul><li><b>y = x++</b> (pós): y pega o valor <b>de agora</b>, depois x aumenta.</li><li><b>y = ++x</b> (pré): x aumenta <b>primeiro</b>, y pega o valor novo.</li></ul>
<h4>Teste de mesa com x = 10</h4><pre>y = x++  →  y = 10, x = 11
y = ++x  →  y = 11, x = 11</pre>
<p>Regra para memorizar: o operador <b>perto</b> da variável (antes) age <b>antes</b>; o que vem <b>depois</b> age depois. Em qualquer caso, x muda em 1 no final.</p>`,

'Operadores relacionais': `
<p>Comparam dois valores e respondem com <b>1 (verdadeiro)</b> ou <b>0 (falso)</b>:</p>
<ul><li><b>==</b> igual · <b>!=</b> diferente · <b>&gt;</b> maior · <b>&lt;</b> menor · <b>&gt;=</b> maior ou igual · <b>&lt;=</b> menor ou igual.</li></ul>
<h4>Cuidado nº 1</h4><p><b>=</b> atribui, <b>==</b> compara. Escrever x = 5 onde queria comparar é um dos erros mais comuns.</p>
<h4>Cuidado nº 2</h4><p>Com valores iguais (5 e 5): 5 == 5 é 1, 5 &gt; 5 é 0, 5 &gt;= 5 é 1. O "ou igual" decide a fronteira.</p>
<p>Isto é o mesmo que as proposições da lógica ("a nota é pelo menos 6"), agora escritas em código.</p>`,

'Operadores lógicos': `
<p>Ligam condições, como os conectivos das tabelas-verdade:</p>
<table class="tt"><tr><th>C</th><th>Lógica</th><th>Regra</th></tr><tr><td>&amp;&amp;</td><td>∧ (E)</td><td>só é 1 se as duas forem 1</td></tr><tr><td>||</td><td>∨ (OU)</td><td>só é 0 se as duas forem 0</td></tr><tr><td>!</td><td>¬ (NÃO)</td><td>inverte</td></tr></table>
<h4>Como resolver</h4><ol><li>Resolva cada comparação dentro dos parênteses (0 ou 1).</li><li>Combine com &amp;&amp; / ||.</li><li>Aplique o ! por último, se houver.</li></ol>
<p>Exemplo com a=5, b=10, c=5: (a==b) é 0 e (a==c) é 1. Então &amp;&amp; dá 0, || dá 1 e !(0 || 1) dá 0.</p>`,

'Precedência entre operadores': `
<p>Quando a expressão mistura contas, comparações e lógicos, siga três camadas: <b>1) aritmética</b>, <b>2) relacionais</b>, <b>3) lógicos</b>.</p>
<h4>Exemplo resolvido</h4><p>a = 2, b = 3, c = 4: <code>a + b &gt; c &amp;&amp; a &lt; b</code> → (a + b) &gt; c é 5 &gt; 4 = 1; a &lt; b é 1; 1 &amp;&amp; 1 = <b>1</b>.</p>
<p>Escreva os parênteses imaginários e vá resolvendo de dentro para fora. Na dúvida, <b>use parênteses de verdade</b>: o código fica claro para quem lê.</p>`,

'Estudo de caso: média de produtos vendidos': `
<p>Plano: <b>entrada</b> (vendas por produto e ano), <b>processamento</b> (média de cada ano e comparação) e <b>saída</b> (médias e o teste "qual ano foi o melhor").</p>
<h4>A conta</h4><p><code>media_2020 = (tv + noteb + smart) / 3;</code> Os parênteses fazem somar antes de dividir.</p>
<h4>A armadilha da divisão inteira</h4><p>Vendas em <b>int</b>: a soma é int e dividir por 3 é divisão inteira. Soma 61 → 61 / 3 = 20 (não 20,33). Só depois o 20 vai para o float. Use <b>/ 3.0</b> para a média exata.</p>
<h4>Qual ano foi o melhor?</h4><p>Um ano só vence se for maior que <b>os dois</b> outros: <code>(m2020 &gt; m2021) &amp;&amp; (m2020 &gt; m2022)</code>. O printf com %d mostra 1 (sim) ou 0 (não).</p>`
});
