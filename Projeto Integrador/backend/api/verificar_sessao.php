<<<<<<< HEAD

=======
>>>>>>> 838682acd7b4e91407a242ab78be0c4b87a2be4b
<?php

session_start();

<<<<<<< HEAD
// CONFIGURAÇÕES
=======
>>>>>>> 838682acd7b4e91407a242ab78be0c4b87a2be4b
header("Access-Control-Allow-Origin: http://127.0.0.1:5501");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

<<<<<<< HEAD
// REQUISIÇÃO OPTIONS
=======
>>>>>>> 838682acd7b4e91407a242ab78be0c4b87a2be4b
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

<<<<<<< HEAD
// VERIFICAR SE EXISTE USUÁRIO LOGADO
if (
    !isset($_SESSION["usuario_id"]) ||
    !isset($_SESSION["usuario_tipo"])
) {
    echo json_encode([
        "autenticado" => false
=======
if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
    echo json_encode(["erro" => "Método não permitido."]);
    exit;
}

if (!isset($_SESSION["usuario_id"])) {
    http_response_code(401);
    echo json_encode([
        "erro" => "Você precisa fazer login."
>>>>>>> 838682acd7b4e91407a242ab78be0c4b87a2be4b
    ]);
    exit;
}

<<<<<<< HEAD
// RETORNAR DADOS DO USUÁRIO
=======
>>>>>>> 838682acd7b4e91407a242ab78be0c4b87a2be4b
echo json_encode([
    "autenticado" => true,
    "usuario" => [
        "id" => $_SESSION["usuario_id"],
        "nome" => $_SESSION["usuario_nome"],
        "tipo" => $_SESSION["usuario_tipo"]
    ]
]);
