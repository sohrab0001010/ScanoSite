<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);

    exit;
}

session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "secure" => false,
    "httponly" => true,
    "samesite" => "Lax"
]);



session_start();

$admin = $_SESSION["admin"] ?? null;

if (!is_array($admin) || !isset($admin["role"])) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "information not received"
    ]);

    exit;
}

$allowedrole = ["BOSS", "SUPER_ADMIN", "ADMIN"];

if (!in_array($admin["role"], $allowedrole, true)) {
    http_response_code(403);

    echo json_encode([
        "success" => false,
        "message" => "you are not an admin"
    ]);

    exit;
}

echo json_encode([
    "success" => true,
    "user" => $admin
], JSON_UNESCAPED_UNICODE);

exit;