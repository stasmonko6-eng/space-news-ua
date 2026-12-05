# Орбіта — новини космосу

React-застосунок для перегляду актуальних новин космічної індустрії. Проєкт створив Монько Станіслав, група 1П-24, як індивідуальну роботу SE038.

## Можливості

- стрічка космічних новин із пошуком, фільтром за джерелом і датами та пагінацією;
- окремі розділи блогів і звітів;
- сторінка матеріалу з обкладинкою, коротким змістом, джерелом і посиланням на оригінал;
- закладки та особисті нотатки з перевіркою введення;
- збереження закладок і нотаток у `localStorage`.

## Скріншот

Після запуску застосунку зроби скріншот головної сторінки й збережи його як `docs/screenshot.png`, щоб він відображався нижче.

Перед здачею додай знімок екрана головної сторінки у файл `docs/screenshot.png`, а тоді розкоментуй рядок нижче:

<!-- ![Скріншот застосунку](docs/screenshot.png) -->

## API

Застосунок використовує [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/). API публічне та не потребує ключа. Усі HTTP-запити зібрані у `src/services/spaceNewsApi.js`.

## Локальний запуск

Потрібен Node.js 20 або новіший.

```bash
npm install
cp .env.example .env
npm run dev
```

Відкрий адресу, яку Vite покаже в терміналі (зазвичай `http://localhost:5173`). На Windows PowerShell файл середовища можна створити командою `Copy-Item .env.example .env`.

Змінна `VITE_API_BASE_URL` має значення за замовчуванням `https://api.spaceflightnewsapi.net/v4`. Секретного ключа для цього API немає. Файл `.env` не додається до Git.

Для production-збірки виконай `npm run build`; результат з’явиться у папці `dist`.

## Публікація на GitHub

1. Створи на GitHub **public repository** з назвою `space-news-ua`. Не додавай автоматично README, `.gitignore` або ліцензію — вони вже є у проєкті.
2. У терміналі в папці проєкту виконай:

```bash
git init
git add .
git commit -m "Створи застосунок новин космосу"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГІН/space-news-ua.git
git push -u origin main
```

3. Заміни `ВАШ_ЛОГІН` на свій GitHub username. Якщо Git попросить увійти — заверши авторизацію у браузері.
4. Посилання на репозиторій матиме вигляд `https://github.com/ВАШ_ЛОГІН/space-news-ua`.

Після наступних змін відправляй коміти так:

```bash
git add .
git commit -m "Додай фільтр новин за датою"
git push
```

## Деплой на Vercel

1. Увійди на [vercel.com](https://vercel.com) через GitHub і натисни **Add New → Project**.
2. Імпортуй репозиторій `space-news-ua`.
3. Залиш Framework Preset `Vite`, Build Command `npm run build` і Output Directory `dist`.
4. Натисни **Deploy**. Додаткові API-ключі чи змінні середовища не потрібні.
5. Скопіюй адресу проєкту виду `https://space-news-ua-....vercel.app`. Її додай до цього README і надішли разом із GitHub-посиланням у Moodle.

## Структура

```text
src/
  components/   # спільні компоненти та стани завантаження
  hooks/        # робота із закладками
  pages/        # сторінки застосунку
  services/     # запити до Spaceflight News API
```
