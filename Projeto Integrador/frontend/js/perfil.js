
const API_PERFIL = "http://127.0.0.1:8000/api/perfil.php";
const API_ATUALIZAR = "http://127.0.0.1:8000/api/atualizar_perfil.php";

const formulario = document.getElementById("form-perfil");
const campoNome = document.getElementById("perfil-nome");
const campoEmail = document.getElementById("perfil-email");
const campoTelefone = document.getElementById("perfil-telefone");
const campoTipo = document.getElementById("perfil-tipo");
const mensagem = document.getElementById("mensagem-perfil");

// CARREGAR DADOS DO CLIENTE
async function carregarPerfil() {

    try {

        const resposta = await fetch(API_PERFIL, {
            credentials: "include"
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            window.location.href = "../autenticacao/login.html";
            return;
        }

        const usuario = dados.usuario;

        campoNome.value = usuario.nome;
        campoEmail.value = usuario.email;
        campoTelefone.value = usuario.telefone || "";

        campoTipo.textContent =
            usuario.tipo === "admin" ? "Administrador" : "Cliente";

    } catch (erro) {

        console.error(erro);
        mensagem.textContent = "Erro ao carregar os dados do perfil.";

    }

}

// ATUALIZAR DADOS DO CLIENTE
formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const dados = {
        nome: campoNome.value.trim(),
        email: campoEmail.value.trim(),
        telefone: campoTelefone.value.trim()
    };

    try {

        mensagem.textContent = "Salvando alterações...";

        const resposta = await fetch(API_ATUALIZAR, {
            method: "PUT",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                resultado.erro || "Não foi possível atualizar o perfil.";
            return;
        }

        mensagem.textContent = resultado.mensagem;

    } catch (erro) {

        console.error(erro);
        mensagem.textContent = "Erro ao conectar com o servidor.";

    }

});

// INICIAR
carregarPerfil();
