/* =================================
   PIXEL SEARCH — APPLICATION
   BYOK + OpenRouter + Quota + Clickable Links + 18+ Gate
================================= */

const WORKER_URL = "https://pixel-search-api.diggog466.workers.dev/";
const KEY_STORAGE = "pixelSearchOpenRouterKey";
const ADULT_STORAGE_KEY = "pixelSearchAdultConfirmed";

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
    notConnected: "Поисковая система пока не подключена.",
    connecting: "Проверяем соединение с сервером...",
    slowLoading: "Загрузка может занять 10–30 секунд. Пожалуйста, подождите.",
    connected: "Соединение с сервером Pixel Search установлено.",
    connectionError: "Не удалось связаться с сервером. Попробуйте позже.",
    adultGate: "Вам есть 18 лет?",
    adultYes: "Да",
    adultNo: "Нет",
    adultBlocked: "Контент скрыт: подтверждение возраста не получено.",
    keyTitle: "Ключ OpenRouter (BYOK)",
    keyPlaceholder: "Вставьте ваш API-ключ sk-or-v1-...",
    keySave: "СОХРАНИТЬ КЛЮЧ",
    keySaved: "Ключ сохранён локально в браузере.",
    keyMissing: "Укажите ваш API-ключ OpenRouter перед поиском.",
    keyGet: "Получить бесплатный ключ ↗",
    keyNote: "Ключ хранится только у вас в браузере и не передаётся третьим лицам.",
    quotaLabel: "Лимит запросов:",
    quotaRemaining: "осталось",
    quotaUsed: "Использовано сегодня",
    quotaUnavailable: "не удалось проверить лимит",
    quotaFreeNote: "Бесплатный тариф: 50 запросов/день (сброс в 00:00 UTC)."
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
    notConnected: "The search engine is not connected yet.",
    connecting: "Checking server connection...",
    slowLoading: "Loading may take 10–30 seconds. Please wait.",
    connected: "Connection to the Pixel Search server established.",
    connectionError: "Could not connect to the server. Please try again later.",
    adultGate: "Are you 18 or older?",
    adultYes: "Yes",
    adultNo: "No",
    adultBlocked: "Content hidden: age confirmation not received.",
    keyTitle: "OpenRouter Key (BYOK)",
    keyPlaceholder: "Paste your API key sk-or-v1-...",
    keySave: "SAVE KEY",
    keySaved: "Key saved locally in browser.",
    keyMissing: "Please provide your OpenRouter API key before search.",
    keyGet: "Get free key ↗",
    keyNote: "Key is stored only in your browser and never shared.",
    quotaLabel: "Request limit:",
    quotaRemaining: "remaining",
    quotaUsed: "Used today",
    quotaUnavailable: "could not check quota",
    quotaFreeNote: "Free tier: 50 requests/day (resets at 00:00 UTC)."
  },
  de: {
    heading: "Informationssuche",
    placeholder: "Suchanfrage eingeben...",
    search: "SUCHEN",
    results: "Suchergebnisse",
    empty: "Hier erscheinen die Suchergebnisse.",
    vpn: "Ein VPN wird für eine umfassendere Suche empfohlen.",
    footer: "Informationstool",
    settings: "EINSTELLUNGEN",
    notConnected: "Die Suchmaschine ist noch nicht verbunden.",
    connecting: "Serververbindung wird überprüft...",
    slowLoading: "Die Suche kann 10–30 Sekunden dauern. Bitte warten.",
    connected: "Verbindung zum Pixel-Search-Server hergestellt.",
    connectionError: "Verbindung zum Server fehlgeschlagen. Bitte später erneut versuchen.",
    adultGate: "Sind Sie 18 Jahre oder älter?",
    adultYes: "Ja",
    adultNo: "Nein",
    adultBlocked: "Inhalt verborgen: Altersbestätigung nicht erhalten.",
    keyTitle: "OpenRouter-Schlüssel (BYOK)",
    keyPlaceholder: "OpenRouter-API-Schlüssel sk-or-v1-... einfügen",
    keySave: "SCHLÜSSEL SPEICHERN",
    keySaved: "Schlüssel lokal im Browser gespeichert.",
    keyMissing: "Bitte geben Sie Ihren OpenRouter-API-Schlüssel vor der Suche ein.",
    keyGet: "Kostenlosen Schlüssel erhalten ↗",
    keyNote: "Der Schlüssel wird nur in Ihrem Browser gespeichert und nicht weitergegeben.",
    quotaLabel: "Anfragelimit:",
    quotaRemaining: "verbleibend",
    quotaUsed: "Heute verbraucht",
    quotaUnavailable: "Limit konnte nicht geprüft werden",
    quotaFreeNote: "Kostenloser Tarif: 50 Anfragen/Tag (Reset um 00:00 UTC)."
  },
  fr: {
    heading: "Recherche d'informations",
    placeholder: "Saisissez votre recherche...",
    search: "RECHERCHER",
    results: "Résultats de recherche",
    empty: "Les résultats apparaîtront ici.",
    vpn: "Un VPN est recommandé pour une recherche plus large.",
    footer: "Outil d'information",
    settings: "PARAMÈTRES",
    notConnected: "Le moteur de recherche n'est pas encore connecté.",
    connecting: "Vérification de la connexion au serveur...",
    slowLoading: "La recherche peut prendre 10–30 secondes. Veuillez patienter.",
    connected: "Connexion au serveur Pixel Search établie.",
    connectionError: "Impossible de joindre le serveur. Réessayez plus tard.",
    adultGate: "Avez-vous 18 ans ou plus ?",
    adultYes: "Oui",
    adultNo: "Non",
    adultBlocked: "Contenu masqué : confirmation d'âge non reçue.",
    keyTitle: "Clé OpenRouter (BYOK)",
    keyPlaceholder: "Collez votre clé API sk-or-v1-...",
    keySave: "ENREGISTRER LA CLÉ",
    keySaved: "Clé enregistrée localement dans le navigateur.",
    keyMissing: "Veuillez fournir votre clé API OpenRouter avant la recherche.",
    keyGet: "Obtenir une clé gratuite ↗",
    keyNote: "La clé est stockée uniquement dans votre navigateur et n'est jamais partagée.",
    quotaLabel: "Limite de requêtes :",
    quotaRemaining: "restantes",
    quotaUsed: "Utilisé aujourd'hui",
    quotaUnavailable: "impossible de vérifier la limite",
    quotaFreeNote: "Offre gratuite : 50 requêtes/jour (réinitialisation à 00:00 UTC)."
  },
  es: {
    heading: "Búsqueda de información",
    placeholder: "Introduce tu consulta...",
    search: "BUSCAR",
    results: "Resultados de búsqueda",
    empty: "Aquí aparecerán los resultados.",
    vpn: "Se recomienda usar VPN para una búsqueda más amplia.",
    footer: "Herramienta de información",
    settings: "AJUSTES",
    notConnected: "El motor de búsqueda aún no está conectado.",
    connecting: "Comprobando la conexión con el servidor...",
    slowLoading: "La búsqueda puede tardar 10–30 segundos. Por favor, espera.",
    connected: "Conexión con el servidor Pixel Search establecida.",
    connectionError: "No se pudo conectar con el servidor. Inténtalo más tarde.",
    adultGate: "¿Tienes 18 años o más?",
    adultYes: "Sí",
    adultNo: "No",
    adultBlocked: "Contenido oculto: no se recibió la confirmación de edad.",
    keyTitle: "Clave OpenRouter (BYOK)",
    keyPlaceholder: "Pega tu clave API sk-or-v1-...",
    keySave: "GUARDAR CLAVE",
    keySaved: "Clave guardada localmente en el navegador.",
    keyMissing: "Proporciona tu clave API de OpenRouter antes de buscar.",
    keyGet: "Obtener clave gratuita ↗",
    keyNote: "La clave se almacena solo en tu navegador y nunca se comparte.",
    quotaLabel: "Límite de solicitudes:",
    quotaRemaining: "restantes",
    quotaUsed: "Usado hoy",
    quotaUnavailable: "no se pudo comprobar el límite",
    quotaFreeNote: "Plan gratuito: 50 solicitudes/día (reinicio a las 00:00 UTC)."
  }
};

// APPLY LANGUAGE

function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "ru";
  const dictionary = translations[selectedLanguage];

  document.documentElement.lang = selectedLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (dictionary[key]) element.placeholder = dictionary[key];
  });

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
  const quotaNote = document.getElementById("quota-note");
  if (quotaNote) quotaNote.textContent = dictionary.quotaFreeNote;
}

languageSelect.addEventListener("change", () => {
  setLanguage(languageSelect.value);
  refreshQuota(translations[languageSelect.value] || translations.ru);
});

// 18+ GATE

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

// QUOTA

async function refreshQuota(dictionary) {
  const quotaEl = document.getElementById("api-key-quota");
  if (!quotaEl) return;

  const userKey = (localStorage.getItem(KEY_STORAGE) || "").trim();
  if (!userKey) {
    quotaEl.textContent = "";
    return;
  }

  try {
    const res = await fetch(WORKER_URL + "quota", {
      method: "GET",
      headers: { "X-User-Api-Key": userKey }
    });

    const data = await res.json();

    if (!res.ok || data.status !== "ok" || !data.quota) {
      quotaEl.textContent = dictionary.quotaUnavailable;
      return;
    }

    const q = data.quota;
    if (q.limit && q.remaining !== null && q.limit > 0) {
      quotaEl.textContent = `${dictionary.quotaLabel} ${q.remaining} / ${q.limit} ${dictionary.quotaRemaining}`;
    } else if (q.used !== null) {
      quotaEl.textContent = `${dictionary.quotaUsed}: ${q.used}`;
    } else {
      quotaEl.textContent = dictionary.quotaFreeNote;
    }
  } catch {
    quotaEl.textContent = dictionary.quotaUnavailable;
  }
}

// KEY PANEL

function createKeyPanel() {
  const panel = document.createElement("section");
  panel.className = "key-panel";
  panel.id = "key-panel";

  const title = document.createElement("h3");
  title.id = "key-title";
  title.textContent = "Ключ OpenRouter (BYOK)";

  const input = document.createElement("input");
  input.type = "password";
  input.id = "api-key-input";
  input.placeholder = "Вставьте ваш API-ключ sk-or-v1-...";
  input.autocomplete = "off";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.id = "api-key-save";
  saveBtn.textContent = "СОХРАНИТЬ КЛЮЧ";

  const getLink = document.createElement("a");
  getLink.id = "api-key-get";
  getLink.href = "https://openrouter.ai/keys";
  getLink.target = "_blank";
  getLink.rel = "noopener noreferrer";
  getLink.textContent = "Получить бесплатный ключ ↗";
  getLink.className = "key-get-link";

  const quota = document.createElement("p");
  quota.id = "api-key-quota";
  quota.className = "key-status";

  const quotaNote = document.createElement("p");
  quotaNote.id = "quota-note";
  quotaNote.className = "key-note";
  quotaNote.textContent = "Бесплатный тариф: 50 запросов/день (сброс в 00:00 UTC).";

  const note = document.createElement("p");
  note.id = "key-note";
  note.className = "key-note";
  note.textContent = "Ключ хранится только у вас в браузере и не передаётся третьим лицам.";

  const status = document.createElement("p");
  status.id = "api-key-status";
  status.className = "key-status";

  panel.append(title, input, saveBtn, getLink, quota, quotaNote, note, status);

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
    refreshQuota(translations[languageSelect.value] || translations.ru);
  });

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

  // Таймер: через 3 секунды показываем предупреждение о долгой загрузке
  const slowTimer = setTimeout(() => {
    const slowMessage = document.createElement("p");
    slowMessage.textContent = dictionary.slowLoading;
    slowMessage.style.color = "var(--pink-light)";
    slowMessage.style.marginTop = "8px";
    resultsBox.appendChild(slowMessage);
  }, 3000);

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Api-Key": userKey
      },
      body: JSON.stringify({ query, language })
    });

    clearTimeout(slowTimer);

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

    refreshQuota(dictionary);

  } catch (error) {
    clearTimeout(slowTimer);
    console.error("Pixel Search connection error:", error);
    resultMessage.textContent = dictionary.connectionError + " (" + error.message + ")";
  }
});

// INITIALIZE

createKeyPanel();
setLanguage(languageSelect.value);
refreshQuota(translations[languageSelect.value] || translations.ru);

// SERVICE WORKER REGISTRATION

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(registration => {
        console.log("Pixel Search: Service Worker registered", registration);
      })
      .catch(error => {
        console.error("Pixel Search: Service Worker registration failed", error);
      });
  });
}
