const fotos = ["images/gato.jpg", "images/gato2.jpg", "images/gato3.jpg", "images/gato4.jpg", "images/gato5.jpg"];
const tempo = 5000; // 5 segundos
let atual = Math.floor(Math.random() * fotos.length);
let timer;
const banner = document.querySelector("header");
const anterior = document.querySelector("#anterior");
const proximo = document.querySelector("#proximo");

function mostrar() {
    banner.style.backgroundImage = `url(${fotos[atual]})`;
}

function avancar() {
    atual = (atual + 1) % fotos.length;
    mostrar();
}

function voltar() {
    atual = (atual - 1 + fotos.length) % fotos.length;
    mostrar();
}

function reiniciarTimer() {
    clearInterval(timer);
    timer = setInterval(avancar, tempo);
}

proximo.addEventListener("click", () => {
    avancar();
    reiniciarTimer();
});

anterior.addEventListener("click", () => {
    voltar();
    reiniciarTimer();
});

mostrar();
reiniciarTimer();

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        clearInterval(timer);
    } else {
        reiniciarTimer();
    }
});
