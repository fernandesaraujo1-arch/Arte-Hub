const filtro = document.getElementById("filtros")
const opção = document.getElementById("opção")
filtro.addEventListener("click", function() {
    opção.classList.toggle("abrir");
})