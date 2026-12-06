function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const eyeSlash = button.querySelector('.eye-slash');
    if (input.type === 'password') {
        input.type = 'text';
        eyeSlash.style.display = 'none';
    } else {
        input.type = 'password';
        eyeSlash.style.display = 'block'
    }
}
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (email && password) {
        alert('Login efetuado com sucesso! ('+ email + ')');
    }
    const form = document.getElementById('login-form');
    form.addEventListener('submit', function(event) {
        window.location.href = "complementosregistro/nome.html";
    });
});