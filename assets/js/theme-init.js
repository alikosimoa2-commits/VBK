"use strict";

try {
  const storedMode = localStorage.getItem("codeworld-theme");
  const mode = ["dark", "light", "system"].includes(storedMode) ? storedMode : "dark";
  const isLight = mode === "light" || (mode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  document.documentElement.dataset.themeMode = mode;
} catch (error) {
  document.documentElement.dataset.theme = "dark";
  document.documentElement.dataset.themeMode = "dark";
  console.error("Не удалось загрузить начальную тему:", error);
}
