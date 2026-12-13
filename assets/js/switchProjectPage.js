function switchProjectPage() {
    const match = window.location.pathname.match(/Project(\d+)\.html$/i);
    if (!match) return;

    const currentProjectNumber = parseInt(match[1], 10);
    // Ordered to match the portfolio display order (ZzaZzam, Big Data, ML DVF, CI/CD DevOps, Angular Secu, then Projects 1-8)
    const projectOrder = [9, 10, 13, 12, 11, 7, 4, 8, 5, 1, 3, 6, 2];
    const currentIndex = projectOrder.indexOf(currentProjectNumber);

    if (currentIndex === -1) return;

    const nextProjectNumber = projectOrder[(currentIndex + 1) % projectOrder.length];
    const prevProjectNumber = projectOrder[(currentIndex - 1 + projectOrder.length) % projectOrder.length];

    const nextEl = document.getElementById('nextProject');
    const prevEl = document.getElementById('prevProject');

    if (nextEl) nextEl.href = `Project${nextProjectNumber}.html`;
    if (prevEl) prevEl.href = `Project${prevProjectNumber}.html`;
}

window.addEventListener('load', switchProjectPage);
