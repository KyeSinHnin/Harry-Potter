<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/png" href="images/harry1.png"/>
    <title>Harry Quidditch Game</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=arrow_back" />

    <link rel="stylesheet" href="index.css">
    <script src="script.js" defer></script>
</head>
<body>
    <a href="../index.php" class="magic-button"><span class="material-symbols-outlined">arrow_back</span></a>
    <div class="background"></div>
    <img src="images/harry1.png" alt="harry-img" class="harry" id="harry-1">
    <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExanZlMmx2OTBqNmt5OWNuMjF2bzdsMHRsNTA4cDZjbmh1d3psbDIxMSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/XMasZzurdLwATHAS3N/giphy.gif" class="snitch" id="snitch">

    <div class="message">
        Enter To Start Game <p><span style="color: red;">&uarr;</span> ArrowUp to Control</p>
    </div>
    <div class="leaderboard none" id="leaderboard">
        <h2>Leaderboard</h2>
        <ol class="leaderboard-list">
            <!-- Leaderboard entries will be populated here -->
             <?php 
                session_start();
                require '../config.php'; // adjust path
                $result = $conn->query("SELECT username, house, high_score FROM users ORDER BY high_score DESC LIMIT 5");
                while ($row = $result->fetch_assoc()) {
                    $house = $row['house'] ?: "No House"; // fallback
                    echo "<li>{$row['username']} ({$house}) - {$row['high_score']}</li>";
                }
                $conn->close();
             ?>
        </ol>
    </div>
    <button class="leader-button" id="leader-button" onclick="leaderboardHandler()">Show Leaderboard</button>
    <div class="highestScore">
        <span>Highest Score:</span>
        <span>
            <?php 
                $userId = $_SESSION['id'];
                if ($userId) {
                    require '../config.php'; // adjust path
                    $stmt = $conn->prepare("SELECT high_score FROM users WHERE id = ?");
                    $stmt->bind_param("i", $userId);
                    $stmt->execute();
                    $stmt->bind_result($highScore);
                    $stmt->fetch();
                    echo $highScore !== null ? $highScore : '0';
                    $stmt->close();
                    $conn->close();
                } else {
                    echo "0";
                }
            ?>
        </span>
    </div>
    <div class="score">
        <span class="score_title"></span>
        <span class="score_val"></span>
    </div>
    
    <?php
        $userId = $_SESSION['id'];    
        if (!$userId) {
            die("❌ Not logged in");
        }
         
        require '../config.php'; // adjust path

        $userId = $_SESSION['id'] ?? null;
        $newScore = $_POST['score'] ?? 0;

        if (!$userId || $newScore === null) {
            die("❌ Missing data");
        }
        // Update high score if new score is greater
        $stmt = $conn->prepare("UPDATE users SET high_score = GREATEST(high_score, ?) WHERE id = ?");
        $stmt->bind_param("ii", $newScore, $userId);
        $stmt->execute();

        $stmt->close();
        $conn->close();

    ?>

</body>
</html>