let telaAtual = 0;
const telas = document.querySelectorAll(".tela");

// música
document.body.addEventListener("click", () => {
    document.getElementById("musica").play();
}, { once: true });

// próxima tela
function proxima() {
    telas[telaAtual].classList.remove("ativa");
    telaAtual++;
    telas[telaAtual].classList.add("ativa");
}

// botão fugir 😏
function fugir(btn) {
    btn.style.top = Math.random() * 80 + "%";
    btn.style.left = Math.random() * 80 + "%";
}