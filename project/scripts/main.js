
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const isExpanded = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", `${isExpanded}`);
        menuButton.setAttribute(
            "aria-label",
            `${isExpanded ? "Close" : "Open"} navigation menu`
        );
    });
}


const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = `${new Date().getFullYear()}`;
}
