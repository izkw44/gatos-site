const fotos = ["images/gato.jpg", "images/gato2.jpg", "images/gato3.jpg", "images/gato4.jpg", "images/gato5.jpg"];
let atual = 0;
const banner = document.querySelector("header");
const anterior = document.querySelector("#anterior");
const proximo = document.querySelector("#proximo");

function mostrar() {
    banner.style.backgroundImage = `url(${fotos[atual]})`;
}

proximo.addEventListener("click", () => {
    atual = (atual + 1) % fotos.length;
    mostrar();
});

anterior.addEventListener("click", () => {
    atual = (atual - 1 + fotos.length) % fotos.length;
    mostrar();
});