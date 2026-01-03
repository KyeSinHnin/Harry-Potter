<?php
echo "DEBUG: Running register.php<br>";
require 'config.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = trim($_POST['username']);
    $email    = trim($_POST['email']);
    $password = $_POST['password'];

    $checkUsername = $conn->prepare("SELECT id FROM users WHERE username = ?");
    $checkUsername->bind_param("s", $username);
    $checkUsername->execute();
    $checkUsername->store_result();

    $checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $checkEmail->bind_param("s", $email);
    $checkEmail->execute();
    $checkEmail->store_result();

    if ($checkUsername->num_rows > 0) {
        header("Location: index.php?signup=userNameExist");
    } elseif ($checkEmail->num_rows > 0) {
        header("Location: index.php?signup=emailExist");
    } else {
        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $stmt = $conn->prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $username, $email, $passwordHash);
        

        if ($stmt->execute()) {
            header("Location: index.php?signup=success");
            session_start();
            // After inserting new user, get their ID:
            $_SESSION['id'] = $conn->insert_id; // if using mysqli and auto-increment
            $_SESSION['username'] = $username;
            exit();

        } else {
            header("Location: index.php?signup=error");
            exit();
        }
    }
}
?>
