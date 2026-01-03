// Create twinkling stars
function createStars() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

createStars();

// Touch and mouse drag functionality
let isDragging = false;
let startX = 0;
let scrollLeft = 0;
let currentScrollContainer = null;

document.querySelectorAll('.characters-scroll').forEach(scroll => {
    // Mouse events
    scroll.addEventListener('mousedown', (e) => {
        isDragging = true;
        currentScrollContainer = scroll;
        startX = e.pageX - scroll.offsetLeft;
        scrollLeft = scroll.scrollLeft;
        scroll.style.cursor = 'grabbing';
        e.preventDefault();
    });

    // Touch events
    scroll.addEventListener('touchstart', (e) => {
        isDragging = true;
        currentScrollContainer = scroll;
        startX = e.touches[0].pageX - scroll.offsetLeft;
        scrollLeft = scroll.scrollLeft;
        e.preventDefault();
    });
});

// Mouse move
document.addEventListener('mousemove', (e) => {
    if (!isDragging || !currentScrollContainer) return;
    e.preventDefault();
    const x = e.pageX - currentScrollContainer.offsetLeft;
    const walk = (x - startX) * 2;
    currentScrollContainer.scrollLeft = scrollLeft - walk;
});

// Touch move
document.addEventListener('touchmove', (e) => {
    if (!isDragging || !currentScrollContainer) return;
    e.preventDefault();
    const x = e.touches[0].pageX - currentScrollContainer.offsetLeft;
    const walk = (x - startX) * 2;
    currentScrollContainer.scrollLeft = scrollLeft - walk;
});

// Stop dragging
document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        if (currentScrollContainer) {
            currentScrollContainer.style.cursor = 'grab';
        }
        currentScrollContainer = null;
    }
});

document.addEventListener('touchend', () => {
    if (isDragging) {
        isDragging = false;
        currentScrollContainer = null;
    }
});

// Prevent text selection during drag
document.addEventListener('selectstart', (e) => {
    if (isDragging) {
        e.preventDefault();
    }
}); 