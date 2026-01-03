<?php
// Database connection settings
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "harrypotter";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get email and password from form
$email = $_POST['email'];
$password = $_POST['password'];

// Query database to check email and password
$sql = "SELECT * FROM users WHERE email = '$email'";
$result = $conn->query($sql);

// Check if user exists
if ($result->num_rows > 0) {
    // Get user data
    $row = $result->fetch_assoc();
    $stored_hash = $row['password_hash'];
    $verified = crypt($password, $stored_hash) === $stored_hash;
    $username = $row['username'];
   // Verify password
    if ($verified) {
        // Get username
        $username = $row['username'];

        // Set session variables
       session_start();
        $_SESSION['id'] = $row['id'];       // user id from database
        $_SESSION['username'] = $row['username'];
        // Redirect to index.php
        header("Location: index.php");
        exit;
    } else {
        // Display error message
        header("Location: index.php?login=Invalid");
    }
} else {
    // Display error message
    header("Location: index.php?login=Invalid");
}
$conn->close();
?>