<?php
session_start();
require 'config.php';

if (!isset($_SESSION['id'])) {
    echo json_encode(['error' => 'Not logged in']);
    exit;
}
$data = json_decode(file_get_contents('php://input'), true);
if ($data === null) {
    echo json_encode(['error' => 'No data received']);
    exit;
}
$house = $conn->real_escape_string($data['house']);
$userId = intval($_SESSION['id']);

// Check if user already has a result
$query = $conn->prepare("SELECT * FROM sorting_results WHERE user_id = ?");
$query->bind_param("i", $userId);
$query->execute();
$result = $query->get_result();

if ($result->num_rows > 0) {
    // Update sorting_results
    $update = $conn->prepare("UPDATE sorting_results SET house = ? WHERE user_id = ?");
    $update->bind_param("si", $house, $userId);
    $update->execute();
} else {
    // Insert into sorting_results
    $insert = $conn->prepare("INSERT INTO sorting_results (user_id, house) VALUES (?, ?)");
    $insert->bind_param("is", $userId, $house);
    $insert->execute();
}

// Always update the users table
$userUpdate = $conn->prepare("UPDATE users SET house = ? WHERE id = ?");
$userUpdate->bind_param("si", $house, $userId);
$userUpdate->execute();

echo json_encode(['success' => true]);
?>