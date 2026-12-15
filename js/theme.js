
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    // Use the default theme if storage is unavailable.
}

document.documentElement.dataset.theme = savedTheme;

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) return;

    function updateIcon() {

        const isDark =
            document.documentElement.dataset.theme === "dark";

        themeToggle.innerHTML = isDark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    updateIcon();

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.dataset.theme;

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;

        try {
            localStorage.setItem("portfolio-theme", newTheme);
        } catch (error) {
            // Theme still works without persistent storage.
        }

        updateIcon();
    });
});
