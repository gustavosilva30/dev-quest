/* Explicações do professor: Algoritmos e Programação em C */
Object.assign(PROF, {

'O que é um algoritmo': `
<p>Pense em uma receita de bolo: ela diz <b>o que usar</b> e <b>em que ordem fazer</b>. Isso é um algoritmo: uma sequência de passos, clara, em ordem lógica e que termina (finita).</p>
<h4>Os três blocos de qualquer algoritmo</h4><ul><li><b>Entrada:</b> o que o algoritmo recebe (ingredientes, números digitados).</li><li><b>Processamento:</b> o que ele faz com isso (bater, assar, somar, comparar).</li><li><b>Saída:</b> o resultado (o bolo pronto, a média na tela).</li></ul>
<h4>Como pensar</h4><p>Antes de escrever código, descreva o problema com estas três perguntas: o que entra? o que preciso fazer? o que deve sair? Existem várias soluções, mas a <b>ordem</b> dos passos importa (não dá para assar antes de misturar).</p>`,

'Linguagem natural': `
<p>Escrever o algoritmo em <b>português do dia a dia</b> é o primeiro rascunho. Você não precisa de nenhuma regra nova, mas precisa ser claro: "some as notas" e "divida por dois" são passos bem definidos; "calcule direito" não é.</p>
<h4>Exemplo: média</h4><p>Entrar com as duas notas, somar, dividir por dois, mostrar, e então decidir: se a média for maior ou igual a seis, aprovado; senão, reprovado. Atenção ao "maior <b>ou igual</b>": média 6 aprova.</p>
<h4>Limite</h4><p>Frases podem ter mais de um sentido (ambiguidade). Por isso, depois da linguagem natural, usamos fluxogramas e código, que são mais precisos.</p>`,

'Variáveis e atribuição': `
<p>Uma <b>variável</b> é uma "caixinha" com nome, que guarda um valor e pode ser trocado. A <b>atribuição</b> (←, em C o sinal =) coloca um valor na caixinha.</p>
<h4>Regra de ouro</h4><p>O lado esquerdo é a variável que recebe; o direito é o valor ou a conta. Execute de cima para baixo e <b>anote o valor de cada variável a cada linha</b> (teste de mesa).</p>
<pre>valor1 ← 4         valor1 = 4
valor2 ← valor1 + 3   valor2 = 7
valor1 ← valor2 × 2   valor1 = 14  (o 4 foi substituído)</pre>`,

'Fluxogramas: símbolos e leitura': `
<p>O fluxograma é o algoritmo desenhado. Cada forma tem um significado:</p>
<ul><li><b>Terminal</b> (cápsula): início e fim.</li><li><b>Entrada manual</b> (trapézio): o usuário digita um dado.</li><li><b>Processamento</b> (retângulo): cálculos e atribuições.</li><li><b>Exibição</b> (forma de tela): mostra algo ao usuário.</li><li><b>Decisão</b> (losango): pergunta com dois caminhos, Sim e Não.</li></ul>
<h4>Como ler</h4><p>Comece no terminal de início e siga as setas. Quando chegar ao losango, veja a condição e escolha o caminho. Ao desenhar: de cima para baixo, da esquerda para a direita, sem cruzar linhas.</p>
<p>Truque: "pedir um dado" é exibição ("Digite...") e "receber o dado" é entrada manual: são dois símbolos.</p>`,

'Estudo de caso: cadastro e positivo ou negativo': `
<p>Dois problemas, os mesmos três blocos (entrada, processamento, saída).</p>
<h4>Cadastro</h4><p>Entrada: nome, endereço, cidade e estado. Processamento: guardar cada um na sua variável. Saída: exibir os quatro.</p>
<h4>Positivo ou negativo</h4><p>Entrada: um número (num). Processamento: testar num &gt;= 0 (decisão). Saída: positivo ou negativo.</p>
<p><b>Atenção ao zero:</b> com num &gt;= 0, o zero vira "positivo". Na matemática ele é neutro. Um bom algoritmo trata o zero à parte.</p>
<p>O material lembra: não existe uma única resposta certa; o importante é a sequência lógica funcionar.</p>`,

'Programa de computador: passo a passo': `
<p>Um programa é um algoritmo escrito em uma linguagem de programação. Antes de codar, siga o roteiro:</p>
<ol><li>Entender o problema.</li><li>Definir a <b>entrada</b> (o que o usuário fornece).</li><li>Definir o <b>processamento</b> (as contas e regras).</li><li>Definir a <b>saída</b> (o que aparece).</li><li>Fazer o algoritmo ou fluxograma.</li><li><b>Testar</b> com simulações (valores de exemplo).</li></ol>
<p>Na hora de codar, a ordem típica é: bibliotecas, início do programa, variáveis, leitura, escrita, demais instruções e fim. A <b>sintaxe</b> é a gramática da linguagem: errou um símbolo, o programa não compila.</p>`,

'Estrutura básica de um programa em C': `
<p>Todo programa em C tem este esqueleto:</p>
<pre>#include &lt;stdio.h&gt;   ← bibliotecas
int main(){           ← função principal começa aqui
   ...instruções;     ← cada uma termina com ;
   return 0;          ← terminou sem erros
}                     ← fim da função</pre>
<h4>Vocabulário</h4><ul><li><b>#include:</b> traz funções prontas. stdio.h = entrada/saída (printf, scanf); math.h = matemática; string.h = textos; time.h = datas; stdlib.h = memória e conversões.</li><li><b>main:</b> onde o programa começa.</li><li><b>{ }:</b> delimitam o bloco da função.</li><li><b>return 0:</b> avisa ao sistema que deu tudo certo.</li></ul>
<p>Erro mais comum de iniciante: esquecer o <b>;</b> no fim da instrução.</p>`,

'Variáveis e tipos em C': `
<p>Em C você precisa <b>declarar o tipo</b> da variável antes de usar. O tipo diz o que cabe nela:</p>
<table class="tt"><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th></tr><tr><td>int</td><td>inteiros</td><td>int idade = 35;</td></tr><tr><td>float</td><td>decimais</td><td>float nota = 7.5;</td></tr><tr><td>char</td><td>um caractere</td><td>char letra = 'J';</td></tr></table>
<h4>Pontos de atenção</h4><ul><li>Em C o decimal usa <b>ponto</b> (7.5), não vírgula.</li><li><b>char</b> usa aspas simples ('a'); aspas duplas são para textos.</li><li>Pode declarar e atribuir juntos: int num2 = 5;</li></ul>`,

'printf e scanf: entrada e saída': `
<p><b>printf</b> mostra; <b>scanf</b> lê. Os <b>códigos de controle</b> dizem o tipo do dado:</p>
<ul><li><b>%d</b> inteiro · <b>%f</b> decimal · <b>%c</b> caractere · <b>%s</b> texto · <b>%e</b> notação científica.</li></ul>
<h4>Exemplos</h4><pre>printf("Idade: %d", idade);   → Idade: 35
printf("%.2f", 3.5);          → 3.50   (duas casas)
scanf("%d", &amp;idade);          → lê um inteiro</pre>
<h4>Por que o &amp;?</h4><p>O scanf precisa do <b>endereço</b> da variável, para saber onde guardar o valor. Esquecer o &amp; é o erro mais comum. O <b>\\n</b> pula uma linha.</p>`,

'Estudo de caso: média de dois valores em C': `
<p>Vamos montar o programa pensando em entrada, processamento e saída:</p>
<ol><li><b>Entrada:</b> dois números decimais → <code>float num1, num2;</code> e dois <code>scanf("%f", &amp;...)</code>.</li><li><b>Processamento:</b> <code>media = (num1 + num2)/2;</code></li><li><b>Saída:</b> <code>printf("Media = %.2f", media);</code></li></ol>
<h4>Cuidados</h4><ul><li>Os <b>parênteses</b> fazem somar antes de dividir.</li><li>Com variáveis <b>int</b>, a divisão joga fora a parte decimal (7/2 = 3). Use float.</li><li>Teste o programa com valores simples: 6 e 4 dão 5.00.</li></ul>`
});
