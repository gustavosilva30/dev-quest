/* Explicações do professor: passagem por referência (Unidade 4 / Aula 3) */
Object.assign(PROF, {

'Passagem por referência: * e &': `
<p>Compare:</p>
<pre>por VALOR:       "toma uma fotocópia do documento"   → original intacto
por REFERÊNCIA:  "toma o endereço do arquivo"        → você altera o original</pre>
<h4>Os três lugares onde os símbolos aparecem</h4>
<pre>void f(int *n)     1. na definição:  "vou receber um endereço"
    *n = 5;        2. dentro:        "no endereço recebido, grave 5"
f(&amp;x);             3. na chamada:    "aqui está o endereço de x"</pre>
<p>Se esquecer um dos três, o compilador costuma avisar. Leia o aviso.</p>`,

'Passando vetores e matrizes para funções': `
<p>O nome de um vetor <b>já é o endereço</b> do primeiro elemento. Por isso a função sempre enxerga o vetor original, sem <code>&amp;</code>.</p>
<pre>int notas[3];
f(notas)      → a função recebe onde o vetor começa
              → mas NÃO recebe o tamanho: mande junto</pre>
<p>Na matriz, o C precisa saber quantas colunas há para calcular onde cada linha começa (linha × colunas + coluna).</p>`,

'Passando structs por referência': `
<p>A struct é a <b>ficha</b>. Passar por valor é tirar xerox da ficha inteira; passar por referência é dizer <b>em que gaveta ela está</b>.</p>
<pre>f(ficha)    →  void f(struct Pessoa p)    usa p.idade    (cópia)
f(&amp;ficha)   →  void f(struct Pessoa *p)   usa p-&gt;idade   (original)</pre>`,

'Estudo de caso: o total da compra': `
<p>Planeje antes: <b>entradas</b> (quantos itens, preços, quantidades), <b>processamento</b> (soma de preço × quantidade) e <b>saída</b> (total).</p>
<pre>2 itens:  R$ 10,00 × 3 = 30
          R$  2,50 × 4 = 10
          total        = 40</pre>
<p>Ao rodar, digite os decimais com <b>ponto</b>: 2.50.</p>`
});
