const filial = document.getElementById("filial");
const servico = document.getElementById("servico");
const profissional = document.getElementById("profissional");
const mensagem = document.getElementById("mensagem");

const resumoServico = document.getElementById("resumoServico");
const resumoProfissional = document.getElementById("resumoProfissional");
const resumoPreco = document.getElementById("resumoPreco");

// Dados temporários dos serviços e seus respectivos valores
const filiais = [
    { id: "1", nome: "Filial Principal" },
    { id: "2", nome: "Filial Centro" },
    { id: "3", nome: "Filial Bairro" }
];

const servicos = [
    { id: "1", nome: "Corte de cabelo", preco: 30 },
    { id: "2", nome: "Barba", preco: 20 },
    { id: "3", nome: "Corte + Barba", preco: 45 },
    { id: "4", nome: "Acabamento", preco: 10 }
];

const profissionais = [
    { id: "1", nome: "Profissional 1" },
    { id: "2", nome: "Profissional 2" },
    { id: "3", nome: "Profissional 3" }
];

filiais.forEach(item => {
    filial.innerHTML += `<option value="${item.id}">${item.nome}</option>`;
});

servicos.forEach(item => {
    servico.innerHTML += `<option value="${item.id}">${item.nome}</option>`;
});

profissionais.forEach(item => {
    profissional.innerHTML += `<option value="${item.id}">${item.nome}</option>`;
});

function atualizarResumo() {
    const servicoEscolhido = servicos.find(item => item.id === servico.value);
    const profissionalEscolhido = profissionais.find(item => item.id === profissional.value);

    resumoServico.textContent = servicoEscolhido ? servicoEscolhido.nome : "Não selecionado";
    resumoProfissional.textContent = profissionalEscolhido ? profissionalEscolhido.nome : "Não selecionado";
    resumoPreco.textContent = servicoEscolhido
        ? servicoEscolhido.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        : "R$ 0,00";
}

servico.addEventListener("change", atualizarResumo);
profissional.addEventListener("change", atualizarResumo);

document.getElementById("detalhesForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!filial.value || !servico.value || !profissional.value) {
        mensagem.textContent = "Preencha todas as opções.";
        mensagem.style.color = "#ff7777";
        return;
    }

    const servicoSelecionado = servicos.find(item => item.id === servico.value);
    const profissionalSelecionado = profissionais.find(item => item.id === profissional.value);

    const escolha = {
        filial: filial.value,
        servico: servico.value,
        nomeServico: servicoSelecionado.nome,
        profissional: profissional.value,
        nomeProfissional: profissionalSelecionado.nome,
        valor: servicoSelecionado.preco
    };

    sessionStorage.setItem("detalhesAgendamento", JSON.stringify(escolha));
    window.location.href = "agendamento.html";
});
