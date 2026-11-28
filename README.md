# TV Shows Explorer

Учебный проект для поиска сериалов в TVmaze. Сейчас приложение реализовано на
frontend: поиск, фильтрация по жанрам и пагинация. В будущем появится backend.

[Открыть приложение](https://lawejr.github.io/tv-shows-explorer/)

## Архитектура проекта

```text
tv-shows-explorer/
├── web/             # frontend и его конфигурация
│   ├── src/         # React-приложение
│   └── proto/       # прототипы интерфейса
├── backend/         # будущий backend
├── course-tasks/    # домашние задания и таски
├── lecture-notes/   # конспекты лекций
└── docs/            # документация и архитектурные правила
```

Frontend отвечает за пользовательский интерфейс и клиентские сценарии,
backend в дальнейшем — за серверную логику и API.

## Frontend

- React
- TypeScript
- Vite
- TanStack Query
- ESLint

## Запуск

```bash
npm install
npm run dev
```

## Команды

```bash
npm run lint
npm run build
npm run preview
```

## Структура

Команды запускаются из папки `web`:

```bash
cd web
npm install
npm run dev
```

Для проверки и сборки используй `npm run lint`, `npm run build` и
`npm run preview`.

Правила устройства frontend описаны в
[Simple Architecture](./docs/simple-architecture.md). Граница с будущим backend
описана отдельно в [документации backend](./docs/backend-architecture.md).
