
<?php

session_start();

require_once __DIR__ . "/../config/conexao.php";

// CONFIGURAÇÕES
header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// REQUISIÇÃO OPTIONS
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// ACEITAR SOMENTE PUT
if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    http_response_code(405);
    echo json_encode(["erro" => "Método não permitido."]);
    exit;
}

// VERIFICAR LOGIN
if (!isset($_SESSION["usuario_id"])) {
    http_response_code(401);
    echo json_encode(["erro" => "Você precisa fazer login."]);
    exit;
}

try {

    $dados = json_decode(file_get_contents("php://input"), true);

    if (!is_array($dados)) {
        http_response_code(400);
        echo json_encode(["erro" => "Dados inválidos."]);
        exit;
    }

    $nome = trim($dados["nome"] ?? "");
    $email = trim($dados["email"] ?? "");
    $telefone = trim($dados["telefone"] ?? "");

    if ($nome === "" || $email === "") {
        http_response_code(400);
        echo json_encode([
            "erro" => "Nome e e-mail são obrigatórios."
        ]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["erro" => "E-mail inválido."]);
        exit;
    }

    $sql = "UPDATE usuarios
            SET nome = :nome,
                email = :email,
                telefone = :telefone
            WHERE id = :id
            RETURNING id, nome, email, telefone, tipo";

    $consulta = $pdo->prepare($sql);

    $consulta->execute([
        ":nome" => $nome,
        ":email" => $email,
        ":telefone" => $telefone,
        ":id" => $_SESSION["usuario_id"]
    ]);

    $usuario = $consulta->fetch(PDO::FETCH_ASSOC);

    if (!$usuario) {
        http_response_code(404);
        echo json_encode(["erro" => "Usuário não encontrado."]);
        exit;
    }

    // ATUALIZAR NOME NA SESSÃO
    $_SESSION["usuario_nome"] = $nome;

    $_SESSION["usuario_email"] = $email;

    echo json_encode([
        "mensagem" => "Perfil atualizado com sucesso!",
        "usuario" => $usuario
    ]);

} catch (PDOException $e) {

    if ($e->getCode() === "23505") {
        http_response_code(409);
        echo json_encode([
            "erro" => "Este e-mail já está cadastrado."
        ]);
        exit;
    }

    http_response_code(500);
    echo json_encode([
        "erro" => "Erro ao atualizar o perfil."
    ]);
}
