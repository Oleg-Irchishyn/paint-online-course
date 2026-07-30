# Paint Online

Односторінковий застосунок для спільного малювання в реальному часі. Кожна кімната має свій URL (`/:id`), усі, хто відкрили одне посилання, малюють на спільному canvas і бачать зміни один одного миттєво через WebSocket.

**Демо:** https://oleg-irchishyn.github.io/paint-online-course/

## Можливості

- Інструменти: пензель, лінія, прямокутник, коло, ластик
- Малювання синхронізується між усіма учасниками кімнати через WebSocket
- Налаштування (товщина лінії, колір обводки/заливки) теж синхронізуються по кімнаті — новий учасник одразу підхоплює поточні налаштування
- Canvas зберігається на сервері (PNG) і підвантажується при відкритті кімнати
- Undo/Redo, збереження малюнка як PNG-файлу

## Стек

- **Клієнт:** React 19, TypeScript, MobX, React Router, Vite, SCSS/Bootstrap
- **Сервер:** Express 5, `express-ws` (WebSocket), Node.js

## Структура проєкту

```
src/
  client/   # React-застосунок (компоненти, hooks, store, tools)
  server/   # Express + WebSocket сервер
```

Це монорепо з єдиним `package.json` — клієнт і сервер запускаються окремими процесами, але встановлюються та білдяться разом.

## Локальний запуск

### Вимоги

- Node.js ≥ 22

### 1. Встановити залежності

```bash
npm install
```

### 2. Налаштувати змінні середовища

Скопіюйте приклад і за потреби відредагуйте:

```bash
cp .env.example .env
```

| Змінна | Призначення | Значення за замовчуванням |
|---|---|---|
| `VITE_PORT` | Порт dev-сервера клієнта (Vite) | `3000` |
| `SERVER_PORT` | Порт бекенду (локально) | `5000` |
| `CLIENT_URL` | Origin клієнта, дозволений у CORS на сервері | `http://localhost:3000` |
| `VITE_SERVER_URL` | URL бекенду для HTTP-запитів клієнта (завантаження/збереження canvas) | `http://localhost:5000` |
| `VITE_WEB_SOCKET_URL` | URL бекенду для WebSocket-з'єднання | `ws://localhost:5000` |

### 3. Запустити клієнт і сервер разом

```bash
npm run dev
```

Підніме одночасно:
- клієнт (Vite dev-сервер) на `http://localhost:3000`
- сервер (Express + WebSocket, з автоперезапуском через nodemon) на `http://localhost:5000`

Vite-конфіг вже проксує `/api` та `/websocket` на `localhost:5000`, тому CORS/WS у dev-режимі працює з коробки.

Відкрийте `http://localhost:3000` — застосунок сам перенаправить на випадкову кімнату (`/:id`). Щоб перевірити спільне малювання, відкрийте той самий URL у другій вкладці/вікні.

### Запуск окремо

```bash
npm run client   # тільки клієнт (Vite)
npm run server   # тільки сервер (nodemon, розробка)
```

## Продакшн-білд

```bash
npm run build     # tsc + vite build → dist/
npm run preview   # локальний перегляд продакшн-білду
npm run server:prod   # запуск сервера в production-режимі (без nodemon)
```

## Деплой

- **Клієнт** деплоїться на GitHub Pages через GitHub Actions (`.github/workflows/deploy-pages.yml`) при кожному push у `main`.
- **Сервер** задеплоєний на [Render](https://render.com) як Node Web Service (`npm run server:prod`), автодеплой з `main`.

Для продакшену `VITE_SERVER_URL`/`VITE_WEB_SOCKET_URL` задаються як GitHub Actions repository variables, а `CLIENT_URL` на Render вказує на адресу GitHub Pages — див. `.env.example` для прикладу продакшн-значень.
