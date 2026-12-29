
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: OPTIONS,POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");

session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "secure" => false,
    "httponly" => true,
    "samesite" => "Lax"
]);

session_start();

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$identifier = trim(
    is_array($data) && is_string($data["identifier"] ?? null)
    ? $data["identifier"]
    : ""
);

$password = is_array($data) && is_string($data["password"] ?? null)
    ? $data["password"]
    : "";

if ($identifier === "" || $password === "") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "please fill all fields"
    ]);
    exit;
}

require_once "../../config/database.php";

try {

    $stmt = $pdo->prepare(
        "SELECT id, username, phone, password_hash, role
         FROM users
         WHERE (username = :identifier OR phone = :identifier)
         LIMIT 1"
    );

    $stmt->execute([
        "identifier" => $identifier
    ]);

    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (
        !$user ||
        !password_verify($password, $user["password_hash"]) ||
        !in_array($user["role"], ["BOSS", "SUPER_ADMIN", "ADMIN"], true)
    ) {
        http_response_code(403);

        echo json_encode([
            "success" => false,
            "message" => "username or password is incorrect"
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    session_regenerate_id(true);

    $_SESSION["admin"] = [
        "id" => (int) $user["id"],
        "username" => $user["username"],
        "role" => $user["role"]
    ];

    echo json_encode([
        "success" => true,
        "message" => "login successful",
        "user" => [
            "id" => $user["id"],
            "username" => $user["username"],
            "phone" => $user["phone"],
            "role" => $user["role"]
        ]
    ], JSON_UNESCAPED_UNICODE);

    exit;

} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "database error"
    ], JSON_UNESCAPED_UNICODE);
}
