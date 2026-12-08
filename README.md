# Орбіта — новини космосу

Простий React-застосунок із чотирма екранами: новини, блоги, звіти місій і закладки. Дані беруться з Spaceflight News API. Закладки та нотатки зберігаються в браузері.

**Демо:** https://space-news-ua.vercel.app/  
**Репозиторій:** https://github.com/stasmonko6-eng/space-news-ua

## Запуск на комп’ютері
1. Встанови Node.js 20.19+ або 22.12+.
2. Відкрий цю папку в VS Code.
3. У терміналі виконай `npm install`, потім `npm run dev`.
4. Відкрий адресу, яку покаже термінал. Не запускай `index.html` подвійним кліком.

API ключа не потребує. Для зміни адреси API створи `.env` на основі `.env.example`.

## Структура
- `src/pages/` — чотири сторінки: `Home.jsx`, `Blogs.jsx`, `Reports.jsx`, `Saved.jsx`.
- `src/components/NewsFeed.jsx` — спільний список новин.
- `src/services/` — запити до API та закладки.

## Як замінити старий сайт у GitHub
1. Завантаж ZIP цього проєкту й розпакуй його.
2. У GitHub Desktop відкрий клон `stasmonko6-eng/space-news-ua`.
3. Скопіюй файли з розпакованої папки в кореневу папку клону. Підтверди заміну.
4. Видали старі `blogs.html`, `reports.html`, `saved.html`, `script.js`, `style.css`.
5. У GitHub Desktop створи коміт `Convert space news site to React` і натисни **Push origin**.
6. Після Push Vercel запустить деплой. Якщо попросить налаштування: Build Command — `npm run build`, Output Directory — `dist`.

Не копіюй `node_modules` чи `dist`. Додай власний скриншот до `public/screenshot.png`, якщо він потрібен у README.
