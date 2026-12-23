// JavaScript é o COMPORTAMENTO do site: reage a cliques, conta tempo e muda a página.
// Ele é lido de cima para baixo, uma vez, toda vez que a página abre (ou no F5).


// ===== 1. DADOS =====

// const cria uma variável que não pode ser trocada por outra depois.
// Os colchetes [ ] criam um array, que é uma lista.
// As posições começam em 0: fotos[0] é gato.jpg e fotos[4] é gato5.jpg.
const fotos = ["images/gato.jpg", "images/gato2.jpg", "images/gato3.jpg", "images/gato4.jpg", "images/gato5.jpg"];

// Tempo entre uma foto e outra, em milissegundos (1000 = 1 segundo).
const tempo = 5000; // 5 segundos

// let cria uma variável que PODE mudar. "atual" guarda a posição da foto da frente.
// Math.random() sorteia um número de 0 até quase 1.
// Vezes fotos.length (o tamanho da lista, 5) dá de 0 até quase 5.
// Math.floor arredonda para baixo, e sobra 0, 1, 2, 3 ou 4.
let atual = Math.floor(Math.random() * fotos.length);

// Vai guardar o timer da troca automática. Começa vazia.
let timer;


// ===== 2. PEGANDO ELEMENTOS DO HTML =====

// document é a página. querySelector procura nela usando os mesmos seletores do CSS:
// "header" busca a tag, e "#anterior" busca o id (o # significa id).
const banner = document.querySelector("header");
const anterior = document.querySelector("#anterior");
const proximo = document.querySelector("#proximo");


// ===== 3. CRIANDO AS FOTOS NA PÁGINA =====

// cria uma <img> dentro do banner para cada foto da lista
// .map passa por cada item da lista e monta uma lista nova com o que vem no return.
// (foto) => { } é uma arrow function: um jeito curto de escrever uma função.
const imagens = fotos.map((foto) => {
    const img = document.createElement("img"); // cria a tag <img>, ainda fora da página
    img.src = foto; // qual arquivo ela mostra
    img.alt = "Foto de gato"; // texto que aparece se a foto não carregar
    banner.append(img); // coloca a <img> dentro do <header>
    return img; // guarda na lista "imagens"
});


// ===== 4. FUNÇÕES =====
// Uma função é um bloco de código com nome. Ele só roda quando é chamado, assim: mostrar();

// posição de cada foto, contando a partir da atual
// Cada nome é uma classe que existe no style.css.
const posicoes = ["frente", "direita", "fundo-direita", "fundo-esquerda", "esquerda"];

// Coloca cada foto no seu lugar.
function mostrar() {
    // forEach repete o código para cada imagem. i é a posição dela na lista.
    imagens.forEach((img, i) => {
        // Quantos passos esta foto está depois da atual.
        // % dá o RESTO da divisão, e é ele que faz a lista dar a volta.
        // Exemplo: atual = 3 e i = 0 -> (0 - 3 + 5) % 5 = 2 -> "fundo-direita"
        const distancia = (i - atual + fotos.length) % fotos.length;
        // Troca a classe da foto. O CSS muda o visual e a transition anima.
        img.className = posicoes[distancia];
    });
}

// Vai para a próxima foto.
function avancar() {
    // Na última: (4 + 1) % 5 = 0, então volta para a primeira.
    atual = (atual + 1) % fotos.length;
    mostrar();
}

// Volta para a foto anterior.
function voltar() {
    // O + fotos.length evita número negativo.
    // Na primeira: (0 - 1 + 5) % 5 = 4, então vai para a última.
    atual = (atual - 1 + fotos.length) % fotos.length;
    mostrar();
}

// Começa a contagem do zero.
function reiniciarTimer() {
    clearInterval(timer); // cancela o timer antigo, para não ficarem dois ao mesmo tempo
    // setInterval chama a função avancar de novo e de novo, a cada "tempo".
    // É avancar sem ( ) porque estamos entregando a função, não chamando ela agora.
    timer = setInterval(avancar, tempo);
}


// ===== 5. EVENTOS =====
// addEventListener fica esperando algo acontecer e, quando acontece, roda a função.

// Clique na seta da direita.
proximo.addEventListener("click", () => {
    avancar();
    reiniciarTimer(); // para a foto não trocar sozinha logo depois do clique
});

// Clique na seta da esquerda.
anterior.addEventListener("click", () => {
    voltar();
    reiniciarTimer();
});


// ===== 6. LIGANDO TUDO =====
// Até aqui só preparamos. Estas duas linhas fazem o carrossel começar.

mostrar(); // coloca as fotos nos lugares
reiniciarTimer(); // liga a troca automática


// ===== 7. PAUSA QUANDO A PÁGINA ESTÁ ESCONDIDA =====

// visibilitychange acontece quando você sai da aba ou volta para ela.
document.addEventListener("visibilitychange", () => {
    // if / else = se / senão. document.hidden é true (verdadeiro) com a página escondida.
    if (document.hidden) {
        clearInterval(timer); // saiu: para o timer
    } else {
        reiniciarTimer(); // voltou: começa a contar de novo
    }
});
