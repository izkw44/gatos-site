// Este arquivo cuida de duas partes da página:
// a lista de raças e a busca de veterinários do rodapé.


// ===== 1. DADOS DAS RAÇAS =====

// A lista "gatos" vem do dados.js, que é carregado antes deste arquivo.
// .filter cria uma lista nova só com os itens que passam no teste.
// Aqui, só os gatos que têm um canal de vídeo aparecem na página inicial.
const racas = gatos.filter((gato) => gato.video);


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
