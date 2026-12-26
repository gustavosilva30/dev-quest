/* Explicações do professor: fechamento da Unidade 4 */
Object.assign(PROF, {

'Revisão da Unidade 4': `
<p>Quando travar num código com funções, faça três perguntas:</p>
<ol><li>A função <b>devolve</b> algo? Quem guarda esse valor?</li><li>Essa variável é <b>local ou global</b>?</li><li>O parâmetro tem <code>*</code>? Então mexe no <b>original</b>.</li></ol>
<p>Na recursão, some uma quarta: onde está o <b>caso base</b>?</p>`,

'Estudo de caso: sistema bancário': `
<p>Construa em etapas e rode a cada uma:</p>
<ol><li>A struct <code>Conta</code> e as duas contas.</li><li><code>realizarDeposito</code>.</li><li><code>realizarSaque</code>, conferindo o saldo.</li><li><code>realizarTransferencia</code>, reaproveitando o saque.</li><li>Só então o menu.</li></ol>
<p>Depois tente <b>quebrar</b> o programa: valor negativo, conta que não existe, letra no lugar de número. É assim que se descobre o tratamento de erro que falta.</p>`
});
