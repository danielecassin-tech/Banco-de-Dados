
<?php

session_start();

// CONFIGURAÇÕES
header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// REQUISIÇÃO OPTIONS
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// VERIFICAR SE EXISTE USUÁRIO LOGADO
if (
    !isset($_SESSION["usuario_id"]) ||
    !isset($_SESSION["usuario_tipo"])
) {
    echo json_encode([
        "autenticado" => false
    ]);
    exit;
}

// RETORNAR DADOS DO USUÁRIO
echo json_encode([
    "autenticado" => true,
    "usuario" => [
        "id" => $_SESSION["usuario_id"],
        "nome" => $_SESSION["usuario_nome"],
        "tipo" => $_SESSION["usuario_tipo"]
    ]
]);
