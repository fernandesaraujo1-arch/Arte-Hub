const botao = document.getElementById("btn-criar");
const opcoes = document.getElementById("submenu");

botao.addEventListener("click", function(event) {
    event.preventDefault();
    event.stopPropagation();
    opcoes.classList.toggle("ativo");
});

document.addEventListener("click", function(event) {
    if (!opcoes.contains(event.target)) {
        opcoes.classList.remove("ativo");
    }
});