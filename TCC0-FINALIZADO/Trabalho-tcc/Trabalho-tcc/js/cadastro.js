const cadastroForm = document.getElementById("cadastroForm");
const mensagem = document.getElementById("mensagem");
const btnCadastro = document.getElementById("btnCadastro");

cadastroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (!nome || !email || !senha || !confirmarSenha) {
        mensagem.textContent = "Preencha todos os campos.";
        mensagem.style.color = "#ff7777";
        return;
    }

    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não coincidem.";
        mensagem.style.color = "#ff7777";
        return;
    }

    // Fluxo demonstrativo: não depende da conexão com o banco de dados.
    // Após validar os campos, segue diretamente para a tela de login.
    btnCadastro.disabled = true;
    btnCadastro.textContent = "CADASTRO CONCLUÍDO!";
    mensagem.textContent = "Cadastro realizado com sucesso! Indo para o login...";
    mensagem.style.color = "#ffc928";

    // Guarda os dados apenas nesta sessão para demonstração do projeto.
    sessionStorage.setItem("usuarioCadastro", JSON.stringify({ nome, email }));

    setTimeout(function () {
        window.location.href = "login.html";
    }, 700);
});
