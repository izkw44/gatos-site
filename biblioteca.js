// Este arquivo cuida da biblioteca: a grade de gatos, a busca, os filtros e a janela.
// A lista "gatos" vem do dados.js.


// ===== 1. ELEMENTOS DA PÁGINA =====

const filtros = document.querySelector("#filtros");
const grade = document.querySelector("#grade");
const contagem = document.querySelector("#contagem");
const janela = document.querySelector("#janela");
const botaoFiltros = document.querySelector("#abrir-filtros"); // só aparece no celular


// ===== 2. FUNÇÕES DE AJUDA =====

// O tamanho é calculado pelo maior peso da raça. Assim não precisa escrever em cada gato.
function tamanho(gato) {
    const pesoMaior = gato.peso[1]; // [1] é o segundo item da lista
    if (pesoMaior <= 5) return "Pequeno";
    if (pesoMaior <= 8) return "Médio";
    return "Grande";
}

// toLocaleString("pt-BR") escreve o número do jeito brasileiro: 4.5 vira "4,5", e 2000 vira "2.000".
function textoPeso(gato) {
    return `${gato.peso[0].toLocaleString("pt-BR")} a ${gato.peso[1].toLocaleString("pt-BR")} kg`;
}

function textoValor(gato) {
    // ! = não. Se o gato não tem valor no dados.js, mostra este texto e a função para aqui.
    if (!gato.valor) return "Valor a consultar";
    return `R$ ${gato.valor[0].toLocaleString("pt-BR")} a R$ ${gato.valor[1].toLocaleString("pt-BR")}`;
}

// Deixa tudo minúsculo e sem acento, para "siames" encontrar "Siamês".
// normalize("NFD") separa a letra do acento, e o replace apaga os acentos.
function simplificar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Diz se duas faixas se encontram. Exemplo: um gato de 3 a 6 kg entra no filtro "4 a 7 kg".
// faixaGato é uma lista, como [3, 6]. filtro é um texto, como "4-7".
function faixaCombina(faixaGato, filtro) {
    // split corta o texto no "-", e map(Number) transforma cada pedaço em número
    const [menor, maior] = filtro.split("-").map(Number);
    return faixaGato[0] < maior && faixaGato[1] > menor;
}


// ===== 3. PREENCHENDO OS FILTROS DE COR E ORIGEM =====

// new Set tira os repetidos, e sort coloca em ordem alfabética.
// flatMap junta as listas de cores de todos os gatos em uma lista só.
const cores = [...new Set(gatos.flatMap((gato) => gato.cores))].sort();
cores.forEach((cor) => {
    // cor[0].toUpperCase() + cor.slice(1) = primeira letra maiúscula + o resto
    filtros.elements.cor.append(new Option(cor[0].toUpperCase() + cor.slice(1), cor));
});

// Cada região vira um grupo com os seus países. Dá para escolher a região toda ou um país.
const regioes = [...new Set(gatos.map((gato) => gato.regiao))].sort((a, b) => a.localeCompare(b));
regioes.forEach((regiao) => {
    const grupo = document.createElement("optgroup"); // um título dentro da lista de opções
    grupo.label = regiao;
    grupo.append(new Option(regiao + " (toda)", regiao));

    const daRegiao = gatos.filter((gato) => gato.regiao === regiao);
    const paises = [...new Set(daRegiao.map((gato) => gato.origem))].sort((a, b) => a.localeCompare(b));
    // Se o país tem o mesmo nome de uma região, não daria para diferenciar. Aqui isso não acontece.
    paises.forEach((pais) => grupo.append(new Option(pais, pais)));

    filtros.elements.origem.append(grupo);
});


// ===== 4. CRIANDO OS CARTÕES =====

// Cria um cartão para cada gato, uma vez só. Os filtros apenas escondem e mostram.
const cartoes = gatos.map((gato) => {
    const cartao = document.createElement("button");
    cartao.className = "cartao";

    const foto = document.createElement("img");
    foto.loading = "lazy"; // só baixa a foto quando ela está perto de aparecer
    foto.src = gato.foto;
    foto.alt = "";

    // Função pequena para criar um <span> com uma classe e um texto.
    const criarTexto = (classe, texto) => {
        const span = document.createElement("span");
        span.className = classe;
        span.textContent = texto;
        return span;
    };

    cartao.append(
        foto,
        criarTexto("cartao-nome", gato.nome),
        criarTexto("cartao-descricao", gato.descricao),
        criarTexto("cartao-valor", textoValor(gato))
    );
    cartao.addEventListener("click", () => abrirJanela(gato));
    grade.append(cartao);
    return cartao;
});


// ===== 5. FILTRANDO =====

function filtrar() {
    const campos = filtros.elements;
    const busca = simplificar(campos.busca.value.trim());
    let total = 0;

    gatos.forEach((gato, i) => {
        // Junta tudo que pode ser pesquisado em um texto só.
        const textoDoGato = simplificar([gato.nome, gato.origem, gato.regiao, ...gato.cores].join(" "));

        // Separa a busca em palavras. every = TODAS precisam aparecer.
        // Assim, "laranja asia" acha gatos laranja que são da Ásia.
        const passaBusca = busca.split(/\s+/).every((palavra) => textoDoGato.includes(palavra));

        // ! = não, || = ou, && = e.
        // "!campo.value || ..." quer dizer: ou o filtro está vazio, ou o gato combina com ele.
        const passa = passaBusca
            && (!campos.tamanho.value || tamanho(gato) === campos.tamanho.value)
            && (!campos.cor.value || gato.cores.includes(campos.cor.value))
            && (!campos.origem.value || gato.origem === campos.origem.value || gato.regiao === campos.origem.value)
            && (!campos.peso.value || faixaCombina(gato.peso, campos.peso.value))
            && (!campos.valor.value || (gato.valor && faixaCombina(gato.valor, campos.valor.value)));

        cartoes[i].hidden = !passa; // hidden = escondido
        if (passa) total++; // ++ soma 1
    });

    // condição ? valor se sim : valor se não
    contagem.textContent = total === 0
        ? "Nenhum gato encontrado. Tente tirar algum filtro."
        : total === 1 ? "1 gato encontrado" : total + " gatos encontrados";

    atualizarBotaoFiltros(); // a quantidade de filtros em uso pode ter mudado
}

// Escreve o texto do botão que abre os filtros no celular.
function atualizarBotaoFiltros() {
    const aberto = filtros.classList.contains("aberto"); // contains = tem esta classe?

    // Conta quantos filtros estão em uso. Assim a pessoa não esquece um filtro ligado
    // quando eles estão escondidos. Exemplo: "Mostrar filtros (2)".
    const emUso = [...filtros.querySelectorAll("select")].filter((campo) => campo.value).length;

    botaoFiltros.textContent = (aberto ? "Esconder filtros" : "Mostrar filtros") + (emUso ? ` (${emUso})` : "");
    botaoFiltros.setAttribute("aria-expanded", aberto);
}

// toggle coloca a classe "aberto" se ela não existe, e tira se já existe.
// Quem mostra e esconde os filtros é o biblioteca.css, olhando para essa classe.
botaoFiltros.addEventListener("click", () => {
    filtros.classList.toggle("aberto");
    atualizarBotaoFiltros();
});

filtros.addEventListener("input", filtrar); // toda vez que algum campo muda
filtros.addEventListener("submit", (evento) => evento.preventDefault()); // Enter não recarrega a página
// O reset avisa ANTES de limpar os campos. O setTimeout espera a limpeza e só então filtra.
filtros.addEventListener("reset", () => setTimeout(filtrar));

filtrar(); // roda uma vez no começo, para mostrar a contagem


// ===== 6. JANELA COM OS DETALHES =====

function abrirJanela(gato) {
    document.querySelector("#janela-foto").src = gato.foto;
    document.querySelector("#janela-foto").alt = "Gato da raça " + gato.nome;
    document.querySelector("#janela-credito").textContent = "Foto: " + gato.credito;
    document.querySelector("#janela-credito").href = gato.fonte;
    document.querySelector("#janela-nome").textContent = gato.nome;
    document.querySelector("#janela-descricao").textContent = gato.descricao;
    document.querySelector("#janela-historia").textContent = gato.historia;

    // O botão de vídeo só aparece se o gato tiver um canal.
    const video = document.querySelector("#janela-video");
    video.hidden = !gato.video;
    video.href = gato.video || "";

    // Monta a lista de dados. Cada item é um par: [nome, valor].
    const dados = [
        ["Origem", `${gato.origem} (${gato.regiao})`],
        ["Tamanho", tamanho(gato)],
        ["Peso", textoPeso(gato)],
        ["Cores", gato.cores.join(", ")],
        ["Valor estimado", textoValor(gato)]
    ];
    const lista = document.querySelector("#janela-dados");
    lista.replaceChildren(); // apaga os dados do gato anterior
    dados.forEach(([nome, valor]) => {
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = nome;
        dd.textContent = valor;
        lista.append(dt, dd);
    });

    janela.showModal(); // abre por cima da página
    janela.scrollTop = 0; // começa do topo
}

document.querySelector("#fechar").addEventListener("click", () => janela.close());

// Clicar fora também fecha: o fundo escuro conta como a própria janela,
// e clicar no conteúdo conta como o elemento clicado.
janela.addEventListener("click", (evento) => {
    if (evento.target === janela) janela.close();
});
