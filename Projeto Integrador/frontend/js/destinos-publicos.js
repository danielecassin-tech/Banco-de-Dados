
const API = "http://localhost:8000/api/destinos.php";

const lista = document.getElementById("lista-destinos");
const pesquisa = document.getElementById("pesquisa");

let destinos = [];

// CARREGAR DESTINOS
async function carregarDestinos() {

    try {

        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar destinos.");
        }

        destinos = await resposta.json();

        mostrarDestinos(destinos);

    } catch (erro) {

        console.error(erro);

        lista.innerHTML = `
            <p>Não foi possível carregar os destinos.
            Tente novamente mais tarde.</p>
        `;

    }

}

// MOSTRAR DESTINOS
function mostrarDestinos(dados) {

    lista.innerHTML = "";

    if (dados.length === 0) {

        lista.innerHTML = `
            <p>Nenhum destino encontrado.</p>
        `;

        return;
    }

    dados.forEach(destino => {

        const card = document.createElement("div");

        card.classList.add("card-destino");

        const imagem = destino.imagem || "imagens/image.png";

        card.innerHTML = `
            <img
                src="${imagem}"
                alt="${destino.nome}"
                onerror="this.src='imagens/image.png'"
            >

            <div class="card-destino-conteudo">

                <h3>${destino.nome}</h3>

                <p>
                    ${destino.cidade}, ${destino.pais}
                </p>

                <p>${destino.descricao || ""}</p>

                <p>
                    <strong>Tipo:</strong>
                    ${destino.tipo || "Não informado"}
                </p>

                <p>
                    <strong>Preço médio:</strong>
                    ${
                        destino.preco_medio
                            ? Number(destino.preco_medio).toLocaleString(
                                "pt-BR",
                                {
                                    style: "currency",
                                    currency: "BRL"
                                }
                            )
                            : "Consulte"
                    }
                </p>

            </div>
        `;

        lista.appendChild(card);

    });

}

// PESQUISAR DESTINOS
pesquisa.addEventListener("input", () => {

    const termo = pesquisa.value.toLowerCase().trim();

    const filtrados = destinos.filter(destino => {

        return (
            destino.nome.toLowerCase().includes(termo) ||
            destino.pais.toLowerCase().includes(termo) ||
            destino.cidade.toLowerCase().includes(termo)
        );

    });

    mostrarDestinos(filtrados);

});

// INICIAR
carregarDestinos();
