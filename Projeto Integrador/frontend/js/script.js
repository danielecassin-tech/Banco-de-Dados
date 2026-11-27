
const API = "http://localhost:8000/api/destinos.php";

let destinos = [];

const lista = document.getElementById("lista-destinos");
const formulario = document.getElementById("form-destino");
const pesquisa = document.getElementById("pesquisa");
const mensagem = document.getElementById("mensagem");

const campoId = document.getElementById("destino-id");
const campoNome = document.getElementById("nome");
const campoPais = document.getElementById("pais");
const campoCidade = document.getElementById("cidade");
const campoTipo = document.getElementById("tipo");
const campoPreco = document.getElementById("preco");
const campoImagem = document.getElementById("imagem");
const campoDescricao = document.getElementById("descricao");

const botaoSalvar = document.getElementById("botao-salvar");
const botaoCancelar = document.getElementById("botao-cancelar");

const IMAGEM_PADRAO =
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80";

/* ==========================================
   1. CARREGAR DESTINOS
========================================== */

async function carregarDestinos() {
    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os destinos.");
        }

        destinos = await resposta.json();

        mostrarDestinos(destinos);

    } catch (erro) {
        lista.textContent =
            "Erro ao carregar destinos. Verifique se a API está ligada.";

        console.error("Erro ao carregar destinos:", erro);
    }
}

/* ==========================================
   2. EXIBIR DESTINOS
========================================== */

function mostrarDestinos(listaDestinos) {
    lista.innerHTML = "";

    if (!listaDestinos || listaDestinos.length === 0) {
        lista.textContent = "Nenhum destino encontrado.";
        return;
    }

    listaDestinos.forEach(destino => {

        const card = document.createElement("article");
        card.className = "card-destino";

        // IMAGEM
        const imagem = document.createElement("img");

        imagem.alt = destino.nome || "Imagem do destino";
        imagem.loading = "lazy";
        imagem.referrerPolicy = "no-referrer";

        imagem.onerror = function () {
            if (imagem.dataset.tentouPadrao !== "sim") {
                imagem.dataset.tentouPadrao = "sim";
                imagem.src = IMAGEM_PADRAO;
            }
        };

        imagem.src = destino.imagem || IMAGEM_PADRAO;

        // CONTEÚDO
        const conteudo = document.createElement("div");
        conteudo.className = "card-conteudo";

        // NOME
        const titulo = document.createElement("h3");
        titulo.textContent = destino.nome;

        // LOCALIZAÇÃO
        const local = document.createElement("p");
        local.textContent =
            `${destino.cidade}, ${destino.pais}`;

        // DESCRIÇÃO
        const descricao = document.createElement("p");
        descricao.textContent =
            destino.descricao || "Conheça esse destino incrível.";

        // PREÇO
        const preco = document.createElement("p");
        preco.className = "preco";

        preco.textContent = destino.preco_medio
            ? Number(destino.preco_medio).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
            : "Preço não informado";

        // BOTÕES
        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const editar = document.createElement("button");
        editar.className = "botao-editar";
        editar.textContent = "Editar";

        editar.addEventListener("click", () => {
            editarDestino(destino);
        });

        const excluir = document.createElement("button");
        excluir.className = "botao-excluir";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {
            excluirDestino(destino.id);
        });

        // ORGANIZAÇÃO
        conteudo.append(
            titulo,
            local,
            descricao,
            preco
        );

        acoes.append(editar, excluir);
        conteudo.appendChild(acoes);

        card.append(imagem, conteudo);

        lista.appendChild(card);
    });
}

/* ==========================================
   3. PESQUISAR DESTINOS
========================================== */

pesquisa.addEventListener("input", () => {

    const termo = pesquisa.value.toLowerCase().trim();

    const resultado = destinos.filter(destino =>

        (destino.nome || "").toLowerCase().includes(termo) ||

        (destino.pais || "").toLowerCase().includes(termo) ||

        (destino.cidade || "").toLowerCase().includes(termo)

    );

    mostrarDestinos(resultado);
});

/* ==========================================
   4. CADASTRAR E ATUALIZAR DESTINOS
========================================== */

formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const id = campoId.value;

    const dados = {

        nome: campoNome.value.trim(),

        pais: campoPais.value.trim(),

        cidade: campoCidade.value.trim(),

        tipo: campoTipo.value.trim(),

        preco_medio: campoPreco.value || null,

        imagem: campoImagem.value.trim(),

        descricao: campoDescricao.value.trim()

    };

    // VALIDAR IMAGEM
    if (dados.imagem) {
        try {
            const url = new URL(dados.imagem);

            if (url.protocol !== "http:" && url.protocol !== "https:") {
                throw new Error("Use um endereço de imagem HTTP ou HTTPS.");
            }

        } catch (erro) {
            mensagem.textContent =
                "Informe um endereço de imagem válido começando com http:// ou https://.";

            return;
        }
    }

    try {

        botaoSalvar.disabled = true;
        botaoSalvar.textContent = "Salvando...";

        const resposta = await fetch(
            id ? `${API}?id=${encodeURIComponent(id)}` : API,
            {
                method: id ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(dados)
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.erro || "Não foi possível salvar o destino."
            );
        }

        mensagem.textContent = resultado.mensagem;

        limparFormulario();

        await carregarDestinos();

    } catch (erro) {

        mensagem.textContent = erro.message;

        console.error("Erro ao salvar destino:", erro);

    } finally {

        botaoSalvar.disabled = false;

        if (!campoId.value) {
            botaoSalvar.textContent = "Cadastrar destino";
        }
    }
});

/* ==========================================
   5. EDITAR DESTINO
========================================== */

function editarDestino(destino) {

    campoId.value = destino.id;

    campoNome.value = destino.nome || "";

    campoPais.value = destino.pais || "";

    campoCidade.value = destino.cidade || "";

    campoTipo.value = destino.tipo || "";

    campoPreco.value = destino.preco_medio || "";

    campoImagem.value = destino.imagem || "";

    campoDescricao.value = destino.descricao || "";

    botaoSalvar.textContent = "Salvar alterações";

    botaoCancelar.hidden = false;

    mensagem.textContent = "";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

/* ==========================================
   6. LIMPAR FORMULÁRIO
========================================== */

function limparFormulario() {

    formulario.reset();

    campoId.value = "";

    botaoSalvar.textContent = "Cadastrar destino";

    botaoCancelar.hidden = true;
}

/* ==========================================
   7. CANCELAR EDIÇÃO
========================================== */

botaoCancelar.addEventListener("click", () => {

    limparFormulario();

    mensagem.textContent = "";

});

/* ==========================================
   8. EXCLUIR DESTINO
========================================== */

async function excluirDestino(id) {

    const confirmar = confirm(
        "Tem certeza de que deseja excluir este destino?"
    );

    if (!confirmar) {
        return;
    }

    try {

        const resposta = await fetch(`${API}?id=${encodeURIComponent(id)}`, {
            method: "DELETE"
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.erro || "Não foi possível excluir o destino."
            );
        }

        mensagem.textContent = resultado.mensagem;

        await carregarDestinos();

    } catch (erro) {

        mensagem.textContent = erro.message;

        console.error("Erro ao excluir destino:", erro);

    }
}

/* ==========================================
   9. INICIAR SISTEMA
========================================== */

carregarDestinos();
