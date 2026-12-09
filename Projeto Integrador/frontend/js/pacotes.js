
const API_PACOTES = "http://127.0.0.1:8000/api/pacotes.php";

const lista = document.getElementById("lista-pacotes");
const mensagem = document.getElementById("mensagem-pacotes");

// PROTEGER TEXTOS EXIBIDOS NO HTML
function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

// CARREGAR TODOS OS PACOTES
async function carregarPacotes() {
    mensagem.textContent = "Carregando pacotes...";
    lista.innerHTML = "";

    try {
        const resposta = await fetch(API_PACOTES);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os pacotes.");
        }

        const resultado = await resposta.json();

        const pacotes = Array.isArray(resultado)
            ? resultado
            : resultado.pacotes || [];

        mostrarPacotes(pacotes);

    } catch (erro) {
        console.error("Erro:", erro);

        mensagem.textContent =
            "Não foi possível carregar os pacotes no momento.";
    }
}

// EXIBIR PACOTES
function mostrarPacotes(pacotes) {
    lista.innerHTML = "";

    if (pacotes.length === 0) {
        mensagem.textContent = "Nenhum pacote disponível no momento.";
        return;
    }

    mensagem.textContent = "";

    pacotes.forEach(pacote => {
        const nome = escaparHTML(pacote.nome);
        const destino = escaparHTML(pacote.destino);
        const descricao = escaparHTML(pacote.descricao);

        const imagem = escaparHTML(
            pacote.imagem ||
            "https://placehold.co/600x400?text=World+Explorer"
        );

        const preco = Number(pacote.preco || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const duracao = escaparHTML(
            pacote.duracao_dias ?? pacote.duracao ?? ""
        );

        const card = document.createElement("article");

        card.className = "card-pacote";

        card.innerHTML = `
            <img
                src="${imagem}"
                alt="${nome}"
                class="imagem-pacote"
                onerror="this.onerror=null; this.src='https://placehold.co/600x400?text=Imagem+indisponivel';"
            >

            <h3>${nome}</h3>

            <p><strong>Destino:</strong> ${destino}</p>

            <p>${descricao}</p>

            <p><strong>Preço:</strong> ${preco}</p>

            <p><strong>Duração:</strong> ${duracao} dias</p>
        `;

        lista.appendChild(card);
    });
}

// INICIAR
carregarPacotes();
