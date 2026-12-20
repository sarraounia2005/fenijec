const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-nav");
const navLinks = mainNavigation
    ? Array.from(mainNavigation.querySelectorAll(".nav-link"))
    : [];

const setActiveLink = (link) => {
    navLinks.forEach((navLink) => navLink.classList.remove("active"));
    link?.classList.add("active");
};

const defaultLink = navLinks.find((link) => link.classList.contains("nav-contact")) || navLinks[0];
const matchingHashLink = window.location.hash
    ? navLinks.find((link) => link.hash === window.location.hash)
    : defaultLink;
setActiveLink(matchingHashLink || defaultLink);

window.addEventListener("hashchange", () => {
    const hashLink = navLinks.find((link) => link.hash === window.location.hash);
    setActiveLink(hashLink || defaultLink);
});

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
        mainNavigation.classList.toggle("open", !isOpen);
    });

    mainNavigation.addEventListener("click", (event) => {
        const clickedLink = event.target.closest(".nav-link");

        if (clickedLink) {
            setActiveLink(clickedLink);

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
            mainNavigation.classList.remove("open");
        }
    });
}
