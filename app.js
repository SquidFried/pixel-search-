/* =================================
   PIXEL SEARCH — APPLICATION (BYOK)
================================= */

const WORKER_URL = "https://pixel-search-api.diggog466.workers.dev/";
const KEY_STORAGE = "pixelSearchRuncrateKey";

const languageSelect = document.getElementById("language");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsBox = document.getElementById("results");

// TRANSLATIONS

const translations = {
  ru: {
    heading: "Поиск информации",
    placeholder: "Введите поисковый запрос...",
    search: "НАЙТИ",
    results: "Результаты поиска",
    empty: "Здесь появятся найденные материалы.",
    vpn: "Рекомендуется VPN для более обширного поиска.",
    footer: "Информационный инструмент",
    settings: "НАСТРОЙКИ",
    connecting: "Проверяем соединение с сервером...",
    connectionError: "Не удалось связаться с сервером. Попробуйте позже.",
    adultGate: "Вам есть 18 лет?",
    adultYes: "Да",
    adultNo: "Нет",
    adultBlocked: "Контент скрыт: подтверждение возраста не получено.",
    keyTitle: "Ключ Runcrate (BYOK)",
    keyPlaceholder: "Вставьте ваш API-ключ rc_live_...",
    keySave: "СОХРАНИТЬ КЛЮЧ",
    keySaved: "Ключ сохранён локально в браузере.",
    keyMissing: "Укажите ваш API-ключ Runcrate перед поиском.",
    keyGet: "Получить бесплатный ключ ↗",
    keyNote: "Ключ хранится только у вас в браузере и не передаётся третьим лицам."
  },
  en: {
    heading: "Information Search",
    placeholder: "Enter your search query...",
    search: "SEARCH",
    results: "Search Results",
    empty: "Your search results will appear here.",
    vpn: "VPN is recommended for a broader search.",
    footer: "Information tool",
    settings: "SETTINGS",
    connecting: "Checking server connection...",
    connectionError: "Could not connect to the server. Please try again later.",
    adultGate: "Are you 18 or older?",
    adultYes: "Yes",
    adultNo: "No",
    adultBlocked: "Content hidden: age confirmation not received.",
    keyTitle: "Runcrate Key (BYOK)",
    keyPlaceholder: "Paste your API key rc_live_...",
    keySave: "SAVE KEY",
    keySaved: "Key saved locally in browser.",
    keyMissing: "Please provide your Runcrate API key before search.",
    keyGet: "Get free key ↗",
    keyNote: "Key is stored only in your browser and never shared."
  }
};

function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "ru";
  const dictionary = translations[selectedLanguage];
  document.documentElement.lang = selectedLanguage;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dictionary[key]) el.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dictionary[key]) el.placeholder = dictionary[key];
  });

  // Обновляем тексты блока ключа, если он уже создан
  const keyTitle = document.getElementById("key-title");
  if (keyTitle) keyTitle.textContent = dictionary.keyTitle;
  const keyInput = document.getElementById("api-key-input");
  if (keyInput) keyInput.placeholder = dictionary.keyPlaceholder;
  const keyBtn = document.getElementById("api-key-save");
  if (keyBtn) keyBtn.textContent = dictionary.keySave;
  const keyGet = document.getElementById("api-key-get");
  if (keyGet) keyGet.textContent = dictionary.keyGet;
  const keyNote = document.getElementById("key-note");
  if (keyNote) keyNote.textContent = dictionary.keyNote;
}

languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));

// 18+ GATE

const ADULT_STORAGE_KEY = "pixelSearchAdultConfirmed";

function isAdultConfirmed() {
  try { return localStorage.getItem(ADULT_STORAGE_KEY) === "yes"; } catch { return false; }
}
function setAdultConfirmed(value) {
  try { localStorage.setItem(ADULT_STORAGE_KEY, value ? "yes" : "no"); } catch {}
}

function renderAdultGate(dictionary, onConfirmed) {
  const gate = document.createElement("div");
  gate.className = "adult-gate";

  const question = document.createElement("p");
  question.textContent = dictionary.adultGate;

  const yes = document.createElement("button");
  yes.type = "button";
  yes.textContent = dictionary.adultYes;

  const no = document.createElement("button");
  no.type = "button";
  no.textContent = dictionary.adultNo;

  yes.addEventListener("click", () => {
    setAdultConfirmed(true);
    onConfirmed();
  });

  no.addEventListener("click", () => {
    setAdultConfirmed(false);
    gate.replaceChildren();
    const blocked = document.createElement("p");
    blocked.textContent = dictionary.adultBlocked;
    gate.appendChild(blocked);
  });

  gate.append(question, yes, no);
  return gate;
}

// RENDER FORMATTED (кликабельные ссылки)

function renderFormatted(formatted) {
  const pre = document.createElement("pre");
  pre.className = "formatted-output";

  const linkPattern =
    /(->\s*\[([^\]]+)\])|(\[[^\]]+\]\((https?:\/\/[^\s)]+)\))|(https?:\/\/[^\s<>"']+)/g;

  let lastIndex = 0;
  let match;

  while ((match = linkPattern.exec(formatted)) !== null) {
    if (match.index > lastIndex) {
      pre.appendChild(document.createTextNode(formatted.slice(lastIndex, match.index)));
    }

    let url = null;
    let label = null;

    if (match[2]) {
      url = match[2].trim();
      label = url.replace(/^https?:\/\//, "");
    } else if (match[4]) {
      url = match[4].trim();
      label = match[0].replace(/^\[([^\]]+)\].*$/, "$1");
    } else if (match[5]) {
      url = match[5].trim();
      label = url.replace(/^https?:\/\//, "");
    }

    if (url && /^https?:\/\//i.test(url)) {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = label || url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      pre.appendChild(a);
    } else {
      pre.appendChild(document.createTextNode(match[0]));
    }
    lastIndex = linkPattern.lastIndex;
  }

  if (lastIndex < formatted.length) {
    pre.appendChild(document.createTextNode(formatted.slice(lastIndex)));
  }
  return pre;
}

// BYOK KEY UI

function createKeyPanel() {
  const panel = document.createElement("section");
  panel.className = "key-panel";
  panel.id = "key-panel";

  const title = document.createElement("h3");
  title.id = "key-title";
  title.textContent = "Ключ Runcrate (BYOK)";

  const input = document.createElement("input");
  input.type = "password";
  input.id = "api-key-input";
  input.placeholder = "Вставьте ваш API-ключ rc_live_...";
  input.autocomplete = "off";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.id = "api-key-save";
  saveBtn.textContent = "СОХРАНИТЬ КЛЮЧ";

  const getLink = document.createElement("a");
  getLink.id = "api-key-get";
  getLink.href = "https://www.runcrate.ai/inference/free";
  getLink.target = "_blank";
  getLink.rel = "noopener noreferrer";
  getLink.textContent = "Получить бесплатный ключ ↗";
  getLink.className = "key-get-link";

  const note = document.createElement("p");
  note.id = "key-note";
  note.className = "key-note";
  note.textContent = "Ключ хранится только у вас в браузере и не передаётся третьим лицам.";

  const status = document.createElement("p");
  status.id = "api-key-status";
  status.className = "key-status";

  panel.append(title, input, saveBtn, getLink, note, status);

  // Подставить сохранённый ключ
  const stored = localStorage.getItem(KEY_STORAGE);
  if (stored) input.value = stored;

  saveBtn.addEventListener("click", () => {
    const val = input.value.trim();
    if (!val) {
      status.textContent = "Ключ пустой.";
      return;
    }
    localStorage.setItem(KEY_STORAGE, val);
    status.textContent = "Ключ сохранён локально в браузере.";
  });

  // Вставить перед секцией результатов
  const resultsSection = document.querySelector(".results-section");
  if (resultsSection) {
    resultsSection.parentNode.insertBefore(panel, resultsSection);
  }
}

// SEARCH FORM

searchForm.addEventListener("submit", async event => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (!query) return;

  const language = translations[languageSelect.value] ? languageSelect.value : "ru";
  const dictionary = translations[language];

  const userKey = (localStorage.getItem(KEY_STORAGE) || "").trim();
  if (!userKey) {
    resultsBox.replaceChildren();
    const warn = document.createElement("p");
    warn.textContent = dictionary.keyMissing;
    resultsBox.appendChild(warn);
    return;
  }

  resultsBox.replaceChildren();
  const resultMessage = document.createElement("p");
  resultMessage.textContent = dictionary.connecting;
  resultsBox.appendChild(resultMessage);

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Api-Key": userKey
      },
      body: JSON.stringify({ query, language })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || ("Server error " + response.status));
    }

    const data = await response.json();
    if (data.status !== "ok" || data.project !== "Pixel Search") {
      throw new Error(data.message || "Unexpected server response");
    }

    resultsBox.replaceChildren();

    if (data.adult && !isAdultConfirmed()) {
      const gate = renderAdultGate(dictionary, () => {
        resultsBox.replaceChildren();
        if (data.formatted) resultsBox.appendChild(renderFormatted(data.formatted));
      });
      resultsBox.appendChild(gate);
      return;
    }

    if (data.formatted) {
      resultsBox.appendChild(renderFormatted(data.formatted));
    } else {
      const empty = document.createElement("p");
      empty.textContent = dictionary.empty;
      resultsBox.appendChild(empty);
    }

  } catch (error) {
    console.error("Pixel Search error:", error);
    resultMessage.textContent = dictionary.connectionError + " (" + error.message + ")";
  }
});

// INITIALIZE

createKeyPanel();
setLanguage(languageSelect.value);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("SW registered", reg))
      .catch(err => console.error("SW failed", err));
  });
}
