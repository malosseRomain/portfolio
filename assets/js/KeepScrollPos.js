// Sauvegarde la position du scroll lorsqu'on ouvre une fiche projet depuis la page principale
document.querySelectorAll('.project-link a, a[target="_blank"]').forEach((link) => {
    link.addEventListener("click", function () {
        localStorage.setItem("scrollPosition", window.scrollY);
    });
});

window.addEventListener("load", () => {
    // Si l'URL possède déjà une ancre explicite (#projets, #parcours, #contact...), on laisse le navigateur gérer l'ancre
    if (window.location.hash) {
        localStorage.removeItem("scrollPosition");
        return;
    }
    const savedPosition = localStorage.getItem("scrollPosition");
    if (savedPosition) {
        window.scrollTo({
            top: parseInt(savedPosition, 10),
            behavior: "smooth"
        });
        localStorage.removeItem("scrollPosition");
    }
});
