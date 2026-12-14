export function setupTheme(darkStyles) {
    const checkbox = document.querySelector(".header__switch-input");
    if (!checkbox) return;
    const style = document.querySelector(".dark-style");

    function applyTheme() {
        style.textContent = checkbox.checked ? darkStyles : "";
    }

    checkbox.checked = localStorage.getItem("Theme") === "true";
    applyTheme();
    checkbox.addEventListener("change", () => {
        localStorage.setItem("Theme", String(checkbox.checked));
        applyTheme();
    });
}
