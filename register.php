<?php

header("Content-Type: application/json");

require "koneksi.php";

$username = $_POST["username"] ?? "";
$email = $_POST["email"] ?? "";
$password = $_POST["password"] ?? "";

if ($username === "" || $email === "" || $password === "") {
    echo json_encode([
        "success" => false,
        "message" => "Semua kolom wajib diisi."
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Email tidak valid."
    ]);
    exit;
}

if (strlen($password) < 6) {
    echo json_encode([
        "success" => false,
        "message" => "Password minimal 6 karakter."
    ]);
    exit;
}

$check = mysqli_prepare(
    $conn,
    "SELECT id FROM users WHERE username = ? OR email = ?"
);

mysqli_stmt_bind_param($check, "ss", $username, $email);
mysqli_stmt_execute($check);

$result = mysqli_stmt_get_result($check);

if (mysqli_num_rows($result) > 0) {
    echo json_encode([
        "success" => false,
        "message" => "Username atau email sudah digunakan."
    ]);
    exit;
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

$query = mysqli_prepare(
    $conn,
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
);

mysqli_stmt_bind_param(
    $query,
    "sss",
    $username,
    $email,
    $hashedPassword
);

if (mysqli_stmt_execute($query)) {

    echo json_encode([
        "success" => true,
        "message" => "Akun berhasil dibuat!"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Gagal membuat akun."
    ]);
}