const loginForm = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");
const btnLogin = document.getElementById("btnLogin");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        mensagem.textContent = "Preencha todos os campos.";
        mensagem.style.color = "#ff7777";
        return;
    }

    // Fluxo demonstrativo: ignora a autenticação/banco de dados e abre a home.
    btnLogin.disabled = true;
    btnLogin.textContent = "ENTRANDO...";
    mensagem.textContent = "Login realizado! Redirecionando...";
    mensagem.style.color = "#ffc928";

    setTimeout(function () {
        window.location.href = "home.html";
    }, 500);
});
