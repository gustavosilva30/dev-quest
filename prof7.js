/* Explicações do professor: Estrutura de decisão condicional em C (Unidade 2 / Aula 1) */
Object.assign(PROF, {

'if: a decisão simples': `
<p>Até agora o programa fazia sempre os mesmos passos. Com o <b>if</b> ele passa a <b>escolher</b>. Pense: "<b>se</b> chover, leve o guarda-chuva". Se não chover, você não faz nada de especial.</p>
<h4>Como ler</h4><pre>if (idade >= 18) {        ← pergunta (condição)
    printf("Pode.");      ← só roda se a resposta for "sim"
}
printf("Fim");            ← roda sempre</pre>
<h4>Peças</h4><ul><li><b>Condição</b> entre parênteses, usando os operadores relacionais (&gt;=, ==...) e lógicos (&amp;&amp;, ||).</li><li><b>Bloco</b> entre chaves.</li></ul>
<p><b>Erros comuns:</b> ponto e vírgula depois do if(...), e usar = no lugar de ==.</p>`,

'if-else: a decisão composta': `
<p>Agora há um plano B: "<b>se</b> a nota for 6 ou mais, aprovado; <b>senão</b>, reprovado". O programa sempre passa por <b>um</b> dos dois caminhos.</p>
<pre>if (nota >= 6)  printf("Aprovado");
else            printf("Reprovado");</pre>
<h4>Dica</h4><p>O <b>else não tem condição</b>: ele pega "tudo o que sobrou". Pergunte-se sempre o que sobra. No teste num &gt; 0, sobram os negativos <b>e o zero</b>.</p>`,

'if-else-if: condições encadeadas': `
<p>Quando há mais de duas possibilidades, encadeie: o programa testa uma por uma, <b>de cima para baixo</b>, e para na primeira verdadeira.</p>
<pre>nota 8:  >= 9? não  →  >= 7? SIM → "B" (para aqui)</pre>
<h4>Regra de ouro</h4><p>Coloque primeiro a condição <b>mais exigente</b>. Se "nota >= 5" vier antes de "nota >= 9", um 10 vai cair no primeiro caso e o resto nunca será testado.</p>
<p><b>Aninhado</b> é um if dentro de outro: use chaves e recuo para enxergar quem pertence a quem.</p>`,

'switch-case: escolha entre casos': `
<p>O <b>switch</b> é como um cardápio: você escolhe a opção 1, 2 ou 3 e o programa vai direto a ela.</p>
<pre>switch (opcao) {
  case 1: printf("Café");  break;
  case 2: printf("Suco");  break;
  default: printf("Opção inválida");
}</pre>
<ul><li><b>case</b>: um valor exato (número inteiro ou caractere entre aspas simples).</li><li><b>break</b>: "pare aqui". Sem ele, o programa continua executando os casos de baixo.</li><li><b>default</b>: nenhuma opção combinou.</li></ul>
<p>Para <b>faixas</b> (maior que, entre) use if; o switch só compara igualdade.</p>`,

'Estudo de caso: desconto com switch': `
<p>Plano: <b>entrada</b> (valor e letra), <b>decisão</b> (switch na letra), <b>cálculo</b> do desconto e <b>saída</b>.</p>
<h4>A conta</h4><pre>10% de 200 = 20  →  total = 200 − 20 = 180
15% de 200 = 30  →  total = 200 − 30 = 170</pre>
<p>Para ler uma letra use <code>scanf(" %c", &amp;opcao);</code>, com o espaço antes do %c. Sempre confira se o <b>menu mostrado</b> e a <b>conta do código</b> dizem a mesma coisa: no material não dizem.</p>`,

'Estudo de caso: salário líquido (INSS e IR)': `
<p>Salário líquido é o que sobra: <b>bruto − INSS − IR</b>. Cada desconto depende da <b>faixa</b> do salário, por isso usamos duas cadeias de if-else-if.</p>
<h4>Exemplo com 3.000</h4><pre>INSS: 3000 <= 3856,94 → 12% = 360
IR:   3000 <= 3751,05 → 15% = 450
Líquido = 3000 − 360 − 450 = 2190</pre>
<h4>Por que só "&lt;="?</h4><p>Como as condições são testadas em ordem, quando chegamos em <code>salario &lt;= 2571.29</code> já sabemos que ele é maior que 1320. Escrever só o limite superior evita buracos entre as faixas. E em C o decimal usa <b>ponto</b>; para double no scanf use <b>%lf</b>.</p>`
});
