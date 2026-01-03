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

document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const charKey = params.get('name');
    if (charKey && characterData[charKey]) {
        const character = characterData[charKey];

        // Apply theme colors
        if (character.theme) {
            document.body.style.background = character.theme.background;
            document.querySelector('.header-title').style.color = character.theme.accent;
            document.querySelector('.header').style.background = character.theme.headerBg || character.theme.background;
            document.querySelector('.header').style.boxShadow = `0 4px 24px 0 ${character.theme.accent}44`;
            document.querySelector('.header-title').style.textShadow = `0 0 20px ${character.theme.accent}`;
            document.querySelector('.header').style.borderBottom = `1px solid ${character.theme.accent}`;

            // Change image container backgrounds and borders
            const imageBg = character.theme.imageBg || character.theme.cardBg || character.theme.headerBg || character.theme.background;
            document.querySelector('.hero-image').style.background = imageBg;
            document.querySelector('.hero-image').style.borderColor = character.theme.accent;
            document.querySelector('.bio-image').style.background = imageBg;
            document.querySelector('.bio-image').style.borderColor = character.theme.accent;

            // If you have character avatars on this page:
            document.querySelectorAll('.character-avatar').forEach(el => {
                el.style.background = imageBg;
                el.style.borderColor = character.theme.accent;
            });
        }

        // Header
        document.querySelector('.header-title').textContent = character.name;
        document.querySelector('.header-subtitle').textContent = character.subtitle;

        // Hero Section
        document.querySelector('.hero-section h1').textContent = character.heroTitle;
        const heroTextContainer = document.querySelector('.hero-text');
        character.heroText.forEach(p => {
            const para = document.createElement('p');
            para.textContent = p;
            heroTextContainer.appendChild(para);
        });
        document.querySelector('.hero-image img').src = character.heroImage;

        // Stats Section
        const statsGrid = document.querySelector('.stats-grid');
        character.stats.forEach(stat => {
            const card = document.createElement('div');
            card.classList.add('stat-card');
            card.innerHTML = `
                <span class="stat-icon">
                    <img src="${stat.icon}" alt="${stat.title}" style="height:150px; vertical-align:middle;">
                </span>
                <h3 class="stat-title">${stat.title}</h3>
                <p class="stat-description">${stat.description}</p>
            `;
            card.style.background = character.theme.cardBg;
            card.style.borderColor = character.theme.accent;
            card.style.boxShadow = `0 10px 25px ${character.theme.accent}33`;
            statsGrid.appendChild(card);
        });

        // Biography Section
        document.querySelector('.bio-image img').src = character.biography.image;
        document.querySelector('.biography-section h2').textContent = character.biography.title;
        const bioTextContainer = document.querySelector('.bio-text');
        character.biography.text.forEach(p => {
            const para = document.createElement('p');
            para.textContent = p;
            bioTextContainer.appendChild(para);
        });
        document.querySelector('.bio-content').style.background = character.theme.cardBg;
        document.querySelector('.bio-content').style.borderColor = character.theme.accent;
        document.querySelector('.bio-content').style.boxShadow = `0 10px 25px ${character.theme.accent}33`;

        // Abilities Section
        const abilitiesGrid = document.querySelector('.abilities-grid');
        character.abilities.forEach(ability => {
            const card = document.createElement('div');
            card.classList.add('ability-card');
            card.innerHTML = `
                <div class="ability-header">
                    <span class="ability-icon">${ability.icon}</span>
                    <h3 class="ability-title">${ability.title}</h3>
                </div>
                <p class="ability-description">${ability.description}</p>
            `;
            card.style.background = character.theme.cardBg;
            card.style.borderColor = character.theme.accent;
            card.style.boxShadow = `0 10px 25px ${character.theme.accent}33`;
            abilitiesGrid.appendChild(card);
        });

        // Accent color for icons and section titles
        document.querySelectorAll('.stat-icon, .ability-icon, .section-title').forEach(el => {
            el.style.color = character.theme.accent;
        });
    }
});