// Este arquivo cuida da parte "Jogos de gato" da página inicial.


// ===== 1. DADOS DOS JOGOS =====

// COMO ACRESCENTAR UM JOGO: copie um bloco inteiro, de { até }, cole no final da lista
// e troque as informações. Não esqueça da vírgula entre um bloco e outro.
//
//   nome       -> o nome do jogo
//   plataforma -> onde dá para jogar
//   preco      -> "Pago" ou "Grátis". Sem o valor em reais, porque ele muda com promoções
//   descricao  -> uma ou duas frases sobre o jogo
//   link       -> a página do jogo na loja oficial
//   loja       -> o nome da loja, que aparece no botão
const jogos = [
    {
        nome: "Stray",
        plataforma: "Computador e videogame",
        preco: "Pago",
        descricao: "Você é um gato de rua perdido em uma cidade futurista e precisa achar o caminho de volta para a família.",
        link: "https://store.steampowered.com/app/1332010/",
        loja: "na Steam"
    },
    {
        nome: "Little Kitty, Big City",
        plataforma: "Computador e videogame",
        preco: "Pago",
        descricao: "Um gatinho curioso explora a cidade, faz amizade com outros bichos, usa chapéus e apronta bastante.",
        link: "https://store.steampowered.com/app/1177980/",
        loja: "na Steam"
    },
    {
        nome: "Cat Quest II",
        plataforma: "Computador e videogame",
        preco: "Pago",
        descricao: "Aventura com magias e batalhas em um reino de bichos. Dá para jogar em dupla, no mesmo aparelho.",
        link: "https://store.steampowered.com/app/914710/",
        loja: "na Steam"
    },
    {
        nome: "Neko Atsume",
        plataforma: "Celular",
        preco: "Grátis, com anúncios e compras",
        descricao: "Deixe comida e brinquedos no quintal e espere os gatinhos aparecerem. É bem calmo e fácil de jogar.",
        link: "https://play.google.com/store/apps/details?id=jp.co.hit_point.nekoatsume",
        loja: "no Google Play"
    },
    {
        nome: "Gatos e Sopa",
        plataforma: "Celular",
        preco: "Grátis, com anúncios e compras",
        descricao: "Gatinhos cozinham sopas em uma floresta, e você cuida deles e do lugar. Bom para relaxar.",
        link: "https://play.google.com/store/apps/details?id=com.hidea.cat",
        loja: "no Google Play"
    }
];


// ===== 2. COLOCANDO OS JOGOS NA PÁGINA =====

// Funciona como o racas.js: para cada jogo, copia o molde do index.html e preenche.
// Os nomes são diferentes dos usados no racas.js porque os arquivos dividem a mesma página,
// e não pode haver duas const com o mesmo nome.
const listaJogos = document.querySelector("#lista-jogos");
const moldeJogo = document.querySelector("#molde-jogo");

jogos.forEach((jogo) => {
    const copia = moldeJogo.content.cloneNode(true);

    copia.querySelector(".jogo-nome").textContent = jogo.nome;
    copia.querySelector(".jogo-info").textContent = jogo.plataforma + " · " + jogo.preco;
    copia.querySelector(".jogo-descricao").textContent = jogo.descricao;

    const botao = copia.querySelector(".botao");
    botao.textContent = "Ver " + jogo.loja;
    botao.href = jogo.link;
    // Texto para leitores de tela: sem ele, todos os botões seriam lidos iguais.
    botao.setAttribute("aria-label", `Ver ${jogo.nome} ${jogo.loja}`);

    listaJogos.append(copia); // coloca o cartão pronto na página
});
