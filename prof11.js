/* Explicações do professor: fechamento da Unidade 2 */
Object.assign(PROF, {

'Revisão: decisão e repetição': `
<p>Toda a unidade responde a duas perguntas que um programa faz:</p>
<ul><li><b>"Qual caminho?"</b> → if/else (condições e faixas) ou switch (valores exatos).</li><li><b>"Quantas vezes?"</b> → for (sei quantas), while (enquanto for verdade), do-while (pelo menos uma).</li></ul>
<h4>Como escolher o laço</h4><pre>Sei o número de voltas?          → for
Pode ser que não rode nenhuma?   → while
Precisa rodar ao menos uma vez?  → do-while</pre>
<p><b>break</b> sai, <b>continue</b> pula a volta e <b>goto</b> quase sempre tem substituto melhor.</p>`,

'Estudo de caso: sequência de Fibonacci': `
<p>A regra é simples: comece com <b>0 e 1</b>; o próximo é a soma dos dois últimos.</p>
<pre>0, 1, (0+1)=1, (1+1)=2, (1+2)=3, (2+3)=5, (3+5)=8 ...</pre>
<h4>A ideia do programa</h4><p>Não é preciso guardar a sequência inteira: bastam <b>os dois últimos</b> (primeiro e segundo). A cada volta:</p>
<ol><li>proximo = primeiro + segundo</li><li>primeiro = segundo (o mais velho é descartado)</li><li>segundo = proximo (o novo entra)</li></ol>
<p>A <b>ordem</b> dessas três linhas importa: faça um teste de mesa para ver.</p>`
});
