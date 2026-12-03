# Кіно — Movie Explorer

Україномовний каталог саме фільмів: пошук, жанри, сортування, деталі, watchlist і власний журнал оцінок та нотаток.

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
npm install
```

Створіть файл `.env` на основі `.env.example` і вкажіть TMDB API Read Access Token у `VITE_TMDB_ACCESS_TOKEN`. Токен можна створити в [налаштуваннях API TMDB](https://www.themoviedb.org/settings/api). Після цього запустіть застосунок:

```bash
npm run dev
```

Для production-збірки виконайте `npm run build`, для перевірки ESLint — `npm run lint`. Каталог і сторінки фільмів отримують дані з [TMDB API](https://developer.themoviedb.org/docs).

## Архітектура

Структура type-first: `pages` відповідають за маршрути й сценарії сторінок, `components` містить повторно використовуваний UI, `data` — Repository та перетворення API-відповідей у моделі застосунку, `store` — client-owned стан, `types.ts` — спільні типи. UI викликає `moviesRepository`, а не HTTP напряму.

TanStack Query зберігає server state: список і деталі фільмів та жанри TMDB. Zustand з persistence зберігає client/UI state: watchlist, оцінки, нотатки й тему. Форми пошуку та оцінювання використовують React Hook Form і Zod. React Router тримає пошук, жанр, сортування і сторінку в query-параметрах; сторінки завантажуються ліниво.

## Маршрути

- `/` — каталог фільмів, пошук, жанри, сортування та пагінація.
- `/movies/:id` — деталі фільму, акторський склад, watchlist та форма оцінювання.
- `/watchlist` — збережені фільми.
- `/journal` — власні оцінки та нотатки.

## Розгортання

Проєкт налаштований для Vercel через `vercel.json`: build command — `npm run build`, output directory — `dist`. У налаштуваннях проєкту Vercel додайте `VITE_TMDB_ACCESS_TOKEN` для Production (і для Preview, якщо потрібно), після чого виконайте deployment. Публічне посилання: **додати після розгортання**.

## Стек

React 19, TypeScript, React Router, TanStack Query, Zustand, React Hook Form, Zod, SCSS/BEM і Vite.
