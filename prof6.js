/* Explicações do professor: fechamento da Unidade 1 de Algoritmos e C */
Object.assign(PROF, {

'Revisão: fundamentos de algoritmos': `
<p>Vamos juntar as peças da unidade como se montássemos um programa:</p>
<ol><li><b>Pensar</b>: qual é a entrada, o que processar e qual a saída?</li><li><b>Representar</b>: linguagem natural ou fluxograma.</li><li><b>Codar em C</b>: bibliotecas, <code>main</code>, variáveis e constantes.</li><li><b>Calcular e decidir</b>: operadores aritméticos, relacionais e lógicos.</li><li><b>Testar</b> com valores simples (teste de mesa).</li></ol>
<h4>Perguntas para tirar dúvidas</h4><ul><li><b>O que é uma função?</b> Um bloco de código com nome que faz uma tarefa. <code>main</code> é a primeira a rodar.</li><li><b>Variável ou constante?</b> Se muda durante o programa, variável; se é fixo, constante.</li><li><b>Que tipo usar?</b> Inteiro (int), decimal (float), letra (char), sim/não (bool).</li></ul>`,

'Estudo de caso: caixa da pizzaria': `
<p>Antes de olhar o código, resolva no papel: conta de <b>200</b>, desconto de <b>10%</b>, <b>4</b> pessoas.</p>
<pre>desconto em reais = 200 × 10/100 = 20
valor líquido     = 200 − 20      = 180
por pessoa        = 180 / 4       = 45</pre>
<h4>Do papel ao código</h4><ul><li><b>Entrada:</b> três scanf (%f para a conta e o desconto, %d para as pessoas).</li><li><b>Processamento:</b> <code>valor_liquido = valor_bruto - (valor_bruto * desconto/100);</code></li><li><b>Saída:</b> printf do valor líquido e do valor por pessoa.</li></ul>
<p>Cuidado: como <b>valor_liquido é float</b>, a divisão pelas pessoas (int) mantém as casas decimais. Digite valores com <b>ponto</b> (85.50).</p>`
});
