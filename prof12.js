/* Explicações do professor: vetores e strings (Unidade 3 / Aula 1) */
Object.assign(PROF, {

'Variáveis compostas e vetores': `
<p>Pense em uma <b>fileira de caixinhas numeradas</b>, todas do mesmo tamanho, sob o mesmo nome. O número de cada caixinha é o <b>índice</b>, e a primeira é a número <b>0</b>.</p>
<pre>int v[4] = {10, 20, 30, 40};
índice:      0   1   2   3
valor:      10  20  30  40
v[2] vale 30     v[0] vale 10</pre>
<h4>Regras de ouro</h4><ul><li>N posições → índices de <b>0 a N−1</b>.</li><li>O tamanho não muda depois de criado.</li><li>Sem valor inicial, há <b>lixo</b>.</li><li>Para ler/escrever: nome[índice].</li></ul>
<p>Erro mais comum: achar que a primeira posição é a 1.</p>`,

'Vetores e laços de repetição': `
<p>Vetor + for é uma dupla: o <b>i</b> do laço é o índice.</p>
<pre>for (int i = 0; i < 5; i++)  →  v[0], v[1], v[2], v[3], v[4]</pre>
<h4>Três receitas</h4><ul><li><b>Soma:</b> soma = 0; depois soma += v[i];</li><li><b>Maior:</b> maior = v[0]; se v[i] &gt; maior, maior = v[i];</li><li><b>Contagem:</b> cont = 0; se v[i] passa no teste, cont++;</li></ul>
<p>Use <b>&lt;</b> N (e não &lt;= N): o índice N não existe.</p>`,

'Strings: vetores de caracteres': `
<p>Uma string é um vetor de letras com um <b>marcador de fim</b>, o '\\0'.</p>
<pre>char s[6] = "Ola";
índice:  0   1   2   3    4  5
valor:  'O' 'l' 'a' '\\0'  ?  ?</pre>
<p>O '\\0' ocupa uma posição: uma palavra de L letras precisa de <b>L + 1</b>. As funções printf("%s") e strlen andam até achar o '\\0'.</p>
<h4>Ler texto</h4><ul><li><b>scanf("%s")</b>: uma palavra só (para no espaço).</li><li><b>fgets</b>: a linha inteira, com espaços e o Enter no final.</li></ul>`,

'Estudo de caso: CPF sem pontos e traço': `
<p>A ideia é <b>copiar só o que interessa</b> de um vetor para outro, usando duas posições:</p>
<pre>origem:  1 2 3 . 4 5 6 . 7 8 9 - 0 9
i: lê cada caractere
n: só avança quando copia

'1' → cpf2[0]   '2' → cpf2[1]   '3' → cpf2[2]
'.' → ignora (continue)
'4' → cpf2[3] ...</pre>
<p>Ao final, escreva o <b>'\\0'</b> em cpf2[n]. Sem ele, o printf não sabe onde parar. Por isso o vetor de destino precisa de <b>11 + 1 = 12</b> posições.</p>`
});
