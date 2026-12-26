/* Explicações do professor: ponteiros (Unidade 3 / Aula 4) e fechamento */
Object.assign(PROF, {

'Ponteiros: endereço, & e *': `
<p>Pense em casas numa rua. A <b>variável</b> é a casa, o <b>valor</b> é o que está dentro dela e o <b>endereço</b> é o número na porta. O <b>ponteiro</b> é um papel onde você anotou o número de uma casa.</p>
<pre>int x = 5;      casa x tem um 5 dentro
int *p = &amp;x;    no papel p, anoto o endereço de x
*p              vou até o endereço anotado e olho dentro → 5
*p = 9;         vou até lá e troco o que está dentro → x vale 9</pre>
<p>Truque de leitura: <code>&amp;</code> = "<b>onde mora</b>"; <code>*</code> = "<b>o que tem lá</b>".</p>`,

'Ponteiros: NULL e operações': `
<p><code>NULL</code> é o papel <b>em branco</b>: ainda não há endereço anotado. Ir "até lá" derruba o programa.</p>
<pre>p++       risco o endereço e anoto o da PRÓXIMA casa
(*p)++    vou na casa e somo 1 ao que está dentro</pre>
<p>Sempre inicie um ponteiro (com um endereço ou com NULL). Um ponteiro sem valor inicial aponta para um lugar qualquer.</p>`,

'Ponteiros e vetores: aritmética': `
<p>Um vetor é uma <b>fileira de casas vizinhas</b>. Se p está na primeira, <code>p + 2</code> é a terceira.</p>
<pre>int v[4] = {10, 20, 30, 40};   int *p = v;
*p          10
*(p + 2)    30     (anda 2 casas e olha dentro)
*p + 2      12     (olha a 1ª casa e soma 2)</pre>
<p>Os <b>parênteses</b> mudam tudo. E cuidado: o C não avisa se você andar para fora do vetor.</p>`,

'Ponteiro para struct e matriz na memória': `
<p>Duas formas de chegar a um campo:</p>
<pre>aluno.nota     tenho a FICHA na mão       → ponto
p-&gt;nota        tenho o ENDEREÇO da ficha  → seta</pre>
<p>Matriz 3×4 na memória é uma fila de 12 casas. Para achar <code>m[2][1]</code>: pulo 2 linhas de 4 (8 casas) e ando mais 1: posição <b>9</b>.</p>`,

'Estudo de caso: turmas e notas': `
<p>Divida o problema em partes antes de olhar o código:</p>
<ol><li><b>Dados:</b> struct Aluno e struct Turma.</li><li><b>Menu:</b> do-while repete até a opção 5.</li><li><b>Conferir a entrada:</b> o número existe?</li><li><b>Fazer a ação</b> no switch.</li></ol>
<p><b>Teste que revela os erros:</b> coloque <b>dois</b> alunos na turma, peça a média, mude uma nota e peça o relatório. Programa testado só com um aluno costuma esconder defeitos.</p>`
});
