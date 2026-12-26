/* Explicações do professor: laço for (Unidade 2 / Aula 3) */
Object.assign(PROF, {

'for: repetição determinística': `
<p>Use o <b>for</b> quando você <b>sabe quantas vezes</b> repetir: "faça isso 10 vezes", "percorra de 1 a 5". Ele junta em uma linha as três peças que no while ficavam espalhadas:</p>
<pre>for (  int i = 1 ;  i <= 3 ;  i++  )
          começo     continua?   próximo passo</pre>
<h4>Teste de mesa</h4><pre>i = 1 → 1 <= 3? sim → executa → i = 2
i = 2 → 2 <= 3? sim → executa → i = 3
i = 3 → 3 <= 3? sim → executa → i = 4
i = 4 → 4 <= 3? não → fim        (3 voltas)</pre>
<p>Cuidado com <b>&lt;</b> e <b>&lt;=</b>: de 0 até "&lt; 5" são 5 voltas; até "&lt;= 5" são 6.</p>`,

'Estudo de caso: tabuada com for': `
<p>Antes de rodar um for, faça a pergunta: <b>a condição é verdadeira logo no começo?</b></p>
<pre>for (m = 10; m < 10; m++)   → 10 < 10? NÃO → não executa nada
for (m = 0; m <= 10; m++)   → 0, 1, 2 ... 10  → 11 linhas</pre>
<p>Esse é o erro do quadro do material: o programa compila, mas não mostra nada. Erro de lógica não aparece no compilador, por isso <b>teste sempre</b>.</p>`,

'for aninhado: um laço dentro do outro': `
<p>Pense em um relógio: o ponteiro dos minutos dá uma volta completa para cada passo das horas. O laço <b>interno</b> é o minuto, o <b>externo</b> é a hora.</p>
<pre>num = 1 → multi vai de 1 a 10 → pula linha
num = 2 → multi vai de 1 a 10 → pula linha
...</pre>
<p><b>Total de execuções</b> = voltas de fora × voltas de dentro. Use nomes diferentes para as variáveis (num e multi, ou i e j) e recue o código para enxergar quem está dentro de quem.</p>`,

'for com duas variáveis, decremento e vírgula': `
<p>Um for pode andar com duas variáveis ao mesmo tempo: uma sobe (y++) e outra desce (x--).</p>
<h4>A armadilha da vírgula</h4><p>Na <b>inicialização</b> e no <b>incremento</b>, a vírgula serve para fazer duas coisas. Na <b>condição</b>, ela engana: só a <b>última</b> parte vale.</p>
<pre>x >= 5, y <= 10     → só y <= 10 decide
x >= 5 && y <= 10   → as duas decidem</pre>
<p>Regra: na condição, use <b>&amp;&amp;</b> (E) ou <b>||</b> (OU), nunca vírgula.</p>`,

'Fatorial com for': `
<p>Fatorial é multiplicar de 1 até n. Usamos um <b>acumulador de produto</b>, que começa em <b>1</b>:</p>
<pre>fatorial = 1
i = 1 → 1 × 1 = 1
i = 2 → 1 × 2 = 2
i = 3 → 2 × 3 = 6
i = 4 → 6 × 4 = 24</pre>
<p>Soma começa em 0; produto começa em 1. Números fatoriais crescem muito rápido: por isso o tipo <b>unsigned long long</b>, que ainda assim só aguenta até 20!.</p>`,

'Estudo de caso: triângulo de asteriscos': `
<p>Desenhe no papel um triângulo de 4 linhas e conte em cada uma: quantos <b>espaços</b> e quantos <b>asteriscos</b>?</p>
<pre>linha 1: 3 espaços, 1 asterisco
linha 2: 2 espaços, 3 asteriscos
linha 3: 1 espaço,  5 asteriscos
linha 4: 0 espaços, 7 asteriscos</pre>
<p>Achou o padrão: espaços = linhas − i; asteriscos = 2·i − 1. O programa só traduz isso: um laço para as linhas e dois laços dentro dele.</p>`
});
