/* Explicações do professor: controle de repetição (Unidade 2 / Aula 4) */
Object.assign(PROF, {

'break: interromper o laço': `
<p>Imagine procurar a chave em várias gavetas: quando acha, você <b>para de procurar</b>. O <b>break</b> é isso: sai do laço na hora.</p>
<pre>for (int i = 1; i <= 10; i++) {
    if (i == 4) break;      ← achou: sai
    printf("%d ", i);       → 1 2 3
}
printf("fim");              ← continua daqui</pre>
<h4>Pergunta que resolve a questão</h4><p>O printf vem <b>antes</b> ou <b>depois</b> do break? Se vier antes, o número atual ainda é mostrado.</p>`,

'continue: pular para a próxima volta': `
<p>O <b>continue</b> diz: "esta volta não interessa, <b>passe para a próxima</b>". O laço segue vivo.</p>
<pre>for (int i = 1; i <= 6; i++) {
    if (i % 2 == 0) continue;   ← pula os pares
    printf("%d ", i);           → 1 3 5
}</pre>
<p>No <b>for</b> é seguro, porque o incremento sempre acontece. No <b>while</b>, coloque o incremento <b>antes</b> do continue.</p>`,

'break e continue juntos': `
<p>Leia o laço como uma receita, linha por linha, para cada valor de i:</p>
<ol><li>É para <b>ignorar</b>? (continue → próxima volta)</li><li>É para <b>parar tudo</b>? (break → fim do laço)</li><li>Se não, <b>execute</b> o resto.</li></ol>
<p>Faça uma tabela com as colunas i, "continue?", "break?" e "saída".</p>`,

'goto e rótulos': `
<p>O <b>goto</b> é um salto: "vá para aquela placa". A placa é o <b>rótulo</b> (um nome seguido de dois pontos).</p>
<pre>goto erro;     ← o salto (com ;)
...
erro:          ← a placa (com :)</pre>
<p>Ele existe, mas quase sempre há um jeito melhor (if, for, while, funções). Saiba <b>ler</b> um goto; prefira <b>não escrever</b>.</p>`,

'Estudo de caso: matrículas por disciplina': `
<p>Aqui break e continue trabalham juntos em um problema real:</p>
<ul><li><b>Validação:</b> número negativo não faz sentido → avisa, volta a mesma disciplina (<code>i--</code>) e <b>continue</b>.</li><li><b>Acumulador:</b> total_alunos soma as turmas. <b>Contador:</b> contadas.</li><li><b>Limite:</b> chegou a 100 → <b>break</b>.</li></ul>
<pre>digitados: 60, -5, 50
60 → total 60, contadas 1
-5 → inválido (continue)
50 → total 110, contadas 2 → limite: break</pre>`
});
