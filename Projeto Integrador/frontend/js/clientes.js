
const API_CLIENTES = "http://127.0.0.1:8000/api/clientes.php";
const API_LOGOUT = "http://127.0.0.1:8000/api/logout.php";

const tabelaClientes = document.getElementById("lista-clientes");
const pesquisaClientes = document.getElementById("pesquisa-clientes");
const mensagemClientes = document.getElementById("mensagem-clientes");
const botaoSair = document.getElementById("botao-sair");

let clientes = [];

// CARREGAR CLIENTES
async function carregarClientes() {

    mensagemClientes.textContent = "Carregando clientes...";

    try {

        const resposta = await fetch(API_CLIENTES, {
            method: "GET",
            credentials: "include"
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || "Não foi possível carregar os clientes.");
        }

        clientes = dados.clientes;

        mostrarClientes(clientes);

    } catch (erro) {

        console.error("Erro:", erro);

        tabelaClientes.innerHTML = "";

        mensagemClientes.textContent = erro.message;

    }
}

// MOSTRAR CLIENTES NA TABELA
function mostrarClientes(lista) {

    tabelaClientes.innerHTML = "";

    if (lista.length === 0) {

        mensagemClientes.textContent = "Nenhum cliente encontrado.";

        return;
    }

    mensagemClientes.textContent =
        `${lista.length} cliente(s) encontrado(s).`;

    lista.forEach(cliente => {

        const linha = document.createElement("tr");

        const id = document.createElement("td");
        id.textContent = cliente.id;

        const nome = document.createElement("td");
        nome.textContent = cliente.nome;

        const email = document.createElement("td");
        email.textContent = cliente.email;

        const telefone = document.createElement("td");
        telefone.textContent = cliente.telefone || "Não informado";

        const cadastro = document.createElement("td");

        if (cliente.criado_em) {

            const data = new Date(cliente.criado_em);

            cadastro.textContent = Number.isNaN(data.getTime())
                ? cliente.criado_em
                : data.toLocaleDateString("pt-BR");

        } else {

            cadastro.textContent = "Não informado";

        }

        linha.append(id, nome, email, telefone, cadastro);

        tabelaClientes.appendChild(linha);

    });

}

// PESQUISAR CLIENTES
pesquisaClientes.addEventListener("input", () => {

    const termo = pesquisaClientes.value.toLowerCase().trim();

    const resultado = clientes.filter(cliente => {

        return (
            cliente.nome.toLowerCase().includes(termo) ||
            cliente.email.toLowerCase().includes(termo)
        );

    });

    mostrarClientes(resultado);

});

// SAIR DA CONTA
botaoSair.addEventListener("click", async () => {

    try {

        const resposta = await fetch(API_LOGOUT, {
            method: "POST",
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível encerrar a sessão.");
        }

        window.location.href = "../autenticacao/login.html";

    } catch (erro) {

        console.error(erro);

        alert(erro.message);

    }

});

// INICIAR
carregarClientes();
