<?php
// Define the $conn variable
require_once('config.php');

// Check if the connection was successful
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

// Define the $userID variable
$userID = $_POST['userID'];

// Check if the user has already sorted a house
$query = "SELECT * FROM sorting_results WHERE user_id = '$userID'";
$result = $conn->query($query);

// Check if the user has already sorted a house
if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $houseName = $row['house'];

    // User has already sorted a house, display a message
    echo "You have already sorted a house! You can't sort again.";
} else {
    // User has not sorted a house, return true
    echo "true";
}

// Close the database connection
$conn->close();
?>