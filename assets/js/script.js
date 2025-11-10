 // ======== PARTICLES ========
    particlesJS("particles-js", {
      "particles": {
        "number": { "value": 60 },
        "color": { "value": "#58a6ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.6 },
        "size": { "value": 3 },
        "line_linked": { "enable": true, "distance": 150, "color": "#58a6ff", "opacity": 0.4, "width": 1 },
        "move": { "enable": true, "speed": 2 }
      },
      "interactivity": {
        "events": { "onhover": { "enable": true, "mode": "repulse" } },
        "modes": { "repulse": { "distance": 80 } }
      },
      "retina_detect": true
    });

    // ======== MODO CLARO/ESCURO ========
    const toggle = document.querySelector('.theme-toggle');
    const body = document.body;
    let darkMode = true;

    function updateTheme() {
      if (darkMode) {
        body.classList.remove('light-mode');
        toggle.textContent = '🌙 Modo Claro';
      } else {
        body.classList.add('light-mode');
        toggle.textContent = '☀️ Modo Escuro';
      }
    }

    toggle.addEventListener('click', () => {
      darkMode = !darkMode;
      updateTheme();
    });

    updateTheme();

    // Buscar repositórios do GitHub
    async function fetchRepos() {
      const response = await fetch('https://api.github.com/users/enzo931/repos');
      const repos = await response.json();
      const reposContainer = document.getElementById('reposContainer');

      repos.forEach(repo => {
        const repoCard = document.createElement('div');
        repoCard.classList.add('repo-card');
        repoCard.innerHTML = `
          <h3>${repo.name}</h3>
          <p>${repo.description || 'Sem descrição disponível.'}</p>
          <a href="${repo.html_url}" target="_blank">Ver no GitHub</a>
        `;
        reposContainer.appendChild(repoCard);
      });
    }

    fetchRepos();