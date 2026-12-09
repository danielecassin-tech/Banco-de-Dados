
<?php

session_start();

require_once __DIR__ . "/../config/conexao.php";

header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// IMAGENS PADRÃO
function imagemPadrao($nome) {

    $nome = strtolower($nome);

    if (strpos($nome, "copacabana") !== false) {
        return "http://127.0.0.1:5500/frontend/imagens/Rio%20de%20Janeiro.jpg";
    }

    if (strpos($nome, "torre eiffel") !== false) {
        return "http://127.0.0.1:5501/frontend/imagens/paris.jpg";
    }

    if (strpos($nome, "disney") !== false) {
        return "http://127.0.0.1:5500/frontend/imagens/disney.jpg";
    }

    return "http://127.0.0.1:5500/frontend/imagens/image.png";
}

$metodo = $_SERVER["REQUEST_METHOD"];

// VERIFICAR PERMISSÃO DE ADMINISTRADOR
if (in_array($metodo, ["POST", "PUT", "DELETE"])) {

    if (
        !isset($_SESSION["usuario_id"]) ||
        !isset($_SESSION["usuario_tipo"]) ||
        $_SESSION["usuario_tipo"] !== "admin"
    ) {
        http_response_code(403);

        echo json_encode([
            "erro" => "Acesso negado. Somente administradores podem alterar destinos."
        ]);

        exit;
    }
}

try {

    // LISTAR DESTINOS
    if ($metodo === "GET") {

        $consulta = $pdo->query(
            "SELECT * FROM destinos ORDER BY id"
        );

        $destinos = $consulta->fetchAll(PDO::FETCH_ASSOC);

        foreach ($destinos as &$destino) {
            if (empty($destino["imagem"])) {
                $destino["imagem"] = imagemPadrao($destino["nome"]);
            }
        }

        unset($destino);

        echo json_encode($destinos);
    }

    // CADASTRAR DESTINO
    elseif ($metodo === "POST") {

        $dados = json_decode(file_get_contents("php://input"), true);

        if (
            !is_array($dados) ||
            empty($dados["nome"]) ||
            empty($dados["pais"]) ||
            empty($dados["cidade"])
        ) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Nome, país e cidade são obrigatórios."
            ]);

            exit;
        }

        $imagem = trim($dados["imagem"] ?? "");

        if ($imagem === "") {
            $imagem = imagemPadrao($dados["nome"]);
        }

        if ($imagem !== "" && !filter_var($imagem, FILTER_VALIDATE_URL)) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Informe um link válido para a imagem."
            ]);

            exit;
        }

        $sql = "INSERT INTO destinos
        (nome, pais, cidade, descricao, tipo, preco_medio, imagem)
        VALUES
        (:nome, :pais, :cidade, :descricao, :tipo, :preco_medio, :imagem)
        RETURNING id";

        $consulta = $pdo->prepare($sql);

        $consulta->execute([
            ":nome" => $dados["nome"],
            ":pais" => $dados["pais"],
            ":cidade" => $dados["cidade"],
            ":descricao" => $dados["descricao"] ?? null,
            ":tipo" => $dados["tipo"] ?? null,
            ":preco_medio" => $dados["preco_medio"] ?? null,
            ":imagem" => $imagem
        ]);

        http_response_code(201);

        echo json_encode([
            "mensagem" => "Destino cadastrado com sucesso!",
            "id" => $consulta->fetchColumn()
        ]);
    }

    // EDITAR DESTINO
    elseif ($metodo === "PUT") {

        $id = $_GET["id"] ?? null;

        if (!$id || !filter_var($id, FILTER_VALIDATE_INT)) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Informe um ID válido."
            ]);

            exit;
        }

        $dados = json_decode(file_get_contents("php://input"), true);

        if (
            !is_array($dados) ||
            empty($dados["nome"]) ||
            empty($dados["pais"]) ||
            empty($dados["cidade"])
        ) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Nome, país e cidade são obrigatórios."
            ]);

            exit;
        }

        $imagem = trim($dados["imagem"] ?? "");

        if ($imagem === "") {
            $imagem = imagemPadrao($dados["nome"]);
        }

        if ($imagem !== "" && !filter_var($imagem, FILTER_VALIDATE_URL)) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Informe um link válido para a imagem."
            ]);

            exit;
        }

        $sql = "UPDATE destinos SET
            nome = :nome,
            pais = :pais,
            cidade = :cidade,
            descricao = :descricao,
            tipo = :tipo,
            preco_medio = :preco_medio,
            imagem = :imagem
            WHERE id = :id";

        $consulta = $pdo->prepare($sql);

        $consulta->execute([
            ":nome" => $dados["nome"],
            ":pais" => $dados["pais"],
            ":cidade" => $dados["cidade"],
            ":descricao" => $dados["descricao"] ?? null,
            ":tipo" => $dados["tipo"] ?? null,
            ":preco_medio" => $dados["preco_medio"] ?? null,
            ":imagem" => $imagem,
            ":id" => $id
        ]);

        $verifica = $pdo->prepare(
            "SELECT id FROM destinos WHERE id = :id"
        );

        $verifica->execute([":id" => $id]);

        if (!$verifica->fetch()) {
            http_response_code(404);

            echo json_encode([
                "erro" => "Destino não encontrado."
            ]);

            exit;
        }

        echo json_encode([
            "mensagem" => "Destino atualizado com sucesso!"
        ]);
    }

    // EXCLUIR DESTINO
    elseif ($metodo === "DELETE") {

        $id = $_GET["id"] ?? null;

        if (!$id || !filter_var($id, FILTER_VALIDATE_INT)) {
            http_response_code(400);

            echo json_encode([
                "erro" => "Informe um ID válido."
            ]);

            exit;
        }

        $consulta = $pdo->prepare(
            "DELETE FROM destinos WHERE id = :id"
        );

        $consulta->execute([
            ":id" => $id
        ]);

        if ($consulta->rowCount() === 0) {
            http_response_code(404);

            echo json_encode([
                "erro" => "Destino não encontrado."
            ]);

            exit;
        }

        echo json_encode([
            "mensagem" => "Destino excluído com sucesso!"
        ]);
    }

    else {
        http_response_code(405);

        echo json_encode([
            "erro" => "Método não permitido."
        ]);
    }

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "erro" => "Erro ao executar operação no banco de dados."
    ]);
}
