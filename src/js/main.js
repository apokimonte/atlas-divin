// Sélection des boutons de changement de thème
const toggleDarkModeBtn = document.querySelector("#dark-mode-btn");
const toggleLightModeBtn = document.querySelector("#light-mode-btn");

// Clic sur "Dark mode" → passage au thème sombre
if (toggleDarkModeBtn) {
  toggleDarkModeBtn.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", "dark");
  });
}

// Clic sur "Light mode" → passage au thème clair
if (toggleLightModeBtn) {
  toggleLightModeBtn.addEventListener("click", () => {
    document.documentElement.setAttribute("data-theme", "light");
  });
}

// Burger menu
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("is-active");
  });
}
