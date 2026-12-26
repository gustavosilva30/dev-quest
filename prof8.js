/* Explicações do professor: Estruturas de repetição em C (Unidade 2 / Aula 2) */
Object.assign(PROF, {

'while: teste no início': `
<p>Imagine ter que escrever 100 vezes o mesmo printf. O <b>laço</b> resolve: você escreve uma vez e diz <b>enquanto o quê</b> ele deve repetir.</p>
<h4>As três peças de um bom laço</h4><pre>int i = 1;              ← 1. começo
while (i <= 5) {        ← 2. condição (continua enquanto for verdadeira)
    printf("%d ", i);
    i++;                ← 3. mudança que leva ao fim
}</pre>
<p>Saída: 1 2 3 4 5. Quando i vira 6, a condição é falsa e o laço termina.</p>
<h4>Teste de mesa</h4><p>Faça uma tabelinha: valor de i, condição, o que foi mostrado. É o melhor jeito de acertar.</p>
<p><b>Erros comuns:</b> esquecer o i++ (loop infinito) e pôr ; depois do while(...).</p>`,

'Estudo de caso: tabuada com while': `
<p>Uma tabuada é a mesma conta repetida com um número que cresce: ideal para um laço.</p>
<pre>num = 5
multiplicador 0 → 5 x 0 = 0
multiplicador 1 → 5 x 1 = 5
...
multiplicador 10 → 5 x 10 = 50
multiplicador 11 → condição falsa: fim</pre>
<p>De 0 a 10 são <b>11</b> voltas. O <code>\\n</code> no printf coloca cada resultado em uma linha.</p>`,

'do...while: teste no fim': `
<p>A diferença é só <b>quando</b> a pergunta é feita:</p>
<table class="tt"><tr><th></th><th>while</th><th>do...while</th></tr><tr><td>Testa</td><td>antes</td><td>depois</td></tr><tr><td>Mínimo de execuções</td><td>0</td><td>1</td></tr></table>
<p>Pense: "<b>faça</b> o cálculo; quer outro? <b>enquanto</b> a resposta for 1, repita". Não esqueça o <b>;</b> no final do while.</p>`,

'Aplicação: menu de conta bancária': `
<p>Aqui você junta quase tudo que aprendeu:</p>
<ul><li><b>do...while</b>: repete o menu até o usuário escolher sair.</li><li><b>switch</b>: escolhe a operação.</li><li><b>acumulador</b> (soma): guarda o saldo.</li><li><b>if</b>: avisa opção inválida.</li></ul>
<pre>saldo 0 → depósito 100 → 100 → saque 30 → 70 → saldo: R$ 70.00</pre>`,

'Aplicação: Collatz e atribuição composta': `
<p>Collatz é um jogo: escolha um número; se for par, divida por 2; se for ímpar, faça 3n+1; repita até chegar a 1.</p>
<pre>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1   (8 passos)</pre>
<p>Como não sabemos quantas voltas serão, usamos <b>while (num &gt; 1)</b>.</p>
<h4>Atribuição composta</h4><p>É um atalho: <code>soma += x</code> é <code>soma = soma + x</code>. Funciona com + - * / %. Sem espaço entre os dois símbolos.</p>`,

'Estudo de caso: média das avaliações': `
<p>Não sabemos quantas notas o professor vai digitar. Solução: ler notas <b>até ele mandar parar</b>.</p>
<ol><li><b>Contador</b>: quantas notas (cont++).</li><li><b>Acumulador</b>: a soma (soma += nota).</li><li><b>Condição de saída</b>: a letra 's'.</li><li>No fim: média = soma / cont, <b>com float</b>, e mostrar na tela.</li></ol>
<pre>notas 8 e 7:  cont = 2, soma = 15, média = 7.50</pre>
<p>Com pesos: média = (n1×p1 + n2×p2) / (p1 + p2).</p>`
});
