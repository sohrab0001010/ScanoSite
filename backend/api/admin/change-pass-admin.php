
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS, POST");
header("Access-Control-Allow-Headers: Content-Type");

// Handle OPTIONS request
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// Check request method
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);

    exit;
}

// Receive JSON data
$data = json_decode(file_get_contents("php://input"), true);

// Extract values
$password = (
    is_array($data) && is_string($data["password"] ?? null)
) ? $data["password"] : "";

$confirmPass = (
    is_array($data) && is_string($data["confirmPass"] ?? null)
) ? $data["confirmPass"] : "";

$code = trim(
    is_array($data) && is_string($data["code"] ?? null)
    ? $data["code"]
    : ""
);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ? $data["phone"]
    : ""
);


// Validate phone
if (!preg_match("/^09\d{9}$/", $phone)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "invalid phone number"
    ]);

    exit;
}


// Validate code format
if (!preg_match("/^\d{4}$/", $code)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "invalid code format"
    ]);

    exit;
}


// Validate password length
if (strlen($password) < 8) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "password must be at least 8 characters long"
    ]);

    exit;
}


// Check password whitespace
if (preg_match("/\s/", $password)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "password must not contain whitespace"
    ]);

    exit;
}


// Check password confirmation
if ($password !== $confirmPass) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "passwords do not match"
    ]);

    exit;
}


// Connect database
require_once "../../config/database.php";


try {

    // Start transaction
    $pdo->beginTransaction();


    // Find user and lock verification record
    $stmt = $pdo->prepare(
        "SELECT
            users.id AS user_id,
            admin_verification_codes.id AS verification_id,
            admin_verification_codes.code_hash
        FROM users
        INNER JOIN admin_verification_codes
            ON users.id = admin_verification_codes.user_id
        WHERE users.phone = :phone
        AND users.role IN ('BOSS', 'SUPER_ADMIN', 'ADMIN')
        AND admin_verification_codes.expires_at > UTC_TIMESTAMP()
        ORDER BY admin_verification_codes.created_at DESC
        LIMIT 1
        FOR UPDATE"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $verification = $stmt->fetch();


    // Verify code
    if (
        !$verification ||
        !password_verify($code, $verification["code_hash"])
    ) {

        $pdo->rollBack();

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "invalid or expired code"
        ]);

        exit;
    }


    // Hash new password
    $newPasswordHash = password_hash(
        $password,
        PASSWORD_DEFAULT
    );


    // Update user password
    $stmt = $pdo->prepare(
        "UPDATE users
         SET password = :password
         WHERE id = :user_id"
    );

    $stmt->execute([
        "password" => $newPasswordHash,
        "user_id" => $verification["user_id"]
    ]);


    // Delete used verification code
    $stmt = $pdo->prepare(
        "DELETE FROM admin_verification_codes
         WHERE id = :id"
    );

    $stmt->execute([
        "id" => $verification["verification_id"]
    ]);


    // Save changes
    $pdo->commit();


    echo json_encode([
        "success" => true,
        "message" => "password changed successfully"
    ], JSON_UNESCAPED_UNICODE);

    exit;


} catch (PDOException $error) {

    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "internal server error"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}
