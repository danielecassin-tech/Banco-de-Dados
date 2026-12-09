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
console.log("Tipo de usuário:", dados.usuario.tipo);

        if (!resposta.ok) {
            mensagem.textContent =
                dados.erro || "Não foi possível realizar o login.";
            return;
        }

        mensagem.textContent = "Login realizado com sucesso!";

       if (dados.usuario.tipo === "admin") {
    window.location.href = "http://127.0.0.1:5501/frontend/admin/dashboard.html";
} else {
    window.location.href = "http://127.0.0.1:5501/frontend/cliente/painel.html";
}

    } catch (erro) {
        console.error(erro);
        mensagem.textContent = "Erro ao conectar com o servidor.";
    }
});
