<?php

session_start();

require_once __DIR__ . "/../config/conexao.php";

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

try {

    // VERIFICAR SE ESTÁ LOGADO
    if (!isset($_SESSION["usuario_id"])) {
        http_response_code(401);

        echo json_encode([
            "mensagem" => "Você precisa estar autenticado."
        ]);

        exit;
    }

    // VERIFICAR SE É ADMINISTRADOR
    if ($_SESSION["usuario_tipo"] !== "admin") {
        http_response_code(403);

        echo json_encode([
            "mensagem" => "Acesso permitido somente ao administrador."
        ]);

        exit;
    }

    // LISTAR CLIENTES
    if ($_SERVER["REQUEST_METHOD"] === "GET") {

        $sql = "SELECT
                    id,
                    nome,
                    email,
                    telefone,
                    criado_em
                FROM usuarios
                WHERE tipo = 'cliente'
                ORDER BY id DESC";

        $consulta = $pdo->query($sql);

        $clientes = $consulta->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "clientes" => $clientes
        ]);

        exit;
    }

    http_response_code(405);

    echo json_encode([
        "mensagem" => "Método não permitido."
    ]);

} catch (PDOException $erro) {

    http_response_code(500);

    echo json_encode([
        "mensagem" => "Erro ao consultar os clientes."
    ]);
}

