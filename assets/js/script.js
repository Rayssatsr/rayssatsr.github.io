const username = "Rayssatsr";
const featured = [
  "chatbot-inteligente",
  "Explorar-IAs-Generativas",
  "decodificador",
  "Calculadora-de-Partidas-Rankeadas",
  "dio-lab-open-source",
  "miniguia-estudos-notebooklm"
];

const projectsEl = document.querySelector("#projects");
document.querySelector("#year").textContent = new Date().getFullYear();

async function loadProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    if (!response.ok) throw new Error("GitHub API indisponível");
    const repos = await response.json();

    const selected = featured
      .map(name => repos.find(r => r.name === name))
      .filter(Boolean);

    const remaining = repos.filter(r => !featured.includes(r.name)).slice(0, 3);
    const list = [...selected, ...remaining].slice(0, 8);

    if (!list.length) throw new Error("Nenhum projeto público encontrado");

    projectsEl.innerHTML = list.map(repo => {
      const description = repo.description || "Projeto público no GitHub.";
      const language = repo.language || "Código";
      return `
        <article class="project">
          <div class="project-top">
            <h3>${escapeHtml(repo.name)}</h3>
            <a class="project-link" href="${repo.html_url}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
          <p>${escapeHtml(description)}</p>
          <div class="tags">
            <span class="tag">${escapeHtml(language)}</span>
            ${repo.stargazers_count ? `<span class="tag">★ ${repo.stargazers_count}</span>` : ""}
            ${repo.forks_count ? `<span class="tag">⑂ ${repo.forks_count}</span>` : ""}
          </div>
        </article>`;
    }).join("");
  } catch (error) {
    projectsEl.innerHTML = `
      <div class="loading">
        Não foi possível carregar os projetos automaticamente.
        <a class="project-link" href="https://github.com/${username}?tab=repositories" target="_blank" rel="noopener">
          Ver repositórios no GitHub ↗
        </a>
      </div>`;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

loadProjects();
