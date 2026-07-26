const dicas = [
  "Nunca desista dos seus objetivos.",
  "Pratique programação um pouco todos os dias.",
  "Aprender errando faz parte do processo.",
  "Pequenos avanços diários geram grandes resultados.",
  "O melhor código é aquele que funciona e pode ser entendido."
];

const adviceTitle = document.querySelector(".advice-id");
const adviceDescription = document.querySelector(".advice-description");
const updateButton = document.querySelector(".advice-update");
const resetButton = document.querySelector(".advice-reset");
const counterElement = document.getElementById("contador");

let contador = 0;

function aplicarAnimacao(elemento) {
  elemento.classList.remove("fade");
  void elemento.offsetWidth;
  elemento.classList.add("fade");
}

function atualizarConselho() {
  const indice = Math.floor(Math.random() * dicas.length);
  const conselho = dicas[indice];

  contador += 1;
  counterElement.textContent = `Conselhos gerados: ${contador}`;

  if (adviceTitle && adviceDescription) {
    adviceTitle.textContent = `Advice #${contador}`;
    adviceDescription.textContent = `"${conselho}"`;

    aplicarAnimacao(adviceTitle);
    aplicarAnimacao(adviceDescription);
  }
}

function reiniciarContador() {
  contador = 0;
  counterElement.textContent = `Conselhos gerados: ${contador}`;

  if (adviceTitle && adviceDescription) {
    adviceTitle.textContent = "Advice #0";
    adviceDescription.textContent = '"Clique no dado para gerar um conselho."';
  }
}

if (updateButton) {
  updateButton.addEventListener("click", atualizarConselho);
}

if (resetButton) {
  resetButton.addEventListener("click", reiniciarContador);
}

window.addEventListener("DOMContentLoaded", atualizarConselho);