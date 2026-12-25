
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: OPTIONS,GET");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(405);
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

if (!isset($_SESSION["admin"])) {
    http_response_code(401);

    echo json_encode([
        "success" => false,
        "message" => "authentication required"
    ]);

    exit;
}

$admin = $_SESSION["admin"];

$allowedRoles = [
    "BOSS",
    "SUPER_ADMIN",
    "ADMIN"
];

if (!in_array($admin["role"], $allowedRoles, true)) {
    http_response_code(403);

    echo json_encode([
        "success" => false,
        "message" => "access denied"
    ]);

    exit;
}

echo json_encode([
    "success" => true,
    "user" => $admin
], JSON_UNESCAPED_UNICODE);

exit;
