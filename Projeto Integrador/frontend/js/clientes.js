
const API_CLIENTES = "http://127.0.0.1:8000/api/clientes.php";
const API_LOGOUT = "http://127.0.0.1:8000/api/logout.php";

const tabela = document.getElementById("lista-clientes");
const pesquisa = document.getElementById("pesquisa-clientes");
const mensagem = document.getElementById("mensagem-clientes");
const botaoSair = document.getElementById("botao-sair");

let clientes = [];

// VERIFICAR SE É ADMINISTRADOR
async function verificarAdministrador() {
    try {
        const resposta = await fetch(
            "http://127.0.0.1:8000/api/verificar_sessao.php",
            { credentials: "include" }
        );

        if (!resposta.ok) {
            window.location.href = "../autenticacao/login.html";
            return false;
        }

        const dados = await resposta.json();

        if (!dados.autenticado || dados.usuario.tipo !== "admin") {
            window.location.href = "../cliente/painel.html";
            return false;
        }

        return true;

    } catch (erro) {
        console.error(erro);
        window.location.href = "../autenticacao/login.html";
        return false;
    }
}

// CARREGAR CLIENTES
async function carregarClientes() {
    mensagem.textContent = "Carregando clientes...";

    try {
        const resposta = await fetch(API_CLIENTES, {
            method: "GET",
            credentials: "include"
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || "Erro ao carregar clientes.");
        }

        clientes = dados.clientes;
        mostrarClientes(clientes);

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = erro.message;
    }
}

// MOSTRAR CLIENTES
function mostrarClientes(lista) {
    tabela.innerHTML = "";

    if (lista.length === 0) {
        mensagem.textContent = "Nenhum cliente encontrado.";
        return;
    }

    mensagem.textContent = `${lista.length} cliente(s) encontrado(s).`;

    lista.forEach(cliente => {
        const linha = document.createElement("tr");

        const valores = [
            cliente.id,
            cliente.nome,
            cliente.email,
            cliente.telefone || "Não informado",
            cliente.criado_em
                ? new Date(cliente.criado_em).toLocaleDateString("pt-BR")
                : "Não informado"
        ];

        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        tabela.appendChild(linha);
    });
}

// PESQUISAR
pesquisa.addEventListener("input", () => {
    const termo = pesquisa.value.toLowerCase().trim();

    const filtrados = clientes.filter(cliente =>
        cliente.nome.toLowerCase().includes(termo) ||
        cliente.email.toLowerCase().includes(termo)
    );

    mostrarClientes(filtrados);
});

// SAIR DA CONTA
botaoSair.addEventListener("click", async () => {
    try {
        const resposta = await fetch(API_LOGOUT, {
            method: "POST",
            credentials: "include"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível sair da conta.");
        }

        window.location.href = "../autenticacao/login.html";

    } catch (erro) {
        alert(erro.message);
    }
});

// INICIAR
async function iniciarPagina() {
    const autorizado = await verificarAdministrador();

    if (autorizado) {
        await carregarClientes();
    }
}

iniciarPagina();
