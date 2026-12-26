/* Explicações do professor: funções (Unidade 4 / Aula 1) */
Object.assign(PROF, {

'Funções: dividir para conquistar': `
<p>Pense numa cozinha de restaurante. Em vez de uma pessoa fazer tudo, cada uma tem uma tarefa: <b>cortar</b>, <b>cozinhar</b>, <b>montar o prato</b>. Cada tarefa é uma <b>função</b>; o <code>main</code> é quem faz os pedidos.</p>
<h4>Três palavras que você vai ouvir</h4>
<ul><li><b>Definir:</b> escrever a função (o que ela faz).</li><li><b>Chamar:</b> mandar executar, com o nome e os parênteses: <code>linha();</code></li><li><b>Voltar:</b> quando a função acaba, o programa continua na linha depois da chamada.</li></ul>
<p>Definir não executa nada. Só a <b>chamada</b> executa.</p>`,

'Funções: parâmetros e retorno': `
<p>Uma função é como uma <b>máquina</b>: entra material, sai produto.</p>
<pre>        4, 5  →  [ somar ]  →  9
     parâmetros                retorno</pre>
<pre>int  somar  (int x, int y)
 │     │          └── o que ENTRA (com o tipo de cada um)
 │     └── nome
 └── o tipo do que SAI</pre>
<ul><li>Sem nada para sair: <code>void</code>.</li><li>Sem nada para entrar: <code>(void)</code>.</li><li><code>printf</code> mostra na tela; <code>return</code> entrega o valor <b>para quem chamou</b>. São coisas diferentes.</li></ul>`,

'Funções que devolvem vetor': `
<p>Uma variável comum de função é como um <b>rascunho jogado fora</b> quando a função termina. Devolver o endereço dele é dar o endereço de uma casa demolida.</p>
<pre>int v[10];          some no fim da função  ✘ não devolva
static int r[10];   fica até o programa acabar  ✔</pre>
<p>Mas atenção: existe <b>um só</b> vetor static. Se você chamar a função de novo, o conteúdo anterior é substituído, e todos os ponteiros enxergam o novo.</p>`,

'Estudo de caso: o guindaste': `
<p>Antes do código, resolva à mão com um exemplo: base 0,5, altura 0,5, comprimento 6.</p>
<pre>volume = 0,5 × 0,5 × 6 = 1,5
peso   = 1,5 × 25     = 37,5  → G1</pre>
<p><b>Teste as fronteiras</b>: 500 e 500,5; 1500 e 1500,5. É nelas que os erros de programação aparecem.</p>`
});
