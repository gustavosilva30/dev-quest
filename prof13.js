/* Explicações do professor: matrizes (Unidade 3 / Aula 2) */
Object.assign(PROF, {

'Matrizes: definição e declaração': `
<p>Uma matriz é uma <b>tabela</b>: pense em uma planilha, com linhas e colunas. Cada célula tem <b>dois endereços</b>: a linha e a coluna.</p>
<pre>           col 0  col 1
linha 0   [ 9.5 ] [ 10 ]      notas[0][1] = 10
linha 1   [ 4.5 ] [ 6.2 ]     notas[1][0] = 4.5
linha 2   [ 7   ] [ 8.5 ]     notas[2][1] = 8.5</pre>
<h4>Regras</h4><ul><li><code>tipo nome[LINHAS][COLUNAS];</code> (primeiro linhas, depois colunas)</li><li>Tudo começa em <b>0</b>: a última célula é nome[LINHAS−1][COLUNAS−1].</li><li>Total = linhas × colunas.</li></ul>
<p>Cuidado: decimal com <b>ponto</b> (8.5). Com vírgula, o C guarda 8.</p>`,

'Matrizes e for aninhado': `
<p>Imagine ler uma planilha célula por célula, linha por linha: o <b>for de fora</b> troca de linha; o <b>de dentro</b> anda pelas colunas.</p>
<pre>i = 0:  j = 0, 1      → notas[0][0], notas[0][1]
i = 1:  j = 0, 1      → notas[1][0], notas[1][1]
i = 2:  j = 0, 1      → notas[2][0], notas[2][1]</pre>
<ul><li><b>Soma da linha 1:</b> i fica fixo em 1.</li><li><b>Soma da coluna 0:</b> j fica fixo em 0.</li><li><b>Soma total:</b> os dois variam.</li></ul>
<p>O <code>\\n</code> do printf vai <b>entre</b> os dois laços (fim da linha), para a matriz sair com o formato de tabela.</p>`,

'Diagonais de uma matriz': `
<p>Desenhe uma matriz 3×3 e ligue os pontos:</p>
<pre>■ . □        principal:   ■  (0,0) (1,1) (2,2)   → i = j
. ■ .        secundária:  □  (0,2) (1,1) (2,0)   → i + j = 2
□ . ■</pre>
<p>Na secundária, quando a linha sobe de 0 a 2, a coluna desce de 2 a 0: por isso o for com <b>i++ e j--</b>. E na condição, use <b>&amp;&amp;</b>, não vírgula.</p>`,

'Multiplicação de matrizes': `
<p>Regra do "encaixe": <b>(m×n) · (n×q) = (m×q)</b>. Os números do meio precisam ser iguais, e sobram os de fora.</p>
<pre>(2×3) · (3×2) = (2×2)   ✔
(2×3) · (2×3)           ✘  (3 ≠ 2)</pre>
<h4>Como calcular um elemento</h4><p>Pegue a <b>linha i</b> da primeira e a <b>coluna j</b> da segunda, multiplique os pares e some.</p>
<pre>[1 2] · [5]  = 1·5 + 2·7 = 19
        [7]</pre>`,

'Estudo de caso: notas por aluno e #define': `
<p>Antes do código, faça uma tabela no papel: cada linha é um aluno; as colunas, as disciplinas.</p>
<ul><li><b>Média do aluno</b> = soma da <b>linha</b> ÷ número de disciplinas.</li><li><b>Média da disciplina</b> = soma da <b>coluna</b> ÷ número de alunos.</li><li><b>Média geral</b> = média das médias (quando todas as linhas têm o mesmo tamanho).</li></ul>
<p><b>#define</b> dá nome a um número: se amanhã a turma tiver 30 alunos, você muda uma linha só. Lembre: sem ponto e vírgula.</p>`
});
