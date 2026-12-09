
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

// PERMITIR SOMENTE GET
if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode([
        "mensagem" => "Método não permitido."
    ]);
    exit;
}

// VERIFICAR AUTENTICAÇÃO
if (
    !isset($_SESSION["usuario_id"]) ||
    !isset($_SESSION["usuario_tipo"])
) {
    http_response_code(401);
    echo json_encode([
        "mensagem" => "Faça login para continuar."
    ]);
    exit;
}

// VERIFICAR SE É ADMINISTRADOR
if ($_SESSION["usuario_tipo"] !== "admin") {
    http_response_code(403);
    echo json_encode([
        "mensagem" => "Acesso permitido somente para administradores."
    ]);
    exit;
}

// CONEXÃO COM O BANCO
require_once __DIR__ . "/../config/conexao.php";

try {

    $sql = "SELECT
                id,
                nome,
                email,
                telefone,
                criado_em
            FROM usuarios
            WHERE tipo = 'cliente'
            ORDER BY id DESC";

    $consulta = $pdo->prepare($sql);
    $consulta->execute();

    $clientes = $consulta->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "sucesso" => true,
        "clientes" => $clientes
    ]);

} catch (PDOException $erro) {

    http_response_code(500);

    echo json_encode([
        "mensagem" => "Erro ao consultar os clientes."
    ]);

}

