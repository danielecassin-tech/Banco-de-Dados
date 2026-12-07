
const API_PACOTES = "http://127.0.0.1:8000/api/pacotes.php";

const listaPacotes = document.getElementById("lista-pacotes-destaque");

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

// CARREGAR PACOTES EM DESTAQUE
async function carregarPacotesDestaque() {

    try {

        const resposta = await fetch(API_PACOTES);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os pacotes.");
        }

        const resultado = await resposta.json();

        const pacotes = Array.isArray(resultado)
            ? resultado
            : resultado.pacotes || [];

        mostrarPacotesDestaque(pacotes);

    } catch (erro) {

        console.error("Erro ao carregar pacotes:", erro);

        listaPacotes.innerHTML = `
            <p>Não foi possível carregar os pacotes no momento.</p>
        `;
    }
}

// EXIBIR PACOTES
function mostrarPacotesDestaque(pacotes) {

    listaPacotes.innerHTML = "";

    if (pacotes.length === 0) {

        listaPacotes.innerHTML = `
            <p>Nenhum pacote em destaque disponível no momento.</p>
        `;

        return;
    }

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

        card.className = "destaque-card";

        card.innerHTML = `
            <img
                src="${imagem}"
                alt="${nome}"
                onerror="this.onerror=null; this.src='https://placehold.co/600x400?text=World+Explorer';"
            >

            <div class="destaque-info">

                <h3>${nome}</h3>

                <p><strong>Destino:</strong> ${destino}</p>

                <p>${descricao}</p>

                <p><strong>Preço:</strong> ${preco}</p>

                <p><strong>Duração:</strong> ${duracao} dias</p>

            </div>
        `;

        listaPacotes.appendChild(card);

    });
}

// INICIAR
carregarPacotesDestaque();
