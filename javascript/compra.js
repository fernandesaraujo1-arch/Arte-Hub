const obra = document.getElementById("ver-obra");
const pag = document.getElementById("pagamento-produto");
document.getElementById("compra").addEventListener("click", function() {
    const sai = obra.classList.add("sai");
    const vez = pag.classList.add("vez");
});
document.getElementById("volta").addEventListener("click", function() {
    event.preventDefault();
    const sai = obra.classList.remove("sai");
    const vez = pag.classList.remove("vez");
});