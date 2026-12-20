<?php


header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS,POST");
header("Access-Control-Allow-Headers: Content-Type");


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


$data = json_decode(file_get_contents('php://input'),true);


$username = trim(
    is_array($data) && is_string($data["username"] ?? null)
    ? $data["username"]
    : ""
);

$password = trim(
    is_array($data) && is_string($data["password"] ?? null)
    ? $data["password"]
    : ""
);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ? $data["phone"]
    : ""
);


if (!preg_match('/^09\d{9}$/',$phone)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "phone number is not valid"
    ]);
    exit;
}

if (strlen($password) < 8) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "the password must be at least 8 characters long"
    ]);
    exit;
}

if ()