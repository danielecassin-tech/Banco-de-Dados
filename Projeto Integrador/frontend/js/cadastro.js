
const API_CADASTRO = "http://127.0.0.1:8000/api/cadastro.php";

const formulario = document.getElementById("form-cadastro");
const mensagem = document.getElementById("mensagem-cadastro");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email-cadastro").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha-cadastro").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    // VALIDAR CAMPOS
    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    // VALIDAR SENHAS
    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não coincidem.";
        return;
    }

    try {

        mensagem.textContent = "Realizando cadastro...";

        const resposta = await fetch(API_CADASTRO, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nome: nome,
                email: email,
                telefone: telefone,
                senha: senha
            })

        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                dados.erro || "Não foi possível realizar o cadastro.";
            return;
        }

        mensagem.textContent =
            "Cadastro realizado com sucesso! Redirecionando...";

        formulario.reset();

        setTimeout(function () {
            window.location.href = "../autenticacao/login.html";
        }, 1500);

    } catch (erro) {

        console.error("Erro ao realizar cadastro:", erro);

        mensagem.textContent =
            "Erro ao conectar com o servidor.";

    }

});

const API_CADASTRO = "http://127.0.0.1:8000/api/cadastro.php";

const formulario = document.getElementById("form-cadastro");
const mensagem = document.getElementById("mensagem-cadastro");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email-cadastro").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha-cadastro").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    // VALIDAR CAMPOS
    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    // VALIDAR SENHAS
    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não coincidem.";
        return;
    }

    try {

        mensagem.textContent = "Realizando cadastro...";

        const resposta = await fetch(API_CADASTRO, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nome: nome,
                email: email,
                telefone: telefone,
                senha: senha
            })

        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent =
                dados.erro || "Não foi possível realizar o cadastro.";
            return;
        }

        mensagem.textContent =
            "Cadastro realizado com sucesso! Redirecionando...";

        formulario.reset();

        setTimeout(function () {
            window.location.href = "../autenticacao/login.html";
        }, 1500);

    } catch (erro) {

        console.error("Erro ao realizar cadastro:", erro);

        mensagem.textContent =
            "Erro ao conectar com o servidor.";

    }

});
