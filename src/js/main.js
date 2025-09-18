const themeToggleBtn = document.querySelector("#theme-toggle-btn");
const themeToggleImg = document.querySelector("#theme-toggle-img");

// Définir l'état initial selon le thème actuel
let currentTheme =
  document.documentElement.getAttribute("data-theme") || "light";
themeToggleImg.src =
  currentTheme === "dark"
    ? "img/buttons/off Mode Button.png" // image soleil pour dark
    : "img/buttons/Toggle Mode Button.png"; // image lune pour light

themeToggleBtn.addEventListener("click", () => {
  currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    themeToggleImg.src = "img/buttons/Toggle Mode Button.png"; // icône lune
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggleImg.src = "img/buttons/off Mode Button.png"; // icône soleil
  }
});

// Burger menu
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("is-active");
  });
}

// Sélection des boutons
const darkBtn = document.getElementById("dark-mode-btn");
const lightBtn = document.getElementById("light-mode-btn");

// Sélection de l'élément HTML
const html = document.documentElement; // <html> élément

// Fonction pour activer le mode sombre
darkBtn.addEventListener("click", () => {
  html.setAttribute("data-theme", "dark");
});

// Fonction pour activer le mode clair
lightBtn.addEventListener("click", () => {
  html.setAttribute("data-theme", "light");
});
