"use strict";

const guide = document.querySelector("[data-language]");
const catalog = window.codeWorldLanguages;

if (guide && catalog) {
  const language = catalog[guide.dataset.language];
  const fileTree = document.querySelector("#file-tree");
  const tabs = document.querySelector("#example-tabs");
  const code = document.querySelector("#example-code");
  const filename = document.querySelector("#example-filename");
  const description = document.querySelector("#example-description");
  const copyButton = document.querySelector("#copy-code");
  const runButton = document.querySelector("#run-example");
  const output = document.querySelector("#run-output");

  if (!language || !fileTree || !tabs || !code || !filename || !description || !copyButton) {
    throw new Error("Не удалось загрузить необходимые элементы страницы языка.");
  }

  document.title = `${language.name} — CodeWorld`;
  guide.style.setProperty("--language-accent", language.accent);
  document.querySelector("#guide-name").textContent = language.name;
  document.querySelector("#guide-mark").textContent = language.mark;
  document.querySelector("#guide-summary").textContent = language.summary;
  document.querySelector("#audience-copy").textContent = language.audience;
  document.querySelector("#tasks-copy").textContent = language.tasks;
  document.querySelector("#production-copy").textContent = language.production;

  const folder = document.createElement("li");
  folder.innerHTML = `<span class="folder-label">📁 ${guide.dataset.language}/</span>`;
  fileTree.append(folder);
  let activeIndex = 0;

  const showExample = async (index) => {
    const example = language.examples[index];
    activeIndex = index;
    tabs.querySelectorAll("button").forEach((tab, tabIndex) => {
      tab.setAttribute("aria-selected", String(tabIndex === index));
    });
    fileTree.querySelectorAll("button").forEach((item, itemIndex) => {
      item.setAttribute("aria-current", String(itemIndex === index));
    });
    filename.textContent = example.file;
    description.textContent = example.description;
    if (output) output.hidden = true;
    code.textContent = "Загружаем пример…";
    try {
      const response = await fetch(example.path);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      code.textContent = await response.text();
    } catch (error) {
      code.textContent = "";
      description.textContent = `Не удалось загрузить файл ${example.file}: ${error instanceof Error ? error.message : "ошибка сети"}. Запусти сайт через локальный HTTP-сервер.`;
    }
  };

  language.examples.forEach((example, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", "false");
    tab.textContent = example.title;
    tab.addEventListener("click", () => showExample(index));
    tabs.append(tab);

    const item = document.createElement("li");
    const fileButton = document.createElement("button");
    fileButton.type = "button";
    fileButton.textContent = example.file;
    fileButton.setAttribute("aria-current", "false");
    fileButton.addEventListener("click", () => showExample(index));
    item.append(fileButton);
    fileTree.append(item);
  });

  if (language.longSteps && language.longSteps.length > 0) {
    const section = document.createElement("section");
    section.className = "section long-example-section";
    section.setAttribute("aria-labelledby", "long-example-title");
    const card = document.createElement("article");
    card.className = "long-example-card";
    const title = document.createElement("h2");
    title.id = "long-example-title";
    title.textContent = "Как это работает: пошаговый разбор";
    const summary = document.createElement("p");
    summary.className = "long-example-description";
    summary.textContent = language.examples[language.examples.length - 1].description;
    const codeBox = document.createElement("div");
    codeBox.className = "code-wrap";
    const toolbar = document.createElement("div");
    toolbar.className = "code-toolbar";
    const longFile = document.createElement("span");
    const longCode = document.createElement("code");
    const pre = document.createElement("pre");
    const steps = document.createElement("ol");
    steps.className = "long-steps";
    const extendedExample = language.examples[language.examples.length - 1];
    longFile.textContent = extendedExample.file;
    toolbar.append(longFile);
    pre.append(longCode);
    codeBox.append(toolbar, pre);
    language.longSteps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      steps.append(item);
    });
    card.append(title, summary, codeBox, steps);
    section.append(card);
    const practiceSection = document.querySelector("[data-practice]");
    guide.insertBefore(section, practiceSection);

    fetch(extendedExample.path)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((source) => { longCode.textContent = source; })
      .catch((error) => {
        longCode.textContent = `Не удалось загрузить пример: ${error instanceof Error ? error.message : "ошибка сети"}.`;
      });
  }

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent || "");
      copyButton.textContent = "Скопировано";
      window.setTimeout(() => { copyButton.textContent = "Копировать код"; }, 1600);
    } catch (error) {
      copyButton.textContent = "Не удалось скопировать";
      window.setTimeout(() => { copyButton.textContent = "Копировать код"; }, 2200);
      console.error("Копирование кода недоступно:", error);
    }
  });

  if (runButton && output && language.runLabel) {
    runButton.textContent = language.runLabel;
    runButton.hidden = false;
    runButton.addEventListener("click", () => {
      const example = language.examples[activeIndex];
      output.querySelector("pre").textContent = example.output;
      output.hidden = false;
    });
  }

  showExample(0);
}
