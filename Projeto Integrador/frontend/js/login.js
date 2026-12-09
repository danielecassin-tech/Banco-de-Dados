
const API_LOGIN = "http://127.0.0.1:8000/api/login.php";

const formulario = document.getElementById("form-login");
const mensagem = document.getElementById("mensagem-login");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    try {

        mensagem.textContent = "Verificando seus dados...";

        const resposta = await fetch(API_LOGIN, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        });

        const dados = await resposta.json();

        console.log("Dados recebidos:", dados);

        if (!resposta.ok) {
            mensagem.textContent =
                dados.erro || "Não foi possível realizar o login.";
            return;
        }

        if (!dados.usuario || !dados.usuario.tipo) {
            mensagem.textContent = "Resposta inválida do servidor.";
            return;
        }

        mensagem.textContent = "Login realizado com sucesso!";

        if (dados.usuario.tipo === "admin") {

            window.location.href = "../admin/dashboard.html";

        } else if (dados.usuario.tipo === "cliente") {

            window.location.href = "../cliente/painel.html";

        } else {

            mensagem.textContent = "Tipo de usuário não reconhecido.";

        }

    } catch (erro) {

        console.error("Erro ao realizar login:", erro);

        mensagem.textContent = "Erro ao conectar com o servidor.";

    }

});
