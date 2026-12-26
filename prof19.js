/* Explicações do professor: recursividade (Unidade 4 / Aula 4) */
Object.assign(PROF, {

'Recursividade: caso base e chamadas': `
<p>Pense numa <b>fila de pessoas</b> e você quer saber sua posição. Você pergunta à pessoa da frente a posição dela; ela pergunta à da frente... até a primeira, que sabe: "sou a 1ª" (<b>caso base</b>). As respostas voltam, cada uma somando 1.</p>
<h4>Como resolver no papel</h4>
<ol><li>Ache o <b>caso base</b>.</li><li>Escreva as chamadas uma embaixo da outra, <b>sem calcular</b>.</li><li>Ao chegar no caso base, <b>volte</b> preenchendo os resultados.</li></ol>
<p>Pergunta para toda função recursiva: "cada chamada chega mais perto de parar?"</p>`,

'Fatorial passo a passo': `
<pre>fatorial(4)
= 4 * fatorial(3)
= 4 * (3 * fatorial(2))
= 4 * (3 * (2 * fatorial(1)))
= 4 * (3 * (2 * 1))
= 24</pre>
<p>Nada é multiplicado na <b>ida</b>: as contas ficam esperando. Elas acontecem na <b>volta</b>.</p>`,

'Recursão ou repetição?': `
<p>Os dois repetem. No laço, <b>uma variável</b> muda a cada volta. Na recursão, <b>uma nova chamada</b> é aberta com um valor menor.</p>
<pre>laço:       for (...) resultado += i;
recursão:   return n + soma(n - 1);</pre>
<p>Regra prática para começar: se um <code>for</code> resolve de forma simples, use o <code>for</code>.</p>`,

'Estudo de caso: raiz quadrada de Newton': `
<p>A ideia: chute um valor, melhore o chute, repita até quase não mudar.</p>
<pre>n = 36        chute = 18
(18² + 36) / 36  = 10
(10² + 36) / 20  = 6,8
(6,8² + 36) / 13,6 = 6,047...
...              → 6</pre>
<p>Os três valores que o enunciado pergunta: o <b>número</b>, o <b>chute inicial</b> e o <b>critério de parada</b>.</p>`
});
