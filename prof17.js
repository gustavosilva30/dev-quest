/* Explicações do professor: escopo e passagem por valor (Unidade 4 / Aula 2) */
Object.assign(PROF, {

'Escopo: variáveis locais e globais': `
<p>Pense numa casa. A <b>variável local</b> é o que está dentro do seu quarto: só quem está no quarto usa. A <b>global</b> é a geladeira da cozinha: todos usam e qualquer um pode mexer.</p>
<pre>int g;              ← fora de tudo: global

void f(void) {
    int a;          ← só f enxerga
}
int main() {
    int b;          ← só o main enxerga
}</pre>
<p>Quando um valor muda "sozinho" num programa, o primeiro suspeito é uma variável global.</p>`,

'Global e local com o mesmo nome': `
<p>É como ter um colega chamado João na sala e um João famoso na TV: dizendo "João" na sala, todos entendem o <b>colega</b> (o mais próximo).</p>
<pre>regra: o C usa a declaração MAIS PRÓXIMA</pre>
<p>Para acompanhar um código assim, escreva ao lado de cada uso se é "x de dentro" ou "x de fora" antes de calcular.</p>`,

'Passagem de parâmetros por valor': `
<p>É como entregar uma <b>fotocópia</b> de um documento: a pessoa pode rabiscar à vontade, o original continua igual.</p>
<pre>main:      x [10]
              │ copia o 10
função:    n [10]  →  n vira 15    (x continua 10)</pre>
<h4>Como trazer o resultado de volta</h4>
<ul><li><code>return</code> na função <b>e</b> atribuição na chamada: <code>x = f(x);</code></li></ul>
<p>Para a função alterar o original diretamente, usa-se <b>ponteiro</b> (passagem por referência), assunto ligado à aula de ponteiros.</p>`,

'Estudo de caso: massa da reação': `
<p>Faça a primeira linha da tabela à mão antes de programar:</p>
<pre>1,2 × 321,43 = 385,716
1,0 × 150,72 = 150,720
soma         = 536,436  → 536,44 g</pre>
<p>Se o programa não repetir a sua conta, o erro está nele. <b>Sempre confira um caso à mão.</b></p>`
});
