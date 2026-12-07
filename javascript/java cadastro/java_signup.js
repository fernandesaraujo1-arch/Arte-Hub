function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const eyeSlash = button.querySelector('.eye-slash');
    if (input.type === 'password') {
        input.type = 'text';
        eyeSlash.style.display = 'none';
    } else {
        input.type = 'password';
        eyeSlash.style.display = 'block';
        }
}
const form = document.getElementById('signup-form');
form.addEventListener('submit', function(event) {
    const senha = document.getElementById('password').value;
    const confirmarSenha = document.getElementById('confirm-password').value;
    if (senha !== confirmarSenha) {
        event.preventDefault();
        alert('As senhas não coincidem!');
    } else {
        event.preventDefault();
    }
    window.location.href = "complementosregistro/nome.html";
    });