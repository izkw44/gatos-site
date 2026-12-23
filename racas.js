// Este arquivo cuida de duas partes da página:
// a lista de raças e a busca de veterinários do rodapé.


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


// ===== 3. COLOCANDO AS RAÇAS NA PÁGINA =====

const lista = document.querySelector("#lista-racas");
const molde = document.querySelector("#molde-raca");

racas.forEach((raca) => {
    // cloneNode(true) faz uma cópia do molde com tudo o que tem dentro.
    const copia = molde.content.cloneNode(true);

    // Procura cada espaço vazio DENTRO da cópia e preenche com os dados da raça.
    const foto = copia.querySelector(".raca-foto");
    foto.loading = "lazy"; // só baixa a foto quando a pessoa rola até perto dela
    foto.src = raca.foto;
    foto.alt = "Gato da raça " + raca.nome;

    // textContent troca o texto de um elemento.
    copia.querySelector(".raca-nome").textContent = raca.nome;
    copia.querySelector(".raca-origem").textContent = "Origem: " + raca.origem;
    copia.querySelector(".raca-descricao").textContent = raca.descricao;
    copia.querySelector(".raca-video").href = raca.video;
    copia.querySelector(".raca-credito").textContent = "Foto: " + raca.credito;
    copia.querySelector(".raca-credito").href = raca.fonte;

    lista.append(copia); // coloca a cópia pronta na página
});

// O IntersectionObserver avisa quando um elemento entra na tela.
// Aí colocamos a classe "visivel", e o CSS faz a raça surgir com uma animação.
const observador = new IntersectionObserver((avisos) => {
    avisos.forEach((aviso) => {
        if (aviso.isIntersecting) { // isIntersecting = está aparecendo na tela
            aviso.target.classList.add("visivel");
            observador.unobserve(aviso.target); // já apareceu, não precisa mais vigiar
        }
    });
}, { threshold: 0.2 }); // 0.2 = espera aparecer 20% da raça

// querySelectorAll pega TODOS os elementos com a classe, e não só o primeiro.
document.querySelectorAll(".raca").forEach((raca) => observador.observe(raca));


// ===== 4. VETERINÁRIOS POR ESTADO =====

const estados = ["Acre", "Alagoas", "Amapá", "Amazonas", "Bahia", "Ceará", "Distrito Federal", "Espírito Santo", "Goiás", "Maranhão", "Mato Grosso", "Mato Grosso do Sul", "Minas Gerais", "Pará", "Paraíba", "Paraná", "Pernambuco", "Piauí", "Rio de Janeiro", "Rio Grande do Norte", "Rio Grande do Sul", "Rondônia", "Roraima", "Santa Catarina", "São Paulo", "Sergipe", "Tocantins"];

// Cria uma opção na lista para cada estado.
// new Option(texto, valor): o texto aparece na tela, e o valor é o que vai para o Google Maps.
estados.forEach((estado) => {
    document.querySelector("#estado").append(new Option(estado, "veterinário para gatos em " + estado + ", Brasil"));
});
