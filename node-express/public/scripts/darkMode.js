function DarkMode() {
  const isDarkMode = document.body.classList.toggle("DarkMode");
  document.querySelector("#dark-mode-toggle").setAttribute("aria-pressed", isDarkMode);
}
