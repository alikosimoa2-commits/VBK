"use strict";

const practiceRoot = document.querySelector("[data-practice]");
const languageKey = document.querySelector("[data-language]")?.dataset.language;

const practiceTasks = {
  javascript: {
    mode: "JavaScript выполняется в отдельном Web Worker. Он не имеет доступа к DOM и останавливается по таймауту.",
    tasks: [
      { id: "sum", title: "Легко · Сумма пары чисел", description: "Напиши solve(input), которая получает массив из двух чисел и возвращает их сумму.", hint: "Возьми два значения из input и сложи их. Не меняй исходный массив.", starter: "function solve(input) {\n  const [first, second] = input;\n  return first + second;\n}", tests: [{ input: [2, 3], expected: 5 }, { input: [-4, 10], expected: 6 }, { input: [0, 0], expected: 0 }] },
      { id: "even", title: "Средне · Количество чётных", description: "Верни количество чётных чисел в массиве. Отрицательные числа тоже могут быть чётными.", hint: "Используй filter и remainder operator %. Для пустого массива ответ — 0.", starter: "function solve(input) {\n  return input.filter((number) => number % 2 === 0).length;\n}", tests: [{ input: [1, 2, 3, 4], expected: 2 }, { input: [-2, 3, 0], expected: 2 }, { input: [], expected: 0 }] },
      { id: "words", title: "Сложно · Подсчёт слов", description: "Посчитай слова в строке. Несколько пробелов подряд не должны создавать пустые слова.", hint: "Сначала обработай строку из пробелов отдельно, затем разбей по пробельным символам и отфильтруй пустые части.", starter: "function solve(input) {\n  const text = input.trim();\n  return text ? text.split(/\\s+/).length : 0;\n}", tests: [{ input: "hello world", expected: 2 }, { input: "  one   two ", expected: 2 }, { input: "   ", expected: 0 }] }
    ]
  },
  python: {
    mode: "Локальная статическая проверка по чек-листу исходника. Python в браузере не исполняется; запускай файл локально командой python.",
    tasks: [
      { id: "sum", title: "Легко · Сумма списка", description: "Создай функцию sum_numbers(values), которая возвращает сумму чисел. Пустой список даёт 0.", hint: "Определи функцию и верни результат встроенной функции sum.", starter: "def sum_numbers(values):\n    return sum(values)\n", checks: [{ pattern: "def\\s+sum_numbers\\s*\\(\\s*values\\s*\\)", name: "Функция sum_numbers(values) объявлена" }, { pattern: "return\\s+sum\\s*\\(\\s*values\\s*\\)", name: "Сумма вычисляется для всего списка" }] },
      { id: "positive", title: "Средне · Положительные значения", description: "Создай функцию only_positive(values), которая возвращает новый список чисел больше нуля.", hint: "Начни новый список и добавляй число только при условии value > 0.", starter: "def only_positive(values):\n    result = []\n    for value in values:\n        if value > 0:\n            result.append(value)\n    return result\n", checks: [{ pattern: "def\\s+only_positive\\s*\\(", name: "Функция only_positive объявлена" }, { pattern: "if\\s+\\w+\\s*>\\s*0", name: "Отрицательные числа и ноль исключаются" }, { pattern: "\\.append\\s*\\(", name: "Подходящие значения добавляются в результат" }] },
      { id: "mean", title: "Сложно · Безопасное среднее", description: "Создай функцию mean(values): верни None для пустого списка, иначе среднее арифметическое.", hint: "Проверь пустой список до деления. Для остальных используй сумму и число элементов.", starter: "def mean(values):\n    if not values:\n        return None\n    return sum(values) / len(values)\n", checks: [{ pattern: "def\\s+mean\\s*\\(", name: "Функция mean объявлена" }, { pattern: "if\\s+not\\s+values", name: "Пустой список обрабатывается до деления" }, { pattern: "return\\s+None", name: "Для пустого ввода возвращается None" }, { pattern: "sum\\s*\\(\\s*values\\s*\\)\\s*/\\s*len\\s*\\(\\s*values\\s*\\)", name: "Среднее вычисляется как сумма / количество" }] }
    ]
  },
  csharp: {
    mode: "Локальная статическая проверка структуры и ключевых операций кода. C# здесь не компилируется; для запуска используй .NET SDK.",
    tasks: [
      { id: "sum", title: "Легко · Сумма чисел", description: "Создай static int Sum(int[] values), который возвращает сумму элементов массива.", hint: "Для пустого массива цикл должен вернуть 0. Объяви сумму до цикла.", starter: "static int Sum(int[] values)\n{\n    var total = 0;\n    foreach (var value in values)\n    {\n        total += value;\n    }\n    return total;\n}", checks: [{ pattern: "static\\s+int\\s+Sum\\s*\\(\\s*int\\[\\]\\s+values\\s*\\)", name: "Сигнатура Sum(int[] values) объявлена" }, { pattern: "foreach", name: "Все элементы обходятся циклом" }, { pattern: "total\\s*\\+=\\s*value", name: "Значения накапливаются в сумме" }, { pattern: "return\\s+total", name: "Результат возвращается вызывающему коду" }] },
      { id: "discount", title: "Средне · Цена со скидкой", description: "Напиши decimal ApplyDiscount(decimal price, decimal percent), проверяя диапазон скидки от 0 до 100.", hint: "Для денег используй decimal, а некорректный процент отклоняй до вычисления.", starter: "static decimal ApplyDiscount(decimal price, decimal percent)\n{\n    if (percent < 0 || percent > 100)\n    {\n        throw new ArgumentOutOfRangeException(nameof(percent));\n    }\n    return price * (1 - percent / 100);\n}", checks: [{ pattern: "decimal\\s+ApplyDiscount\\s*\\(", name: "Метод работает с decimal" }, { pattern: "percent\\s*<\\s*0", name: "Нижняя граница скидки проверяется" }, { pattern: "percent\\s*>\\s*100", name: "Верхняя граница скидки проверяется" }, { pattern: "throw\\s+new\\s+ArgumentOutOfRangeException", name: "Некорректный ввод вызывает исключение" }] },
      { id: "orders", title: "Сложно · Проверка позиции заказа", description: "Проверь, что количество положительное, цена неотрицательна, а затем верни стоимость позиции.", hint: "Ранний guard clause упрощает основную формулу quantity × unitPrice.", starter: "static decimal LineTotal(int quantity, decimal unitPrice)\n{\n    if (quantity <= 0 || unitPrice < 0)\n    {\n        throw new ArgumentException(\"Invalid order item.\");\n    }\n    return quantity * unitPrice;\n}", checks: [{ pattern: "decimal\\s+LineTotal\\s*\\(", name: "Метод LineTotal объявлен" }, { pattern: "quantity\\s*<=\\s*0", name: "Неположительное количество отклоняется" }, { pattern: "unitPrice\\s*<\\s*0", name: "Отрицательная цена отклоняется" }, { pattern: "quantity\\s*\\*\\s*unitPrice", name: "Итог считается как количество × цена" }] }
    ]
  },
  html: {
    mode: "HTML отображается в iframe с sandbox без выполнения скриптов. Автотесты проверяют структуру DOM в предпросмотре.",
    tasks: [
      { id: "semantic", title: "Легко · Семантическая страница", description: "Добавь основную область main, заголовок h1 и описание страницы.", hint: "Одна страница должна иметь один главный заголовок. Основное содержимое помести в main.", starter: "<main>\n  <h1>Мой первый проект</h1>\n  <p>Учусь создавать сайты.</p>\n</main>", tests: [{ selector: "main", description: "Есть основная область main" }, { selector: "h1", description: "Есть главный заголовок h1" }, { selector: "main p", description: "Описание находится в main" }] },
      { id: "links", title: "Средне · Доступная навигация", description: "Создай навигацию с подписью, списком и рабочей ссылкой на секцию.", hint: "Используй nav aria-label, ul и ссылку с href, начинающимся с #.", starter: "<nav aria-label=\"Основная навигация\">\n  <ul>\n    <li><a href=\"#about\">О проекте</a></li>\n  </ul>\n</nav>\n<section id=\"about\"><h2>О проекте</h2></section>", tests: [{ selector: "nav[aria-label]", description: "У навигации есть доступная подпись" }, { selector: "nav ul li a[href^='#']", description: "Ссылка находится в списке и ведёт на секцию" }, { selector: "#about", description: "Целевая секция существует" }] },
      { id: "form", title: "Сложно · Проверяемая форма", description: "Добавь email-поле с доступной меткой и встроенной браузерной проверкой.", hint: "Свяжи label и input через for/id; используй type=email и required.", starter: "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Отправить</button>\n</form>", tests: [{ selector: "input[type='email'][required]", description: "Email обязателен и проверяется браузером" }, { selector: "label[for='email']", description: "Поле связано с label" }, { selector: "button[type='submit']", description: "Форма содержит кнопку отправки" }] }
    ]
  },
  css: {
    mode: "CSS вставляется в sandbox-preview без скриптов. Тесты проверяют computed styles и адаптивные правила.",
    fixture: "<main class=\"card-grid\"><article class=\"solution-card\">Карточка A</article><article class=\"solution-card\">Карточка B</article></main><button class=\"solution-button\">Продолжить</button>",
    tasks: [
      { id: "grid", title: "Легко · Сетка карточек", description: "Сделай карточки сеткой с промежутком не менее 12 пикселей.", hint: "Применяй display:grid и задавай gap в grid-контейнере.", starter: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.solution-card { padding: 1rem; }", tests: [{ selector: ".card-grid", property: "display", expected: "grid", description: "Контейнер использует CSS Grid" }, { selector: ".card-grid", property: "column-gap", minPixels: 12, description: "Между колонками есть промежуток от 12 px" }] },
      { id: "mobile", title: "Средне · Адаптация к телефону", description: "Перестрой сетку на одну колонку при ширине 600 пикселей и меньше.", hint: "В медиазапросе max-width:600px измени grid-template-columns.", starter: ".card-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }\n@media (max-width: 600px) {\n  .card-grid { grid-template-columns: 1fr; }\n}", tests: [{ selector: ".card-grid", property: "display", expected: "grid", description: "На странице осталась Grid-сетка" }, { sourceIncludes: "@media", description: "Добавлен медиазапрос" }, { sourceIncludes: "max-width: 600px", description: "Медиазапрос ограничен мобильной шириной" }, { sourceIncludes: "grid-template-columns: 1fr", description: "Мобильный вариант использует одну колонку" }] },
      { id: "focus", title: "Сложно · Видимый клавиатурный фокус", description: "Добавь для кнопки заметный контур в состоянии focus-visible.", hint: "Не убирай outline без замены. Сделай focus-visible контрастным и вынеси контур от кнопки.", starter: ".solution-button { padding: 0.75rem 1rem; }\n.solution-button:focus-visible {\n  outline: 3px solid #087f83;\n  outline-offset: 3px;\n}", tests: [{ selector: ".solution-button", property: "padding-top", minPixels: 8, description: "Кнопка имеет удобный внутренний отступ" }, { sourceIncludes: ":focus-visible", description: "Фокус виден при управлении клавиатурой" }, { sourceIncludes: "outline:", description: "Фокус обозначен контуром" }] }
    ]
  }
};

const practiceLanguageNames = {
  javascript: "JavaScript",
  python: "Python",
  csharp: "C#",
  html: "HTML",
  css: "CSS"
};

function normalizeJson(value) {
  if (Array.isArray(value)) return value.map(normalizeJson);
  if (value && typeof value === "object") {
    return Object.keys(value).sort().reduce((result, key) => {
      result[key] = normalizeJson(value[key]);
      return result;
    }, {});
  }
  return value;
}

function renderResults(list, results) {
  list.replaceChildren();
  results.forEach((result) => {
    const item = document.createElement("li");
    item.className = result.passed ? "test-pass" : "test-fail";
    item.textContent = `${result.passed ? "✓" : "✗"} ${result.name}${result.detail ? ` — ${result.detail}` : ""}`;
    list.append(item);
  });
}

function runJavaScript(task, source) {
  const workerSource = `
    const sendResult = self.postMessage.bind(self);
    for (const name of ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts", "Worker", "SharedWorker", "BroadcastChannel"]) {
      try { Object.defineProperty(self, name, { value: undefined, writable: false, configurable: false }); } catch {}
    }
    try { Object.defineProperty(self, "postMessage", { value: undefined, writable: false, configurable: false }); } catch {}
    self.onmessage = ({ data }) => {
      try {
        const normalize = (value) => {
          if (Array.isArray(value)) return value.map(normalize);
          if (value && typeof value === "object") return Object.keys(value).sort().reduce((result, key) => { result[key] = normalize(value[key]); return result; }, Object.create(null));
          return value;
        };
        const solve = new Function("input", '"use strict";' + String.fromCharCode(10) + data.source + String.fromCharCode(10) + '; return solve(input);');
        const results = data.tests.map((test, index) => {
          try {
            const actual = solve(test.input);
            const passed = JSON.stringify(normalize(actual)) === JSON.stringify(normalize(test.expected));
            return { passed, name: "Тест " + (index + 1), detail: passed ? "" : "ожидалось " + JSON.stringify(test.expected) + ", получено " + JSON.stringify(actual) };
          } catch (error) {
            return { passed: false, name: "Тест " + (index + 1), detail: error && error.message ? error.message : String(error) };
          }
        });
        sendResult(results);
      } catch (error) {
        sendResult([{ passed: false, name: "Код не удалось разобрать", detail: error && error.message ? error.message : String(error) }]);
      }
    };
  `;
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));
    let worker;
    try {
      worker = new Worker(url);
    } catch (error) {
      URL.revokeObjectURL(url);
      reject(error);
      return;
    }
    const timeout = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error("Превышено время выполнения (1,5 секунды). Возможно, в решении бесконечный цикл."));
    }, 1500);
    worker.onmessage = (event) => {
      window.clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(event.data);
    };
    worker.onerror = (event) => {
      window.clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error(event.message || "Ошибка изолированного исполнителя."));
    };
    worker.postMessage({ source, tests: task.tests });
  });
}

function markupDocument(source) {
  const parsed = new DOMParser().parseFromString(source, "text/html");
  parsed.querySelectorAll("script, iframe, object, embed, base, link").forEach((element) => element.remove());
  parsed.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      if (attribute.name.toLowerCase().startsWith("on")) element.removeAttribute(attribute.name);
      if (["src", "srcset", "action", "formaction"].includes(attribute.name.toLowerCase()) && !attribute.value.startsWith("data:")) {
        element.removeAttribute(attribute.name);
      }
    });
  });
  parsed.querySelectorAll("meta[http-equiv='refresh' i]").forEach((element) => element.remove());
  const policy = parsed.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; form-action 'none';";
  parsed.head.prepend(policy);
  return `<!doctype html>${parsed.documentElement.outerHTML}`;
}

function loadPreview(iframe, source, mode, fixture) {
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error("Предпросмотр не завершился вовремя.")), 2500);
    iframe.onload = () => {
      window.clearTimeout(timeout);
      try {
        const previewDocument = iframe.contentDocument;
        if (!previewDocument) throw new Error("Недоступен изолированный DOM предпросмотра.");
        if (mode === "css") {
          const style = previewDocument.createElement("style");
          style.textContent = source;
          previewDocument.head.append(style);
        }
        resolve(previewDocument);
      } catch (error) {
        reject(error);
      }
    };
    iframe.srcdoc = mode === "html"
      ? markupDocument(source)
      : `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';"></head><body>${fixture}</body></html>`;
  });
}

function checkPreviewTests(task, source, previewDocument, language) {
  return task.tests.map((test) => {
    try {
      if (test.sourceIncludes) {
        return { passed: source.includes(test.sourceIncludes), name: test.description, detail: source.includes(test.sourceIncludes) ? "" : `в коде не найдено «${test.sourceIncludes}»` };
      }
      const element = previewDocument.querySelector(test.selector);
      if (!element) return { passed: false, name: test.description, detail: `элемент «${test.selector}» не найден` };
      if (language === "html") {
        if (test.attribute) {
          const actual = element.getAttribute(test.attribute);
          return { passed: actual === test.expected, name: test.description, detail: actual === test.expected ? "" : `атрибут ${test.attribute}: ${actual || "пусто"}` };
        }
        return { passed: true, name: test.description };
      }
      const actual = getComputedStyle(element).getPropertyValue(test.property).trim();
      if (test.minPixels !== undefined) {
        const passed = Number.parseFloat(actual) >= test.minPixels;
        return { passed, name: test.description, detail: passed ? "" : `получено ${actual || "0 px"}` };
      }
      return { passed: actual === test.expected, name: test.description, detail: actual === test.expected ? "" : `получено ${actual || "пустое значение"}` };
    } catch (error) {
      return { passed: false, name: test.description || "Проверка DOM", detail: error instanceof Error ? error.message : "Не удалось проверить результат." };
    }
  });
}

if (practiceRoot && languageKey && practiceTasks[languageKey]) {
  const config = practiceTasks[languageKey];
  const storedKey = `codeworld-custom-tasks:${languageKey}`;
  practiceRoot.innerHTML = `
    <div class="section-heading practice-heading">
      <p class="eyebrow">ТРЕНИРУЙСЯ НА ПРАКТИКЕ</p><h2>Задачи по ${practiceLanguageNames[languageKey]}</h2>
      <p>Выбери задачу, отредактируй решение и запусти проверку. Сложность растёт постепенно.</p>
    </div>
    <div class="practice-layout">
      <article class="practice-card">
        <h3>Условие задачи</h3>
        <div class="practice-controls">
          <label>Задача<select data-task-select></select></label>
          <p data-task-description></p><p class="task-hint" data-task-hint hidden></p>
          <div class="practice-actions"><button class="button" type="button" data-check-task>Проверить решение</button><button class="hint-button" type="button" data-hint-button>Показать подсказку</button></div>
          <p class="checker-note" data-checker-note></p>
          <ul class="practice-results" data-task-results aria-live="polite"></ul>
        </div>
      </article>
      <article class="practice-card">
        <h3>Редактор решения</h3>
        <label>Исходный код<textarea data-task-editor spellcheck="false" autocomplete="off" aria-label="Редактор кода для задачи"></textarea></label>
        <iframe class="practice-preview" data-task-preview title="Безопасный предпросмотр результата" sandbox="allow-same-origin" hidden></iframe>
      </article>
    </div>
    <article class="custom-task-card">
      <h3>Добавить задачу</h3>
      <p class="checker-note">Пользовательские задачи сохраняются только в localStorage этого браузера. Ожидаемое значение: JSON для JavaScript, CSS-проверка в формате selector|property|value, CSS/HTML-селектор для HTML, обязательный фрагмент исходника для Python/C#.</p>
      <form class="custom-task-form" data-custom-task-form>
        <label>Название<input name="title" required maxlength="100" placeholder="Например, обработка скидки"></label>
        <label>Ожидаемый результат / тест<input name="expected" required maxlength="160" placeholder="Например, 42 или #result"></label>
        <label class="form-wide">Условие<textarea name="description" required maxlength="600" rows="2" placeholder="Опиши, что должно делать решение"></textarea></label>
        <label class="form-wide">Подсказка<textarea name="hint" required maxlength="300" rows="2" placeholder="Дай направление, не готовый ответ"></textarea></label>
        <p class="custom-task-status form-wide" data-custom-task-status role="status" aria-live="polite"></p>
        <button class="button form-wide" type="submit">Сохранить задачу</button>
      </form>
    </article>`;

  const select = practiceRoot.querySelector("[data-task-select]");
  const editor = practiceRoot.querySelector("[data-task-editor]");
  const description = practiceRoot.querySelector("[data-task-description]");
  const hint = practiceRoot.querySelector("[data-task-hint]");
  const results = practiceRoot.querySelector("[data-task-results]");
  const preview = practiceRoot.querySelector("[data-task-preview]");
  const note = practiceRoot.querySelector("[data-checker-note]");
  const checkButton = practiceRoot.querySelector("[data-check-task]");
  const hintButton = practiceRoot.querySelector("[data-hint-button]");
  const customForm = practiceRoot.querySelector("[data-custom-task-form]");
  const customStatus = practiceRoot.querySelector("[data-custom-task-status]");
  let selectedTask = null;

  const readCustomTasks = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storedKey) || "[]");
      return Array.isArray(saved) ? saved.filter((task) => task && typeof task.id === "string" && typeof task.title === "string" && typeof task.expected === "string") : [];
    } catch (error) {
      customStatus.textContent = `Не удалось загрузить сохранённые задачи: ${error instanceof Error ? error.message : "ошибка данных."}`;
      customStatus.classList.add("is-error");
      return [];
    }
  };

  const updateTaskOptions = (preferredId) => {
    const customTasks = readCustomTasks();
    const allTasks = [...config.tasks, ...customTasks];
    select.replaceChildren();
    allTasks.forEach((task) => {
      const option = document.createElement("option");
      option.value = task.id;
      option.textContent = task.title;
      select.append(option);
    });
    const chosen = allTasks.find((task) => task.id === preferredId) || allTasks[0];
    if (!chosen) return;
    select.value = chosen.id;
    selectedTask = chosen;
    description.textContent = chosen.description;
    hint.textContent = chosen.hint;
    hint.hidden = true;
    editor.value = chosen.starter || "";
    results.replaceChildren();
    preview.hidden = true;
    note.textContent = chosen.isCustom
      ? (languageKey === "javascript" ? "Пользовательская задача: ожидаемое значение проверяется настоящим запуском solve(null) в Worker." : languageKey === "html" || languageKey === "css" ? "Пользовательская задача: ожидаемый селектор/стиль проверяется в изолированном предпросмотре." : "Пользовательская задача: локальная проверка наличия ожидаемого фрагмента исходника; код не исполняется.")
      : config.mode;
  };

  updateTaskOptions();
  select.addEventListener("change", () => updateTaskOptions(select.value));
  hintButton.addEventListener("click", () => {
    hint.hidden = !hint.hidden;
    hintButton.textContent = hint.hidden ? "Показать подсказку" : "Скрыть подсказку";
  });

  checkButton.addEventListener("click", async () => {
    checkButton.disabled = true;
    checkButton.textContent = "Проверяем…";
    results.replaceChildren();
    try {
      let testResults;
      if (languageKey === "javascript") {
        const task = selectedTask.isCustom
          ? { tests: [{ input: null, expected: JSON.parse(selectedTask.expected) }] }
          : selectedTask;
        testResults = await runJavaScript(task, editor.value);
      } else if (languageKey === "html" || languageKey === "css") {
        preview.hidden = false;
        const documentPreview = await loadPreview(preview, editor.value, languageKey, config.fixture || "");
        const task = selectedTask;
        if (task.isCustom) {
          if (languageKey === "html") task.tests = [{ selector: task.expected, description: `В предпросмотре существует селектор ${task.expected}` }];
          else {
            const [selectorText, property, expected] = task.expected.split("|").map((part) => part.trim());
            if (!selectorText || !property || !expected) throw new Error("Для CSS укажи тест в формате selector|property|value.");
            task.tests = [{ selector: selectorText, property, expected, description: `Вычисленный стиль ${selectorText} → ${property} равен ${expected}` }];
          }
        }
        testResults = checkPreviewTests(task, editor.value, documentPreview, languageKey);
      } else if (selectedTask.isCustom) {
        testResults = [{ passed: editor.value.includes(selectedTask.expected), name: "Ожидаемый фрагмент присутствует в исходнике", detail: editor.value.includes(selectedTask.expected) ? "" : `фрагмент «${selectedTask.expected}» не найден` }];
      } else {
        testResults = selectedTask.checks.map((check) => {
          const passed = new RegExp(check.pattern, "m").test(editor.value);
          return { passed, name: check.name, detail: passed ? "" : "проверь условие и попробуй ещё раз" };
        });
      }
      renderResults(results, testResults);
      const passed = testResults.filter((test) => test.passed).length;
      const summary = document.createElement("li");
      summary.className = passed === testResults.length ? "test-pass" : "test-fail";
      summary.textContent = passed === testResults.length ? `Задача решена: ${passed}/${testResults.length} проверок пройдено.` : `Пройдено ${passed} из ${testResults.length}. Исправь отмеченные пункты и попробуй снова.`;
      results.append(summary);
    } catch (error) {
      renderResults(results, [{ passed: false, name: "Проверка не завершилась", detail: error instanceof Error ? error.message : "Неизвестная ошибка." }]);
    } finally {
      checkButton.disabled = false;
      checkButton.textContent = "Проверить решение";
    }
  });

  customForm.addEventListener("submit", (event) => {
    event.preventDefault();
    customStatus.classList.remove("is-error");
    if (!customForm.reportValidity()) return;
    try {
      const tasks = readCustomTasks();
      if (tasks.length >= 30) throw new Error("Можно сохранить не более 30 пользовательских задач для одного языка.");
      const data = new FormData(customForm);
      const task = {
        id: `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title: `Своя · ${String(data.get("title")).trim()}`,
        description: String(data.get("description")).trim(),
        hint: String(data.get("hint")).trim(),
        expected: String(data.get("expected")).trim(),
        isCustom: true
      };
      tasks.push(task);
      localStorage.setItem(storedKey, JSON.stringify(tasks));
      updateTaskOptions(task.id);
      customForm.reset();
      customStatus.textContent = "Задача сохранена. Она доступна в списке выше.";
    } catch (error) {
      customStatus.classList.add("is-error");
      customStatus.textContent = `Не удалось сохранить задачу: ${error instanceof Error ? error.message : "ошибка хранилища."}`;
    }
  });
}
