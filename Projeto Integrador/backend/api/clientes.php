
<?php

session_start();

header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode(["mensagem" => "Método não permitido."]);
    exit;
}

// Verificar autenticação
if (!isset($_SESSION["usuario_id"])) {
    http_response_code(401);
    echo json_encode(["mensagem" => "Faça login para continuar."]);
    exit;
}

// Verificar se é administrador
if ($_SESSION["usuario_tipo"] !== "admin") {
    http_response_code(403);
    echo json_encode(["mensagem" => "Acesso permitido somente para administradores."]);
    exit;
}

require_once "../config/conexao.php";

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

