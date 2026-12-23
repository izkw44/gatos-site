// Este arquivo cuida de duas partes da página:
// o mural de raças e a busca de veterinários do rodapé.


// ===== 1. DADOS DAS RAÇAS =====

// Cada { } é um objeto: um conjunto de informações sobre uma coisa só, no formato nome: valor.
// Para trocar um texto, foto ou link do site, é só mexer aqui.
// "credito" e "fonte" dizem quem tirou a foto e de onde ela veio (a licença da foto exige isso).
const racas = [
    {
        nome: "Siamês",
        origem: "Tailândia",
        descricao: "Conversador e muito apegado à família. Tem olhos azuis e as pontas do corpo mais escuras.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/1/16/Siamese_cat_Vaillante.JPG",
        credito: "Meekahoo, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Siamese_cat_Vaillante.JPG",
        video: "https://www.youtube.com/@SimontheSiameseCat"
    },
    {
        nome: "Maine Coon",
        origem: "Estados Unidos",
        descricao: "Uma das maiores raças do mundo. Apesar do tamanho, é conhecido por ser dócil e brincalhão.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/8/87/M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
        credito: "Wikimedia Commons, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
        video: "https://www.youtube.com/@lifewithmainecooncats"
    },
    {
        nome: "Sphynx",
        origem: "Canadá",
        descricao: "O famoso gato sem pelo. É carinhoso, sente frio com facilidade e precisa de banhos regulares.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Sphynx_-_cat._img_031.jpg/960px-Sphynx_-_cat._img_031.jpg",
        credito: "Dmitry Makeev, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Sphynx_-_cat._img_031.jpg",
        video: "https://www.youtube.com/@smeagolandgrootthesphynxca5609"
    },
    {
        nome: "Bengal",
        origem: "Estados Unidos",
        descricao: "Tem manchas que lembram um leopardo. É cheio de energia e adora escalar e brincar.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Paintedcats_Red_Star_standing.jpg/960px-Paintedcats_Red_Star_standing.jpg",
        credito: "Lightburst, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Paintedcats_Red_Star_standing.jpg",
        video: "https://www.youtube.com/@HenrytheBengal"
    },
    {
        nome: "British Shorthair",
        origem: "Reino Unido",
        descricao: "Tem rosto redondo e pelo bem denso, como um ursinho. É calmo e independente.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mystica_from_British_Empire_Cattery.jpg/960px-Mystica_from_British_Empire_Cattery.jpg",
        credito: "BritishEmpire, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Mystica_from_British_Empire_Cattery.jpg",
        video: "https://www.youtube.com/@ZacBritishCat"
    },
    {
        nome: "Ragdoll",
        origem: "Estados Unidos",
        descricao: "O nome quer dizer \"boneca de pano\", porque ele costuma relaxar todo no colo. É muito tranquilo.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/6/64/Ragdoll_from_Gatil_Ragbelas.jpg",
        credito: "Simone Johnsson, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Ragdoll_from_Gatil_Ragbelas.jpg",
        video: "https://www.youtube.com/@pearlsragdolls"
    }
];


// ===== 2. EMBARALHANDO A CADA F5 =====

// Vai do último item até o segundo e troca cada um de lugar com outro sorteado.
for (let i = racas.length - 1; i > 0; i--) {
    const sorteado = Math.floor(Math.random() * (i + 1));
    [racas[i], racas[sorteado]] = [racas[sorteado], racas[i]]; // troca os dois de lugar
}

// localStorage é uma memória do navegador que continua guardada depois do F5.
// Se o sorteio repetiu o gato da última visita, ele vai para o fim da fila:
// shift() tira o primeiro da lista, e push() coloca no final.
if (racas[0].nome === localStorage.getItem("ultimaRaca")) {
    racas.push(racas.shift());
}
localStorage.setItem("ultimaRaca", racas[0].nome); // guarda para a próxima vez


// ===== 3. MOSTRANDO O GATO EM DESTAQUE =====

const miniaturas = document.querySelector("#miniaturas");

// Recebe uma raça e preenche o destaque com os dados dela.
function mostrarRaca(raca) {
    document.querySelector("#raca-foto").src = raca.foto;
    document.querySelector("#raca-foto").alt = "Gato da raça " + raca.nome;
    // textContent troca o texto de um elemento.
    document.querySelector("#raca-nome").textContent = raca.nome;
    document.querySelector("#raca-origem").textContent = "Origem: " + raca.origem;
    document.querySelector("#raca-descricao").textContent = raca.descricao;
    document.querySelector("#raca-video").href = raca.video;
    document.querySelector("#raca-credito").textContent = "Foto: " + raca.credito;
    document.querySelector("#raca-credito").href = raca.fonte;

    // Marca só a miniatura do gato que está em destaque.
    // toggle(classe, condição) coloca a classe se a condição for verdadeira, e tira se for falsa.
    [...miniaturas.children].forEach((botao, i) => {
        botao.classList.toggle("escolhida", racas[i] === raca);
    });
}

// Cria uma miniatura para cada raça. Clicou, ela vai para o destaque.
racas.forEach((raca) => {
    const botao = document.createElement("button");
    const img = document.createElement("img");
    img.src = raca.foto;
    img.alt = ""; // vazio porque o nome já está escrito logo abaixo
    botao.append(img, raca.nome); // coloca a foto e o nome dentro do botão
    botao.addEventListener("click", () => mostrarRaca(raca));
    miniaturas.append(botao);
});

mostrarRaca(racas[0]); // começa com o primeiro da lista embaralhada


// ===== 4. VETERINÁRIOS POR ESTADO =====

const estados = ["Acre", "Alagoas", "Amapá", "Amazonas", "Bahia", "Ceará", "Distrito Federal", "Espírito Santo", "Goiás", "Maranhão", "Mato Grosso", "Mato Grosso do Sul", "Minas Gerais", "Pará", "Paraíba", "Paraná", "Pernambuco", "Piauí", "Rio de Janeiro", "Rio Grande do Norte", "Rio Grande do Sul", "Rondônia", "Roraima", "Santa Catarina", "São Paulo", "Sergipe", "Tocantins"];

// Cria uma opção na lista para cada estado.
// new Option(texto, valor): o texto aparece na tela, e o valor é o que vai para o Google Maps.
estados.forEach((estado) => {
    document.querySelector("#estado").append(new Option(estado, "veterinário para gatos em " + estado + ", Brasil"));
});
