/* Explicações do professor: Variáveis e constantes em C (Unidade 1 / Aula 3) */
Object.assign(PROF, {

'Variáveis, tipos e nomes': `
<p>Uma <b>variável</b> é como uma gaveta etiquetada na memória: o nome é a etiqueta e o conteúdo pode mudar. Uma <b>constante</b> é uma gaveta lacrada: o conteúdo não muda (como o π).</p>
<h4>Escolhendo o tipo (pergunte "que dado é esse?")</h4><ul><li>Número inteiro (idade, código)? <b>int</b>.</li><li>Número com casas decimais (peso, dinheiro)? <b>float</b> ou double.</li><li>Uma letra ou símbolo (F ou M)? <b>char</b>, com aspas simples.</li><li>Sim ou não, verdadeiro ou falso? <b>bool</b> (precisa de stdbool.h).</li></ul>
<h4>Escrevendo o nome</h4><p>Comece com letra; use só letras, números e _; sem espaço, sem acento e sem símbolos. <b>idade</b>, <b>preco_venda</b> e <b>valor1</b> são bons; <b>2num</b>, <b>preço</b> e <b>valor-final</b> são inválidos. E lembre: <b>Valor</b> e <b>valor</b> são variáveis diferentes.</p>`,

'Tamanho na memória, modificadores e endereços': `
<p>A memória é feita de blocos de <b>1 byte = 8 bits</b>. Cada bit guarda 0 ou 1. Um tipo que ocupa <b>n bits</b> consegue guardar <b>2ⁿ valores diferentes</b>.</p>
<h4>Exemplos</h4><ul><li><b>char</b>: 1 byte = 8 bits → 2⁸ = 256 valores (−128 a 127).</li><li><b>short int</b>: 2 bytes → 65.536 valores (−32.768 a 32.767).</li><li><b>int</b>: 4 bytes = 32 bits → 4.294.967.296 valores (−2,1 bi a 2,1 bi).</li></ul>
<p>Os <b>modificadores</b> ajustam isso: <b>unsigned</b> tira os negativos (começa em zero e vai ao dobro), <b>short</b> diminui, <b>long</b> aumenta.</p>
<h4>Endereços</h4><p>Cada byte tem um endereço único (como as casas de uma rua). O <b>&amp;</b> mostra o endereço de uma variável; um int ocupa 4 endereços seguidos.</p>`,

'Leitura e escrita com variáveis (Quadro 2)': `
<p>Todo programa interativo segue: <b>pedir</b> (printf), <b>ler</b> (scanf) e <b>mostrar</b> (printf).</p>
<ul><li><code>printf("Digite um valor:");</code> só <b>mostra</b> a mensagem.</li><li><code>scanf("%f", &amp;valor1);</code> <b>lê</b> um float e guarda no endereço de valor1.</li><li><code>printf("%.2f", valor1);</code> mostra valor1 com 2 casas.</li></ul>
<h4>Para não errar</h4><ol><li>O especificador acompanha o tipo: %c char, %f float, %d int.</li><li>No scanf, sempre o <b>&amp;</b> antes da variável.</li><li>No printf, <b>sem</b> o &amp;.</li></ol>`,

'Constantes: #define e const': `
<p>Use constante para o que <b>nunca muda</b>: π, taxas, limites. Em C:</p>
<ul><li><b>#define NOME valor</b>: um rótulo substituído antes de compilar. Sem ponto e vírgula, sem memória, sem &amp;.</li><li><b>const tipo nome = valor;</b>: parece variável, ocupa memória, mas é <b>protegida</b>: alterar gera erro de compilação.</li></ul>
<h4>Teste mental</h4><p>Se o código tenta mudar uma constante, <b>não compila</b> (nem executa). Se muda uma variável, o último valor atribuído vale.</p>`,

'Estudo de caso: preço final do televisor': `
<p>Problema real: preço final = preço + imposto − desconto. Pense nos três blocos:</p>
<ul><li><b>Entrada:</b> o preço de venda (variável, digitada pelo usuário).</li><li><b>Processamento:</b> valorImposto = preço × taxa; valorDesconto = preço × desconto; precoFinal = preço + imposto − desconto.</li><li><b>Saída:</b> o preço final com 2 casas.</li></ul>
<p>As taxas (10% e 5%) são <b>constantes</b>: não mudam durante a execução. Teste de mesa com 1500: 1500 + 150 − 75 = 1575. Digite o preço com <b>ponto</b> (1500.00).</p>`
});
