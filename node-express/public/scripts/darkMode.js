function DarkMode() {
  const isDarkMode = document.body.classList.toggle("DarkMode");
  document.querySelector("#dark-mode-toggle").setAttribute("aria-pressed", isDarkMode);



    if (isDarkMode) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

document.addEventListener("DOMContentLoaded", function() {

    const darkModeToggle = document.getElementById("dark-mode-toggle");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("DarkMode");
        darkModeToggle.setAttribute("aria-pressed", true);
    } else {
        darkModeToggle.setAttribute("aria-pressed", false);
    }

    darkModeToggle.addEventListener("click", DarkMode);

});