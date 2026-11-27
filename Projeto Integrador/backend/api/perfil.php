<?php

session_start();

require_once __DIR__ . "/../config/conexao.php";

header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode(["erro" => "Método não permitido."]);
    exit;
}

// VERIFICAR LOGIN
if (!isset($_SESSION["usuario_id"])) {
    http_response_code(401);
    echo json_encode([
        "erro" => "Você precisa fazer login."
    ]);
    exit;
}

try {

    $sql = "SELECT id, nome, email, telefone, tipo
            FROM usuarios
            WHERE id = :id";

    $consulta = $pdo->prepare($sql);

    $consulta->execute([
        ":id" => $_SESSION["usuario_id"]
    ]);

    $usuario = $consulta->fetch(PDO::FETCH_ASSOC);

    if (!$usuario) {
        http_response_code(404);
        echo json_encode([
            "erro" => "Usuário não encontrado."
        ]);
        exit;
    }

    echo json_encode([
        "usuario" => $usuario
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "erro" => "Erro ao consultar os dados do perfil."
    ]);

}
