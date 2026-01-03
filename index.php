<?php
session_start();
require 'config.php';
if (isset($_SESSION['id'])) {
    // User is logged in, display username
    $username = $_SESSION['username'];
    $user_id = $_SESSION['id'];
    echo "<p>Welcome, $username!</p>";
    echo "<a href='logout.php'>Logout</a>";
    echo "console.log('User ID: ' + $user_id);";
    echo "User ID: " . $user_id . "<br>";
    echo "Username: " . $username . "<br>";
} else {
    // User is not logged in, display login and signup links
    echo "<a href='login.php'>Login</a> | <a href='signup.php'>Signup</a>";
}
// Get the user's house
$shouldHideSortingBanner = false;
if (isset($_SESSION['username'])) {
    $query = "SELECT * FROM sorting_results WHERE user_id = '$user_id'";
    $result = $conn->query($query);
    $row = $result->fetch_assoc();

    // Check if the user has a house
    if ($row) {
        $house = strtolower($row['house']);
        $_SESSION['house'] = $house;
        // Define the CSS classes for each house
        $houseClasses = array(
            'gryffindor' => 'gryffindor',
            'slytherin' => 'slytherin',
            'ravenclaw' => 'ravenclaw',
            'hufflepuff' => 'hufflepuff'
        );

        // Get the CSS class for the user's house
        $houseClass = $houseClasses[$house] ?? 'default'; // Use the ?? operator to provide a default value
        $shouldHideSortingBanner = true;
    }
} else {
    // Display a message for non-logged in users
    echo 'Please log in to view your house.';
}
$showEnvelope = false;
if (isset($_SESSION['username']) && !isset($_SESSION['envelope_shown'])) {
    $showEnvelope = true;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hogwarts - School of Witchcraft and Wizardry</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Cinzel:wght@400..900&family=Great+Vibes&family=Mea+Culpa&family=Meow+Script&family=Monsieur+La+Doulaise&family=PT+Sans+Narrow:wght@400;700&family=Pacifico&family=Padauk:wght@400;700&family=Poetsen+One&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
    <link rel="icon" type="image/png" href="./pic/hp.png">
    
    <link rel="stylesheet" href="index.css">
</head>
<body>
    <!-- Magical particles -->
    <div class="particles" id="particles"></div>

    <!-- Header --> 
    <header>
        <nav class="nav">
            <div class="logo">HOGWARTS</div>
            <div>
            <ul class="nav-links" id="navLinks">
                <li><a href="#home">Home</a></li>
                <li><a href="#characters">Characters</a></li>
                <li><a href="#houses">Houses</a></li>
                <li id="loginNav"><a href="#" onclick="showLoginForm()">Login</a></li>
                <li id="signupNav"><a href="#" onclick="showSignupForm()">Sign Up</a></li>
                <li id="username" class="username <?php echo $houseClass; ?>"></li>
                <!-- Username and logout will be injected here -->
            </ul>
            </div>
        </nav>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="hero-content">
            <h1>Welcome to Hogwarts</h1>
            <p>Discover the magic within you at the most prestigious school of witchcraft and wizardry. Your journey into the extraordinary begins here.</p>
            <a href="#sorting-banner" class="magic-button">Begin Your Journey</a>
        </div>
    </section>

    <!-- Sorting Hat Banner -->
    <section class="sorting-banner" id="sorting-banner">
        <div class="sorting-content">
            <div class="sorting-text">
                <h2>🎓 The Sorting Hat Awaits</h2>
                <p>Let the ancient magic of the Sorting Hat determine your true house. Answer mystical questions and discover where you truly belong at Hogwarts.</p>
                <a onclick="requireLogin('pphouseSorting.php')" id="sorting-button" class="sorting-button">
                    Take the Sorting Quiz
                </a>
            </div>
            <div class="sorting-hat"> 
                <img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTdkZWd1NDRiNDdzamo4aTByMG0zdXB1NmJpNXYzaXJlcXlrdDN5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/9EnuwMN4qxFoDfnJam/giphy.gif" style="width:400px;" alt="">
                <!-- <img src="https://www.pngmart.com/files/12/Sorting-Hat-PNG-Transparent.png" alt="" style="width:400px"> -->
            </div>
        </div>
    </section>
    <!-- House Trait -->
    <section class="trait-banner none" id="house-trait">
        <div class="sorting-content">
            <div class="sorting-text">
                <h2>Learn About Your House</h2>
                <p>Discover the unique traits and values that define your house at Hogwarts.</p>
                <a href="Traits.html?house=<?php echo $house; ?>" id="house-traitBtn" class="sorting-button">
                    View Your House Traits
                </a>
            </div>
            <div class=""> 
                <?php if ($house == "gryffindor") echo '<img src="https://pa1.aminoapps.com/6240/12a4dc2773fa4f21bb1cdfae51137a43b02ee120_hq.gif" alt="" style="width:500px">';?>
                
                <?php if ($house == "slytherin") echo '<img src="https://pa1.aminoapps.com/6355/7b0afeb7d6357b082630daac26c57f1e8b3e4072_hq.gif" alt="" style="width:500px">';?>
                
                <?php if ($house == "hufflepuff") echo '<img src="https://i.pinimg.com/originals/17/e7/d2/17e7d28f5cb557941efd3807220229de.gif" alt="" style="width:500px">';?>
                
                <?php if ($house == "ravenclaw") echo '<img src="https://i.pinimg.com/originals/b2/ba/70/b2ba7038304113f7b40bf66a9c38ecb4.gif" alt="" style="width:500px">';?>
            </div>
        </div>
    </section>
    <!-- Game Section -->
    <section class="game-banner">
        <div>
            <video src="./pic/Harry Quidditch Game.mp4" autoplay loop muted></video>
            <div class="game-content sorting-text">
                <h2>Harry Quidditch Game</h2>
                <p>Test your skills in the Harry Potter Quidditch Game!</p>
                <a onclick="requireLogin('./Harry-Quidditch-Game/index.php')" class="sorting-button">
                    Play Now
                </a>
            </div>
        </div>
    </section>

    <section class="MovieAndBook-banner" id="MovieAndBook">
        <div style="text-align:center;" class="sorting-text">
            <h2>Enter the Wizarding World</h2>
            <p>Explore the world of Harry Potter through the eyes of the characters.</p>
            <a href="mvb.html" class="magic-button">Watch Movies and Read Books</a>
        </div>
        <div>
            <img src="./pic/owl.png" alt="">
        </div>
    </section>


    <section class="characters-banner" id="characters">
        <div class="image-blurred-edge">
        </div>
        <div style="text-align:center;">
            <h2>Characters</h2>
            <p>Explore the world of Harry Potter through the eyes of the characters.</p>
            <a href="ver1.html" class="magic-button">Learn About Characters</a>
        </div>
    </section>

     <!-- Houses Section -->
    <section class="houses" id="houses">
        <h2>Legacy of Hogwart's Houses</h2>
        <div class="houses-container">
            <div class="house-banner gryffindor-banner">
                <div class="house-content">
                    <h3>Gryffindor</h3>
                    <p>Where dwell the brave at heart. Their daring, nerve, and chivalry set Gryffindors apart. Home to the courageous and bold, where friendship and valor reign supreme.</p>
                    <a href="house.html?name=gryffindor" class="magic-button">Read More</a>
                </div>
                <div class="house-crest">
                    <img src="./pic/house/gryfinndor.png" alt="" style="height: 150px;margin-top: 20px;">
                </div>
            </div>
            
            <div class="house-banner ravenclaw-banner">
                <div class="house-content">
                    <h3>Ravenclaw</h3>
                    <p>Where those of wit and learning will always find their kind. Intelligence and wisdom valued most. A sanctuary for the curious minds and creative souls.</p>
                    <a href="house.html?name=ravenclaw" class="magic-button">Read More</a>
                </div>
                <div class="house-crest">
                    <img src="./pic/house/ravenclaw.png" alt="" style="height: 150px;margin-top: 20px;">
                </div>
            </div>
            
            <div class="house-banner hufflepuff-banner">
                <div class="house-content">
                    <h3>Hufflepuff</h3>
                    <p>Where they are just and loyal. Patient Hufflepuffs are true and unafraid of toil. The house of dedication, hard work, and unwavering friendship.</p>
                    <a href="house.html?name=hufflepuff" class="magic-button">Read More</a>
                </div>
                <div class="house-crest">
                    <img src="./pic/house/hufflepuff.png" alt="" style="height: 150px;margin-top: 20px;">
                </div>
            </div>
            
            <div class="house-banner slytherin-banner">
                <div class="house-content">
                    <h3>Slytherin</h3>
                    <p>Where you'll make your real friends. Cunning folk use any means to achieve their ends. The house of ambition, leadership, and resourcefulness.</p>
                    <a href="house.html?name=slytherin" class="magic-button">Read More</a>
                </div>
                <div class="house-crest">
                    <img src="./pic/house/slytherin.png" alt="" style="height: 150px;margin-top: 20px;">
                </div>
            </div>
        </div>
    </section>

    <!-- Login/Signup Modal -->
    <div id="authModal" class="modal">
        <div class="modal-content" id="modalContent">
            <span class="close" onclick="closeModal()">&times;</span>
            
            <!-- Login Form -->
            <div id="loginForm" class="auth-form">
                <h2>Welcome Back, Wizard</h2>
                <p class="form-subtitle">Enter your magical credentials</p>
                <div id="loginError" class="error-message"></div>
                <form action="login.php" method="POST">
                    
                    <div class="input-group">
                        <input type="email" id="loginEmail" name="email" required>
                        <label for="loginEmail">Email Address</label>
                    </div>
                    <div class="input-group">
                        <input type="password" id="loginPassword" name="password" required>
                        <label for="loginPassword">Password</label>
                    </div>
                    <button type="submit" class="auth-button">Cast Login Spell</button>
                </form>
                <p class="switch-form">New to Hogwarts? <a href="#" onclick="showSignupForm()">Create Account</a></p>
            </div>
            
            <!-- Signup Form -->
            <div id="signupForm" class="auth-form" style="display: none;">
                <h2>Join Hogwarts</h2>
                <p class="form-subtitle">Begin your magical journey</p>
                <form action="signup.php" method="POST">
                    <div id="existingUser" class="error-message"></div>
                    <div class="input-group">
                        <input type="text" id="signupName" name="username" required>
                        <label for="signupName">User Name</label>
                    </div>
                    <div class="input-group">
                        <input type="email" id="signupEmail" name="email" required>
                        <label for="signupEmail">Email Address</label>
                    </div>
                    <div class="input-group">
                        <input type="password" id="signupPassword" name="password" required>
                        <label for="signupPassword">Create Password</label>
                    </div>
                    <button type="submit" class="auth-button">Begin Magical Journey</button>
                </form>
                <p class="switch-form">Already have an account? <a href="#" onclick="showLoginForm()">Login Here</a></p>
            </div>
        </div>
        <div id="acceptanceEnvelope" class="envelope">
            <span class="close" onclick="closeModal()">&times;</span>
            <img src="./pic/Aletter.png" alt="">
            <button class="magic-button" id="accept">Accept</button>
        </div>
        <div id="letter" class="letter" style="display:none;">
            <span class="close" onclick="closeModal()">&times;</span>
            <img src="./pic/house/letter.jpg" alt="">
        </div>
    </div>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-links">
            </div>
            <p style="color: #666; margin-top: 20px;">&copy; 2024 Hogwarts School of Witchcraft and Wizardry. All magical rights reserved.</p>
        </div>
    </footer>

    <script>
        // Create magical floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Header background on scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.9)';
            }
        });

        // Button click effects
        document.querySelectorAll('.magic-button').forEach(button => {
            button.addEventListener('click', function() {
                // Create a magical sparkle effect
                const sparkle = document.createElement('div');
                sparkle.style.position = 'absolute';
                sparkle.style.left = '50%';
                sparkle.style.top = '50%';
                sparkle.style.width = '4px';
                sparkle.style.height = '4px';
                sparkle.style.background = '#00ffff';
                sparkle.style.borderRadius = '50%';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.animation = 'sparkle 0.6s ease-out forwards';
                
                this.style.position = 'relative';
                this.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 600);
            });
        });

        // Add sparkle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkle {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) scale(20);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Modal functionality
        function showLoginForm(login) {
            document.getElementById('authModal').style.display = 'block';
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('acceptanceEnvelope').style.display = 'none';
            document.getElementById('letter').style.display = 'none';
            document.body.style.overflow = 'hidden';
            const errorMessage=document.getElementById('loginError');
            errorMessage.style.display="none";
            if(login=="Invalid"){
                errorMessage.textContent="Invalid email or password. Please try again.";
                errorMessage.style.display="block";
                document.getElementById("loginEmail").focus();
            }
        }

        function showSignupForm(userExist) {
            document.getElementById('authModal').style.display = 'block';
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('signupForm').style.display = 'block';
            document.getElementById('acceptanceEnvelope').style.display = 'none';
            document.getElementById('letter').style.display = 'none';
            document.body.style.overflow = 'hidden';
            const errorMessage=document.getElementById('existingUser');
            errorMessage.style.display="none";
            if(userExist=="usernameExist"){
                errorMessage.textContent="Username already exists. Please choose a different username.";
                errorMessage.style.display="block";
                document.getElementById("signupName").focus();
            }else if(userExist=="emailExist"){
                errorMessage.textContent="Email already exists. Please choose a different email.";
                errorMessage.style.display="block";
                document.getElementById("signupEmail").focus();
            }
        }

        function showEnvelope(username){
            if (!<?php echo isset($_SESSION['envelope_shown']) ? 'true' : 'false'; ?>) {
                // Show the envelope
                document.getElementById('modalContent').style.display = 'none';
                document.getElementById('authModal').style.display = 'block';
                document.getElementById('loginForm').style.display = 'none';
                document.getElementById('signupForm').style.display = 'none';
                document.getElementById('acceptanceEnvelope').style.display = 'block';
                document.getElementById('letter').style.display = 'none';
                document.body.style.overflow = 'hidden';
                document.getElementById('accept').onclick = function() {
                    showLetter(username);
                };
            }
            fetch('setEnvelopeShown.php');
        }
        function showLetter(username){
            document.getElementById('modalContent').style.display = 'none';
            document.getElementById('authModal').style.display = 'block';
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('acceptanceEnvelope').style.display = 'none';
            const letterCon=document.getElementById('letter');
            letterCon.style.display='block';
            // Add username to letter
            const user=document.createElement('label');
            user.id="letter-username";
            user.innerHTML=username;
            letterCon.appendChild(user);
            document.body.style.overflow = 'hidden';
            
        }

        function closeModal() {
            document.getElementById('authModal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('authModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        // Require login for house joining
        // JavaScript code
function requireLogin(link) {
    const loggedInUser = <?php echo isset($_SESSION['username']) ? json_encode($_SESSION['username']) : 'null'; ?>;
    const userID = <?php echo isset($_SESSION['id']) ? json_encode($_SESSION['id']) : 'null'; ?>;
    if(link=="houseSorting.php"){
        // Make an AJAX request to check if the user has already sorted a house
        fetch("check_sorted_house.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: "userID=" + userID
        })
        .then(response => response.text())
        .then(response => {
            if (response == "true") {
                // User has not sorted a house, redirect to sorting quiz page
                if (loggedInUser) {
                    window.location.href = link;
                } else {
                    alert("Please log in to take the Sorting Quiz.");
                    showLoginForm();
                }
            } else {
                // User has already sorted a house, display a message
                alert(response);
            }
        });
        
    }else{
        if (loggedInUser) {
            window.location.href = link;
        } else {
            alert("Please log in to play.");
            showLoginForm();
        }
    }       
}

document.addEventListener('sortingResultShown', function() {
    hideSortingBanner();
});
// In index.php
function hideSortingBanner() {
    document.getElementById('sorting-banner').classList.add('none');
    document.getElementById('house-trait').classList.remove('none');
    console.log('Sorting banner hidden');
}

        // Pass PHP session username to JS
        
        // On DOMContentLoaded, update nav if logged in
        document.addEventListener('DOMContentLoaded', function() {
            const loggedInUser = <?php echo isset($_SESSION['username']) ? json_encode($_SESSION['username']) : 'null'; ?>;
            const userID = <?php echo isset($_SESSION['id']) ? json_encode($_SESSION['id']) : 'null'; ?>;
            const envelope=document.getElementById('acceptanceEnvelope');
            envelope.style.display="none";
            console.log("UserID:", userID);
            console.log("Logged in user:", loggedInUser);
            const loginNav = document.getElementById('loginNav');
            const signupNav = document.getElementById('signupNav');
            const params = new URLSearchParams(window.location.search);
            const signup = params.get("signup");
            if(signup=="userNameExist"){
                let existUser="usernameExist";
                showSignupForm(existUser);
            }else if(signup=="emailExist"){
                let existUser="emailExist";
                showSignupForm(existUser);
            }
            const login=params.get("login");
            if(login=="Invalid"){
                let invalid="Invalid";
                showLoginForm(invalid);
            }
            exitUser=false;
            if (loggedInUser) {
                // Hide login and signup
                if (loginNav) loginNav.style.display = 'none';
                if (signupNav) signupNav.style.display = 'none';
                document.getElementById('username').textContent = loggedInUser;

                const logoutLi = document.createElement('li');
                logoutLi.innerHTML = `<a href="logout.php">Logout</a>`;
                navLinks.appendChild(logoutLi);
            }else{
                if (loginNav) loginNav.style.display = 'block';
                if (signupNav) signupNav.style.display = 'block';
            }
            <?php if ($shouldHideSortingBanner): ?>
                hideSortingBanner();
            <?php endif; ?>
            <?php if ($showEnvelope): ?>
                showEnvelope(<?php echo json_encode($_SESSION['username']); ?>);
            <?php endif; ?>
        });

        // Initialize particles when page loads
        window.addEventListener('load', createParticles);
    </script>
</body>
</html>
