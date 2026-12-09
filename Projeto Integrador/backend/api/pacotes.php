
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

$metodo = $_SERVER["REQUEST_METHOD"];

// VERIFICAR SE O USUÁRIO É ADMINISTRADOR
$ehAdmin = (
    isset($_SESSION["usuario_id"]) &&
    isset($_SESSION["usuario_tipo"]) &&
    $_SESSION["usuario_tipo"] === "admin"
);

// SOMENTE ADMINISTRADORES PODEM ALTERAR PACOTES
if ($metodo !== "GET" && !$ehAdmin) {
    http_response_code(403);
    echo json_encode([
        "erro" => "Acesso permitido somente ao administrador."
    ]);
    exit;
}

try {

    // ==========================================
    // LISTAR PACOTES
    // ==========================================
    if ($metodo === "GET") {

        if ($ehAdmin) {

            // Administrador visualiza todos
            $sql = "SELECT * FROM pacotes ORDER BY id DESC";

        } else {

            // Visitantes visualizam somente destaques
            $sql = "SELECT * FROM pacotes
                    WHERE destaque = TRUE
                    ORDER BY id DESC";
        }

        $consulta = $pdo->query($sql);

        echo json_encode([
            "pacotes" => $consulta->fetchAll(PDO::FETCH_ASSOC)
        ]);
    }

    // ==========================================
    // CADASTRAR PACOTE
    // ==========================================
    elseif ($metodo === "POST") {

        $dados = json_decode(file_get_contents("php://input"), true);

        if (
            !is_array($dados) ||
            empty($dados["nome"]) ||
            empty($dados["destino"]) ||
            empty($dados["descricao"]) ||
            !isset($dados["preco"]) ||
            !isset($dados["duracao_dias"])
        ) {
            http_response_code(400);
            echo json_encode([
                "erro" => "Preencha todos os campos obrigatórios."
            ]);
            exit;
        }

        $sql = "INSERT INTO pacotes
            (nome, descricao, destino, preco, duracao_dias, imagem, destaque)
            VALUES
            (:nome, :descricao, :destino, :preco, :duracao_dias, :imagem, :destaque)
            RETURNING id";

        $consulta = $pdo->prepare($sql);

        $consulta->execute([
            ":nome" => trim($dados["nome"]),
            ":descricao" => trim($dados["descricao"]),
            ":destino" => trim($dados["destino"]),
            ":preco" => $dados["preco"],
            ":duracao_dias" => $dados["duracao_dias"],
            ":imagem" => $dados["imagem"] ?? null,
            ":destaque" => $dados["destaque"] ?? false
        ]);

        http_response_code(201);

        echo json_encode([
            "mensagem" => "Pacote cadastrado com sucesso!",
            "id" => $consulta->fetchColumn()
        ]);
    }

    // ==========================================
    // EDITAR PACOTE
    // ==========================================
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
            empty($dados["destino"]) ||
            empty($dados["descricao"]) ||
            !isset($dados["preco"]) ||
            !isset($dados["duracao_dias"])
        ) {
            http_response_code(400);
            echo json_encode([
                "erro" => "Preencha todos os campos obrigatórios."
            ]);
            exit;
        }

        $sql = "UPDATE pacotes SET
            nome = :nome,
            descricao = :descricao,
            destino = :destino,
            preco = :preco,
            duracao_dias = :duracao_dias,
            imagem = :imagem,
            destaque = :destaque
            WHERE id = :id";

        $consulta = $pdo->prepare($sql);

        $consulta->execute([
            ":nome" => trim($dados["nome"]),
            ":descricao" => trim($dados["descricao"]),
            ":destino" => trim($dados["destino"]),
            ":preco" => $dados["preco"],
            ":duracao_dias" => $dados["duracao_dias"],
            ":imagem" => $dados["imagem"] ?? null,
            ":destaque" => $dados["destaque"] ?? false,
            ":id" => $id
        ]);

        if ($consulta->rowCount() === 0) {

            $verifica = $pdo->prepare(
                "SELECT id FROM pacotes WHERE id = :id"
            );

            $verifica->execute([":id" => $id]);

            if (!$verifica->fetch()) {
                http_response_code(404);
                echo json_encode([
                    "erro" => "Pacote não encontrado."
                ]);
                exit;
            }
        }

        echo json_encode([
            "mensagem" => "Pacote atualizado com sucesso!"
        ]);
    }

    // ==========================================
    // EXCLUIR PACOTE
    // ==========================================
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
            "DELETE FROM pacotes WHERE id = :id"
        );

        $consulta->execute([":id" => $id]);

        if ($consulta->rowCount() === 0) {
            http_response_code(404);
            echo json_encode([
                "erro" => "Pacote não encontrado."
            ]);
            exit;
        }

        echo json_encode([
            "mensagem" => "Pacote excluído com sucesso!"
        ]);
    }

    // ==========================================
    // MÉTODO NÃO PERMITIDO
    // ==========================================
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
