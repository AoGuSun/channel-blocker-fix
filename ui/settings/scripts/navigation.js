export function initNavigation() {
    const burgerMenu = document.getElementById("burger-menu");
    const nav = document.getElementById("main-nav");
    console.log("burgerMenu", burgerMenu);
    burgerMenu.addEventListener("click", () => {
        nav.classList.toggle("open");
        console.log("toggle nav");
    });
}
