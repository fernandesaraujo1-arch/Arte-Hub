const msg = document.getElementById("mensagens")
const chat = document.getElementById("chat")
document.getElementById("id-bob").addEventListener("click", function() {
    chat.classList.add("abrir");
    msg.classList.add("fechar");
    })
document.getElementById("btn-voltar").addEventListener("click", function() {
    chat.classList.remove("abrir");
    msg.classList.remove("fechar");
    })