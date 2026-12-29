"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 600px)").matches) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
      siteNav.classList.remove("is-open");
    }
  });
}

const searchInput = document.querySelector("#language-search");
const cards = Array.from(document.querySelectorAll(".language-card"));
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");

if (searchInput && cards.length > 0 && noResults && searchStatus) {
  const filterCards = () => {
    const query = searchInput.value.trim().toLocaleLowerCase("ru");
    let visibleCount = 0;
    cards.forEach((card) => {
      const searchableText = `${card.textContent} ${card.getAttribute("data-search") || ""}`.toLocaleLowerCase("ru");
      const isVisible = searchableText.includes(query);
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    noResults.hidden = visibleCount !== 0;
    searchStatus.textContent = query ? `Найдено: ${visibleCount}` : "";
  };
  searchInput.addEventListener("input", filterCards);
}

const signupForm = document.querySelector("#signup-form");
const formStatus = document.querySelector("#form-status");

if (signupForm instanceof HTMLFormElement && formStatus) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-error");
    if (!signupForm.reportValidity()) return;

    const formData = new FormData(signupForm);
    const application = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      language: String(formData.get("language") || ""),
      about: String(formData.get("about") || "").trim(),
      createdAt: new Date().toISOString()
    };

    try {
      const saved = JSON.parse(localStorage.getItem("codeworld-applications") || "[]");
      if (!Array.isArray(saved)) throw new Error("Сохранённые заявки имеют неверный формат.");
      saved.push(application);
      localStorage.setItem("codeworld-applications", JSON.stringify(saved));
      formStatus.textContent = "Заявка сохранена в этом браузере. Спасибо!";
      signupForm.reset();
    } catch (error) {
      formStatus.classList.add("is-error");
      formStatus.textContent = error instanceof Error && error.name === "QuotaExceededError"
        ? "Не удалось сохранить заявку: в хранилище браузера закончилось место."
        : `Не удалось сохранить заявку: ${error instanceof Error ? error.message : "ошибка хранилища браузера."}`;
    }
  });
}

const themeSelects = Array.from(document.querySelectorAll("[data-theme-select]"));
const themeQuery = window.matchMedia("(prefers-color-scheme: light)");

function applyTheme(mode) {
  const resolved = mode === "system" ? (themeQuery.matches ? "light" : "dark") : mode;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = mode;
  themeSelects.forEach((select) => { select.value = mode; });
}

if (themeSelects.length > 0) {
  const allowedThemes = ["dark", "light", "system"];
  let selectedTheme = "dark";
  try {
    const savedTheme = localStorage.getItem("codeworld-theme");
    if (savedTheme && allowedThemes.includes(savedTheme)) selectedTheme = savedTheme;
  } catch (error) {
    console.error("Не удалось загрузить тему из localStorage:", error);
  }
  applyTheme(selectedTheme);

  const navThemeSelect = themeSelects[0].cloneNode(true);
  navThemeSelect.removeAttribute("id");
  navThemeSelect.setAttribute("aria-label", "Тема оформления в меню");
  const navThemeLabel = document.createElement("label");
  navThemeLabel.className = "nav-theme-control";
  navThemeLabel.append("Тема оформления", navThemeSelect);
  if (siteNav) siteNav.append(navThemeLabel);
  themeSelects.push(navThemeSelect);

  themeSelects.forEach((select) => {
    select.addEventListener("change", () => {
      const mode = allowedThemes.includes(select.value) ? select.value : "dark";
      applyTheme(mode);
      try {
        localStorage.setItem("codeworld-theme", mode);
      } catch (error) {
        console.error("Не удалось сохранить тему:", error);
      }
    });
  });

  const onSystemThemeChange = () => {
    if (document.documentElement.dataset.themeMode === "system") applyTheme("system");
  };
  if (typeof themeQuery.addEventListener === "function") themeQuery.addEventListener("change", onSystemThemeChange);
  else themeQuery.addListener(onSystemThemeChange);
}

const authDialog = document.createElement("dialog");
authDialog.className = "auth-dialog";
authDialog.setAttribute("aria-labelledby", "auth-title");
authDialog.innerHTML = `
  <div class="auth-card">
    <button class="auth-close" type="button" data-auth-close aria-label="Закрыть окно" hidden>×</button>
    <p class="eyebrow">CODEWORLD · ЛИЧНЫЙ ПРОФИЛЬ</p>
    <h2 id="auth-title">Начни учиться</h2>
    <p class="auth-intro">Создай локальный профиль или продолжи как гость. Без аккаунта на сервере.</p>
    <div class="auth-tabs" role="tablist" aria-label="Действие с аккаунтом">
      <button type="button" role="tab" data-auth-tab="register" aria-selected="true">Регистрация</button>
      <button type="button" role="tab" data-auth-tab="login" aria-selected="false">Вход</button>
    </div>
    <form class="auth-form" data-auth-form>
      <label data-auth-name-label>Имя<input name="name" type="text" minlength="2" maxlength="80" autocomplete="name" placeholder="Как к тебе обращаться"></label>
      <label>Email / логин<input name="identifier" type="text" required maxlength="254" autocomplete="username" placeholder="you@example.com"></label>
      <label>Пароль<input name="password" type="password" required minlength="8" maxlength="128" autocomplete="new-password" placeholder="Не менее 8 символов"></label>
      <p class="auth-status form-status" role="status" aria-live="polite"></p>
      <button class="button" type="submit" data-auth-submit>Продолжить</button>
    </form>
    <div class="auth-account" hidden>
      <p class="auth-current"></p>
      <button class="button" type="button" data-auth-logout>Выйти и сменить аккаунт</button>
    </div>
    <div class="auth-options">
      <button type="button" class="text-button" data-auth-guest>Пропустить / Гость</button>
      <label class="auth-theme">Тема оформления
        <select class="theme-select" data-theme-select aria-label="Цветовая тема в окне профиля">
          <option value="dark">Тёмная</option><option value="light">Светлая</option><option value="system">Системная</option>
        </select>
      </label>
    </div>
    <p class="auth-disclaimer">Демо-аккаунт хранится только в этом браузере. Пароль хранится как локальный хеш; для реального входа нужен сервер.</p>
  </div>`;
document.body.append(authDialog);
const authThemeSelect = authDialog.querySelector("[data-theme-select]");
if (authThemeSelect) {
  themeSelects.push(authThemeSelect);
  authThemeSelect.value = document.documentElement.dataset.themeMode || "dark";
  authThemeSelect.addEventListener("change", () => {
    const mode = ["dark", "light", "system"].includes(authThemeSelect.value) ? authThemeSelect.value : "dark";
    applyTheme(mode);
    try {
      localStorage.setItem("codeworld-theme", mode);
    } catch (error) {
      console.error("Не удалось сохранить тему:", error);
    }
  });
}

const authForm = authDialog.querySelector("[data-auth-form]");
const authStatus = authDialog.querySelector(".auth-status");
const nameLabel = authDialog.querySelector("[data-auth-name-label]");
const authTabs = Array.from(authDialog.querySelectorAll("[data-auth-tab]"));
const accountPanel = authDialog.querySelector(".auth-account");
const authClose = authDialog.querySelector("[data-auth-close]");
const profileButtons = Array.from(document.querySelectorAll("[data-profile-button]"));
let authMode = "register";
let authRequired = false;

async function hashPassword(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map((part) => Number.parseInt(part, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 120000 }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function getStoredJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Не удалось прочитать ${key}:`, error);
    return fallback;
  }
}

function getActiveProfile() {
  const profile = getStoredJson("codeworld-profile", null);
  return profile && typeof profile === "object" && typeof profile.name === "string" ? profile : null;
}

function setProfile(profile) {
  try {
    localStorage.setItem("codeworld-profile", JSON.stringify(profile));
    authForm.reset();
    renderProfile();
    authDialog.close();
  } catch (error) {
    authStatus.classList.add("is-error");
    authStatus.textContent = `Не удалось сохранить профиль: ${error instanceof Error ? error.message : "ошибка хранилища."}`;
  }
}

function renderProfile() {
  const profile = getActiveProfile();
  profileButtons.forEach((button) => {
    button.textContent = profile ? profile.name : "Войти";
    button.setAttribute("aria-label", profile ? `Профиль: ${profile.name}` : "Войти или открыть профиль");
    button.title = profile ? `${profile.name} — профиль` : "Войти или открыть профиль";
  });
}

function setAuthMode(mode) {
  authMode = mode;
  authTabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.authTab === mode)));
  nameLabel.hidden = mode !== "register";
  nameLabel.querySelector("input").required = mode === "register";
  authForm.elements.password.autocomplete = mode === "register" ? "new-password" : "current-password";
  authDialog.querySelector("[data-auth-submit]").textContent = mode === "register" ? "Продолжить" : "Войти";
  authStatus.textContent = "";
  authStatus.classList.remove("is-error");
}

function openAuth() {
  const profile = getActiveProfile();
  const isAccount = Boolean(profile && !profile.isGuest);
  authRequired = !profile;
  authClose.hidden = authRequired;
  authDialog.querySelector("#auth-title").textContent = isAccount ? "Твой профиль" : "Начни учиться";
  authDialog.querySelector(".auth-intro").hidden = isAccount;
  authDialog.querySelector(".auth-tabs").hidden = isAccount;
  authForm.hidden = isAccount;
  accountPanel.hidden = !isAccount;
  if (isAccount) {
    accountPanel.querySelector(".auth-current").textContent = `Вы вошли как ${profile.name} (${profile.email}).`;
    authDialog.querySelector("[data-auth-guest]").hidden = true;
  } else {
    authDialog.querySelector("[data-auth-guest]").hidden = false;
    setAuthMode("register");
  }
  authStatus.textContent = "";
  if (!authDialog.open) authDialog.showModal();
}

if (authForm && authStatus && nameLabel && accountPanel && authClose) {
  renderProfile();
  profileButtons.forEach((button) => button.addEventListener("click", openAuth));
  authTabs.forEach((tab) => tab.addEventListener("click", () => setAuthMode(tab.dataset.authTab)));
  authDialog.querySelector("[data-auth-guest]").addEventListener("click", () => {
    setProfile({ name: "Гость", email: "", isGuest: true });
  });
  authClose.addEventListener("click", () => authDialog.close());
  authDialog.addEventListener("cancel", (event) => {
    if (authRequired) event.preventDefault();
  });
  authDialog.querySelector("[data-auth-logout]").addEventListener("click", () => {
    try {
      localStorage.removeItem("codeworld-profile");
    } catch (error) {
      authStatus.classList.add("is-error");
      authStatus.textContent = `Не удалось выйти: ${error instanceof Error ? error.message : "ошибка хранилища."}`;
      return;
    }
    renderProfile();
    authDialog.close();
    openAuth();
  });
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!authForm.reportValidity()) return;
    authStatus.classList.remove("is-error");
    authStatus.textContent = "Проверяем данные…";
    const identifier = String(new FormData(authForm).get("identifier") || "").trim().toLocaleLowerCase("ru");
    const password = String(new FormData(authForm).get("password") || "");
    try {
      if (!crypto.subtle) throw new Error("В браузере недоступна Web Crypto. Открой сайт через localhost или HTTPS.");
      const accounts = getStoredJson("codeworld-accounts", []);
      if (!Array.isArray(accounts)) throw new Error("Локальная база аккаунтов повреждена.");
      if (authMode === "register") {
        const name = String(new FormData(authForm).get("name") || "").trim();
        if (accounts.some((account) => account && account.identifier === identifier)) throw new Error("Такой email или логин уже зарегистрирован.");
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const saltHex = Array.from(salt, (byte) => byte.toString(16).padStart(2, "0")).join("");
        const passwordHash = await hashPassword(password, saltHex);
        accounts.push({ identifier, name, salt: saltHex, passwordHash });
        localStorage.setItem("codeworld-accounts", JSON.stringify(accounts));
        setProfile({ name, email: identifier, isGuest: false });
      } else {
        const account = accounts.find((item) => item.identifier === identifier);
        if (!account) throw new Error("Аккаунт не найден. Проверь логин или зарегистрируйся.");
        const passwordHash = await hashPassword(password, account.salt);
        if (passwordHash !== account.passwordHash) throw new Error("Неверный пароль.");
        setProfile({ name: account.name, email: account.identifier, isGuest: false });
      }
    } catch (error) {
      authStatus.classList.add("is-error");
      authStatus.textContent = error instanceof Error ? error.message : "Не удалось выполнить вход.";
    }
  });
  if (!getActiveProfile()) openAuth();
}
