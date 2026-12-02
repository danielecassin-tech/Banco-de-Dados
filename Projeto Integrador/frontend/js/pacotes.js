
const API_PACOTES = "http://127.0.0.1:8000/api/pacotes.php";
const API_LOGOUT = "http://127.0.0.1:8000/api/logout.php";

const formulario = document.getElementById("form-pacote");
const lista = document.getElementById("lista-pacotes");
const mensagem = document.getElementById("mensagem-pacotes");

const campoId = document.getElementById("pacote-id");
const campoNome = document.getElementById("nome");
const campoDestino = document.getElementById("destino");
const campoDescricao = document.getElementById("descricao");
const campoPreco = document.getElementById("preco");
const campoDuracao = document.getElementById("duracao");
const campoImagem = document.getElementById("imagem");

let pacotes = [];

// VERIFICAR ADMINISTRADOR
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
        mensagem.textContent = "Erro ao verificar acesso.";
        return false;
    }
}

// CARREGAR PACOTES
async function carregarPacotes() {
    mensagem.textContent = "Carregando pacotes...";

    try {
        const resposta = await fetch(API_PACOTES, {
            method: "GET",
            credentials: "include"
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro || "Erro ao carregar pacotes.");
        }

        pacotes = dados.pacotes;
        mostrarPacotes(pacotes);

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = erro.message;
    }
}

// MOSTRAR PACOTES
function mostrarPacotes(listaPacotes) {
    lista.innerHTML = "";

    if (listaPacotes.length === 0) {
        lista.textContent = "Nenhum pacote cadastrado.";
        return;
    }

    listaPacotes.forEach(pacote => {
        const card = document.createElement("article");

        const titulo = document.createElement("h3");
        titulo.textContent = pacote.nome;

        const destino = document.createElement("p");
        destino.textContent = `Destino: ${pacote.destino}`;

        const descricao = document.createElement("p");
        descricao.textContent = pacote.descricao;

        const preco = document.createElement("p");
        preco.textContent = `Preço: R$ ${Number(pacote.preco).toFixed(2)}`;

        const duracao = document.createElement("p");
        duracao.textContent = `Duração: ${pacote.duracao_dias} dias`;

        card.append(titulo, destino, descricao, preco, duracao);

        if (pacote.imagem) {
            const imagem = document.createElement("img");
            imagem.src = pacote.imagem;
            imagem.alt = pacote.nome;
            imagem.style.maxWidth = "200px";
            card.appendChild(imagem);
        }

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.type = "button";
        botaoEditar.addEventListener("click", () => editarPacote(pacote));

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.type = "button";
        botaoExcluir.addEventListener("click", () => excluirPacote(pacote.id));

        card.append(botaoEditar, botaoExcluir);
        lista.appendChild(card);
    });

    mensagem.textContent = `${listaPacotes.length} pacote(s) encontrado(s).`;
}

// CADASTRAR OU ATUALIZAR
formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = campoId.value;

    const dados = {
        nome: campoNome.value.trim(),
        destino: campoDestino.value.trim(),
        descricao: campoDescricao.value.trim(),
        preco: Number(campoPreco.value),
        duracao_dias: Number(campoDuracao.value),
        imagem: campoImagem.value.trim() || null,
        destaque: false
    };

    try {
        const resposta = await fetch(
            id ? `${API_PACOTES}?id=${id}` : API_PACOTES,
            {
                method: id ? "PUT" : "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || "Não foi possível salvar o pacote.");
        }

        mensagem.textContent = resultado.mensagem;

        formulario.reset();
        campoId.value = "";

        await carregarPacotes();

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = erro.message;
    }
});

// EDITAR PACOTE
function editarPacote(pacote) {
    campoId.value = pacote.id;
    campoNome.value = pacote.nome;
    campoDestino.value = pacote.destino;
    campoDescricao.value = pacote.descricao;
    campoPreco.value = pacote.preco;
    campoDuracao.value = pacote.duracao_dias;
    campoImagem.value = pacote.imagem || "";

    mensagem.textContent = "Editando pacote. Faça as alterações e salve.";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// EXCLUIR PACOTE
async function excluirPacote(id) {
    const confirmar = confirm("Tem certeza que deseja excluir este pacote?");

    if (!confirmar) return;

    try {
        const resposta = await fetch(`${API_PACOTES}?id=${id}`, {
            method: "DELETE",
            credentials: "include"
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || "Não foi possível excluir o pacote.");
        }

        mensagem.textContent = resultado.mensagem;
        await carregarPacotes();

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = erro.message;
    }
}

// INICIAR PÁGINA
async function iniciarPagina() {
    const autorizado = await verificarAdministrador();

    if (autorizado) {
        await carregarPacotes();
    }
}

iniciarPagina();
