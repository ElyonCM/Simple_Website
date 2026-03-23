// Dark mode logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    if(themeToggle) themeToggle.textContent = '☀️';
}

if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Portfolio/Projects logic specific to Index page
const btnProjetos = document.getElementById('btn-projetos');
const sectionProjetos = document.getElementById('projetos');
const portfolioLink = document.querySelector('a[href="portfolio.html"]');

if(btnProjetos && sectionProjetos) {
    btnProjetos.addEventListener('click', () => {
        sectionProjetos.classList.toggle('active');
        
        if (sectionProjetos.classList.contains('active')) {
            btnProjetos.innerHTML = 'Ocultar Projetos &uarr;';
            setTimeout(() => {
                sectionProjetos.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            btnProjetos.innerHTML = 'Ver Projetos &rarr;';
        }
    });
}