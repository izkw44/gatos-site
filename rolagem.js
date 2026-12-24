// Este arquivo cuida dos dois botões do canto da tela: subir ao topo e descer ao fim.
// As duas páginas do site usam ele.


// ===== 1. PEGANDO OS BOTÕES =====

const botaoSubir = document.querySelector("#subir");
const botaoDescer = document.querySelector("#descer");


// ===== 2. O QUE CADA UM FAZ =====

// window é a janela do navegador, e scrollTo quer dizer "role até".
// top é a distância até o começo da página: 0 é o topo.
// O deslizar suave vem do style.css (scroll-behavior: smooth).
botaoSubir.addEventListener("click", () => {
    window.scrollTo({ top: 0 });
});

// scrollHeight é a altura da página inteira, então ir até ela é ir ao fim.
botaoDescer.addEventListener("click", () => {
    window.scrollTo({ top: document.documentElement.scrollHeight });
});


// ===== 3. QUANDO ELES APARECEM =====

function atualizarBotoes() {
    // scrollY é quanto a pessoa já rolou, em pixels. No topo da página, é 0.
    const saiuDoTopo = window.scrollY > 400;

    // innerHeight é a altura da tela. O que já rolou + a tela = até onde a pessoa está vendo.
    // Os 100 são uma folga: perto do fim, o botão de descer já não ajuda.
    const chegouNoFim = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 100;

    // toggle com um segundo valor: true coloca a classe, e false tira.
    // Quem mostra e esconde é o style.css, olhando para a classe "aparece".
    botaoSubir.classList.toggle("aparece", saiuDoTopo);
    botaoDescer.classList.toggle("aparece", saiuDoTopo && !chegouNoFim);
}

window.addEventListener("scroll", atualizarBotoes); // toda vez que a pessoa rola
window.addEventListener("resize", atualizarBotoes); // quando a tela muda de tamanho, como ao virar o celular
atualizarBotoes(); // roda uma vez no começo, porque a página pode já abrir no meio
