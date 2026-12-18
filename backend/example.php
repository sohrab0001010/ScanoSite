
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

// Check received data
if (!is_array($data)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "invalid request data"
    ]);

    exit;
}

// Extract password
$password = (
    is_string($data["password"] ?? null)
) ? $data["password"] : "";

// Extract confirmation password
$confirmPass = (
    is_string($data["confirmPass"] ?? null)
) ? $data["confirmPass"] : "";

// Extract verification code
$rawCode = $data["code"] ?? "";

$code = is_scalar($rawCode)
    ? trim((string)$rawCode)
    : "";

// Extract phone
$phone = (
    is_string($data["phone"] ?? null)
) ? trim($data["phone"]) : "";

// Convert Persian and Arabic digits to English
$code = strtr($code, [
    "۰" => "0", "۱" => "1", "۲" => "2",
    "۳" => "3", "۴" => "4", "۵" => "5",
    "۶" => "6", "۷" => "7", "۸" => "8",
    "۹" => "9",

    "٠" => "0", "١" => "1", "٢" => "2",
    "٣" => "3", "٤" => "4", "٥" => "5",
    "٦" => "6", "٧" => "7", "٨" => "8",
    "٩" => "9"
]);

// Validate phone
if (!preg_match("/^09[0-9]{9}$/", $phone)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "invalid phone number"
    ]);

    exit;
}

// Validate code format
if (!preg_match("/^[0-9]{4}$/", $code)) {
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

    $verification = $stmt->fetch(PDO::FETCH_ASSOC);
    

    // Check verification record
    if (!$verification) {

        $pdo->rollBack();

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "verification code not found or expired"
        ]);

        exit;
    }

    // Verify code
    if (!password_verify($code, $verification["code_hash"])) {

        $pdo->rollBack();

        http_response_code(400);

        echo json_encode([
            "success" => false,
            "message" => "incorrect verification code"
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
        SET password_hash = :password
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

    // Commit transaction
    $pdo->commit();

    echo json_encode([
        "success" => true,
        "message" => "password changed successfully"
    ], JSON_UNESCAPED_UNICODE);

    exit;

} catch (Throwable $error) {

    if (
        isset($pdo) &&
        $pdo instanceof PDO &&
        $pdo->inTransaction()
    ) {
        $pdo->rollBack();
    }

    error_log(
        "change-pass-admin.php: " . $error->getMessage()
    );

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "internal server error",
        "debug" => $error->getMessage()
    ], JSON_UNESCAPED_UNICODE);

    exit;
}