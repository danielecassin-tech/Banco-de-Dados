
const API = "http://127.0.0.1:8000/api/destinos.php";

let destinos = [];

const lista = document.getElementById("lista-destinos");
const formulario = document.getElementById("form-destino");
const pesquisa = document.getElementById("pesquisa");
const mensagem = document.getElementById("mensagem");

const campoId = document.getElementById("destino-id");
const campoNome = document.getElementById("nome");
const campoPais = document.getElementById("pais");
const campoCidade = document.getElementById("cidade");
const campoDescricao = document.getElementById("descricao");
const campoTipo = document.getElementById("tipo");
const campoPreco = document.getElementById("preco_medio");
const campoImagem = document.getElementById("imagem");

// CARREGAR DESTINOS
async function carregarDestinos() {
    try {
        const resposta = await fetch(API, {
            credentials: "include"
        });

        destinos = await resposta.json();

        mostrarDestinos(destinos);

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Erro ao carregar destinos.";
    }
}

// MOSTRAR DESTINOS NA TELA

function mostrarDestinos(listaDestinos) {
    lista.innerHTML = "";

    listaDestinos.forEach(destino => {
        lista.innerHTML += `
            <div class="card-destino">

                <img 
                    src="${destino.imagem || 'https://placehold.co/600x400?text=Destino'}"
                    alt="${destino.nome}"
                    class="imagem-destino"
                >

                <h3>${destino.nome}</h3>

                <p><strong>País:</strong> ${destino.pais}</p>
                <p><strong>Cidade:</strong> ${destino.cidade}</p>
                <p>${destino.descricao}</p>
                <p><strong>Tipo:</strong> ${destino.tipo}</p>
                <p><strong>Preço médio:</strong> R$ ${destino.preco_medio}</p>

                <button onclick="editarDestino(${destino.id})">
                    Editar
                </button>

                <button onclick="excluirDestino(${destino.id})">
                    Excluir
                </button>

            </div>
        `;
    });
}


// CADASTRAR OU EDITAR DESTINO
formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const dados = {
        nome: campoNome.value,
        pais: campoPais.value,
        cidade: campoCidade.value,
        descricao: campoDescricao.value,
        tipo: campoTipo.value,
        preco_medio: campoPreco.value,
        imagem: campoImagem.value
    };

    const id = campoId.value;

    try {
        const resposta = await fetch(API, {
            method: id ? "PUT" : "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(id ? { ...dados, id: id } : dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.erro || "Não foi possível salvar o destino.";
            return;
        }

        mensagem.textContent = "Destino salvo com sucesso!";

        formulario.reset();
        campoId.value = "";

        carregarDestinos();

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Erro ao conectar com o servidor.";
    }
});

// EDITAR DESTINO
function editarDestino(id) {
    const destino = destinos.find(item => item.id == id);

    if (!destino) return;

    campoId.value = destino.id;
    campoNome.value = destino.nome;
    campoPais.value = destino.pais;
    campoCidade.value = destino.cidade;
    campoDescricao.value = destino.descricao;
    campoTipo.value = destino.tipo;
    campoPreco.value = destino.preco_medio;
    campoImagem.value = destino.imagem || "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// EXCLUIR DESTINO
async function excluirDestino(id) {
    const confirmar = confirm("Tem certeza que deseja excluir este destino?");

    if (!confirmar) return;

    try {
        const resposta = await fetch(API, {
            method: "DELETE",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: id })
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.erro || "Não foi possível excluir o destino.";
            return;
        }

        mensagem.textContent = "Destino excluído com sucesso!";

        carregarDestinos();

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Erro ao conectar com o servidor.";
    }
}

// PESQUISAR DESTINOS
pesquisa.addEventListener("input", function() {
    const termo = pesquisa.value.toLowerCase();

    const filtrados = destinos.filter(destino =>
        destino.nome.toLowerCase().includes(termo) ||
        destino.pais.toLowerCase().includes(termo) ||
        destino.cidade.toLowerCase().includes(termo)
    );

    mostrarDestinos(filtrados);
});

// INICIAR
carregarDestinos();


// ATUALIZAR DADOS DO PERFIL
document.getElementById("form-perfil").addEventListener("submit", async function (event) {

    event.preventDefault();

    const mensagem = document.getElementById("mensagem-perfil");

    const dados = {
        nome: document.getElementById("editar-nome").value.trim(),
        email: document.getElementById("editar-email").value.trim(),
        telefone: document.getElementById("editar-telefone").value.trim()
    };

    try {

        mensagem.textContent = "Salvando alterações...";

        const resposta = await fetch(
            "http://127.0.0.1:8000/api/atualizar_perfil.php",
            {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            }
        );

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.erro || "Não foi possível atualizar o perfil.";
            return;
        }

        mensagem.textContent = "Perfil atualizado com sucesso!";

        document.getElementById("editar-nome").value =
            resultado.usuario.nome;

        document.getElementById("editar-email").value =
            resultado.usuario.email;

        document.getElementById("editar-telefone").value =
            resultado.usuario.telefone || "";

    } catch (erro) {

        console.error(erro);

        mensagem.textContent =
            "Erro ao conectar com o servidor.";

    }

});
