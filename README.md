# TV Shows Explorer

Учебный проект для поиска сериалов в TVmaze. Frontend отображает результаты,
а backend получает данные TVmaze, хранит кеш и выполняет фильтрацию с
пагинацией.

Каталог доступен гостям. Кнопка «Войти» в шапке открывает форму входа по email
поверх каталога. После входа доступны персональное избранное и выход.
Прямые ссылки вроде `/tv-shows-explorer/?q=office&genre=Comedy&page=2`
восстанавливают параметры поиска.

[Открыть приложение](https://lawejr.github.io/tv-shows-explorer/)

## Архитектура проекта

```text
tv-shows-explorer/
├── web/             # frontend и его конфигурация
│   ├── src/         # React-приложение
│   └── proto/       # прототипы интерфейса
├── backend/         # HTTP API, сессии, избранное и интеграция с TVmaze
├── course-tasks/    # домашние задания и таски
├── lecture-notes/   # конспекты лекций
└── docs/            # документация и архитектурные правила
```

Frontend отвечает за пользовательский интерфейс и клиентские сценарии.
Backend отвечает за публичный HTTP API, обращение к TVmaze, кеш, фильтрацию и
пагинацию.

## Frontend

- React
- TypeScript
- Vite
- TanStack Query
- React Router
- Zustand
- ESLint

## Запуск в разработке

В первом терминале запустите backend:

```bash
cd backend
npm install
npm run dev
```

Во втором терминале запустите frontend:

```bash
cd web
npm install
npm run dev
```

Vite проксирует запросы `/api` на `http://127.0.0.1:3001`. Для отдельного
размещения frontend укажите origin backend в `VITE_API_BASE_URL`, например в
`web/.env`:

```env
VITE_API_BASE_URL=https://api.example.com
```

В этом случае на backend нужно установить соответствующий
`CORS_ORIGIN=https://<origin-frontend>`.

## Команды

Проверки frontend выполняются из `web/`:

```bash
npm run lint
npm run build
```

Проверки backend выполняются из `backend/`:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Интерактивная документация backend доступна по `http://127.0.0.1:3001/api/docs`.

Правила устройства frontend описаны в
[Simple Architecture](./docs/simple-architecture.md). Граница frontend и backend
описана в [документации backend](./docs/backend-architecture.md).
