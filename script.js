// Адреса API і скільки новин показуємо на одній сторінці
const API = "https://api.spaceflightnewsapi.net/v4/";
const PAGE_SIZE = 9;

// Яка зараз сторінка сайту (береться з data-page у <body>)
const pageName = document.body.dataset.page;

// Змінні, які змінюються під час роботи
let currentPage = 1;
let totalCount = 0;
let items = [];
let searchText = "";

// ---------- Закладки (localStorage) ----------

function getSaved() {
  const data = localStorage.getItem("saved-news");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function setSaved(list) {
  localStorage.setItem("saved-news", JSON.stringify(list));
}

function isSaved(id, kind) {
  const list = getSaved();
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id && list[i].kind === kind) {
      return true;
    }
  }
  return false;
}

// Додати або прибрати закладку
function toggleSave(id) {
  let list = getSaved();

  if (isSaved(id, pageName)) {
    list = list.filter(function (item) {
      return !(item.id === id && item.kind === pageName);
    });
  } else {
    const news = items.find(function (item) {
      return item.id === id;
    });
    news.kind = pageName;
    news.note = "";
    list.push(news);
  }

  setSaved(list);
  showNews(); // перемальовуємо картки, щоб змінився напис кнопки
}

// ---------- Допоміжні функції ----------

// Щоб текст з API не зламав сторінку
function clean(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("uk-UA");
}

// ---------- Новини, блоги, звіти ----------

async function loadNews() {
  const message = document.getElementById("message");
  message.textContent = "Завантаження...";

  // Складаємо адресу запиту
  let url = API + pageName + "/?limit=" + PAGE_SIZE;
  url += "&offset=" + (currentPage - 1) * PAGE_SIZE;
  url += "&ordering=-published_at";
  if (searchText !== "") {
    url += "&search=" + encodeURIComponent(searchText);
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Помилка сервера: " + response.status);
    }
    const data = await response.json();
    items = data.results;
    totalCount = data.count;
    message.textContent = "";
    showNews();
  } catch (error) {
    message.textContent = "Не вдалося завантажити дані. Спробуй ще раз.";
    console.log(error);
  }
}

function showNews() {
  const container = document.getElementById("news-list");
  let html = "";

  if (items.length === 0) {
    document.getElementById("message").textContent = "Нічого не знайдено.";
  }

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const saveText = isSaved(item.id, pageName) ? "♥ Збережено" : "♡ Зберегти";

    html += `
      <div class="card">
        <img src="${clean(item.image_url)}" alt="">
        <div class="card-body">
          <span class="card-site">${clean(item.news_site)} · ${formatDate(item.published_at)}</span>
          <h3>${clean(item.title)}</h3>
          <p>${clean(item.summary)}</p>
          <div class="card-buttons">
            <a href="${clean(item.url)}" target="_blank">Читати</a>
            <button onclick="toggleSave(${item.id})">${saveText}</button>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;

  // Оновлюємо кнопки сторінок
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  document.getElementById("page-info").textContent =
    "Сторінка " + currentPage + " з " + totalPages;
  document.getElementById("prev").disabled = currentPage <= 1;
  document.getElementById("next").disabled = currentPage >= totalPages;
}

function setupFeedPage() {
  const searchInput = document.getElementById("search");

  document.getElementById("search-btn").onclick = function () {
    searchText = searchInput.value.trim();
    currentPage = 1;
    loadNews();
  };

  // Пошук і по натисканню Enter
  searchInput.onkeydown = function (event) {
    if (event.key === "Enter") {
      document.getElementById("search-btn").click();
    }
  };

  document.getElementById("prev").onclick = function () {
    currentPage--;
    loadNews();
    window.scrollTo(0, 0);
  };

  document.getElementById("next").onclick = function () {
    currentPage++;
    loadNews();
    window.scrollTo(0, 0);
  };

  loadNews();
}

// ---------- Сторінка закладок ----------

function showSaved() {
  const container = document.getElementById("saved-list");
  const message = document.getElementById("message");
  const list = getSaved();
  let html = "";

  if (list.length === 0) {
    message.textContent = "Закладок поки немає. Додай щось зі сторінки новин.";
  } else {
    message.textContent = "";
  }

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    html += `
      <div class="saved-item">
        <img src="${clean(item.image_url)}" alt="">
        <div class="saved-info">
          <span class="card-site">${clean(item.news_site)} · ${formatDate(item.published_at)}</span>
          <h3>${clean(item.title)}</h3>
          <textarea id="note-${i}" rows="2" placeholder="Нотатка...">${clean(item.note)}</textarea>
          <button onclick="saveNote(${i})">Зберегти нотатку</button>
          <a href="${clean(item.url)}" target="_blank">Читати</a>
          <button class="remove-btn" onclick="removeSaved(${i})">Видалити</button>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

function saveNote(index) {
  const list = getSaved();
  list[index].note = document.getElementById("note-" + index).value;
  setSaved(list);
  alert("Нотатку збережено!");
}

function removeSaved(index) {
  const list = getSaved();
  list.splice(index, 1);
  setSaved(list);
  showSaved();
}

// ---------- Запуск ----------

if (pageName === "saved") {
  showSaved();
} else {
  setupFeedPage();
}
