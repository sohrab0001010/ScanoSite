<?php
    $host = "localhost";
    $dbname = "scano_db";
    $username = "root";
    $password = "";

    try {
        $pdo = new PDO(
            "mysql:host=$host;dbname=scano_db;charset=utf8mb4",
            $username,
            $password
        );

        $pdo->setAttribute(
            PDO::ATTR_ERRMODE,
            PDO::ERRMODE_EXCEPTION
        );

    } catch ( PDOException $e) {
        http_response_code(500);
        exit("Database connection faied");
    }
;