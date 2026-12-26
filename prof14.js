/* Explicações do professor: structs (Unidade 3 / Aula 3) */
Object.assign(PROF, {

'Structs: o que são e como declarar': `
<p>Pense numa <b>ficha de cadastro</b>. A ficha em branco é a <b>struct</b> (o modelo); cada ficha preenchida é uma <b>variável</b>.</p>
<pre>MODELO  struct Pet { nome, idade, peso }
FICHA 1 rex   → nome "Rex",  idade 3, peso 12.5
FICHA 2 mimi  → nome "Mimi", idade 5, peso 4.0</pre>
<h4>Nomes para não confundir</h4><ul><li><b>struct / registro:</b> o modelo.</li><li><b>campo / membro:</b> cada informação do modelo.</li><li><b>variável (instância):</b> uma ficha criada a partir do modelo.</li></ul>
<p>Duas regras que mais derrubam iniciante: o <code>;</code> depois da <code>}</code>, e texto de N letras precisa de <b>N + 1</b> posições.</p>`,

'Structs: acessando os campos com o ponto': `
<p>Leia o ponto como a palavra <b>"de"</b> ao contrário: <code>aluno1.idade</code> = a idade <b>de</b> aluno1.</p>
<h4>Como guardar cada tipo de campo</h4>
<ul><li><b>int / float:</b> <code>a.idade = 19;</code></li><li><b>char (uma letra):</b> <code>a.sexo = 'M';</code> com aspas simples.</li><li><b>texto (char[ ]):</b> <code>strcpy(a.nome, "Joao");</code> nunca com <code>=</code>.</li></ul>
<h4>No teclado</h4><p><code>scanf</code> de número leva <code>&amp;</code>; texto com <code>fgets</code> não leva.</p>`,

'Vetor de structs e typedef': `
<p>Um vetor de structs é uma <b>pilha de fichas numeradas</b> a partir do 0.</p>
<pre>turma[0]            turma[1]            turma[2]
nome  "Ana"         nome  "Bia"         nome  "Caio"
idade 20            idade 17            idade 22</pre>
<p>Para chegar numa informação: <b>qual ficha</b> (<code>[1]</code>) e depois <b>qual campo</b> (<code>.idade</code>): <code>turma[1].idade</code> vale 17.</p>
<p>Com <code>typedef</code>, em vez de <code>struct Aluno a;</code> você escreve <code>Aluno a;</code>. Muda só o nome, não o funcionamento.</p>`,

'Estudo de caso: a biblioteca': `
<p>Todo sistema de cadastro simples segue o mesmo roteiro:</p>
<ol><li>Definir o <b>modelo</b> (struct Livro).</li><li>Criar o <b>vetor</b> de livros.</li><li><b>Percorrer</b> com for.</li><li><b>Comparar</b> com o que foi digitado.</li><li>Mostrar ou <b>alterar</b> o campo.</li></ol>
<h4>Funções de texto usadas</h4>
<ul><li><code>fgets</code>: lê uma linha, inclusive o Enter.</li><li><code>strcspn(s, "\\n")</code>: diz em que posição está o Enter, para trocá-lo por 0.</li><li><code>strcmp(a, b) == 0</code>: os textos são iguais.</li></ul>
<p>A busca diferencia maiúsculas: digite o autor exatamente como foi cadastrado.</p>`
});
