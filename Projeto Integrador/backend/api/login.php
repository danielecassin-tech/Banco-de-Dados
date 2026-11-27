
<?php

session_start();

require_once __DIR__ . "/../config/conexao.php";

// CONFIGURAÇÕES
header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// REQUISIÇÃO OPTIONS
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// ACEITAR SOMENTE POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["erro" => "Método não permitido."]);
    exit;
}

try {

    $dados = json_decode(file_get_contents("php://input"), true);

    if (!is_array($dados)) {
        http_response_code(400);
        echo json_encode(["erro" => "Dados inválidos."]);
        exit;
    }

    $email = trim($dados["email"] ?? "");
    $senha = $dados["senha"] ?? "";

    if (empty($email) || empty($senha)) {
        http_response_code(400);
        echo json_encode(["erro" => "Informe o e-mail e a senha."]);
        exit;
    }

    // BUSCAR USUÁRIO
    $sql = "SELECT id, nome, email, senha, tipo
            FROM usuarios
            WHERE email = :email";

    $consulta = $pdo->prepare($sql);
    $consulta->execute([":email" => $email]);

    $usuario = $consulta->fetch(PDO::FETCH_ASSOC);

    // VERIFICAR SENHA
    if (!$usuario || !password_verify($senha, $usuario["senha"])) {
        http_response_code(401);
        echo json_encode(["erro" => "E-mail ou senha incorretos."]);
        exit;
    }

    // CRIAR SESSÃO
    session_regenerate_id(true);

    $_SESSION["usuario_id"] = $usuario["id"];
    $_SESSION["usuario_nome"] = $usuario["nome"];
    $_SESSION["usuario_tipo"] = $usuario["tipo"];

    echo json_encode([
        "mensagem" => "Login realizado com sucesso!",
        "usuario" => [
            "id" => $usuario["id"],
            "nome" => $usuario["nome"],
            "email" => $usuario["email"],
            "tipo" => $usuario["tipo"]
        ]
    ]);

} catch (PDOException $e) {

    http_response_code(500);
    echo json_encode(["erro" => "Erro ao realizar login."]);

}
