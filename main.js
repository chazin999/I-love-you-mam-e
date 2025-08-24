// main.js

// Função para mostrar a segunda tela
function mostrarTela2() {
  document.getElementById("tela1").classList.remove("ativa");
  document.getElementById("tela2").classList.add("ativa");

  // Iniciar corações e flores
  setInterval(soltarAnimacoes, 800);
}

// Função para voltar para a tela inicial
function voltarInicio() {
  document.getElementById("tela2").classList.remove("ativa");
  document.getElementById("tela1").classList.add("ativa");
}

// Função para criar corações e flores animados
function soltarAnimacoes() {
  for (let i = 0; i < 5; i++) {
    let elemento = document.createElement('div');
    elemento.className = Math.random() > 0.5 ? 'coraçao' : 'flor';
    elemento.innerHTML = elemento.className === 'coraçao' ? '💖' : '🌸';
    elemento.style.left = Math.random() * 100 + 'vw';
    elemento.style.animationDuration = (3 + Math.random() * 4) + 's';
    document.body.appendChild(elemento);

    setTimeout(() => {
      elemento.remove();
    }, 7000);
  }
}

// Adicionar event listeners nos botões depois que a página carregar
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector("#tela1 button").addEventListener("click", mostrarTela2);
  document.querySelector("#tela2 button").addEventListener("click", voltarInicio);
});
