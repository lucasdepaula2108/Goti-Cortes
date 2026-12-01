const formulario = document.getElementById("agendamentoForm");
const data = document.getElementById("data");
const horario = document.getElementById("horario");
const pagamento = document.getElementById("pagamento");
const mensagem = document.getElementById("mensagem");
const resumoPreco = document.getElementById("resumoPreco");
const btnAgendar = document.getElementById("btnAgendar");

// Impede selecionar datas anteriores a hoje.
const hoje = new Date();
const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");
data.min = `${ano}-${mes}-${dia}`;

function recuperarDetalhes() {
    try {
        return JSON.parse(sessionStorage.getItem("detalhesAgendamento") || "null");
    } catch (erro) {
        return null;
    }
}

const detalhesSalvos = recuperarDetalhes();
const precosPorServico = { "1": 30, "2": 20, "3": 45, "4": 10 };
const valorServico = detalhesSalvos
    ? Number(detalhesSalvos.valor ?? precosPorServico[detalhesSalvos.servico] ?? 0)
    : 0;

if (resumoPreco) {
    resumoPreco.textContent = valorServico.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarResumo() {
    document.getElementById("resumoData").textContent = data.value
        ? data.value.split("-").reverse().join("/")
        : "Não selecionada";
    document.getElementById("resumoHorario").textContent = horario.value || "Não selecionado";
    document.getElementById("resumoPagamento").textContent = pagamento.value || "Não selecionado";
}

data.addEventListener("change", atualizarResumo);
horario.addEventListener("change", atualizarResumo);
pagamento.addEventListener("change", atualizarResumo);

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // O atributo required do HTML valida data, horário e pagamento.
    const agendamento = {
        ...(detalhesSalvos || {}),
        data: data.value,
        horario: horario.value,
        pagamento: pagamento.value,
        valor: valorServico
    };

    // Salva localmente para a demonstração, sem depender do banco de dados.
    sessionStorage.setItem("agendamentoAtual", JSON.stringify(agendamento));

    mensagem.textContent = "Obrigado! Seu agendamento foi finalizado com sucesso.";
    mensagem.style.color = "#ffc928";
    btnAgendar.textContent = "OBRIGADO!";
    btnAgendar.disabled = true;
});
